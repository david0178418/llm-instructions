---
name: game-balance
description: Investigate difficulty, perceived unfairness, enemy counterplay, player agency, dominant tactics, progression, economies, risk versus reward and the playability or variety of procedurally generated content. Use for balance reviews, tuning experiments and prototypes testing a tradeoff, challenge or counterplay. Skip prototypes about movement feel or visuals alone.
---

# Game balance

Start with the decision a player faces. Identify the cue they can perceive, the actions available in time, the cost of each and what better play should earn. A tactic that wins only with hidden information or perfect timing needs a different diagnosis from a tactic with no effect.

Match the request. An analysis ends with evidence and recommendations. For a prototype, prove the central tension with the smallest playable comparison. When tuning is authorized, change the narrowest cause, replay the comparisons and check adjacent cases. Reserve material design decisions and acceptance of feel for the owner. A focused balance pass can stand alone.

Choose comparisons that fit the player fantasy, genre, audience, mechanics, platform and creative direction. Skip irrelevant checks. For example, in simultaneous turn resolution, compare information and legal orders at commitment. Reaction speed during playback may have no bearing on the outcome.

Preserve deliberate friction, commitment, scarcity and difficulty where they serve the design. Check every promised decision and outcome in scope, even when the means to achieve it are missing. If the brief promises a way to escape, look for a viable escape even in a game without a dodge button.

Treat design examples as options. An optional mechanic's absence alone is never a balance finding. Before proposing one, explain which player decision or outcome it would improve and what skill or constraint it might undermine.

When outcomes alone leave the cause unclear, [diagnose the rule](references/diagnosis.md). Check what the player knows at commitment, when chance resolves, how advantages compound and how often the player can respond.

## Choose the comparison

Trace the rules actually in effect from setup through resolution. Separate player input, AI policy, encounter composition and global modifiers. Verify the observed loadout, settings and starting state before changing a constant.

| Question | Try this | Measure |
| --- | --- | --- |
| Can skill turn a fight? | Compare standing still, a cheap repeated action and a timed response to a visible cue. Vary reaction delay and position. | Outcome, cost, margin for error, time from cue to commitment |
| Is an enemy unfair? | [Trace what the opponent knows](references/enemies.md) during exposure, concealment and a change of direction. Repeat with the same weapons and different crews. | Reaction, tracking error, time to reacquire, actual hits and cost of responding |
| Can the player answer a group? | [Compare staggered and overlapping attacks](references/enemies.md#can-the-player-answer-the-group) from the same opponents. Vary camera framing separately. | Usable warnings, viable responses to the combination, escape routes and damage during recovery |
| Does aim assistance preserve control? | Where intended, [compare deliberate targeting and near misses](references/diagnosis.md#who-chose-the-target) on each relevant input. | Intended hits, unwanted target changes and the payoff for precise aim |
| Where does difficulty jump? | Hold equipment and tactics fixed across neighboring tiers. Then use plausible gear for each tier. Isolate roster, pilot ability and damage modifiers. | Failure location, losses, duration, timeouts, worst maps |
| Are generated runs playable and varied? | [Sweep seeds](references/generation.md) across supported setups. Follow legal paths through gates and try the same tactic on different layouts. | Unreachable goals, stranded states, repeated decisions and changes of strategy |
| Is a choice worthwhile? | Compare the safest repeatable route, skipping the feature and using it well. Include a context where the apparent best choice should lose. | Opportunity cost, upside, bad outcomes and viable alternatives |
| Does a combination crowd out alternatives? | [Isolate the interaction](references/experiments.md#isolate-an-interaction) and try another use of the same budget. | Added benefit, setup cost, new tactics and remaining alternatives |
| Does the economy sustain meaningful choices? | [Trace each significant resource](references/experiments.md#trace-the-economy-over-time) through struggling and proficient play. | Income after costs, affordable alternatives, time to a useful purchase and unused surplus |
| Do random rewards stall progress? | [Follow reward sequences](references/experiments.md#follow-reward-sequences) across comparable runs. | Waits for useful rewards, windfalls and options during a drought |
| Can a transition renew a benefit indefinitely? | [Check the reset rule](references/diagnosis.md#can-a-benefit-be-renewed) while reboarding, swapping gear or forms, reopening a menu or repeatedly cancelling an action. | Protection uptime, cooldowns, resources, targeting resets, costs avoided and objective progress |
| Can a run recover? | Follow legal purchases, travel, failures and reloads into the next decision. Try the last affordable move. | Available work at arrival, debt, time to recover, irreversible losses and dead ends |

For example, a player can afford a trip and still arrive penniless with no available work. Replay from a fresh save through arrival. Check local jobs, sellable equipment, retry and return travel before calling it a dead end. An obscure but viable escape may call for clearer guidance.

## Run and interpret

1. Reproduce a representative case through ordinary controls. For comparisons across many situations, use the game's own simulation, seeded scenarios or recorded inputs. Follow [paired experiments](references/experiments.md) for setup, sampling and the optional [Bun comparison tool](scripts/compare.ts).
2. Show where the result changes direction. Keep struggling players, optimal play, exploits and different difficulty settings visible separately. Averages can hide a punishing opener, a single enemy combination or an unwinnable seed.
3. Replay the most consequential example in the running game. Check that collision, feedback, camera, control latency and displayed advice agree with the simulated opportunity. Identify any remaining hardware or human judgment needed.
4. Report the decision, finding, supporting conditions and counterexample. Give a reproducible route or seed, paired counts and costs, uncertainty, and the smallest intervention likely to help. Distinguish measured effects from predictions. When part of a wider review, return this evidence to that review without starting another panel.
