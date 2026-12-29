// @ts-check
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, linkSync, lstatSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { blindReview, reveal } from './blind.mjs';

const [root, ...args] = process.argv.slice(2);
const { values: options, positionals: [crop, ...extra] } = parseArgs({
	args,
	allowPositionals: true,
	options: {
		export: { type: 'boolean' }, start: { type: 'string' }, file: { type: 'string', multiple: true },
		blind: { type: 'boolean' }, reveal: { type: 'string' },
	},
});
if (!root || extra.length || (!options.export && (options.start !== undefined || options.file))
	|| (options.blind && options.export) || (options.reveal !== undefined && (crop || options.blind || options.export))) {
	throw new Error('Usage: node compare.mjs DIRECTORY [WIDTH:HEIGHT:X:Y] [--blind | --export [--start INDEX] [--file PATH]...] or DIRECTORY --reveal PICK1,PICK2');
}
if (options.reveal !== undefined) {
	console.log(reveal(root, options.reveal));
	process.exit(0);
}

/** @param {number} index */
const frameName = function (index) { return String(index).padStart(6, '0') + '.png'; };

/** @param {string} side */
const readCapture = function (side) {
	const directory = join(root, side);
	const { scene, engine, gamepad, width, height, fps, labels } = JSON.parse(readFileSync(join(directory, 'frames.json'), 'utf8'));
	if (typeof scene !== 'string' || !scene.trim() || typeof engine !== 'string' || typeof gamepad !== 'boolean'
		|| ![width, height].every(n => Number.isSafeInteger(n) && n > 0) || !Number.isFinite(fps) || fps <= 0
		|| !Array.isArray(labels) || !labels.length || !labels.every(label => typeof label === 'string')) {
		throw new Error('Invalid ' + side + ' manifest.');
	}
	for (let index = 0; index < labels.length; index++) {
		const name = frameName(index);
		if (!statSync(join(directory, name)).isFile()) throw new Error('Missing ' + name);
	}
	return { settings: { scene, engine, gamepad, width, height, fps, count: labels.length }, labels };
};

const before = readCapture('before');
const after = readCapture('after');
if (JSON.stringify(before.settings) !== JSON.stringify(after.settings)) {
	throw new Error('Match the scene, browser, gamepad option, viewport, rate and sample count.');
}
const { width, height, count } = before.settings;

const start = Number(options.start ?? 0);
if (!/^(0|[1-9]\d*)$/.test(options.start ?? '0') || start >= count) {
	throw new Error('Supply a zero-based --start within the capture.');
}

if (crop !== undefined) {
	const [w, h, x, y] = crop.split(':').map(Number);
	if (w === undefined || h === undefined || x === undefined || y === undefined
		|| !/^[1-9]\d*:[1-9]\d*:\d+:\d+$/.test(crop) || x + w > width || y + h > height) {
		throw new Error('Supply an in-bounds WIDTH:HEIGHT:X:Y crop.');
	}

	/** @param {string} side */
	const hashes = function (side) {
		const output = execFileSync('ffmpeg', [
			'-nostdin', '-v', 'error', '-xerror', '-start_number_range', '1', '-i', '%06d.png',
			// Enforce the recorded dimensions. FFmpeg can silently relocate a crop on smaller images.
			'-frames:v', String(count), '-vf',
			`format=rgba,crop=w='if(eq(iw,${width}),${w},0)':h='if(eq(ih,${height}),${h},0)':x=${x}:y=${y}`,
			'-f', 'framehash', '-hash', 'sha256', '-',
		], { cwd: join(root, side), encoding: 'utf8' });
		const rows = output.split('\n').filter(row => /^\d+,/.test(row));
		if (rows.length !== count) throw new Error('Incomplete pixel check on ' + side);
		return rows;
	};
	const original = hashes('before');
	const changed = hashes('after').flatMap((row, index) => row === original[index] ? [] : [index]);
	if (changed.length) {
		console.error('Protected pixels changed at zero-based captures ' + changed.join(', '));
		process.exitCode = 1;
	} else {
		console.log('Protected pixels matched in all ' + count + ' frames.');
	}
}

/** @param {string[]} files */
const fingerprint = async function (files) {
	let output = '';
	for (const file of files) {
		if (/[\r\n\\]/.test(file) || !statSync(file).isFile()) {
			throw new Error('Expected a regular file with a path usable by shasum: ' + file);
		}
		const hash = createHash('sha256');
		for await (const chunk of createReadStream(file)) hash.update(chunk);
		output += hash.digest('hex') + '  ' + file + '\n';
	}
	return output;
};

