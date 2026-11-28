---
id: "C008-PLAN-ROLLOUT"
artifact: plan/rollout
change: "CHG-008"
phase: 20-plan
status: draft
---
# CHG-008 — Rollout and rollback

The spike ships nothing: no file under `src/`, `plugins/`, `scripts/` or in `package.json` changes (C008-NFR-401), no
user and no host configuration of a user sees it, and the npm package and the plugin are built as before. Rollout here is
how the spike's files enter `main` and the public repository, and rollback is how to take them out again. Every spike
file lies in `spikes/c008/`, `.github/workflows/c008-spike.yml` or, for the go/no-go record,
`.sdd/008-rust-switch-assessment/go-no-go.md` (C008-ADR-001), so every back-out works by path.

## Migration steps

There is no data or configuration to migrate. The files arrive in this order:

1. **Local commits on `main`, one or more per task.** Each commit follows the commit rule of `10-strategy.md` §1 rule 6
   (task commits start with the task ID; CLI state and archive commits start with "CHG-008:") and adds files by path
   (rules 6 and 7). Records are copied from the measurement worktree or a runner artifact into
   `spikes/c008/records/` and committed by the task that ran them. From C008-T-001 on.
2. **First push of `main`, for the dry run** (C008-T-011, C008-M-04). P-01 approves the push; the request lists every
   commit it publishes, those of other changes included (C008-RISK-013). From then on the workflow file is on the
   default branch of the public repository, dormant until dispatched by hand (`workflow_dispatch` only, C008-ADR-006
   item 1). The dry run's artifacts stay on GitHub and in the ignored `spikes/c008/out/dry-run/`, never in `records/`.
3. **Second push of `main`, with commit C, for the measured run** (C008-T-027, C008-M-08), approved the same way. The
   artifacts of that run are the source of the runner records and of the downloaded security probes (C008-T-030).
4. **Records, report and go/no-go record** stay local commits until P-01 approves a further push; no task pushes after
   C008-T-027. The archive (C008-T-037, C008-M-11) moves the change folder within `.sdd/` and leaves `spikes/c008/` and
   the workflow file in place, as the evidence the archived change cites; the tools that read the spec find it under
   `.sdd/_archive/` after the archive, so the spike's test command and `run report` still run on `main` (C008-T-002).
5. **Local leftovers.** The measurement worktree, `spikes/c008/out/`, `spikes/c008/rust/target/` and the probe
   repositories under the temporary folder are never committed; C008-RB-005 removes them.

## Feature flags

None: the spike adds no flag to the shipped runtime. Two switches exist only inside the spike, with these defaults:

| Flag | Default | Purpose |
|---|---|---|
| Trigger of `c008-spike.yml` | not running: `workflow_dispatch` only, no `push`, `pull_request` or `schedule` (C008-T-010) | the workflow runs only when dispatched by hand with a commit |
| `SDD_TEST_FAULT` read by the spike's Rust guard | unset: every spike tool removes it from the runs it does not inject (C008-IF-001 Fault injection) | the exit-3 fail-safe probe (C008-T-029); the spike's executables are never wired into a user's host |

## Rollback

Each step names its trigger; P-01 decides the back-out of anything already pushed. Revert commits carry the ID of the task
whose work they undo, so that the evidence of C008-DOD-014 still covers them.

