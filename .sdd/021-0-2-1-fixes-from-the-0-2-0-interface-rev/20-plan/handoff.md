---
id: "C021-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Hand-off to the implementer

CHG-021 makes the release 0.2.1: four fixes, two overlap notices and corrected release texts. Start after G3 is approved, with C021-T-013. Paths are relative
to the repository root; `20-plan/` and `10-spec/` are those of `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/`.

## Reading order

1. `.sdd/_constitution/constitution.md`: Quality bar, Global DoD, Version control, Language & conventions.
2. `10-spec/00-index.md` and the order it gives: `10-context/`, `40-domain/`, then the capability of your task in `20-capabilities/`.
3. The contracts that your task names in `10-spec/50-interfaces/`, `10-spec/60-architecture/`, `10-spec/30-nfr/nfr.md` and
   `10-spec/70-dod.md`.
4. `20-plan/10-strategy.md`: approach, milestones, demos, paid runs; then `20-plan/40-work-breakdown.md`.
5. Your task file in `20-plan/50-tasks/`, the decisions it names in `20-plan/20-decisions/`, its cases in `20-plan/60-test-plan.md` and its
   risks in `20-plan/70-risks.md`.
6. `20-plan/30-impact/`: `regression-set.md` for the tests that your files reach, `hotspots.md` §1 to §3.
7. `20-plan/questions-log.md` with P-01's answers; `20-plan/75-rollout.md` before a revert, the release and the archive.

## Rules

**Spec and plan**
- Do not change requirements or any other approved text. In `20-plan/` only the report fields of the task files change. Tick no box in a task
  file: its body is part of the approval.
- When the spec or a plan step cannot be done as written, stop: `sdd defect add`, set the task `blocked`, tell the conductor. No workaround.
- Do not re-decide what an ADR decides.

**Set-up** (before the first `npm run check`, in this working tree and in the clean checkout of C021-T-008)
- `node --version` prints `v22.22.3`. That version is installed under `%LOCALAPPDATA%\Author Software\nvm\installs\v22.22.3`; put this
  folder first in `PATH`. The default of this machine is v22.13.0, with which the coverage step fails.
- `npm ci`, then `npm ci --prefix evals --omit=optional`: a test asks for the packages of `evals/`, which the first command does not install.
  In the clean checkout both always run. In this shared working tree they run only when the packages are missing or do not match the lock
  files, and only while no other session runs a build or a check: `npm ci` removes the installed packages first.
- The clean checkout lies outside this working tree at a short path, such as `C:\Sandbox\runs\c21`.

**Order and tests**
- Work in the order of the list below, one task at a time. Write the tests of a task first and see them fail.
- C021-T-013 comes first and starts with `npm run check` on the unchanged tree.
- `npm run check` passes at each commit of a source task. `src/` and the rebuilt bundle go into the same commit.
- From C021-T-013 on, Node prints the test totals once per batch. Judge a run by its exit code, and add the totals up in evidence.
- Run no `sdd` command while a build or a check runs.

**Shared tree** (another session can work in this directory and on this branch)
- Never run `git checkout --`, `git restore`, `git reset`, `git stash` or `git clean`. Report a change that you did not make; do not remove it.
- Name the files that you commit, and commit your own changes only.
- The `trace.json` files of eleven other changes (003, 008 to 012, 014 to 017 and 019) show as modified. Leave them as they are and out of
  your commits, also when an `sdd` command writes them again. The same holds for `.claude/agent-memory/`, `bash.exe.stackdump` and `out11.log`.

**Publication and money**
- No push, no tag and no publication without P-01's go-ahead at each step; P-01 performs them (C021-T-011).
- Paid sessions only in C021-T-010, within the limits of C021-ADR-002.
- Approve no gate and run no revise. `sdd archive 021` runs in C021-T-012 only, after P-01 has confirmed the preview.

**Reviewers**

These checks are done by a reviewer, never by the author of the text or code. When you reach one, ask the conductor, who then appoints the
reviewer. Do not start it yourself.

