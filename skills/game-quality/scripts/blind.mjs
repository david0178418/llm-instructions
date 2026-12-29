// @ts-check
import { randomInt } from 'node:crypto';
import { constants, copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Give reviewers only the numbered folders, one at a time. Copy the first
 * round's snapshot for the second so both rounds show the same frames.
 * @param {string} root
 * @param {string[]} frames
 * @param {string} html
 */
export const blindReview = function (root, frames, html) {
	const directory = join(root, 'blind');
	const left = randomInt(2) ? 'before' : 'after';
	const right = left === 'before' ? 'after' : 'before';
	mkdirSync(directory);
	try {
		for (const round of ['1', '2']) {
			const output = join(directory, round);
			mkdirSync(output);
			for (const pane of ['left', 'right']) {
				const source = round === '1' ? join(root, pane === 'left' ? left : right)
					: join(directory, '1', pane === 'left' ? 'right' : 'left');
				mkdirSync(join(output, pane));
				for (const frame of frames) {
					copyFileSync(join(source, frame), join(output, pane, frame), constants.COPYFILE_FICLONE);
				}
			}
			writeFileSync(join(output, 'review.html'), html);
		}
		writeFileSync(join(directory, 'first-left.txt'), left, { mode: 0o600 });
	} catch (error) {
		rmSync(directory, { recursive: true, force: true });
		throw error;
	}
	console.log('Review separately:', join(directory, '1', 'review.html'), join(directory, '2', 'review.html'));
};

/** @param {string} root @param {string} picks */
export const reveal = function (root, picks) {
	const choices = picks.toLowerCase().split(',');
	if (choices.length !== 2 || !choices.every(value => ['left', 'right', 'tie', 'unknown'].includes(value))) {
		throw new Error('Give one pick per round, e.g. --reveal left,right. Use left, right, tie or unknown.');
	}
	const left = readFileSync(join(root, 'blind', 'first-left.txt'), 'utf8');
	if (left !== 'before' && left !== 'after') throw new Error('Invalid blind review key.');
	const right = left === 'before' ? 'after' : 'before';
	const [first, second] = choices.map(function (choice, index) {
		if (choice === 'tie' || choice === 'unknown') return choice;
		return (choice === 'left') === (index === 0) ? left : right;
	});
	const verdict = choices.includes('unknown') ? 'insufficient evidence'
		: first === second ? first : 'inconsistent across orders';
	return 'Left was ' + left + ' then ' + right + '. Picks: ' + first + ', ' + second + '. Result: ' + verdict;
};
