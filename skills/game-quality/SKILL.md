---
name: game-quality
description: Build, finish, polish or evaluate a game to a commercial indie standard. Use for complete games, Steam or Xbox quality targets, playtesting the opening, gameplay loops, player fantasy and mastery, matched gameplay previews and focused follow-ups asking for the same quality review. Keep rough prototypes, isolated fixes and store listings separate.
---

# Game quality

**Does playing the game feel like the experience the player came for? Does becoming better at it make that experience more satisfying?** Use both questions to guide design and review. A contradiction is unfinished design work even in a polished, technically sound build.

Aim for a game someone could reasonably pay for and want to play again. Carry the work as far as you can judge and demonstrate. Steam and Xbox Marketplace describe the finish expected. Packaging, certification, publishing and sales predictions are separate matters.

## Establish scope and clarify the pillars before proceeding

Read the request, owner decisions, project instructions and existing game first. For a full game, check all pillars. For focused work, check every pillar involved in the requested change and its interactions. Include any pillars named by the owner, the intended audience and player fantasy, defining actions and decisions, what should feel effortless, challenge and mastery, progression and payoff, art and sound direction, and platform and control priorities.

Use settled answers without asking again. Honor explicit delegation within its bounds and state the choices made. Resolve routine implementation details consistently with the pillars.

**If any pillar is ambiguous, ask the owner one focused question and wait for the answer before proceeding.** This includes missing direction, conflicting requirements and multiple plausible interpretations. Explain what the choice changes. Resolve remaining ambiguities one at a time before designing, building or judging the game. Never treat silence, a genre convention or a recommendation as a decision.

Apply the same rule to ambiguity discovered later, including in review. Pause affected work and continue only independent authorized work. When the intent is clear, a mismatch in the build is a finding and a missing observation is an evidence gap.

## Respect the request

- Preserve specific requests, art direction and existing saves. Apply the priorities below within the requested scope.
- Treat suggested mechanics and design patterns as optional unless the brief requires them. Judge their fit against the player fantasy, genre, audience and existing systems. Before recommending an addition, identify the moment in play it would improve and how. The absence of an optional mechanic alone is never a finding.
- For a complete game, own the journey from cold launch through learning, mastery, failure, recovery and payoff. Where the game invites a return, check what draws the player back. For “same quality pass on these changes,” apply the whole review cycle to the named work and its interactions. For an evaluation, return evidence and findings only. Keep a request to try a rough idea small.
- For a [before/after preview](references/comparison.md), capture the baseline before editing. Keep a preview-only request focused on the selected scene. Honor a requested approval before commit and preserve any parts the owner wants to keep.
- In Games Playground, check the current catalog and game entry. Locate the actual source behind any redirect and verify the intended repository before editing. Respect the browser build, game-local assets and saves, launcher conventions and production preview. Check what the launcher promises against what ships.

## Design priorities

### 1. Deliver the player fantasy

Use [player fantasy](references/player-fantasy.md) to describe the defining experience in the first person, from individual actions to the larger journey where relevant. Identify what the player controls, what resists them and how the world responds. Let this guide mechanics, physics, controls, camera, animation, interface, audio, pacing and progression.

### 2. Prove the appeal before expanding

