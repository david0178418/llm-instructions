---
name: game-balance
description: Investigate difficulty, player agency, perceived unfairness, dominant tactics, progression, economies and risk versus reward. Use for balance questions, playable prototypes, tuning experiments or targeted follow-up to a game quality review.
---

# Game balance

Start with the decision a player faces. Identify the cue they can perceive, the actions available in time, the cost of each and what better play should earn. A tactic that wins only with hidden information or perfect timing needs a different diagnosis from a tactic with no effect.

Match the request. An analysis ends with evidence and recommendations. For a prototype, prove the central tension with the smallest playable comparison. When tuning is authorized, change the narrowest cause, replay the comparisons and check adjacent cases. Reserve material design decisions and acceptance of feel for the owner. A focused balance pass can stand alone.

## Diagnose the rule

Choose comparisons that fit the player fantasy, genre, audience and existing systems. Before proposing a mechanic, explain which decision or outcome it would improve for the player. The absence of an optional mechanic alone is never a balance finding.

When results alone leave a balance question open, trace the moment the player commits and the next chance to respond. Use the relevant properties to choose a comparison.

| Property | What to investigate |
| --- | --- |
| Randomness | When does chance resolve relative to commitment? Can the player adapt to a draw before choosing, hedge against a later roll or recover from a bad result? |
| Information | What does each side know at commitment? Distinguish hidden information from an unreadable or late cue. Where useful, compare ordinary play with a clearly labeled simulation that reveals hidden state. |
| Feedback loops | Does an early lead buy the means to extend it? Follow a small advantage and a small setback through later decisions under comparable play. Look for compounding gains, catch-up opportunities and their limits. |
| Pace | Does the rule hasten the ending, stall progress or leave players waiting? Compare time to the next meaningful response and time to resolution. |
| Decision density and agency | How often must the player choose, and which choices actually change the result or cost? Compare routine and adaptive responses at the same opportunities. Count repeated inputs separately. |

For example, two encounters can have identical win rates. In one, a random target is marked before the player commits a shield. In the other, the target is chosen afterward. Check whether the player can protect a priority target and what a wrong guess costs. Verify when the target is chosen separately from when it is revealed.

These questions adapt the [Game Mechanic Compendium's design properties](https://compendium.tallmove.com/about) by James West Jr. ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Test the effects in the game at hand.

## Choose the comparison

Trace the rules actually in effect from setup through resolution. Separate player input, AI policy, encounter composition and global modifiers. Verify the observed loadout, settings and starting state before changing a constant.

| Question | Try this | Measure |
| --- | --- | --- |
| Can skill turn a fight? | Compare standing still, a cheap repeated action and a timed response to a visible cue. Vary reaction delay and position. | Outcome, cost, margin for error, time from cue to commitment |
| Where does difficulty jump? | Hold equipment and tactics fixed across neighboring tiers. Then use plausible gear for each tier. Isolate roster, pilot ability and damage modifiers. | Failure location, losses, duration, timeouts, worst maps |
| Is a choice worthwhile? | Compare the safest repeatable route, skipping the feature and using it well. Include a context where the apparent best choice should lose. | Opportunity cost, upside, bad outcomes and viable alternatives |
| Does a combination crowd out alternatives? | [Isolate the interaction](references/experiments.md#isolate-an-interaction) and try another use of the same budget. | Added benefit, setup cost, new tactics and remaining alternatives |
| Does the economy sustain meaningful choices? | [Trace each significant resource](references/experiments.md#trace-the-economy-over-time) through struggling and proficient play. | Income after costs, affordable alternatives, time to a useful purchase and unused surplus |
| Do random rewards stall progress? | [Follow reward sequences](references/experiments.md#follow-reward-sequences) across comparable runs. | Waits for useful rewards, windfalls and options during a drought |
| Can a transition renew a benefit indefinitely? | Compare ordinary play with repeatedly exiting and reboarding, swapping gear or forms, reopening a menu or cancelling and restarting an action over the same interval. | Protection uptime, cooldowns, resources, targeting resets, costs avoided and objective progress |
| Can a run recover? | Follow legal purchases, travel, failures and reloads into the next decision. Try the last affordable move. | Available work at arrival, debt, time to recover, irreversible losses and dead ends |

For example, a player can afford a trip and still arrive penniless with no available work. Replay from a fresh save through arrival. Check local jobs, sellable equipment, retry and return travel before calling it a dead end. An obscure but viable escape may call for clearer guidance.

## Run and interpret

1. Reproduce a representative case through ordinary controls. For comparisons across many situations, use the game's own simulation, seeded scenarios or recorded inputs. Follow [paired experiments](references/experiments.md) for setup, sampling and the optional [Bun comparison tool](scripts/compare.ts).
2. Show where the result changes direction. Keep struggling players, optimal play, exploits and different difficulty settings visible separately. Averages can hide a punishing opener, a single enemy combination or an unwinnable seed.
3. Replay the most consequential example in the running game. Check that collision, feedback, camera, control latency and displayed advice agree with the simulated opportunity. Identify any remaining hardware or human judgment needed.
4. Report the decision, finding, supporting conditions and counterexample. Give a reproducible route or seed, paired counts and costs, uncertainty, and the smallest intervention likely to help. Distinguish measured effects from predictions. When part of a wider review, return this evidence to that review without starting another panel.
