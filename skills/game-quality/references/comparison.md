# Matched gameplay previews

Capture the baseline before editing. Use the same build mode, renderer, assets outside the requested change, saved state, seed, camera, inputs and time steps on both runs. Pick a short scene with a visible cue before the transition and a visible consequence afterward. If timing itself changes, align on the input and show the change in duration. Avoid stretching clips to match contact frames.

## Record

Prefer an existing game harness. Otherwise use [capture.mjs](../scripts/capture.mjs) with the project's Playwright installation and an installed browser. Set `SKILL_DIR` to the absolute game-quality directory and export it. Run from the consuming package root. Put this adapter in a temporary directory outside the project, for example `work=$(mktemp -d)` and `$work/play.mjs`.

The example uses a paused Playwright clock and the [simulated pad](platforms.md). Adapt the setup and checks to the game. A scene name labels the run. Set the actual seed and camera in the game, wait for its assets, and assert the expected gameplay state. Prefer a game-provided step and render hook over the synthetic clock when available.

```js
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(resolve('package.json'))('playwright');
const { capture } = await import(pathToFileURL(join(process.env.SKILL_DIR, 'scripts/capture.mjs')));
const [directory, url] = process.argv.slice(2);

await capture(chromium, {
	directory, url, scene: 'Dash right · seed 72 · fixed camera',
	viewport: { width: 640, height: 360 }, frames: 16, fps: 1000 / 16, gamepad: true,
	async init(page) {
		await page.clock.install({ time: 1000 });
		await page.clock.pauseAt(2000);
	},
	async prepare(page) {
		await page.evaluate(() => window.testPad.set([], [1, 0, 0, 0]));
		await page.clock.runFor(96);
		await page.locator('canvas').first().waitFor();
	},
	async step(page, index) {
		if (index) await page.clock.runFor(16);
		return page.evaluate(() => document.querySelector('[data-pose]')?.dataset.pose);
	},
});
```

`init` runs before navigation and `prepare` runs after it. Each awaited `step` prepares one screenshot, starting at index zero. Return the game's actual action and drawing label when available, especially for combos. Check that the action advances as intended. The clock controls browser timers, and independent physics, workers, CSS animation or wall-clock effects can still diverge. Validate repeatability by capturing the same build twice if in doubt.

```bash
node "$work/play.mjs" "$work/before" "$baselineURL"
# Rebuild and serve the revised game. Use the same adapter.
node "$work/play.mjs" "$work/after" "$candidateURL"
node "$SKILL_DIR/scripts/compare.mjs" "$work" 50:50:38:4
```

Each capture uses a fresh browser and a new destination. A failed run can leave partial PNGs. Choose a fresh path on retry. For a missing default Chromium revision, pass a compatible local binary as `launch: { executablePath }` on both runs.

## Review

[compare.mjs](../scripts/compare.mjs) checks matching settings and generates `review.html` using the [viewer](../scripts/viewer.html). Omit the optional crop for ordinary review. To protect a region, supply `WIDTH:HEIGHT:X:Y` in screenshot pixels, measured from the top left. With FFmpeg, the helper decodes and hashes that rectangle in every pair of PNGs. A mismatch reports the affected zero-based indices and exits nonzero. Use the whole viewport when comparing identical runs. An exact match applies only to the sampled pixels.

Open the local viewer with both frame directories alongside it. Scrub, step with the arrow keys or slow playback. Cite the scene, side, capture index and pose label, for example “After, Dash drawing 4, capture 3”. Review the actual game at normal speed for pacing, feel and audio. The viewer waits for each image pair and may play slowly.

For a silent side-by-side clip and a twelve-frame sheet, run in the capture directory with FFmpeg and libx264. Label the left view Before and the right view After when sharing.

```bash
cd "$work"
fps=$(node -p "require('./before/frames.json').fps")
ffmpeg -nostdin -v error -xerror -n -framerate "$fps" -i before/%06d.png \
  -framerate "$fps" -i after/%06d.png \
  -filter_complex 'hstack=shortest=1,pad=ceil(iw/2)*2:ceil(ih/2)*2' \
  -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart pair.mp4
"$SKILL_DIR/scripts/motion-sheet.sh" pair.mp4 3 sheet.png
```

## Preserve the decision

Before showing a candidate, fingerprint the exact source, assets, built files and adapter used for that capture. From the project root, use `shasum -a 256 -- "$source" "$asset" "$bundle" "$work/play.mjs" > "$work/candidate.sha256"` with the actual file list. Use a fresh manifest for each revision. Before committing, run `shasum -a 256 -c "$work/candidate.sha256"` from the same root, then check the staged diff and confirm it contains the reviewed files. Hashes cover only listed files.

If the owner accepts some changes and excludes others, keep the original baseline, restore the excluded behavior and compare the final combination. Refresh any affected evidence and respect an explicit approval gate. Keep generated evidence outside version control and stop task-owned servers after capture.