When planning a complete game, [trace the gameplay loops](references/completeness.md#trace-the-gameplay-loops). What makes the core action worth repeating? How does it serve a session goal? What carries over into the next attempt or session? Verify the connections in play.

Early in development, make a representative sequence playable through the primary controls. Compare two choices from the same situation. Replay at normal speed with sound where applicable. Check distinctiveness, satisfaction, understandable consequences and the desire to try again. During implementation, repair a weak core before expanding content. For an evaluation, examine the equivalent sequence in the existing game.

When a familiar problem arises, check available related owner projects for a proven technique. Compare the constraints that made it work there. Adapt it only if it preserves this game's identity, handling and intended challenge.

When a rule seems redundant or tedious, [compare play with and without it](references/mastery.md#what-would-disappear-without-this-rule). Try the same comparison when a reward might mask a dull activity. If play feels repetitive because a meaningful choice is missing, [explore alternative mechanics](references/mechanics.md). The same guide can help assess how rules interact, what a new ability reveals or when a temporary shift in power pays off.

### 3. Ease new players into the game

**Every complete game needs a deliberate introduction.** Choose its form and pace to suit the genre, audience and player fantasy. Help players find their bearings, see a reason to act and learn enough to make a meaningful choice on their own. Story, guided practice and discovery through play can serve that purpose in any combination.

The first moments of play can be the entire introduction, even when the action starts immediately. A wordless puzzle might invite a move that reveals a rule. A distress call might give a new commander one ship to protect while they learn to issue orders. Treat a jump into the full demands of play without preparation as a finding, even if the game has a title screen and a controls list.

### 4. Reward understanding and mastery

Use [mastery](references/mastery.md) to decide what should come naturally and what rewards practice. Show what the player can perceive, do in time and earn through better play. Check whether the most effective play still delivers the fantasy. Build variety around new decisions and give the journey a satisfying conclusion.

### 5. Balance power, challenge and choice

For complete games that depend on skill, strategy, resource tradeoffs or progression, run the [mastery comparisons](references/mastery.md#make-controlled-comparisons) during development and again on the final candidate, even if nothing appears broken. For focused work, investigate affected difficulty spikes, dominant strategies, progression traps or disputed tuning within scope. Where an economy shapes play, trace how earning and spending affect later choices. Use `game-balance` for economy audits, experiment design and sampling when available. Carry the results into review.

### 6. Make presentation and interaction coherent

Carry a single identity through menus, world, characters, animation, HUD, music and sound. Choose color and contrast to serve the intended mood and make priorities clear. When the owner gives a visual reference, establish a benchmark and check it in play before expanding the cast or environment. Use [presentation](references/presentation.md) for art and audio briefs, animation checks and the motion sheet helper.

### 7. Deliver a complete, dependable game

For complete games, design a title screen and wait for a deliberate Start or Continue before live play. A launcher tile alone does not satisfy this. Treat bypassing the title screen as a finding unless the brief or a deliberate, justified design calls for it. The opening still needs to ease new players in.

Use the [completeness audit](references/completeness.md) when planning a full game and again before reviewing the build. Check for missing capabilities across two sessions, game feel, depth, pacing and technical finish. Apply only relevant checks to focused work. Summarize material omissions, exceptions and unverified claims alongside the verdict.

#### Interpret platform shorthand

“Controller first, desktop second, touch if it fits” is a sufficient platform brief. A **primary** target drives layout, camera, pacing and bindings. Co-primary targets each get a first-class design. A **secondary** target needs the full journey using its own controls. A **fallback** can simplify the interface while keeping play viable. “If it fits” makes it optional. Resolve tradeoffs in favor of the higher priority. Preserve required project support and surface a genuine conflict. Without an explicit ranking, follow the game's established priorities and keep all required targets playable.

| Target | What to design for |
| --- | --- |
| Console, couch, TV, gamepad | Read from across the room. Play from title to credits and back without reaching for a pointer or keyboard. |
| Desktop, PC, keyboard and mouse | Direct pointing, precise aiming, efficient keys, responsive windows and fullscreen. |
| Mobile, phone, tablet, touch | Thumb reach, simultaneous actions, readable play around fingers, and menus that fit small screens. |

In menus and during play, show contextual on-screen prompts for key actions. Pair each button glyph or keycap with a short action label. For example, the same button might show “Ⓐ Select” in a list and “Ⓐ Equip” in an item panel. Keep prompts in sync with the current selection, input device and actual bindings.

For input, layout and platform verification, use the applicable sections of [platforms](references/platforms.md), including the optional browser gamepad helper.

### 8. Challenge the experience through play and independent review

Use [playtesting](references/playtesting.md) to observe the first attempt, learning and return. Play the integrated build. Try to break the design with a cheap tactic, a missed cue, a device switch or an interrupted reward. Run the [three-reviewer cycle](references/review.md) for commercial-quality work and requested repeat passes. When implementing, repair, replay and repeat until the reviewers agree on the current build and you can identify no further worthwhile in-scope improvement.

Report the [separate verdicts](references/review.md#report-the-verdict), what changed, routes and inputs exercised, panel findings and limits. Provide representative gameplay evidence, including motion when relevant. Distinguish simulation, agent observation, human playtesting, hardware checks and the owner's judgment of feel.
