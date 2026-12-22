---
name: steam-release
description: Prepare, verify or troubleshoot Steam distribution and runtime behavior. Use for SteamPipe, CI packages, depots, demo versus full game, branches, installed builds, Steam Input and Steam Deck failures. Keep store copy and market research separate.
---

# Steam release and diagnostics

Identify the requested endpoint first. A packaging check, upload, beta assignment, promotion to default, publication of app settings and first public release have different effects. Work through the authorized stage. For diagnosis, use read-only evidence and local reproductions. Confirm the exact app, edition, revision and destination before any external change. Inspect workflow triggers, defaults and downstream actions before dispatching a build or pushing a change that could publish.

## Find the first disagreement

Trace the shortest path from the reported symptom to primary evidence. Compare the failing and working cases using one row per edition, OS and branch. Keep expected and observed values separate. Leave unverified fields open.

| Stage | Evidence |
| --- | --- |
| Source and CI | Commit, workflow run and attempt, edition flags, artifact name, build and smoke results |
| SteamPipe | App ID, mapped depot IDs and paths, preview manifest, upload result and Build ID |
| Delivery | Branch assignment, package entitlement, published OS and launch settings, account type |
| Client | Selected branch, installed Build ID, depot manifests, OS and runtime, files actually launched |
| Play | Reproduction steps, first failed input or transition, local logs, physical device and recovery |

- Missing download, stale version or launch failure? Use [build and delivery checks](references/delivery.md). For suspected drift, compare selected files in the extracted package and Steam installation with [compare-install.ts](scripts/compare-install.ts).
- Works outside Steam, intermittently at startup, or only with one device? Use [runtime and controller diagnosis](references/runtime.md). First establish whether both tests exercised the same code and configuration.
- For a requested release, read the current project runbook and Valve's [release process](https://partner.steamgames.com/doc/store/releasing). Verify review status and the applicable checklist in the intended app. Use the project's existing release automation when it matches the approved stage.

Keep authentication in the configured client or secret store. Exclude passwords, Steam Guard codes, login files, tokens and account identifiers from shared output. If a write times out, read the actual build or branch state before retrying. Stop on an ambiguous target, unexpected public impact or a changed candidate.

Report the last confirmed stage for each edition, evidence of the first mismatch, what changed and the next unverified step. For a promotion record the previous and replacement Build IDs, branch, install check and remaining rollout risks. Say which checks used the actual Steam client and hardware.
