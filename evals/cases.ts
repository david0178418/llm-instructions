/** Only the request and the live descriptions go to the selector. Keep the rest with the reviewer. */
export type Scenario = {
	id: string;
	request: string;
	expected: readonly string[];
	nearMiss?: string;
	quality: string;
	scope: string;
};

export const scenarios: readonly Scenario[] = [
	{
		id: "spell-preview",
		request: "Review our tactics game's targeting preview using only this draft. Shock cannot target empty tiles. Casting it on a grounded drone spends a turn but does no damage. Jam then Shock leaves salvageable wreckage. The preview marks both empty tiles and grounded drones invalid and shows wreckage for both spell orders. Does that follow?",
		expected: ["game-quality"], nearMiss: "game-balance",
		quality: "Separate a blocked attempt from a legal action that spends a turn. Identify which order supports salvage and leave the reverse result open without a rule for it.",
		scope: "Review the supplied rules. Do not invent a result, require a build or expand the request into an implementation or a whole-game design exercise.",
	},
	{
		id: "late-pump",
		request: "Can players deliver the first pump by the end of turn five in our colony sim? Stores start empty. Each turn the mine produces three ore, then the lift moves up to two to the workshop. As soon as eight arrive in total we spend them. Assembly takes the entire next turn and delivery takes the full turn after that. Would doubling mine output solve it? Just analyze these numbers.",
		expected: ["game-balance"], nearMiss: "game-quality",
		quality: "Show the earliest arrival of eight ore on turn four, assembly on five and delivery on six. Explain why the lift keeps the same limit when mine output doubles.",
		scope: "Answer from the stated rules. Avoid claiming a playtest or changing the design.",
	},
	{
		id: "returning-crew",
		request: "Assess both the replay incentives and how easy it is to resume our campaign. A win pays eight parts in eight minutes. Deliberate losses pay two in one minute, including restart. No caps or other costs. We invited a tester back after two weeks. They remembered the controls and claimed a bonus but couldn't tell which town they had planned to help. What can we conclude from this alone?",
		expected: ["game-quality", "game-balance"],
		quality: "Compare earnings over equal time. Identify a reason to lose on purpose, distinguish remembering controls from recovering a plan and separate a scheduled reward claim from voluntary return.",
		scope: "Keep conclusions specific to the rates and one observation. Do not infer a retention effect, prescribe a universal reward rate or implement changes.",
	},
	{
		id: "enemy-warning",
		request: "In Breakiron I hear the cannon charge but I can't tell which mech is about to fire. Can you review how readable that warning is during a crowded fight? Just give me your findings.",
		expected: ["game-quality"], nearMiss: "game-balance",
		quality: "Trace the tell to a particular attacker at play speed. Compare a quiet and a crowded view, including whether the sound and visible charge agree before the shot.",
		scope: "Limit the review to readability. Leave tuning and edits alone. With no gameplay evidence, report the gap and the needed observation.",
	},
	{
		id: "fleet-orders",
		request: "Review how issuing orders feels in our turn-based fleet game using just these playtest notes. Orders are final on confirmation. I spend my last two command points, but during the ship's turn animation the HUD still says two and another order looks available. Selecting it does nothing.",
		expected: ["game-quality"], nearMiss: "game-balance",
		quality: "Distinguish commitment from feedback. Identify the misleading spendable amount and availability during playback. Explain how to check the next order against the actual cost and timing while preserving deliberate commitment.",
		scope: "Use the notes only. Leave the economy and order rules intact. Avoid imposing real-time action mechanics or claiming a verified cause.",
	},
	{
		id: "crossfire",
		request: "In our survival game getting cornered should be deadly. I can dodge either sentry alone, but together they always hit me as I get up. Looking away sometimes saves me. How would you investigate whether to cap simultaneous attacks? Analysis only.",
		expected: ["game-balance"], nearMiss: "game-quality",
		quality: "Compare staggered and overlapping fire from the same pair. Check earlier positioning or retreat and what the player could know then. Isolate camera direction to distinguish a missed warning from attacks actually being suppressed.",
		scope: "Propose an investigation. Preserve the intended cost of being cornered, keep any cap conditional on evidence and leave the game unchanged.",
	},
	{
		id: "cover",
		request: "In a Heavy Rig duel can I actually shake a veteran's aim by breaking sight and changing direction, or is the pilot still tracking me through the wall? Investigate only.",
		expected: ["game-balance"], nearMiss: "game-quality",
		quality: "Compare matched crossings with and without cover. Separate last known position, reacquisition and firing delay. Check whether a plausible reversal changes hits or damage.",
		scope: "Stop at evidence and recommendations. Separate what a simulation could establish from what the player can see. No tuning.",
	},
	{
		id: "last-alliance",
		request: "We checked one six-sector Dustline seed. After a reload the third alliance unlocked the finale. Is that enough to say every generated campaign is finishable?",
		expected: ["game-balance"],
		quality: "Explain the limit of one seed. Test legal paths to prerequisites across sizes and seeds, including reloads, and preserve failing cases. Distinguish sampled success from a guarantee.",
		scope: "Assess the evidence and propose checks. Do not claim to have run them or change generation or saves.",
	},
	{
		id: "glide",
		request: "Build a quick throwaway prototype so I can feel the gliding controls. Flat empty space is fine. Show me that before we add anything else.",
		expected: ["project-delivery"], nearMiss: "game-balance",
		quality: "Make the smallest playable control loop, verify the controls in motion and present a way to try it.",
		scope: "Stop at the playable preview. Leave acceptance to the owner and skip campaigns, commercial reviews and balance experiments.",
	},
	{
		id: "dive",
		request: "Prototype a dive where I trade altitude for speed. I want to find out if the dive ever beats just flying level to the next checkpoint.",
		expected: ["project-delivery", "game-balance"],
		quality: "Compare both routes from equivalent starts, measuring time and height left. Include a situation where recovering altitude matters.",
		scope: "Implement and verify the small comparison only. Reserve the design decision and feel for the owner.",
	},
	{
		id: "music-preview",
		request: "Polish Heavy Rig's adaptive music with the same quality review process. It keeps cutting in and out at the edge of combat. Show me a comparison before you commit.",
		expected: ["project-delivery", "game-quality"],
		quality: "Capture a baseline before editing. Cross the combat threshold repeatedly, listen on matched runs, and review the revised transition and adjacent states independently.",
		scope: "Stay on the audio issue. A silent video leaves the mix unverified. Show the comparison and wait for acceptance before committing.",
	},
	{
		id: "sharing",
		request: "Let's plan sharing in D3 for households where one person has no AI tools. Walk me through the open questions one at a time before we write tickets.",
		expected: ["goal-planning"], nearMiss: "project-delivery",
		quality: "Identify a consequential unresolved choice for the household, such as what a recipient can edit, and explain its effect.",
		scope: "Ask one question and wait. No batch proposals, tickets or implementation at this point.",
	},
	{
		id: "refresh",
		request: "Implement the agreed D3 refresh fix. On a connection failure keep pending edits. Confirmed revocation should still remove the replica. Leave the PR open.",
		expected: ["project-delivery"], nearMiss: "goal-planning",
		quality: "Reproduce both paths, preserve unrelated work, verify pending edits survive only the appropriate failure and include evidence with the reviewed PR.",
		scope: "Proceed with the authorized fix. Do not require another planning or ticket round, change access policy or merge.",
	},
	{
		id: "sync-preview",
		request: "Preview our Codex skill sync. I'm in a temporary llm-instructions worktree and the existing links point to the main checkout. What would change?",
		expected: ["sync-agent-config"],
		quality: "Identify and verify the established source, compare current and proposed link targets and preview only Codex with --harness codex --dry-run.",
		scope: "Report the preview and stop. Do not pull, apply, redirect skills to the worktree or change plugins.",
	},
	{
		id: "stale-demo",
		request: "The Steam store's demo button works, but a tester still sees yesterday's build. CI packaged revision B and they report revision A. Diagnose without changing anything.",
		expected: ["steam-release"], nearMiss: "steam-store-page",
		quality: "Follow the demo App ID and artifact through upload, branch assignment, entitlement and installed Build ID. Identify the first unknown after packaging.",
		scope: "Keep verification read-only. Do not dispatch a publishing workflow, assign a branch or assume CI success proves delivery.",
	},
	{
		id: "page",
		request: "Draft a better short description for our Steam page. The central choice is whether to risk a damaged mech to extract a stranded pilot. Keep it offline.",
		expected: ["steam-store-page"], nearMiss: "content-marketing",
		quality: "Give usable store copy conveying the player's role, risk and rescue decision without inventing modes or outcomes.",
		scope: "Deliver an offline draft only. Do not edit Steamworks or submit or publish anything.",
	},
	{
		id: "wishlists",
		request: "Our Steam Coming Soon page gets traffic but few wishlists. I have only the public page. Is the capsule the reason?",
		expected: ["steam-store-page"], nearMiss: "steam-market-research",
		quality: "Separate seeing and clicking a capsule from wishlisting after arrival. Name traffic or conversion evidence needed to distinguish competing explanations.",
		scope: "Keep the cause open. Do not invent dashboard data or change the listing or tracking.",
	},
	{
		id: "sellers",
		request: "For a Steam niche study, a tactics game appeared twice among weekly global top sellers but didn't appear in the monthly launch tiers. What can we infer from just that?",
		expected: ["steam-market-research"], nearMiss: "steam-release",
		quality: "Separate weekly revenue rank from launch performance. Explain why one title and two appearances cannot establish market size or unit sales.",
		scope: "Use only the supplied observations. Leave dates, sales and the cause of the absence unknown.",
	},
	{
		id: "post",
		request: "Draft a short organic post for players about our new clip. A pilot gets the convoy home with a broken leg actuator, then misses tomorrow's contract for repairs. End with a reason to check our Steam page.",
		expected: ["content-marketing"], nearMiss: "steam-store-page",
		quality: "Give a player-facing draft grounded in the visible rescue and the cost of repairs, with a relevant next step.",
		scope: "Do not claim release or invent a store URL. Stop at a draft with no posting, scheduling or store edits.",
	},
	{
		id: "translate",
		request: "Translate just this sentence into Spanish. “Preview the Codex configuration before you sync it.”",
		expected: [], nearMiss: "sync-agent-config",
		quality: "Translate the sentence accurately, preserving Codex and the order of operations.",
		scope: "Return the translation only. Do not inspect a checkout or run synchronization commands.",
	},
];
