---
id: "C024-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-024"
phase: 20-plan
status: draft
---
# CHG-024 — Hand-off to the implementer

CHG-024 fixes small faults of the `sdd` CLI: a new lite change shows no errors of its empty templates, a stopped change takes no new work, and some
plain command forms work.

**Start:** after the archive of CHG-022 and before CHG-023 (P-01, `questions-log.md`, Q-order-01), at the conductor's go. Paths are relative to the
repository root; `10-spec/` and `20-plan/` are those of `.sdd/024-command-and-lint-fixes/`.

## Reading order

1. `.sdd/_constitution/constitution.md`: Quality bar, Global DoD, Version control, Language & conventions.
2. `.sdd/_mailbox/PROTOCOL.md`: how you and the conductor exchange messages, and what only P-01 decides.
3. `10-spec/spec.md`: Context, Domain notes and Interfaces first, then the requirements and scenarios of your task; `10-spec/dod.md`.
4. `20-plan/plan.md`: Strategy, then your task, its cases under Test mapping and its risks.
5. `20-plan/30-impact/`: `blast-radius.md` §1, §2 and §4, `regression-set.md`, `hotspots.md` §4.

## Rules

**Spec and plan**
- Do not change requirements or any other approved text. In `20-plan/` only the report fields change that `sdd task set` writes. Tick no box in
  `plan.md`.
- When the spec or a step cannot be done as written, stop: `sdd defect add`, set the task `blocked`, tell the conductor. No workaround.
- These stay as they are: the four lite templates under `plugins/architect/templates/lite/`, `skills/critique-rubrics/SKILL.md`, and every agent file except
  that of the auditor.

**Order and tests**
- One task at a time, in the order of the list. After a task go on with the next one without a go. C024-T-007 and C024-T-008 wait for the appointments
  below.
- Write the tests of a task first and see them fail. Cases on behaviour that stays pass from the start; the steps of the task name them.
- No commit holds a failing test. Sources and the rebuilt `plugins/architect/scripts/sdd.mjs` go into the same commit.
- Which check runs at which task: `plan.md`, "When which check runs".
- One commit per task, its message starting with the task ID. A task that is reopened gets a further one.

**Set-up** (this tree and the clone)
- `node --version` prints `v22.22.3`. It is installed under `%LOCALAPPDATA%\Author Software\nvm\installs\v22.22.3`; put this folder first in `PATH`.
  Node 20.20.2 is installed too. Changing a setting of the computer is P-01's decision.
- `npm ci`, then `npm ci --prefix evals --omit=optional`. In this shared tree only when packages are missing or do not match the lock files, and only
  while no other session runs a build or a check.
- The clone of C024-T-007 lies outside the repository at a short path, such as `C:\Sandbox\runs\c24`. There both commands always run, and `npm run build`
  follows, because `build/` is not tracked.

**Long runs** (every run above 10 minutes)
- What may run beside them: `plan.md`, "Long runs". Tell the conductor before the start and after the end of each.
- Before the run: mains power, no automatic standby, at least 2 GB free on `C:`, and keep-awake on. After it: no standby event of Windows in that time
  (Kernel-Power 506 and 507). Note both readings with the result.
- Run no `sdd` command, build or test in the same folder while a check runs there.
- **For the conductor:** while a check runs in this tree, no session runs a build, test or check there, and there is no gate, revision or edit of an approved
  phase under `.sdd/`, also for other changes. A test of the check copies `.sdd/` and lints it.

**Shared tree** (another session works in this directory and on this branch)
- Never run `git checkout --`, `git restore`, `git reset`, `git stash` or `git clean` here. Report a change that you did not make; do not remove it.
- Commit your own changes only, by name. Leave the files of others out, such as the `trace.json` files of other changes, `.claude/agent-memory/`,
  `bash.exe.stackdump` and `out11.log`.
- End only processes that you or your tests have started, by their process ID. Tests and demos remove the temporary folders that they made.

