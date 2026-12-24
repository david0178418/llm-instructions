# Make the game feel like one production

## Direct the art before producing the batch

Use the [defining playable sequence](player-fantasy.md) as the reference for the cast, settings, title, menus, HUD, rewards, ending and launcher art. Establish silhouette, palette, materials, lighting, perspective, line or brush treatment and scale. Carry a motif through the experience. A story about restoring a forest's voices could add a new instrument and a newly animated animal to the title scene after each rescue.

For **high-pigment color**, use confident, rich local colors, colored shadows and distinct light and dark shapes. Give the player, danger, rewards and scenery separate color roles. Reserve the brightest accents for what matters now. Let the background recede by controlling contrast, detail and saturation. A moonlit forest can have deep ultramarine shadows and a warm pink hero without every leaf glowing. Check a quiet scene and the busiest encounter at play size. Preserve deliberate muted or painterly direction.

When producing related assets, reuse one short brief. Specify what stays fixed (reference, proportions, costume, palette, view, lighting, intended size), what changes (action and beat), and what the renderer supplies (shadows, particles, text). Check a sample in the game before commissioning variants. For sprite sheets, specify cell order, facing, clear gutters and complete silhouettes. Inspect actual crops, transparency, pivots, style drift, stray pixels and edge bleed against light and dark scenes.

## Direct the interface, environment and camera

- Frame what the player is responsible for. An admiral needs to see distant formations react to orders. A captain needs to read a turn developing, a shield taking fire and the guns coming to bear. Check the sequence from issuing an order through seeing and hearing its effect, including what the player must decide next.
- Compare the title, pause, settings and results beside gameplay. Carry distinctive type, lettering, materials, icons and panel shapes through them. Replace generic dashboard styling where it breaks the fiction. Show selection, confirmation, denial and cancellation clearly. Watch menu animation and screen transitions for lost focus, delayed input or an obscured result.
- Stand still, then move through the same space. Use ambient movement such as weather, distant traffic, machinery or changing light to suggest life beyond the player. Let surfaces and nearby objects react to play. Keep incidental motion subordinate to actionable cues and preserve intentional stillness.
- Follow a fast reversal, an approach to a boundary and an important reveal. Tune tracking, damping, look-ahead and framing so players can anticipate danger and judge speed and scale. Check impact, camera shake, cuts and the handoff back to control for lost targets or disorientation. For fixed views, check sightlines and framing at the edges.

## Inspect transitions, including the ones nobody scripted

- Read the action at normal speed first. Follow anticipation, contact, follow-through, recovery and interruption. Add distinct in-betweens and secondary motion where the body pops between stills. For a heavy machine, show drive, torso and weapon inertia separately. For a flyer, show banking, climbing, braking and reversing. Match responsiveness to the fantasy.
- Cross movement and action states. Start a cast on the ground, jump while aiming up, sweep across vertical, reverse and land mid-cast. Inspect both directions, near-vertical angles, and losing power or taking a hit mid-action. An airborne pose needs its own balance and legs. For a large reversal, a deliberate break, turn and reacquisition can read better than sweeping through everything behind the player.
- Track feet, grips, muzzles, trails and target contact frame by frame. Keep damage, collision, sound and the visible active window together. A fading beam should stop dealing damage when it visibly breaks. Check enemies, bosses, companions, background motion, victory and defeat with the same care. Let an important reaction play before despawning or covering it with results.
- Make force and cost legible. Compare the same move normally and overcharged. Use a clear windup, a brief hit stop or recoil where appropriate, then release. Vary edge softness, transparency, texture, speed and decay so energy reads differently from solid matter. Keep the danger area and the next actionable cue visible through overlapping effects.

## Watch and listen to the integrated build

Listen while idle, exploring and interacting outside combat. Give locations a distinct ambient soundscape. Match contact sounds to material and weight, vary frequent repetitions and confirm consequential actions such as purchases or puzzle changes by ear.

Give the score a recognizable theme with development across menus, play, escalation, resolution and return. Use related but distinguishable cues for navigation, denial, warnings, impacts, damage, power changes and rewards. Listen through a loop boundary, transition, pause, loss, retry and a dense sequence of simultaneous attacks. Check repetition, abrupt cuts, clipping, buried cues, first-gesture audio unlock and saved volume settings. A silent capture leaves the mix unverified.

Replay the same inputs with matching camera, seed, timing and viewport before and after repairs. Review a clip in real time with sound and in slow motion. Check frame pacing on the live build separately from any fixed-step capture. A smooth simulation can still show two alternating poses.

For paired replays, the [comparison helpers](comparison.md) capture numbered PNGs, show synchronized playback, and check a preserved region for pixel changes.

For a suspicious transition in a local recording, run [motion-sheet.sh](../scripts/motion-sheet.sh) with Bash and FFmpeg from the skill directory. The optional crop uses source pixels. Choose a fresh output path outside the repository.

```bash
work=$(mktemp -d)
./scripts/motion-sheet.sh "$clip" 149 "$work/full.png"
./scripts/motion-sheet.sh "$clip" 149 "$work/detail.png" 480:360:100:160
```

Read left to right, top to bottom. Each sheet contains twelve consecutive decoded frames starting at the given zero-based frame. Check adjacent windows across the boundary. If FFmpeg is absent or the capture dropped frames, inspect sequential renders using the project's own capture tools.
