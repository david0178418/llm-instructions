# Measure when an action gets a response

Use a live browser clock and the same route, equipment, camera, renderer and input on both builds. Pick one action and a cue it should produce. For a cannon, measure the first muzzle flash and firing sound separately from the eventual impact. A deliberately heavy action may acknowledge the trigger well before it fires. Choose the comparison that answers the player's complaint.

## Run a trial

Prefer timestamps from the game's existing harness when it observes the actual feedback. Otherwise load [response.js](../scripts/response.js) in a disposable Playwright page. Choose a visual detector for the specific cue, such as a change in the rendered pixels at a fixed point. For sound, supply an existing, normally quiet Web Audio node carrying that cue. Omit either detector if unavailable. Never infer a response from an unrelated change anywhere in the frame or soundtrack.

```js
await page.addInitScript({ path: skillDir + '/scripts/response.js' });
await page.goto(gameUrl);
// Enter play, unlock audio and reproduce a quiet fixed-camera start.
// Adapt the canvas coordinates, input and optional audio node to this game.
await page.evaluate(() => {
	const context = document.querySelector('canvas').getContext('2d');
	window.trial = window.armResponse({
		event: 'keydown',
		match: e => e.code === 'KeyF' && !e.repeat,
		visual: () => context.getImageData(80, 45, 1, 1).data[0] > 220,
		audio: window.game.effectsOutput,
		peak: 0.01, windowMs: 500,
	});
});
await page.waitForFunction(() => window.trial.ready);
await page.keyboard.press('KeyF');
console.log(await page.evaluate(() => window.trial.result));
```

Use the game's renderer to sample an actual draw for WebGL, where a canvas read after presentation can be empty. For a simulated pad, create and dispatch a fresh custom event just before setting its state. Identify this as simulated input. Avoid paused clocks and screenshot loops during timing. A detector can slow the game itself, especially if it reads back a large image.

## Interpret each channel separately

The helper watches three idle animation frames and keeps sampling until the matching event. Trigger it within five seconds. A nonempty `reason` invalidates the trial, including a disconnected audio tap. To abandon one, call `window.trial.cancel()` in the page. Each trial releases its sampler and analyser. Close the disposable page to release the early input listeners.

The last idle reading runs in the input handler. Install the script before game code so it observes key, pointer, mouse, click and touch events before the game changes the scene. Other event types attach when armed. An “active at input” reading is ambiguous if a game handler ran first. Repeat with the probe installed first or use a timestamp from the game.

- **Observed.** `observedMs` measures from the browser event's timestamp to the first positive sample, including time spent in earlier input handlers. Report `previousMs` (last negative sample, initially zero), `maxGapMs` and sample count with it. A sampling gap larger than the difference you care about leaves the comparison unresolved. These times exclude physical input travel, display scanout and speaker latency.
- **Audio.** The analyser looks for an absolute sample at or above `peak` in its latest `audioWindowMs`. Short transients can fall between samples. A signal at a tap establishes activity there. Check the route through mute, gain and output and [listen in context](audio.md) before judging audibility or synchronization.
- **Missing evidence.** An already active cue, suspended audio context, hidden tab or window with no samples needs a new trial. “Not observed” means the detector saw no response in the samples taken within the window. Check the binding, detector, sampling cadence and game state before diagnosing a missed action.

Repeat at idle and under load. Include a control with the same sampling but no corresponding action, such as an unbound key, to expose unrelated activity. Keep missed and invalid attempts alongside the range of observed timings. Compare with the time the player actually has to respond. Reserve judgments of feel for real play.
