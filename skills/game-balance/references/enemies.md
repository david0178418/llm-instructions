# Can the player change the outcome against this opponent?

Start with a specific claim, such as “the gunner never misses after I dodge.” Establish what the enemy is meant to sense, how it attacks and what the player should be able to do about it. A missile that homes after launch and a cannon tracking the target before firing need different comparisons.

## Reconstruct the exchange

Use [paired experiments](experiments.md#establish-a-baseline). Keep the encounter, equipment, crew, starting range and difficulty fixed. Mark when the enemy first has information, selects a target, commits to an action and resolves it. Alongside that timeline, mark when the player gets a usable cue and the latest point a feasible response still works. Include movement startup and projectile travel. A long windup can leave no useful warning if the target only becomes clear at the end.

| Suspect | Vary one thing | Look for |
| --- | --- | --- |
| Perception | Repeat a crossing with and without cover. Behind cover, try continuing straight and reversing. Account for exposed parts, sound, scouts and sensors. | Does aim or pursuit follow information the enemy could actually have? Distinguish a prediction from reacting to a hidden turn. |
| Memory | Reappear in the same place or elsewhere after short and long breaks in contact. Try a target switch on the same bearing. | Last known position, search, forgetting and time to reacquire. Check whether an indirect attack also primes an unrelated direct weapon. |
| Reaction | Approach a ready opponent from concealment. Repeat while it reloads or finishes another action. | Time from detection to first response and first shot. Separate the decision delay from cooldown, turning and weapon startup. |
| Tracking | Compare steady crossing in both directions with a reversal after aim settles. Vary range. | Turning limits, lead, correction across a burst and how quickly aim recovers. Measure impacts and damage alongside aim error. |
| Pursuit | Lead one opponent and then a group through a choke point. Skirt the edge of attack range. | Blocked routes, crowding, rapid target or state changes, repeated free attacks and whether either side can disengage. |

Use observations available in the current build for an evaluation. When enemy knowledge is hidden, state what the behavior suggests and which explanations remain open.

## Calculate the escape margin

When evasion depends on leaving a danger area, identify the first usable warning, the first damaging instant and what counts as contact. Subtract plausible reaction and movement startup from the available time. Measure how far the player can move clear in the time left, accounting for the actual collision shapes. For a moving or lingering attack, check the whole damaging interval.

Suppose a stationary blast hits if the player's center is at most 4 m from the origin. A player starting 3 m away needs **more than** 1 m of outward travel. Running directly away at 5 m/s for 200 ms puts the player exactly on the edge, still in danger. Another 20 ms gives 0.1 m of clearance. Try just before, at and after contact using the game's simulation steps.

David Norman's [attack diagram](https://davidnorman.dev/game-one-pagers/combat/) illustrates the timing calculation. Check how acceleration, obstacles and facing change the result in play. A possible escape on paper still needs a perceptible cue and a feasible response on the intended controls.

## Can the player answer the group?

Establish what should keep the player safe. In a survival game, the last viable decision might be whether to enter a room. Trace back to what the player could know then before concluding that being cornered is unfair.

1. **Separate timing from numbers.** Compare the same opponents, positions, attacks and difficulty with staggered and overlapping threats where possible. Mark each usable warning, commitment, impact and recovery. Include lingering hazards. If timing cannot be isolated, report what else varied.
2. **Find a response to the combination.** A roll might evade either strike alone yet leave the player trapped by the other. Try earlier positioning, interruption or retreat as the rules allow. Measure safe openings, damage during recovery and the cost of escape. Check whether enemies waiting to attack still block every route.
3. **Vary the view separately.** Where the camera can hide threats, repeat with an attacker visible, partly visible and offscreen. When can the player identify the direction and act from sound, an edge cue or the world itself? Compare looking away before and after commitment. Can turning the camera repeatedly suppress attacks, or does an unseen attacker fire without the warning the game promises?

If overlap removes intended choices, consider spacing attacks, improving directional cues or limiting concurrent attacks. With shared attack slots, check which attacks can coincide, whether waiting enemies reposition credibly and whether interruption or death releases a slot. Watch for a stalled group, a predictable queue or an immediate replacement attack that erases the opening. Recheck the intended pressure at other difficulties.

Michael Dawe's [Beyond the Kung-Fu Circle](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter28_Beyond_the_Kung-Fu_Circle_A_Flexible_System_for_Managing_NPC_Attacks.pdf) illustrates why attack strength and position can matter as much as attacker count.

## Find the source of the advantage

Compare no response, a fixed routine and a cue-driven response at plausible delays. Count attempts, hits per shot, damage per exposure, time exposed and what the player gave up to evade. Keep cases with no shots visible. A flanker who forces the gunner to hold fire has achieved something even if accuracy on the remaining shots is high.

Repeat across pilot ranks with identical weapons, then vary the encounter roster or global modifiers separately. A stronger crew might notice sooner, track better or recover faster. More guns covering every escape route can remove counterplay even when each shooter is fair in isolation.

Replay the strongest counterexample through ordinary controls. If moving behind cover works in simulation but the player cannot tell when contact breaks, investigate feedback. If an observable reversal never changes the outcome, isolate tracking, spread and projectile behavior before suggesting a damage change. Preserve deliberate asymmetry and judge it against the choices the game promises.
