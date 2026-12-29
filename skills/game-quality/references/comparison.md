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
```

Each capture uses a fresh browser and a new destination. A failed run can leave partial PNGs. Choose a fresh path on retry. For a missing default Chromium revision, pass a compatible local binary as `launch: { executablePath }` on both runs.

## Review

### Without revealing the change

For a close judgment such as which turn carries more weight, try a blind comparison before sharing the labeled preview. Choose one question and agree on what would count as better. Keep identifying overlays out of the captures. Use the same controls, framing and timing for both builds.

```bash
node "$SKILL_DIR/scripts/compare.mjs" "$work" --blind
# After recording both judgments, give the two picks in round order.
node "$SKILL_DIR/scripts/compare.mjs" "$work" --reveal left,right
```

[Blind review](../scripts/blind.mjs) randomly places the first pair and reverses the second. It copies the PNGs into two self-contained folders with neutral viewers. It omits scene names, pose labels and original paths. Check the images themselves for spoilers. Keep the key and original files private. Share only `blind/1/` and then `blind/2/` with the reviewer. Open each folder's `review.html`. Get independent answers before revealing the order or discussing earlier findings. Use fresh contexts for agent reviews when possible.

Record a side and a specific moment for each question and round. Use `tie` for no meaningful difference and `unknown` for insufficient evidence. Reveal each pair separately. A preference that follows the same side of the screen or turns into a tie is inconsistent. Report that disagreement and inspect the moments in play. An agent's preference cannot establish player feel or owner approval.

### With labels and optional export

[compare.mjs](../scripts/compare.mjs) checks matching settings and generates `review.html` using the [viewer](../scripts/viewer.html). After any blind review, choose one labeled command per capture directory. The helper refuses to overwrite existing outputs.

```bash
# Local review with an optional protected rectangle
node "$SKILL_DIR/scripts/compare.mjs" "$work" 50:50:38:4

# Or export the review with the same rectangle and the actual candidate inputs
node "$SKILL_DIR/scripts/compare.mjs" "$work" 50:50:38:4 --export --start 3 \
  --file "$source" --file "$asset" --file "$bundle" --file "$work/play.mjs"
```

Omit the optional crop for ordinary review. To protect a region, supply `WIDTH:HEIGHT:X:Y` in screenshot pixels, measured from the top left. With FFmpeg, the helper decodes and hashes that rectangle in every pair of PNGs. A mismatch reports the affected zero-based indices and exits nonzero. The viewer remains available for diagnosis and the export is skipped. Use the whole viewport when comparing identical runs. An exact match applies only to the sampled pixels.

Open the local viewer with both frame directories alongside it. Scrub, step with the arrow keys or slow playback. Cite the scene, side, capture index and pose label, for example “After, Dash drawing 4, capture 3”. Review the actual game at normal speed for pacing, feel and audio. The viewer waits for each image pair and may play slowly. For input delay, [measure visual and audio responses](response.md) separately in real time.

With `--export`, use FFmpeg with the drawtext filter, an available font and libx264. The helper writes three more files alongside the viewer.

- `pair.mp4` plays the whole scene silently at the recorded frame rate. The header labels Before, After and the zero-based capture index.
- `sheet.png` shows up to twelve consecutive numbered pairs from `--start` (default zero). Pick an index just before the cue.
- `candidate.sha256` fingerprints the After manifest, its sampled PNGs and each file supplied with `--file`. Paths in the checksum list are absolute. Keep that list local.

## Preserve the decision

Export before showing the candidate. Supply each relevant source file, asset, built file and adapter from the captured revision. The helper checks for changes during export. It cannot infer which build produced the frames. Before committing, run `shasum -a 256 -c "$work/candidate.sha256"`, check the staged diff and confirm it contains the reviewed files. Hashes cover only listed files.

If the owner accepts some changes and excludes others, keep the original baseline, restore the excluded behavior and compare the final combination. Refresh any affected evidence and respect an explicit approval gate. Keep generated evidence outside version control and stop task-owned servers after capture.
