# Paired gameplay experiments

## Establish a baseline

- Name the hypothesis and a result that would contradict it. Pick the main outcome before inspecting results. Add a cost or failure measure, such as repairs after a win. Set a common time limit and count timeouts separately. Preserve losses, stalls and failed starts in the evidence.
- Check when the game clears the outcome. To measure who lands the first hit, stop at first impact or record the event as it happens. A fixed five-second replay can enter the next exchange and clear the hit flag, making the faster tactic look worse.
- Prefer existing scenario builders and game rules. Use disposable profiles. Record build, map, seed, difficulty, equipment, starting resources, policy, input cadence and time step. Recreate clean state for each run. Replay an identical case twice to detect nondeterminism and leaked state.
- Compare one difference at a time. For a strategy question use the same build with two input policies. For a patch use the same policy across both builds. Start from the same snapshot or verify initial state equivalence. When generation itself changes, pair by the original setup and report which generated differences are intended. Random streams can diverge after different actions even with identical seeds.
- Model what a player could observe. Specify reaction delay, aiming error and limits on simultaneous actions. Separately label any idealized controller used to explore the ceiling. A mirror matchup may need swapped sides to expose spawn advantage.
- Include representative early, typical and late cases plus suspected boundaries. Enumerate small rosters or travel graphs when practical. For larger spaces preselect a varied sample, justify coverage and reserve fresh cases for confirmation. Keep deliberately difficult examples separate from representative samples. Repeated frames or retries on one map do not supply independent maps.

## Isolate an interaction

When two effects could work together, compare matched starts with neither, each alone and both. Hold tactics steady and compare the benefit of adding the first effect with and without the second. Then try a tactic the combination enables. Check how players can assemble it in ordinary play and compare another use of the same time, slots or resources. A large payoff can reward discovery. Look for situations where choosing differently still pays.

## Trace the economy over time

For each significant resource in scope, identify what the player wants to use it for, how they earn it and what consumes it. Include compulsory costs, losses and conversions. From comparable starts, follow struggling and proficient play through early, middle and late milestones. Carry balances forward and record what the player can afford at each decision.

Compare spending now with saving or buying something else. Follow each choice into play. What becomes possible and what did the player give up? Measure the time or repeated tasks needed to afford the next useful option. For example, two pilots each earn 100 credits for a contract. Light repairs leave one with 90 and heavy damage leaves the other with 10. Check whether the struggling pilot can change tactics or take other work before concluding they must grind.

Look for purchases that crowd out every alternative, shortages that force repetition and resources that outlive their last useful purpose. Establish the effect on play. A stockpile may be a sensible reserve for a difficult trip. Obsolete parts that keep displacing useful rewards can stall progress.

## Follow reward sequences

When rewards vary by chance, define what counts as useful for the player's goal and how long to observe each run. Keep rewards in order. Alongside the average payout, report typical and longest waits in time or eligible opportunities, how many runs yielded nothing useful and how much rare windfalls contributed. Report unfinished waits separately as lower bounds.

Replay a dry spell and a windfall. Could the unlucky player still progress or change plans? Did the windfall open a new choice or make later choices irrelevant?

## Compare exports

Use a short game-specific adapter to run the real simulation and emit two JSON Lines files outside the repo. One file represents each policy or build. Each line records a single boolean or finite numeric outcome. Use stable scenario labels for fixed conditions, strings for seeds and consistent units in metric names. Encode deterministic cases with a case ID as the seed. Include a failure flag when an outcome such as completion time is undefined. Compare conditional metrics separately on an explicitly labeled common subset and disclose exclusions.

To catch cases skipped by both builds, write `sample.jsonl` from the experiment plan before running either build. List each expected scenario, metric and seed once, without a value. For example, one seed with two outcomes needs two rows.

```jsonl
{"scenario":"tier-8/standard","seed":"27","metric":"extracted"}
{"scenario":"tier-8/standard","seed":"27","metric":"squad losses"}
```

For that seed the adapter might emit these observations.

```jsonl
{"scenario":"tier-8/standard","seed":"27","metric":"extracted","value":true}
{"scenario":"tier-8/standard","seed":"27","metric":"squad losses","value":1}
```

With the skill directory in `skillDir`, compare the two exports. Run again with baseline repeat data to check reproducibility.

```sh
bun "$skillDir/scripts/compare.ts" "$work/baseline.jsonl" "$work/candidate.jsonl" \
  --expect "$work/sample.jsonl" --details
```

Both flags are optional. The tool matches by scenario, metric and seed regardless of row order. It rejects empty, duplicate, non-finite, mixed-type and unmatched data. `--expect` also rejects missing or extra cases against the plan, including whole groups. Without it, reconcile both exports against the plan yourself. A zero exit means a valid comparison. Inspect results for changes.

`--details` lists every seed that switched in each boolean direction. For numbers it reports the 10th, 50th and 90th percentiles of paired changes (candidate minus baseline), linearly interpolated at zero-based positions `(count - 1) × percentile / 100`. It shows the three largest increases and decreases when available, with seeds and both values for replay.

Record consequential thresholds as booleans too. A small increase in repair costs can strand a pilot even if it falls outside the three largest increases. A `stranded` flag lets you find every seed where that outcome changed.

## Read the result

- For booleans report the count of true outcomes over total and both directions of change. True may mean a failure such as being stranded. Ten new wins can hide nine new losses. Replay reversals before recommending a trade. For numbers inspect paired changes, their spread and the seeds at both ends. A positive cost change can be bad.
- A paired sample describes those conditions. If estimating beyond it, define the population and sampling assumptions. For independent sampled maps, resample whole paired maps together using established statistical tooling. For correlated encounters, keep whole campaigns together. Avoid population estimates from selected examples or a single scripted strategy.
- For tuning, rerun the original case, neighboring tiers, alternative tactics and held-out cases. Confirm unrelated modes still behave as intended. If results depend on one setup, narrow the conclusion and give the owner a short playtest that could resolve it.
