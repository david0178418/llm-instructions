---
name: sync-agent-config
description: Preview, deploy, or check personal global instructions and custom skills from the llm-instructions repository for Claude Code, Codex, and Grok. Use when the user asks to sync this repository's configuration on a machine.
---

# Sync agent config

## Choose the source checkout

Use the checkout the user specifies for this operation. Otherwise locate the established long-lived checkout on the target machine using `git worktree list --porcelain` and existing skill link targets such as `<skills-dir>/sync-agent-config`. Verify the repository and branch. For first setup, use the clone intended to stay in place. If the source remains ambiguous, ask before pulling or deploying.

Verify the source checkout in the dry run and compare each skill link's current and proposed targets. Applying from another checkout can redirect every managed skill even at the same commit. The worktree warning is advisory. Deploy from a temporary worktree only when the user explicitly selects it for deployment. Explain that removing it will break those links.

Before changing directories, resolve relative `--config-dir`, `--skills-dir` and environment path overrides against their intended base, normally the original working directory. Keep those absolute destinations throughout preview, apply and check.

## Run from the selected root

Report the source path and use its `apply.sh` throughout. See `README.md` for paths, conflict recovery and exit codes. Leave instruction wording and marketplace plugins untouched.

Preserve the user's harness selection and path overrides. Repeat `--harness` for each named harness (for example, `./apply.sh --harness codex --dry-run`). Otherwise let the script detect configured harnesses.

For requested remote updates, inspect Git status and run `git pull --ff-only` on a clean checkout. Stop on local changes or divergent history. Local previews and checks use the checkout as it stands. Deployment excludes commits and pushes.

Use `--force` only when the user explicitly authorizes overwriting existing instruction files or discarding local instruction edits. It backs up and replaces regular instruction files only. Other conflicts remain protected. Include it in the preview before applying.

- For a preview, run `./apply.sh --dry-run`, adding `--diff` when content differences are requested. Report the plan and stop without applying.
- For a check, run `./apply.sh --check`. Exit `1` means pending changes or skipped instructions. Checking alone does not authorize deployment.
- For authorized deployment, preview with `--dry-run` first. Report a conflict or error (exit `2`) and stop. Resolve unexpected relinking by checking the source and destinations before writing. Run `./apply.sh` when the plan matches the request, then `./apply.sh --check`.

An empty shared instruction source skips instruction files, addenda and the Grok instruction-compatibility setting while allowing custom skills to sync. Report that skip and leave the source untouched. The final check can remain at exit `1` solely because instructions were skipped. Report when no harnesses are detected and nothing is deployed.

Do not bypass conflicts with manual copies, symlinks, config edits or state edits. On an interrupted application, report the error and printed recovery-backup location because partial writes are possible.
