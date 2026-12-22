import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

type Data = Record<string, unknown>;
type Query = (url: string) => Promise<unknown>;
type Entry = {
	appid: number;
	date: string;
	chart: 'Launch' | 'Weekly';
	low: number;
	high: number;
	source: string;
	lowerSource?: string;
};

const day = 86400;
const iso = function (seconds: number) {
	return new Date(seconds * 1000).toISOString().slice(0, 10);
};

const isObject = function (input: unknown): input is Data {
	return input !== null && typeof input === 'object' && !Array.isArray(input);
};

export const object = function (input: unknown): Data {
	if (!isObject(input)) throw new Error('Expected an object');
	return input;
};

const rows = function (input: unknown): Data[] {
	if (!Array.isArray(input)) throw new Error('Missing Steam results');
	return input.map(object);
};

const positive = function (n: unknown) {
	if (typeof n !== 'number' || !Number.isSafeInteger(n) || n < 1) throw new Error('Expected a positive integer');
	return n;
};

const monthStart = function (month: unknown) {
	if (typeof month !== 'string' || !/^\d{4}-(0[1-9]|1[012])$/.test(month)) throw new Error('Expected YYYY-MM');
	return Date.parse(month + '-01') / 1000;
};

const endpoint = function (method: string, input: Data) {
	return 'https://api.steampowered.com/' + method + '/v1/?input_json=' + encodeURIComponent(JSON.stringify(input));
};

const api = async function (query: Query, url: string) {
	try {
		return object(object(await query(url)).response);
	} catch (cause) {
		throw new Error('Could not read ' + url, { cause });
	}
};

const launches = async function (query: Query, month: number, depth: number) {
	const dates = new Map<number, string>();
	const cutoffs: { ids: Set<number>; source: string }[] = [];
	const period = iso(month).slice(0, 7);
	for (let limit = 50; limit <= depth; limit += 50) {
		const source = endpoint('ISteamChartsService/GetMonthTopAppReleases', {
			rtime_month: month + day / 2, include_dlc: false, top_results_limit: limit,
		});
		const data = await api(query, source);
		const items = rows(data.top_combined_app_and_dlc_releases);
		if (items.length !== limit) throw new Error(period + ' expected ' + limit + ' releases, got ' + items.length);
		const tiers = [new Set<number>(), new Set<number>(), new Set<number>()];
		for (const item of items) {
			const appid = positive(item.appid);
			const date = iso(positive(item.rtime_release));
			const tier = positive(item.app_release_rank);
			if (tier > 3 || !date.startsWith(period) || (dates.has(appid) && dates.get(appid) !== date)) {
				throw new Error('Inconsistent launch tier or date in ' + period);
			}
			dates.set(appid, date);
			for (const cutoff of tiers.slice(tier - 1)) cutoff.add(appid);
		}
		// Each limit has its own tier sizes. A silent default, duplicate or gap invalidates the reconstruction.
		if (tiers.some((set, i) => set.size !== (i === 2 ? limit : (i + 1) * 12 * limit / 50))) {
			throw new Error('Check tier sizes and duplicate IDs for ' + period + ' at depth ' + limit);
		}
		cutoffs.push(...tiers.map(ids => ({ ids, source })));
	}

	const entries: Entry[] = [];
	let previous = new Set<number>();
	let lower = '';
	for (const { ids: cutoff, source } of cutoffs.sort((a, b) => a.ids.size - b.ids.size)) {
		for (const id of previous) if (!cutoff.has(id)) throw new Error('Non-nested Steam tiers in ' + period);
		for (const appid of cutoff) {
			if (previous.has(appid)) continue;
			const date = dates.get(appid);
			if (!date) throw new Error('Missing launch date');
			entries.push({ appid, date, chart: 'Launch', low: previous.size + 1, high: cutoff.size, source,
				lowerSource: lower === source ? '' : lower });
		}
		previous = cutoff;
		lower = source;
	}
	return entries;
};

const context = { country_code: 'US', language: 'english' };
const weekly = async function (query: Query, start: number) {
	const entries: Entry[] = [];
	const ids = new Set<number>();
	const date = iso(start);
	const source = 'https://store.steampowered.com/charts/topsellers/global/' + date;
	let cursor = 0;
	while (entries.length < 100) {
		const data = await api(query, endpoint('IStoreTopSellersService/GetWeeklyTopSellers', {
			start_date: start, page_start: cursor, page_count: 100 - entries.length, context, data_request: {},
		}));
		const page = rows(data.ranks);
		if (data.start_date !== start || !page.length) throw new Error('Missing or wrong Steam week ' + date);
		for (const entry of page) {
			const rank = positive(entry.rank);
			const appid = positive(entry.appid);
			if (ids.has(appid) || rank !== entries.length + 1 || rank > 100) {
				throw new Error('Duplicate ID or unexpected weekly rank on ' + date);
			}
			entries.push({ appid, date, chart: 'Weekly', low: rank, high: rank, source });
			ids.add(appid);
		}
		if (entries.length === 100) break;
		const next = positive(data.next_page_start);
		if (next <= cursor) throw new Error('Stalled Steam pagination on ' + date);
		cursor = next;
	}
	return entries;
};

