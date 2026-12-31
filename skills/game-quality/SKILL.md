---
name: game-quality
description: Build, polish or review games to a commercial indie standard, including Steam or Xbox quality targets. Use for complete games, focused quality passes, matched gameplay previews and checking game design for conflicting rules. Evaluate player fantasy, game feel, gameplay loops, onboarding and return, level design, navigation, enemy readability, mastery, presentation, adaptive audio or controls. Keep rough prototypes, isolated fixes and store listings separate.
---

# Game quality

**Does playing the game feel like the experience the player came for? Does becoming better at it make that experience more satisfying?** A contradiction is unfinished design work even in a polished, technically sound build. Steam and Xbox describe the finish expected. Packaging, certification, publishing and sales predictions are separate matters.

## Match the request

Choose the scope first. Read only the guidance that applies. An evaluation ends with findings, evidence and gaps. Only implement or repair when authorized.

- **Complete game.** Aim for a game someone would pay for and want to play again. Use the [completeness audit](references/completeness.md) when planning and again before review. Follow the journey from cold launch through learning, mastery, failure, recovery and payoff. Consider every design area below and apply the checks relevant to this game. Run the [three-reviewer cycle](references/review.md).
- **Focused quality pass.** For commercial polish or “the same quality pass on these changes,” run the [same review cycle](references/review.md) on the named work and its interactions. Reproduce reported failures, check adjacent states and split the three assignments by relevant risks. Cover only affected areas in the verdict.
- **Targeted evaluation.** For a specific question, use the relevant checks below and the [verdict criteria](references/review.md#report-the-verdict). Trace the moment in the existing build when in scope. For a brief or notes alone, state what follows from the supplied rules. Explain the player impact and identify missing evidence. Reserve the panel for a requested quality pass.
- **Before/after preview.** Follow [matched gameplay previews](references/comparison.md). Capture the baseline **before editing**, including when a preview accompanies a wider change. Preserve what the owner wants to keep and honor approval before commit when requested. For a preview alone, stay with the selected scene and stop after showing the comparison.

## Settle the relevant pillars

Read the request, owner decisions, project instructions and existing game. Consider all pillars for a complete game and the affected ones for focused work. Include owner priorities, audience, player fantasy, defining actions and decisions, what should feel effortless, challenge and mastery, progression and payoff, art and sound direction, [platform priorities](references/platforms.md#interpret-platform-priorities) and controls.

**If a pillar in scope is ambiguous, ask the owner one focused question and wait.** Explain what the choice changes. Resolve missing or conflicting direction one question at a time before designing, building or judging affected work, including during review. Continue independent authorized work. Silence and genre conventions cannot settle a decision.

Honor settled choices and explicit delegation. State choices made on the owner's behalf. Resolve routine details consistently with the pillars. Preserve art direction and existing saves. When intent is clear, a mismatch is a finding and a missing observation is an evidence gap.

In Games Playground, check the catalog and game entry against what ships. Follow redirects to the source and verify the repository before editing. Respect launcher conventions, browser builds, game-local assets, saves and production previews.

## Choose the checks that answer the question

Judge each check against the player fantasy, genre, audience, mechanics, platform and creative direction. Skip irrelevant checks. Preserve deliberate friction, commitment and difficulty where they serve the intended experience. Treat design techniques in these guides as options. An optional mechanic's absence alone is never a finding. Before proposing one, identify the moment it would improve and what the player might lose. Still check every promise in scope, even if the game lacks the feature that would fulfill it.

- **Player experience.** Describe the [player fantasy](references/player-fantasy.md) in the first person. Prove it early through a playable sequence on the primary controls. Compare two choices at normal speed with sound where applicable. During implementation, repair a weak core before expanding. For familiar problems, check related owner projects for techniques that fit this game's identity, handling and challenge.
- **System design.** When several rules govern a decision, [trace their dependencies and interactions](references/systems.md). Check whether the promised outcome follows from the design, including before a build exists.
- **Game feel.** [Trace a defining action](references/game-feel.md) from intent to feedback and the next decision. Where timing, precision or assistance matters, compare a close success, a near miss and a clear mistake.
- **Journey and opening.** [Trace the gameplay loops](references/completeness.md#trace-the-gameplay-loops) from repeated action to session goal and later payoff. Every complete game needs a deliberate introduction. Check [launch and onboarding](references/completeness.md#walk-through-two-sessions), including a deliberate Start or Continue and the newcomer's first informed choice. Play itself can teach.
- **Levels and encounters.** [Walk the routes](references/levels.md) with the abilities available on arrival. Check wayfinding, traversal, pacing and recovery from wrong turns. Can players [read the opposition](references/mastery.md#can-players-read-the-opposition) and use the space to change an encounter?
- **Decisions and mastery.** Check [what better play earns](references/mastery.md) and whether effective tactics sustain the fantasy. For a tedious rule or a reward masking repetition, [isolate its contribution](references/mastery.md#what-would-disappear-without-this-rule). Use [mechanics](references/mechanics.md) to explore missing choices, interacting rules, new abilities or temporary shifts in power.
- **Balance.** For complete games involving skill, strategy, resource tradeoffs or progression, run the [mastery comparisons](references/mastery.md#make-controlled-comparisons) during development and again on the final candidate, even without a known problem. For focused work, check affected difficulty spikes, dominant strategies and progression traps. Where an economy shapes play, trace how earning and spending affect later choices. Use `game-balance` when available for enemy fairness, procedural generation, economy audits, experiment design and sampling. Carry results into review.
- **Art, motion and sound.** Use [presentation](references/presentation.md) to check visual identity, color, mood, feedback and timing in play. Establish a playable benchmark against any supplied visual reference before expanding the cast or environment. For suspicious transitions, the guide includes a motion sheet helper. [Listen in play](references/audio.md), including changes in the mix as the action shifts.
- **Controls and layout.** Follow [platform checks](references/platforms.md), including the optional simulated browser gamepad. In menus and play, pair contextual button glyphs or keycaps with short action labels. Verify prompts against current focus, device and bindings.
- **Learning and return.** Use [playtesting](references/playtesting.md) to observe unaided choices, recovery and improvement. Where return matters, check what brings players back and how they find their bearings after time away. Keep human responses separate from agent observations.

## Finish a full or focused quality pass

Play the integrated build and challenge the design. When implementing, repair and replay until the reviewers agree on the current build and no worthwhile in-scope improvements remain. Report [separate verdicts](references/review.md#report-the-verdict), omissions, changes, routes, inputs, panel findings and limits. Show representative gameplay, including motion where relevant. Distinguish simulation, observed play, physical hardware and the owner's judgment of feel.