/** @param {string} directory */
const render = function (directory) {
	// Label outside the captures. Scale the header with the viewport so it stays legible on the sheet.
	const pane = Math.max(width, 180);
	const size = Math.max(16, Math.round(pane / 24));
	const header = size * 2;
	const tiles = Math.min(12, count - start);
	const columns = Math.min(2, tiles);
	const input = function (/** @type {string} */ side) {
		return ['-framerate', String(before.settings.fps), '-start_number_range', '1', '-i', '../' + side + '/%06d.png'];
	};
	const label = function (/** @type {string} */ text, /** @type {string} */ x) {
		return `drawtext=fontsize=${size}:fontcolor=white:text='${text}':x=${x}:y=(${header}-text_h)/2`;
	};
	const prepare = [
		`crop=w='if(eq(iw,${width}),iw,0)':h='if(eq(ih,${height}),ih,0)'`,
		`pad=${pane}:ih:(ow-iw)/2:0`,
	].join(',');
	const pair = [
		'[left][right]hstack=shortest=1',
		`pad=iw:ceil(ih/2)*2+${header}:0:${header}:color=0x142031`,
		label('Before', 'w/4-text_w/2'), label('After', '3*w/4-text_w/2'), label('Frame %{n}', '(w-text_w)/2'),
		'split[video][sheet]',
	].join(',');
	const sheet = [
		`[sheet]trim=start_frame=${start}:end_frame=${start + tiles}`,
		`scale=${Math.min(pane * 2, 720)}:-2`,
		`tile=${columns}x${Math.ceil(tiles / columns)}:nb_frames=${tiles}:padding=4[grid]`,
	].join(',');
	const graph = `[0:v]${prepare}[left];[1:v]${prepare}[right];${pair};${sheet}`;
	const progress = execFileSync('ffmpeg', [
		'-nostdin', '-v', 'error', '-xerror', '-n', '-abort_on', 'empty_output', '-progress', 'pipe:1', '-nostats',
		...input('before'), ...input('after'), '-filter_complex', graph,
		'-map', '[video]', '-fps_mode', 'passthrough', '-frames:v', String(count), '-c:v', 'libx264', '-crf', '16',
		'-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'pair.mp4',
		'-map', '[grid]', '-frames:v', '1', '-update', '1', 'sheet.png',
	], { cwd: directory, encoding: 'utf8' });
	// FFmpeg can exit successfully after dropping frames when an input changes pixel format.
	const rendered = progress.match(/^frame=\d+$/gm)?.at(-1);
	if (rendered !== 'frame=' + count) throw new Error('Incomplete video. Check the PNG sequence and pixel formats.');
};

const exportReview = async function () {
	const outputs = ['pair.mp4', 'sheet.png', 'candidate.sha256'];
	for (const file of outputs) {
		if (lstatSync(join(root, file), { throwIfNoEntry: false })) throw new Error('Already exists: ' + file);
	}
	const inputs = [
		resolve(root, 'after/frames.json'),
		...Array.from({ length: count }, (_, i) => resolve(root, 'after', frameName(i))),
		...(options.file ?? []).map(file => resolve(file)),
	];
	const hashes = await fingerprint(inputs);
	const temporary = mkdtempSync(join(root, '.export-'));
	try {
		render(temporary);
		if (hashes !== await fingerprint(inputs)) throw new Error('Candidate changed during export.');
		writeFileSync(join(temporary, 'candidate.sha256'), hashes);
		for (const file of outputs) {
			linkSync(join(temporary, file), join(root, file));
			console.log(join(root, file));
		}
	} finally {
		rmSync(temporary, { recursive: true, force: true });
	}
};

const template = readFileSync(new URL('./viewer.html', import.meta.url), 'utf8');
/** @param {object} data */
const viewer = function (data) {
	return template.replace('/*CAPTURE_DATA*/', () => JSON.stringify(data).replaceAll('<', '\\u003c'));
};
if (options.blind) {
	if (!process.exitCode) {
		const html = viewer({
			width, height, count, fps: before.settings.fps, scene: 'Blind comparison',
			panes: [{ title: 'Left', folder: 'left' }, { title: 'Right', folder: 'right' }],
		});
		blindReview(root, Array.from({ length: count }, (_, i) => frameName(i)), html);
	}
} else {
	const path = join(root, 'review.html');
	if (options.export && !process.exitCode) {
		if (lstatSync(path, { throwIfNoEntry: false })) throw new Error('Already exists: ' + path);
		await exportReview();
	}
	const panes = [
		{ title: 'Before', folder: 'before', labels: before.labels },
		{ title: 'After', folder: 'after', labels: after.labels },
	];
	writeFileSync(path, viewer({ ...before.settings, panes }), { flag: 'wx' });
	console.log(path);
}
