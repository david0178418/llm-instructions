# Isolate runtime and input failures

Start with one reported failure and one known working case. Keep the controller, profile, app build, selected branch, launch method and input sequence fixed except for the factor under test. Record changes between attempts. For intermittent issues repeat cold starts and count failures under each condition.

## Separate packaging, client and game behavior

- Compare a direct launch of the packaged executable with Steam launch when supported. Inspect working directory, launch arguments, native libraries, overlay, focus and whether Steam restarted the executable. Record actual native Linux or compatibility runtime before comparing machines.
- For demo versus full game, compare app-specific defaults, selected layout, per-user overrides, native adapter availability and saved input preferences. Restore any settings changed during an authorized experiment.
- On Deck distinguish Gaming Mode from Desktop Mode, built-in controls from an external pad, and the first controller from additional slots. Use Valve's [Steam Input guidance](https://partner.steamgames.com/doc/features/steam_controller/getting_started_for_devs) and [hardware review criteria](https://partner.steamgames.com/doc/steamdeck/compat). Keep certification claims separate from functional smoke checks.

## Follow a single press

1. Determine how input reaches the game. A native Steam Input action set, virtual gamepad, keyboard mapping and browser Gamepad API can expose different signals. Check for simultaneous paths causing duplicate presses or prompt flicker.
2. Compare waiting until the menu is idle with pressing the same button during startup. Repeat with the controller already connected and with a later connection. Test focus loss, overlay, hotplug, resume and scene transitions. Check that the player can continue after a device disappears during a loading screen.
3. Locate the earliest missing signal. When instrumentation is authorized, timestamp window focus, adapter initialization, controller enumeration, active action set, first raw state, first logical action and screen acceptance with a common clock. Record transitions and anonymous slot numbers. Avoid logging typed input or account data. Inspect failed and successful traces side by side.
4. If early presses work, check one-time detection, user activation, polling after initialization, inactive action sets and stale device handles. If raw input arrives, inspect bindings, menu focus, debounce and held-button suppression. Change one cause at a time. Treat unrelated warnings as hypotheses until they track failures.
5. Retest the original failing route and previously working route on the same candidate. Exercise title, menus, gameplay, pause, reconnect, saved settings and quit as relevant. A simulated controller can isolate game logic. Physical discovery, Steam remapping, latency and device behavior require the actual setup.
