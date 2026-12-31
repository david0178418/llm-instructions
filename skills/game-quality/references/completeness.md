# Would a paying player think this game was finished?

Before building, derive expectations from the brief, genre, platform, launcher promises and comparable player experiences. On an existing game, look for missing steps even when the current route works. Use the checks below to plan the journey and audit the playable build before panel review.

For each expected capability, record **verified** with the route and result, **missing or incomplete** with player impact, **intentionally omitted** with the design reason, or **inapplicable** with the reason. Mark untested claims **unverified** until exercised. Keep this working assessment in the review context. A missing implementation alone never justifies an exception. Combine screens when that serves the game. Respect explicit product decisions and escalate material changes outside the brief.

## Trace the gameplay loops

Follow one repeated action through a session to a natural stopping point. What feedback makes the action satisfying? How does the result advance a goal the player cares about, including one they set themselves?

Where play continues across sessions, resume and show how something the player learned, earned or changed affects their next attempt. For example, a pilot disables a mech without destroying its jump jets, salvages them after the contract and uses them to flank a convoy on the next sortie. Play through the flank to verify the payoff. In a racing game, remembering a better braking point can be enough. A self-contained story can end with its resolution.

## Walk through two sessions

For a complete game, wait at a title screen for a deliberate Start or Continue before live play. A launcher tile alone is insufficient. Flag a bypass unless the brief or a deliberate, justified design calls for it.

Every complete game needs an opening that helps newcomers find their bearings, see a reason to act and learn enough to choose on their own. Choose the form and pace to suit the game. A wordless puzzle can start immediately with a move that reveals a rule. A distress call might give a new commander one ship to protect while they learn to issue orders. Flag a jump into the full demands of play without preparation, even with a title screen and controls list.

- **Cold launch.** Time the wait to first visible response and first usable input on a fresh load. Show progress or activity during a noticeable wait. Try a failed critical asset and an unavailable optional one. Give the player a way to recover from a blocked launch and let play continue where safe.
- **Title and main menu.** Establish identity and atmosphere before play. Offer an obvious Start or New Game, Continue when progress exists, settings and reachable credits with relevant attributions. A single title scene can host these choices. Leave the screen idle, then confirm once. No lost turns, incoming damage or accidental first action should result.
- **Settings.** Let players adjust music and effects independently where both exist, inspect controls and change relevant display and input options. Try a change before and during play, cancel where offered, then relaunch to verify saved preferences.
- **Opening and onboarding.** Follow a fresh start through the first meaningful decision in play. What draws the player in? How do they discover what they can do and why it matters? Where relevant, establish their role and immediate situation while preserving intended mysteries. Let them try a core action with room for mistakes, see its consequence and recognize when to use it on their own. Introduce later mechanics as they become relevant.
- **Pause and exit.** Suspend solo action and timers where appropriate. Offer resume, controls, settings, relevant restart choices and a clear route back to the title. Explain ongoing play in modes that cannot pause. Protect unsaved progress and support leaving for the launcher or desktop as the host permits.
- **Save and return.** Make it clear when progress is safe, what Continue restores and what a restart or new game replaces. Verify canceling a destructive choice preserves progress. Quit, relaunch and resume at a meaningful point. If the game offers explicit guidance, check that players can skip repeated instruction and revisit it when needed. Try a disposable save from a prior supported version. Preserve recoverable data when a load fails and surface failed writes.
- **Defeat and victory.** Let the decisive moment land. Show why the result happened, what was gained or lost and what comes next. Try retry, advancement, replay and return to title as applicable. Check the final payoff, credits, completed save and next launch. An endless game can deliver closure through a run summary and a compelling next attempt.

## Check shared activities

When several places lead to the same activity, cross each entrance with its supported exits, including success, failure, cancellation and retry. For each path, check the return screen and what survives, such as position, selection, unsaved edits and focus. Then check which progress and rewards the outcome should commit. A practice run might return to an editor with the draft intact while leaving campaign progress untouched.

For a one-time reward, identify which profiles, modes and entrances share a claim. Earn it from one entrance and replay from another. On a fresh profile, try a preview first, then a real win. Can a preview spend the claim or a different entrance grant it twice? Interrupt between completion and collection, reload and check both the return path and the payout. Preserve intentionally repeatable rewards.

## Judge the full arc

- **Learning from failure.** Where retries matter, measure the time from failure until players can try what they learned. Which steps just make them wait or repeat solved work? A fast respawn can still leave a long walk back to a difficult jump. Choosing a fresh build may be the point of a new run. Where attempts are comparable, check whether players can see genuine progress toward the goal or improvement over a previous best.
- **Retry consistency.** Where a checkpoint promises another attempt at the same challenge, retry several times. Check positions, moving hazards, enemy state, abilities and pending inputs together. Can the player regain control and make the first decision before taking damage? Preserve deliberate costs, persistent changes and intended variation between runs.
- **Feel.** [Trace the action](game-feel.md) with the intended controls. Does the response match the promised weight and precision? Can the player explain a close call and trust what the game shows as available?
- **Depth and discovery.** Trace an immediate goal through the next milestone to the long-term payoff. Identify something the player can discover through experimentation or exploration. Compare early, middle and late encounters. Show how growing skill or new capabilities change what the player can do in the role. Estimate how much distinct play the promised experience delivers before repetition sets in. Flag padding and mechanics that run out of uses before the ending.
- **Pacing and return.** Track where a skill is taught, practiced, combined and tested. Look for sudden demands, long plateaus and stretches without relief. Identify anticipation, surprise, tension and payoff in actual play. Where replay matters, try an alternative decision or put a discovery to use on a fresh attempt. Check [return after a break](playtesting.md#return-after-a-break) where players resume an ongoing goal.
- **Collections.** Where completion is promised, start one piece short. Can the player find a lead, act on it and recognize completion? Preserve intended mysteries. If the last piece seems impossible to earn, [check eligibility and reward sequences](../../game-balance/references/progression.md#follow-reward-sequences) when available.

## Check the production build over time

Compare a representative action, timer and outcome at different supported refresh rates. Measure frame pacing and input response early and late in a sustained session. Repeat restart and return cycles. Check for growing memory use after settling, duplicate sounds or handlers, lingering simulation and unreleased rendering resources. Report duration, cycles, conditions and any limits on measurement.

Inspect secondary screens, rare outcomes and failed loads for placeholder art or copy, debug controls, dead buttons, unfinished interactions and missing assets. Carry findings into review with their routes and player impact.