| Task | Check |
|---|---|
| C021-T-007 | C021-TS-402 and C021-TS-407, both on the release texts |
| C021-T-008 | DOD-G-04, the code against the interface files |
| C021-T-011 | C021-TS-408, the published packages |
| C021-T-012 | C021-DOD-012, the list for CHG-010; also the hand edits in the living files |

## Ordered task list

| # | Task | Title | File |
|---|---|---|---|
| 1 | C021-T-013 | Run the test files in batches, so that the test command stays below the Windows limit | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-013-test-runner-batches.md` |
| 2 | C021-T-001 | Refuse unknown phase values everywhere and keep packs in their folder (D1) | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-001-phase-values-and-pack-place.md` |
| 3 | C021-T-002 | Stop under the current phase, once; no revise of a stopped or archived change (D3, D4) | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-002-stop-and-revise.md` |
| 4 | C021-T-003 | Show the figures of a later phase while an earlier one is corrected (D2) | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-003-figures-of-a-suspended-window.md` |
| 5 | C021-T-004 | Benchmark the figures of a suspended window against the 0.2.0 CLI | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-004-benchmark-suspended-window.md` |
| 6 | C021-T-005 | Overlap check, its warning at the archive and the archive command text | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-005-overlap-warning-at-archive.md` |
| 7 | C021-T-006 | Overlap line in the gate summary of the spec and of the plan | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-006-overlap-line-at-the-gates.md` |
| 8 | C021-T-007 | Release commit 0.2.1: changelog, Copilot install notes and version | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-007-release-commit.md` |
| 9 | C021-T-008 | Evidence of the Definition of Done on the release commit | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-008-evidence-on-the-release-commit.md` |
| 10 | C021-T-009 | Package 0.2.1 once and pass the free release checks | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-009-package-and-free-checks.md` |
| 11 | C021-T-010 | Paid release checks: one Stop session, the Copilot runs and the VS Code checklist | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-010-paid-release-checks.md` |
| 12 | C021-T-011 | Publish 0.2.1 with P-01 and check the published packages | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-011-publish-with-p-01.md` |
| 13 | C021-T-012 | Record the waived results of CHG-004, hand over to CHG-010 and archive CHG-021 | `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-012-archive-chg021.md` |

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.2.0
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

0.2.0 is the published version while this change is built. In this repository the install is not needed: `sdd` is
`node plugins/architect/scripts/sdd.mjs`, run from the repository root.

**Frontmatter fallback** (when the CLI cannot be run): edit the task file's frontmatter `status` and fill `report.commit`,
`report.completed_at` and `report.notes`.

- Each note, reason and summary is one line, without secrets.
- After a report, commit the files under `.sdd/` that the CLI rewrote for it (task file or `change.md`, `SDD.md`, `registry.json`) in a commit
  of their own, such as `CHG-021: C021-T-001 done (<sha>)`.
- The first of these commits also takes the entries in `.sdd/usage.jsonl` that the gates have added, since a gate commit leaves them out. Never
  edit that file by hand.
- C021-T-007 reports the release commit as its commit. C021-T-012 stays `in-progress` in the archive.

## Definition of change done

- C021-T-013 and C021-T-001 to C021-T-011 are `done` before C021-T-012 runs the archive.
- `docs/chg021-evidence.md` holds the evidence of C021-DOD-001 to C021-DOD-007, C021-DOD-009, C021-DOD-012 and DOD-G-01 to DOD-G-07;
  `docs/release-0.2.1-evidence.md` holds that of C021-DOD-010 and C021-DOD-011. There is no C021-DOD-008.
- `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/` holds a folder for each of C021-T-001, C021-T-002, C021-T-004, C021-T-006,
  C021-T-008 and C021-T-011; the demo of C021-T-012 is optional.
- P-01 has published 0.2.1, and the record of C021-TS-408 says `passed`.
- No defect of CHG-021 is open (DOD-G-07).
- `.sdd/_archive/021-0-2-1-fixes-from-the-0-2-0-interface-rev/` exists, and the living files are updated (DOD-G-06).
