// @ts-check
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [root, crop, ...extra] = process.argv.slice(2);
if (!root || extra.length) throw new Error('Usage: node compare.mjs DIRECTORY [WIDTH:HEIGHT:X:Y]');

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
		const name = String(index).padStart(6, '0') + '.png';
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

const data = JSON.stringify({ ...before.settings, before: before.labels, after: after.labels }).replaceAll('<', '\\u003c');
const template = readFileSync(new URL('./viewer.html', import.meta.url), 'utf8');
const path = join(root, 'review.html');
writeFileSync(path, template.replace('/*CAPTURE_DATA*/', () => data), { flag: 'wx' });
console.log(path);
