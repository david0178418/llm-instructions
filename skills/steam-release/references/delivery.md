# Trace the build to the player

## Check the candidate

- Trace the workflow from trigger to artifact and any follow-on job. Check event filters, environment gates, skipped steps, artifact retention, commit identity and edition. A successful run may have stopped at packaging. Inspect what a retry would publish.
- Extract the actual artifacts into clean directories and preserve executable bits. Test the packaged entry point with a disposable profile away from the source tree. Check missing or placeholder assets, native libraries, case-sensitive paths and first-run behavior. Confirm the installed launch option points at the same executable relative to the depot root.
- Treat a [demo](https://partner.steamgames.com/doc/store/application/demos) as a separate app. Verify its association, content limits, App ID, depots, packages, branches, save paths, cloud and controller settings independently. Check deliberate sharing explicitly. Stop if the upload would overwrite the wrong edition.

## Inspect SteamPipe and delivery

1. Inspect the generated VDF and referenced depot files. Resolve content roots, local and depot paths, inclusion rules, recursion and exclusions. Keep output and credentials outside uploaded content. Check for unintended branch assignment. Prefer the project's preview path. Valve's [SteamPipe guide](https://partner.steamgames.com/doc/sdk/uploading) describes how a preview generates a manifest and logs. Inspect actual mapped files before an authorized upload.
2. Verify the returned Build ID under the intended app. Check which depot manifests changed and whether the build contains all required platforms. Trace [depot](https://partner.steamgames.com/doc/store/application/depots) OS, architecture, language, DLC and package membership. Compare developer access with an ordinary entitled account where possible. A developer install can hide a missing customer entitlement.
3. Check the actual [branch assignment](https://partner.steamgames.com/doc/store/application/branches). SteamPipe can assign a beta via `SetLive`. Use Steamworks App Admin for an authorized default promotion. Verify the saved assignment again. Confirm any separately required app configuration publication. For a released app a default promotion can reach existing customers.
4. In Steam confirm the correct library, edition, selected beta and completed download. Inspect installed Build ID in client properties or the relevant `steamapps/appmanifest_<appid>.acf` locally. Compare the installed depot manifests with the intended OS selection. For a stale install, preserve logs first, then distinguish wrong branch, incomplete update, entitlement and launch-path issues. Avoid deleting saves, clearing caches or reinstalling as a first diagnostic.
5. Exercise the affected route after launching from Steam. Include an upgrade with existing saves as well as a clean profile if persistence changed. Before any rollback check whether the older build can safely read newly written data and whether the rollback is authorized.

## Compare selected files locally

Use a clean extracted package from the same platform and edition with the same expected layout as the install. Supply the skill directory, two roots and one or more paths relative to both roots. Choose the actual executable, application bundle, input adapter or missing asset. For a Linux desktop package the command might look like this.

```sh
bun "$skillDir/scripts/compare-install.ts" "$packageRoot" "$installedRoot" game resources/app.asar
```

The script reads regular files, compares SHA-256 and reports execute bits on Unix. Exit 0 means the selected bytes and execute bits match, 1 indicates differences or missing files, and 2 indicates invalid input or a read error. Compare final signed or wrapped artifacts where applicable. Investigate expected packaging changes before diagnosing a stale build. Matching selected files leaves other content, Steam configuration and account access unverified.