const build = async function (from: unknown, through: unknown, limit: unknown, query: Query) {
	const start = monthStart(from);
	const last = monthStart(through);
	const depth = positive(limit);
	if (last < start || start < Date.UTC(2004, 0, 1) / 1000 || last >= Date.now() / 1000 || depth % 50 || depth > 250) {
		throw new Error('Use ascending published months and launch depth 50, 100, 150, 200 or 250');
	}
	const events: Entry[] = [];
	const end = new Date(last * 1000);
	end.setUTCMonth(end.getUTCMonth() + 1);
	if (end.getTime() + 14 * day * 1000 > Date.now()) throw new Error('Wait for publication or end one month earlier');
	for (const month = new Date(start * 1000); month < end; month.setUTCMonth(month.getUTCMonth() + 1)) {
		events.push(...await launches(query, month.getTime() / 1000, depth));
	}
	// Assign each chart to its Tuesday start, including weeks that cross a month boundary.
	const firstTuesday = start + ((9 - new Date(start * 1000).getUTCDay()) % 7) * day;
	for (let week = firstTuesday; week < end.getTime() / 1000; week += 7 * day) {
		events.push(...await weekly(query, week));
	}

	const ids = [...new Set(events.map(event => event.appid))];
	const apps = new Map<number, Data>(ids.map(id => [id, {}]));
	for (let i = 0; i < ids.length; i += 50) {
		const batch = ids.slice(i, i + 50);
		const data = await api(query, endpoint('IStoreBrowseService/GetItems', {
			ids: batch.map(appid => ({ appid })), context,
			data_request: { include_basic_info: true, include_tag_count: 20, include_categories: true, include_release: true },
		}));
		const seen = new Set<number>();
		for (const item of rows(data.store_items)) {
			const id = positive(item.id);
			if (!batch.includes(id) || seen.has(id) || (item.appid !== undefined && item.appid !== id)) {
				throw new Error('Unexpected Steam metadata ID ' + id);
			}
			seen.add(id);
			if (item.success !== 1) continue;
			const { name, type, is_free, tagids, categories, basic_info, release } = item;
			const dates = isObject(release) ? [release.original_steam_release_date, release.steam_release_date] : [];
			const firstSteam = dates.filter((n): n is number => typeof n === 'number' && n > 0).map(iso).sort()[0];
			apps.set(id, { name, type, is_free, tagids, categories, basic_info, release, firstSteam });
		}
	}
	return { events, apps };
};

export const replay = async function (path: string) {
	const data = object(await Bun.file(join(path, 'sources.json')).json());
	const responses = object(data.responses);
	const result = await build(data.from, data.through, data.depth, async url => responses[url]);
	return { ...result, collected: new Date(String(data.collected)).toISOString() };
};

if (import.meta.main) {
	const [from, through, count, directory, ...extra] = Bun.argv.slice(2);
	if (!directory || extra.length) throw new Error('Usage: bun charts.ts YYYY-MM YYYY-MM DEPTH NEW_DIRECTORY');
	const depth = Number(count);
	const collected = new Date().toISOString();
	const responses: Data = {};
	const { events, apps } = await build(from, through, depth, async url => {
		const result = await fetch(url, { signal: AbortSignal.timeout(30000) });
		if (!result.ok) throw new Error('Steam HTTP ' + result.status + ' for ' + url);
		const payload: unknown = await result.json();
		responses[url] = payload;
		return payload;
	});
	await mkdir(directory);
	await Bun.write(join(directory, 'sources.json'), JSON.stringify({ from, through, depth, collected, responses }));
	await Bun.write(join(directory, 'apps.json'), JSON.stringify(Object.fromEntries(apps), null, 2));
	await Bun.write(join(directory, 'events.json'), JSON.stringify(events));
	const missing = [...apps.values()].filter(app => !app.name).length;
	console.log(events.length + ' entries, ' + apps.size + ' apps, ' + missing + ' missing names. Inspect apps.json before screening.');
}
