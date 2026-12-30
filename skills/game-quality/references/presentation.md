# Make the game feel like one production

## Direct the art before producing the batch

Use the [defining playable sequence](player-fantasy.md) as the reference for the cast, settings, title, menus, HUD, rewards, ending and launcher art. Establish silhouette, palette, materials, lighting, perspective, line or brush treatment and scale. Carry a motif through the experience. A story about restoring a forest's voices could add a new instrument and a newly animated animal to the title scene after each rescue.

Translate a visual reference into observable qualities of the original work. What gives it its scale, age or energy? Compare proportions, shape language, surface detail, wear, lighting, color, movement and effects. Play one representative sequence from the usual camera before producing variants. A weathered machine can still feel like a toy if it glides across the ground or fires a weightless streak.

Give the player, danger, rewards and scenery distinct visual roles. A muted scene might reserve a bright accent for danger. A vivid scene might separate subjects with light and dark shapes. Check both a quiet moment and the busiest encounter at play size.

For rigged 3D humanoids, consider the [OpenGame Game Character Database](https://github.com/opengamehq/game-character-database). Look for characters that fit the game's art direction. Check the [current license](https://github.com/opengamehq/game-character-database/blob/main/LICENSE.md) for how you plan to distribute the game and its source files. Before adopting a character, check its silhouette and animation quality at play size and compare geometry and texture costs with the target hardware's budget. Optimize the model and keep only the animations the game uses.

For machinery, inspect the silhouette and major forms with surface decoration hidden where practical. Can you tell what it does, how parts attach and move, where an operator fits if needed and how a tool or weapon is supplied? Watch the joints and clearances through the full action. For [3D props and moving assemblies](mechanical-assets.md), check depth, pivots and clearance on the exported model.

Give wear a physical cause when it suits the art direction. Polish sliding surfaces, chip paint around service latches and collect grime in sheltered recesses. Keep only detail that reads at play size.

When producing related assets, reuse one short brief. Specify what stays fixed (reference, proportions, costume, palette, view, lighting, intended size), what changes (action and beat), and what the renderer supplies (shadows, particles, text). Check a sample in the game before commissioning variants. For sprite sheets, specify cell order, facing, clear gutters and complete silhouettes. Inspect actual crops, transparency, pivots, style drift, stray pixels and edge bleed against light and dark scenes.

## Direct the interface, environment and camera

- Frame what the player is responsible for. An admiral needs to see distant formations react to orders. A captain needs to read a turn developing, a shield taking fire and the guns coming to bear. Check the sequence from issuing an order through seeing and hearing its effect, including what the player must decide next.
- Compare the title, pause, settings and results beside gameplay. Carry distinctive type, lettering, materials, icons and panel shapes through them. Replace generic dashboard styling where it breaks the fiction. Show selection, confirmation, denial and cancellation clearly. Watch menu animation and screen transitions for lost focus, delayed input or an obscured result.
- Stand still, then move through the same space. Use ambient movement such as weather, distant traffic, machinery or changing light to suggest life beyond the player. Let surfaces and nearby objects react to play. Keep incidental motion subordinate to actionable cues and preserve intentional stillness.
- Follow a fast reversal, an approach to a boundary and an important reveal. Tune tracking, damping and framing so players can judge speed and scale. At top speed, compare the distance left when a hazard becomes recognizable with the distance needed to react and brake, turn or jump. If using look-ahead, try a small correction and a full reversal with a pursuer behind. For fixed views, check sightlines at the edges. Check shake, cuts and the handoff back to control for lost targets or disorientation.
- Where the interface promises a current resource count, update the usable amount and action availability together as soon as it changes. Preserve deliberate uncertainty, such as ammunition known only after inspection. A trailing strip can show recent damage while the main bar shows health left. Try a burst followed by healing, a lethal hit and spending the last charge. Can players distinguish what just changed from what remains available?

## Inspect transitions, including the ones nobody scripted

- Read the action at normal speed first. Follow anticipation, contact, follow-through, recovery and interruption. Add distinct in-betweens and secondary motion where the body pops between stills. For a heavy machine, show drive, torso and weapon inertia separately. For a flyer, show banking, climbing, braking and reversing. Match responsiveness to the fantasy.
- Cross movement and action states. Start a cast on the ground, jump while aiming up, sweep across vertical, reverse and land mid-cast. Inspect both directions, near-vertical angles, and losing power or taking a hit mid-action. An airborne pose needs its own balance and legs. For a large reversal, a deliberate break, turn and reacquisition can read better than sweeping through everything behind the player.
- Track feet, grips, muzzles, trails and target contact frame by frame. Keep damage, collision, sound and the visible active window together. A fading beam should stop dealing damage when it visibly breaks. Check enemies, bosses, companions, background motion, victory and defeat with the same care. Let an important reaction play before despawning or covering it with results.
- Make force and cost legible. Compare a miss, a normal hit and an overcharged one. Where hit stop adds weight, check that the hold begins on contact, agrees with the [impact sound](audio.md#follow-a-cue-through-the-mix) and releases into recoil or knockback. Try a burst and simultaneous hits. Watch for stacked pauses that swallow inputs. Keep the danger area and next warning visible through overlapping effects.

### Check weight and contact

For grounded motion, follow a supporting foot relative to the surface as the body shifts weight, pushes off and lands. Check starts, stops, strafes, reversals, turns in place and movement against an obstacle. Match the stride to actual travel after collisions. Compare how bodies of different mass and construction carry momentum while responding to input.

When sliding is hard to judge, measure displacement of the visible contact point relative to the surface during support. Follow the toe once the heel lifts. Separate unintended drift or loss of support from a deliberate skid or airborne phase.

### Trace an effect from source to consequence

Compare effects against the same art direction as the objects producing them. Follow a shot from the moving muzzle through recoil, flight, visible surface impact and decay. Vary edge softness, transparency, texture, speed and decay so energy reads differently from solid matter. Check that different weapon families read distinctly in motion and that smoke, debris or light leave the target and next decision readable. Replay while turning or firing at close range to expose detached trails, hidden impacts and obstructions.

## Watch and listen to the integrated build

[Listen to the mix](audio.md) across quiet scenes, peak action and transitions. Check that cues agree with the visible action and that the score follows play. A silent capture leaves the mix unverified.

Replay the same inputs with matching camera, seed, timing and viewport before and after repairs. Review a clip in real time with sound and in slow motion. Check frame pacing on the live build separately from any fixed-step capture. A smooth simulation can still show two alternating poses.

For paired replays, the [comparison helpers](comparison.md) capture numbered PNGs, show synchronized playback, and check a preserved region for pixel changes.

For a suspicious transition in a local recording, run [motion-sheet.sh](../scripts/motion-sheet.sh) with Bash and FFmpeg from the skill directory. The optional crop uses source pixels. Choose a fresh output path outside the repository.

```bash
work=$(mktemp -d)
./scripts/motion-sheet.sh "$clip" 149 "$work/full.png"
./scripts/motion-sheet.sh "$clip" 149 "$work/detail.png" 480:360:100:160
```

Read left to right, top to bottom. Each sheet contains twelve consecutive decoded frames starting at the given zero-based frame. Check adjacent windows across the boundary. If FFmpeg is absent or the capture dropped frames, inspect sequential renders using the project's own capture tools.