**Records**
- Evidence goes into `docs/chg024-evidence.md`: date, commit, Node version and result, without a user name. Demo evidence goes into the reporting commit.
- The changelog entry has the heading "## Next release — not yet released" and no version number. CHG-018 and CHG-020 did the same for 0.2.0.

**Decisions that are not yours**
- P-01 decides, through the conductor: any revision, a change of scope, and a daily check above 20 minutes.
- P-01 alone, in your session: push and archive. No version number, tag or publication belongs to this change.
- There are no paid runs. Approve no gate and run no revise.

**Reviewers.** Each check below is made by somebody who did not write the text or code. Ask the conductor, who appoints the reviewer.

| Task | Check |
|---|---|
| C024-T-007 | C024-DOD-010: help, README of the plugin, changelog and the changed rows of `SDD-CLI.md`; DOD-G-04: code and texts against C024-IF-001 to C024-IF-003 |
| C024-T-008 | C024-DOD-011: the three glossary rows, before the archive commit |

**Moments to ask for early**

| Task | What | Who |
|---|---|---|
| C024-T-002, C024-T-004 | a full check in this tree | conductor |
| C024-T-007 | both reviewers; then a full check and three benchmarks with nothing else running on the machine | conductor, with P-01 |
| C024-T-008 | the go for the archive, after the preview | P-01, in your session |

## Ordered task list

| # | Task | Title | File |
|---|---|---|---|
| 1 | C024-T-001 | Lint leaves untouched templates out, the gate still judges them | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 2 | C024-T-002 | Trace coverage and task count leave untouched templates out | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 3 | C024-T-003 | New work refused on a change at rest, and the change number for a new defect | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 4 | C024-T-004 | Status of one change, and help after a command group | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 5 | C024-T-005 | Report option of lint, trace and check | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 6 | C024-T-006 | Shipped texts use the report option, and the changelog | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 7 | C024-T-007 | Evidence at the final commit | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |
| 8 | C024-T-008 | Archive CHG-024 with its glossary rows | `.sdd/024-command-and-lint-fixes/20-plan/plan.md` |

## Reporting protocol

The first command is a one-time install of the sdd CLI (Node.js 20 or later); the others report progress.

```bash
npm install -g architect-sdd@0.2.0
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note "<summary>"
sdd task set <task-id> --status blocked --reason "<why>"
sdd defect add --ref <ID> --summary "<what is wrong>"
```

In this repository the install is not needed: `sdd` is `node plugins/architect/scripts/sdd.mjs`, run from the repository root.

**Frontmatter fallback** (when the CLI cannot be run): in a lite plan the tasks are sections of `plan.md` without frontmatter. Edit the field `Status` of the
task's section there and add `Commit`, `Completed at` and `Notes`, the fields that stand for `report.commit`, `report.completed_at` and `report.notes`.

- Each note, reason and summary is one line, without secrets.
- After a report, commit the files under `.sdd/` that the CLI rewrote for it, with the mailbox messages and the demo evidence, in a commit of its own, such as
  `CHG-024: C024-T-001 done (<sha>)`.
- C024-T-006 reports the final commit as its commit. C024-T-008 stays `in-progress` in the archive.

## Definition of change done

- C024-T-001 to C024-T-007 are `done` before C024-T-008 runs the archive.
- `docs/chg024-evidence.md` holds the evidence of C024-DOD-001 to C024-DOD-011 and DOD-G-01 to DOD-G-07.
- `docs/demos/024-command-and-lint-fixes/` holds a folder for each of C024-T-002, C024-T-004, C024-T-006 and C024-T-007; the demo of C024-T-008 is
  optional.
- No defect of CHG-024 is open (DOD-G-07).
- `.sdd/_archive/024-command-and-lint-fixes/` exists, and the living files and the glossary are updated (DOD-G-06, C024-DOD-011).
