# Platform checks

## Interpret platform priorities

“Controller first, desktop second, touch if it fits” is a sufficient platform brief. A **primary** target drives layout, camera, pacing and bindings. Co-primary targets each get a first-class design. A **secondary** target needs the full journey using its own controls. A **fallback** can simplify the interface while keeping play viable. “If it fits” makes a target optional. Resolve tradeoffs in favor of the higher priority. Preserve required project support and surface a genuine conflict. Without an explicit ranking, follow the game's established priorities and keep all required targets playable.

| Target | What to design for |
| --- | --- |
| Console, couch, TV, gamepad | Read from across the room. Play from title to credits and back without reaching for a pointer or keyboard. |
| Desktop, PC, keyboard and mouse | Direct pointing, precise aiming, efficient keys, responsive windows and fullscreen. |
| Mobile, phone, tablet, touch | Thumb reach, simultaneous actions, readable play around fingers, and menus that fit small screens. |

Exercise the primary input on a fresh profile first. Include title, settings, setup, naming, the opening and any tutorial, play, pause, upgrades, results, retry, save and return as required by the [completeness audit](completeness.md) and the brief. Flag missing steps even if the remaining route works. Look for the first point that forces another device. Repeat the journey within the requested scope on each required input. Share game rules while adapting the interaction. For example, a map can snap between locations on a pad, respond to direct clicks on desktop and pan under a finger on mobile.

## Contextual control prompts

Show the actions that matter now without obscuring play. The same button might show “Ⓐ Select” in a list and “Ⓐ Equip” in an item panel. Place prompts near the interaction or in a consistent spot on screen. Distinguish a hold from a tap when it matters. On touch, the labeled control itself can serve as the prompt.

Change focus, open and close a panel, and move into and out of interaction range where applicable. Check that prompts change or disappear as actions become available or unavailable. Follow each displayed prompt and verify the result matches its label. Repeat after switching devices or remapping a control when supported.

## Couch and controller

- Inspect a TV-shaped view at couch scale, including 1280×720. Limit dense panels, put the objective and immediate threat where they read in motion, keep text clear of the edges and scroll focused rows into view. Check the smallest prompt and longest real label while the scene behind them moves.
- Give each screen obvious initial focus, predictable D-pad and stick movement, visible selection, consistent confirm, back and pause, and a way out. Restore focus after closing a panel. Provide controller text entry or selectable alternatives when required. Test the last item in a long list and the first action after returning.
- Map frequent chords to controls usable while steering and aiming. Tune dead zones, acceleration and repeat rates. Check a drifting stick, held confirm through a transition, trigger release, simultaneous movement and fire, and disconnect while playing. Reconnect without stale actions or switching player ownership.
- Offer fullscreen in the natural settings or play flow when supported. Test entry and exit. If a browser demands a separate gesture for audio or fullscreen, explain the gesture, keep play available and report any device needed.

## Desktop

- Make clickable choices behave as they look. Support direct selection, hover, scrolling, shortcuts and keyboard navigation as appropriate. Show the active bindings and provide a reliable cancel and pause path.
- Check pointer alignment after resize, zoom, letterboxing and fullscreen changes. Keep HUD overlays from stealing aim or clicks. Try multiple mouse buttons, dragging out of bounds, losing focus while firing and returning. Respect the game's aiming rules when changing input modes.

## Touch

- Compose for hands. Put movement and frequent actions within reach of opposite thumbs, away from critical play, safe areas and browser chrome. Prefer direct manipulation for boards and maps. Keep controls large and separated, including pause and confirm. Remove hover dependencies.
- Exercise actual multi-pointer paths, including move plus action, sliding off, cancellation and release in either order. Preserve intentional menu scrolling while preventing gestures from moving the page during play.
- Try a narrow phone and a short landscape viewport (e.g. 320×568 and 568×320), a typical phone and a tablet as relevant. Rotate mid-action. Check overlays with long content, the onscreen keyboard, changing viewport height and performance during the busiest scene. Respect a requested orientation.

## Mixed devices

Switch during a menu and during play. Change hints on meaningful input, ignoring idle drift and synthetic mouse events after touch. Preserve selection and clear stale holds on pause or focus loss. Keep touch overlays off the TV layout. For local multiplayer, test joining, simultaneous actions and reconnection per player.

## Optional simulated browser pad

Prefer the project's existing input harness. Otherwise load [gamepad.js](../scripts/gamepad.js) into an isolated test page before navigation. In Playwright, let `skillDir` be the absolute directory containing this skill's `SKILL.md`.

```js
await page.addInitScript({ path: skillDir + '/scripts/gamepad.js' });
await page.goto(gameUrl);
// Wait for the game to start polling, then sample each state across game ticks.
const tick = function () {
	return page.evaluate(() => new Promise(resolve => {
		requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
	}));
};
const pad = async function (buttons = [], axes = [0, 0, 0, 0]) {
	await page.evaluate(([buttons, axes]) => window.testPad.set(buttons, axes), [buttons, axes]);
	await tick();
};
await pad([0]); // South face button
await pad();    // Release before the next press
// Assert the expected screen before continuing.
await pad([7], [0.8, 0, 0, -1]); // Move right, aim up, hold right trigger
await page.evaluate(() => window.testPad.disconnect());
await tick();
// Verify the game paused or cleared held actions before reconnecting.
await pad();    // Reconnect at neutral
```

Each set replaces the full state. Standard button indices are digital. The four axes are left X/Y and right X/Y. Supply an optional third argument to `set` and the same index to `disconnect` for slots 0–3. Use the game's step function instead of animation frames for a paused test clock. Assert observed game state after each action. The helper simulates polling and connection events only. It cannot establish trusted browser activation, rumble, latency or physical comfort.