| ID | Trigger | Steps | Linked to |
|---|---|---|---|
| C008-RB-001 | P-01 stops the spike, or wants its files out of `main` before a push | 1. List the spike's commits: `git log --format="%h %s" --grep="^C008-T-"`. 2. Remove the files by path in one commit: `git rm -r spikes/c008 .github/workflows/c008-spike.yml` (and `.sdd/008-rust-switch-assessment/go-no-go.md` when it exists). 3. Check the removal commit, not the working tree, which holds another change's uncommitted edits: `git show --stat <removal commit>` lists only paths under `spikes/c008/`, `.github/workflows/c008-spike.yml` and `.sdd/008-rust-switch-assessment/go-no-go.md`. 4. The change folder stays; the conductor records the stop with `sdd` | C008-M-01, C008-T-001, C008-T-036 |
| C008-RB-002 | The workflow must stop running from the public repository: a defect in `c008-spike.yml`, a cost or security concern, or the end of the spike | 1. At once, without a push: `gh workflow disable c008-spike.yml`. 2. With P-01's approval to push: delete the file in a commit by path and push. 3. `check.yml` is never touched; `node scripts/check/run.mjs` reports no PLG-CI-001 finding afterwards | C008-T-010, C008-T-011, C008-T-027 |
| C008-RB-003 | Runner artifacts must go: after C008-T-030 has used the `c008-windows-x64` artifact, or when an artifact holds a file that should not be public | 1. `gh run list --workflow c008-spike.yml` to find the runs. 2. `gh run view <run-id>` to list their artifacts, then delete each with `gh api -X DELETE repos/{owner}/{repo}/actions/artifacts/<artifact-id>`, or the whole run with `gh run delete <run-id>`. 3. Records already copied into `spikes/c008/records/` stay; they are the committed evidence | C008-T-011, C008-T-027, C008-T-030 |
| C008-RB-004 | A C008 commit changed a path it must not (`src/`, `plugins/`, `scripts/`, `package.json`, `tests/guards/`, `bench/`, the root `.gitignore`) or swept in a file it does not own (C008-RISK-023) | 1. Before a push: restore each such path from the commit's parent, `git checkout <commit>~1 -- <path>`, and commit with the task ID; another change's uncommitted work that the commit swept in is restored to the working tree first, never discarded. 2. After a push: the same commit, pushed with P-01's approval; if the file must leave the public history, the conductor reports it to P-01, who decides. 3. Rerun the commands of C008-DOD-014 and C008-DOD-017 | C008-T-036, C008-M-10 |
| C008-RB-005 | A measured run is over, or disk space is short (C008-RISK-021) | 1. `git worktree list`, then `git worktree remove <path>` for the measurement and dev worktrees of C008-ADR-001. 2. Delete `spikes/c008/out/` and `spikes/c008/rust/target/` (both ignored). 3. Delete probe repositories and spike folders under the temporary folder (`sdd-guard-*` fixture folders, fresh copies). 4. End any `node`, `sdd-guard` or `c008-stand-in` process left by a stopped run, child processes included | C008-T-023, C008-T-026, C008-T-037 |
| C008-RB-006 | A probe left something on REF-WIN's hosts: a hand-wired hook entry or a disabled plugin outside the probe repository, or a stand-in or EICAR file outside it | 1. Remove the probe repository. 2. Check the user-level settings of Claude Code and Copilot CLI for hook entries that name a spike executable, and that the installed Architect plugin is enabled as before. 3. Check Defender's history (`Get-MpThreatDetection`); a quarantined EICAR file stays in quarantine, and no security setting is changed back or forth (Q-probe-01) | C008-T-028, C008-T-029, C008-T-030, C008-T-031 |
| C008-RB-007 | `sdd archive 008` adds a lint error finding | Undo the archive by git before any other `sdd` command, open a defect, set C008-T-037 `blocked` (its step 5) | C008-T-037, C008-M-11 |

## Communication

- **P-01** is asked through the conductor at the decision points of `10-strategy.md` §5, and before each push with the
  list of commits it publishes (C008-RISK-013). P-01 is told before the EICAR probe, since Windows Security shows its
  detection (C008-T-029).
- **CHG-004.** The conductor tells CHG-004's work of the REF-WIN bench window (no bench, eval, replay or
  `npm run check` during C008-T-026) and that commit C waits for C004-T-013 (Q-sequence-01).
- **Public repository.** The README of `spikes/c008/` says that the folder is evidence for an assessment and not part of
  the product; the push requests name the workflow file as new. No release note, changelog entry or user notice: no
  shipped file changes.
- **Outcome.** The decision is recorded in `go-no-go.md` (C008-T-036); a go or partial opens a migration change, which
  inherits the table of that record. Nothing in this change announces it further.
