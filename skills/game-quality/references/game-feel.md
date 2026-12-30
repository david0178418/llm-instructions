# Does the action match what the player meant to do?

Choose one action. What should feel effortless and what should take practice? A heavy rig can acknowledge steering immediately while its hull takes time to turn. In a turn-based game, follow selection, preview, confirmation, cost and resolution. Can the player tell when an order becomes binding and [what remains available](presentation.md#direct-the-interface-environment-and-camera)? Skip real-time checks when timing plays no part.

Play at normal speed on the intended device first. Trace the input, when the rules allow it, what the game accepts, the first perceptible response, the outcome and the return of control. Use [response measurements](response.md) for suspected lag and [frame inspection](presentation.md#inspect-transitions-including-the-ones-nobody-scripted) to explain a discrepancy. A queued command can be acknowledged promptly and still execute at the wrong moment.

## When a press seems lost or fires too late

- Try a tap, a hold and repeated presses just before, at and after the relevant transition. Compare a fresh press with one carried through interruption, death or restart. For a single-use action, verify that one press can be spent only once and an expired command stays expired.
- A jump pressed just **before landing** might benefit from input buffering until the first legal moment. A jump just **after leaving a ledge** might benefit from a short grace period (coyote time). Test each separately and together at speed. Can the player still change their mind? Check that jumping from solid ground consumes the grace opportunity and that a late press well into the fall still fails when intended.
- For an air dash that refills on landing, spend the last charge and compare landing with brushing an adjacent wall. Try the next dash immediately. Does the readiness cue agree with the first instant the move works?

## When movement feels imprecise

Compare acceleration, precise stops, turns and abrupt reversals at travel speed. For jumps, separate takeoff, rise, time near the apex, descent and landing. If tap and hold give different heights, check for a delay while the game waits to distinguish them. Release on either side of the apex. Try a low ceiling and a high ledge. A faster descent can preserve height while shortening reach. Recheck the [widest gap and smallest landing](levels.md#walk-the-route-with-what-the-player-has) with the actual run-up.

## When contact looks wrong

- Compare a direct hit, a graze and a clear miss from the play camera. Then inspect the damaging shape and the area that can take damage (hurtbox) where visible in debug tools. Check moving poses. If empty corners count as hits, consider trimming the hurtbox there. Check that a shot through the exposed torso still registers when the player is vulnerable.
- Follow windup, active contact and recovery. Where cancellation is allowed, try it before and after a hit and a miss. Check when the old attack stops dealing damage, what costs remain and when the next action starts. Respect moves designed to leave the player committed.
- Where a dodge grants immunity, compare the visible pose with the first and last protected moments. Cross a lingering attack in both directions. Can the player tell why it did or did not hit as protection ended? For repeatable advantages, [check the cost of chaining moves](../../game-balance/references/diagnosis.md#can-a-benefit-be-renewed) when available.

## When assistance changes the result

Compare the intended success with a nearby case that should still fail. If collecting earned loot requires tedious backtracking, consider a small pickup radius. Sprint past a pile, then pass behind a wall and below an unvisited ledge. Does the player collect each earned reward once while the detour remains worthwhile?

Respect the aiming rules for each device and mode. Where aim assistance is intended, compare a near miss with a deliberate shot between targets, alongside cover and beyond range. Check which target was chosen and whether the tracer and impact agree. Switch devices and verify manual aim stays manual where promised.

For more examples, see [Celeste & Forgiveness](https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html) and [Jessica Daniels' illustrated techniques](https://x.com/Jessica74087045/status/2137682677822079089). Tune any forgiveness against the decisions and execution this game asks players to master.
