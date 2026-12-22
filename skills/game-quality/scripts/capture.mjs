// @ts-check
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Use the caller's Playwright installation. The game adapter owns simulation time.
 * @typedef {import('playwright').Page} Page
 * @param {import('playwright').BrowserType} browserType
 * @param {{
 *   directory: string, url: string, scene: string, frames: number, fps: number,
 *   viewport?: {width: number, height: number}, gamepad?: boolean,
 *   launch?: import('playwright').LaunchOptions,
 *   init?: (page: Page) => Promise<void>,
 *   prepare?: (page: Page) => Promise<void>,
 *   step: (page: Page, index: number) => Promise<string | void>
 * }} options
 */
export const capture = async function (browserType, options) {
	const { directory, url, scene, frames, fps, viewport = { width: 1280, height: 720 }, gamepad = false } = options;
	const { width, height } = viewport;
	if (!scene.trim() || ![frames, width, height].every(n => Number.isSafeInteger(n) && n > 0)
		|| !Number.isFinite(fps) || fps <= 0) {
		throw new Error('Specify a scene, positive frame count, viewport dimensions and frame rate.');
	}

	await mkdir(directory);
	const browser = await browserType.launch(options.launch);
	try {
		const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
		/** @type {Error[]} */
		const errors = [];
		page.on('pageerror', error => errors.push(error));
		try {
			if (gamepad) await page.addInitScript({ path: fileURLToPath(new URL('./gamepad.js', import.meta.url)) });
			await options.init?.(page);
			const response = await page.goto(url);
			if (response && response.status() >= 400) throw new Error('Scene returned HTTP ' + response.status());
			if (errors.length) throw new AggregateError(errors, 'Page error loading the scene');
			await options.prepare?.(page);

			const labels = [];
			for (let index = 0; index < frames; index++) {
				const label = await options.step(page, index) ?? '';
				if (typeof label !== 'string') throw new Error('Return a text label or nothing from step().');
				labels.push(label);
				const path = join(directory, String(index).padStart(6, '0') + '.png');
				const png = await page.screenshot({ path, scale: 'css' });
				if (errors.length) throw new AggregateError(errors, 'Page error at capture ' + index);
				if (png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
					throw new Error('Viewport changed at capture ' + index);
				}
			}

			const engine = browserType.name() + ' ' + browser.version();
			const manifest = { scene, engine, gamepad, width, height, fps, labels };
			await writeFile(join(directory, 'frames.json'), JSON.stringify(manifest), { flag: 'wx' });
		} finally {
			await page.close();
		}
	} finally {
		await browser.close();
	}
};
