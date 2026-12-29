# Do generated runs remain playable and offer different decisions?

Identify what generation is meant to vary and what must always hold. A shuffled campaign may promise a route to the finale from every start while allowing a risky choice to end a run. Separate invalid worlds, difficult starts, legitimate losses and untested possibilities.

## Reproduce the world

Record the build and generator version, original seed, mode, size, difficulty, content set and relevant choices. Regenerate from a clean start, then resume a disposable save partway through. Compare layouts, encounters, rewards and the **next** random event after the same inputs. If a prior save or shared seed must still work, check the promised behavior across supported builds before changing generation. Preserve existing saves and clarify unsettled compatibility with the owner.

Check whether unrelated work draws from the same random sequence. For example, could firing before a reinforcement wave change the pilots it brings? Where independence matters, consider separate streams for layout, encounters, loot and decoration. During a comparison, record the resulting state even with matching seeds. Changed draw order can give one tactic an easier fight.

## Search for impossible states

1. Choose supported configurations and representative seeds using the [sampling guidance](experiments.md#establish-a-baseline). Include boundary sizes, rare combinations and known failures separately. Run the game's generator. Track rejection, repair, fallback, retry limits and generation timeouts as well as the delivered result.
2. Check the actual spawn, traversable space, required encounters and routes to goals. Follow legal actions with state such as location, inventory, consumed keys, flags, resources and opened shortcuts. Keep incompatible branches separate. Check what remains reachable after an irreversible move, a spent resource or a reload.
3. Preserve a successful sequence or the first blocking state. A path through connected rooms can fail with real collision, timing or costs. Replay consequential cases in play. A failed policy or an exhausted search budget leaves feasibility unresolved unless the available evidence rules out every legal route.

For example, a campaign requires alliances in several sectors. Each alliance needs a hunt and a survey **in the same sector**. A map with enough hunts and surveys overall may still fail. Check which jobs the board can actually offer, complete them in order, reload and verify that the final objective opens.

## Measure variety in play

Group runs by decisions that matter to the player, such as viable openings, useful detours, encounter order, scarce resources or viable builds. Compare how often the same pattern recurs, including long streaks. Try the same cheap strategy on different maps, then adapt to what each map reveals. Which layouts reward a change of plan? Cosmetic differences may serve atmosphere even when tactical variety is low.

Report counts over the planned starts, including failures and unresolved cases. Separate retries within one seed from independent starts. For [paired exports](experiments.md#compare-exports), keep each original seed and configuration and record flags such as `generation timed out` and `fallback used`. Report route costs only where measured. Replay suspect seeds, then confirm with fresh ones. A clean sample says how the sampled cases behaved.
