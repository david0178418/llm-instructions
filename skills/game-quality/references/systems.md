# Do the rules support the same player decision?

Start with a question someone can answer from the rules. Can the player repair this rig and still deploy tomorrow? Follow only the systems that can change the answer. A short trace in the working context usually suffices.

## Follow a decision across systems

1. Start from the brief, current rules or observed play. Identify what the player sees, what they can choose and when the choice takes effect. Distinguish confirmed behavior, proposed rules and unknowns. Flag disagreements between sources.
2. Group rules by the decision or state they control. For each shared value, identify which system owns it, which others read it, the units and when it changes. Check both ends of the connection. Does the preview show the same cost the game charges? Keep failure and recovery with the action.
3. Trace an ordinary choice through its consequences to the next decision. Change one input near a boundary and follow it through every affected rule in scope. Find the first point where a promise fails or the evidence runs out.

For example, a workshop restores up to 20 hull points per campaign day. The calendar records when the work finishes. Deployment requires a free rig. Starting today, restoring 20 points takes one day and 21 takes two. Even the smaller job might miss tomorrow's launch if orders resolve before repairs. Check the order of events before recommending a faster workshop. For longer chains, use the [progression checks](../../game-balance/references/progression.md) when available.

## Choose a view that answers the question

| What needs explaining? | Useful view |
| --- | --- |
| What can happen next? | A flowchart with conditions, cancellation and recovery. Carry the entry point through [shared activities](completeness.md#check-shared-activities). |
| What does the player notice? | A storyboard of inputs and visible or audible responses. Mark the first opportunity to act unaided. |
| Can the player get there in time? | A route map or branching timeline. Align common landmarks and show segment cost, elapsed time and abilities on arrival. |
| Where does a resource run short? | A network with rates on transfers, capacity at each store and conversion yields at each step. |
| Which actions work on which targets? | A matrix of resulting states. Keep order and exceptions visible. |

## Check ordered interactions

Put actions on rows and targets or existing states in columns. For the pairs that matter, record what changes, including costs and remaining actions. Separate a forbidden attempt, a legal action with no effect on the target and an undecided rule. A heal on a healthy ally might be blocked or might consume the healer's turn. Check the targeting cue against the actual result.

Try applying the same effect twice and reversing the order where both orders are legal. Compare stored effects, ownership, duration and future legal choices before grouping similar outcomes. Two frozen doors can look identical while only one can be opened after thawing. Keep any exception traceable to its original pair.

## Check a design explanation

For a requested diagram or one-pager, name the reader and decision. Put conditions and units next to the marks they explain. Ask whether a reader could predict both the ordinary outcome and the boundary case without narration. Where an independent reading is available, record the first unsupported step. Distinguish a missing label, an unresolved rule and a rule that makes the goal impossible. Identify what to verify in play and label a self-review as such.

David Norman's [Game design on one page](https://davidnorman.dev/game-one-pagers/) illustrates these techniques.
