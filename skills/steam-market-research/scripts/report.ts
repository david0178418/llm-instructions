import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { object, replay } from './charts';

const [snapshot, screen, output, ...extra] = Bun.argv.slice(2);
if (!snapshot || !screen || !output || extra.length) {
	throw new Error('Usage: bun report.ts SNAPSHOT_DIRECTORY SCREEN.json NEW_DIRECTORY');
}

const text = function (value: unknown) {
	if (typeof value !== 'string' || !value.trim()) throw new Error('Expected nonempty text in screen');
	return value.trim();
};

const { events, apps, collected } = await replay(snapshot);
const study = object(await Bun.file(screen).json());
const title = text(study.title);
const criteria = text(study.criteria);
const decisions = object(study.games);
for (const key of Object.keys(decisions)) {
	if (String(Number(key)) !== key || !apps.has(Number(key))) throw new Error('ID outside this sample: ' + key);
}

// A current 1.0 store date can obscure a prior Early Access launch in the sample.
const firstLaunch = new Map<number, string>();
for (const event of events) {
	if (event.chart === 'Launch' && !firstLaunch.has(event.appid)) firstLaunch.set(event.appid, event.date.slice(0, 7));
}

const entries = events.map(function (event) {
	const { appid, date, chart, low, high, source, lowerSource } = event;
	const app = apps.get(appid);
	const decision = Object.hasOwn(decisions, appid) ? object(decisions[appid]) : undefined;
	const scope = decision ? text(decision.scope) : 'unreviewed';
	if (decision && !['core', 'adjacent', 'exclude'].includes(scope)) throw new Error('Check scope for ' + appid);
	const firstSteam = decision?.firstSteam === undefined ? app?.firstSteam : text(decision.firstSteam);
	if (firstSteam !== undefined && (typeof firstSteam !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(firstSteam)
		|| new Date(firstSteam).toISOString().slice(0, 10) !== firstSteam)) throw new Error('Check firstSteam for ' + appid);
	const month = date.slice(0, 7);
	const first = firstSteam?.slice(0, 7);
	const conflict = !first || first > month || first > (firstLaunch.get(appid) ?? month);
	const age = conflict ? 'Check date' : first === month ? 'New' : 'Catalogue';
	const name = typeof app?.name === 'string' ? app.name : 'Missing metadata #' + appid;
	return {
		month, date, chart, low, high, appid, name, scope, firstSteam: firstSteam ?? '', age,
		note: decision ? text(decision.note) : '', store: 'https://store.steampowered.com/app/' + appid + '/',
		source, lowerSource: lowerSource ?? '',
	};
});

// Quote every field and neutralize formulas even after leading whitespace.
const cell = function (value: string | number) {
	const raw = String(value);
	const prefix = /^\s*[+\-=@＝＋－＠]/u.test(raw) ? "'" : '';
	return '"' + prefix + raw.replaceAll('"', '""') + '"';
};
const first = entries[0];
if (!first) throw new Error('Empty snapshot');
const csv = [Object.keys(first), ...entries.map(row => Object.values(row))]
	.map(fields => fields.map(cell).join(',')).join('\r\n');
const data = JSON.stringify({ title, criteria, collected, entries }).replaceAll('<', '\\u003c');
const template = await Bun.file(join(import.meta.dir, 'report.html')).text();
await mkdir(output);
await Bun.write(join(output, 'observations.csv'), '\uFEFF' + csv + '\r\n');
await Bun.write(join(output, 'report.html'), template.replace('/*STUDY*/', () => data));
console.log(entries.length + ' observations, ' + Object.keys(decisions).length + ' of ' + apps.size + ' app IDs screened.');
