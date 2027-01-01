---
id: "C022-PLAN-HANDOFF"
artifact: plan/handoff
change: "CHG-022"
phase: 20-plan
status: draft
---
# CHG-022 — Hand-off to the implementer

CHG-022 gives this repository a shorter daily check, test runs that show progress and come to an end, a coverage run that changes no tracked
file, and a settled record for two unsteady tests. The title of the change is out of date: nothing here concerns Copilot.

**Start:** after the archive of CHG-021 (P-01, `questions-log.md`, Q-start-01), at the conductor's go. Paths are relative to the repository root; `10-spec/` and `20-plan/` are those of `.sdd/022-cheaper-copilot-release-checks-and-stead/`.

## Reading order

1. `.sdd/_constitution/constitution.md`: Quality bar, Global DoD, Version control, Language & conventions.
2. `.sdd/_mailbox/PROTOCOL.md`: how you and the conductor exchange messages, and what only P-01 decides.
3. `10-spec/spec.md`: Context, Domain notes and Interfaces first, then the requirements and scenarios of your task; `10-spec/dod.md`.
4. `20-plan/20-decisions/`: C022-ADR-001 to C022-ADR-003. The table of trials stands in C022-ADR-002. The option analyses are background.
5. `20-plan/plan.md`: Strategy, then your task, its cases under Test mapping and its risks.
6. `20-plan/30-impact/`: `blast-radius.md` §3 and §5, `regression-set.md`, `hotspots.md`. `10-spec/measurements.md` for the figures before the change.

## Rules

**Spec and plan**
- Do not change requirements or any other approved text. In `20-plan/` only the report fields change that `sdd task set` writes. Tick no box in
  `plan.md`.
- When the spec or a step cannot be done as written, stop: `sdd defect add`, set the task `blocked`, tell the conductor. No workaround.
- Do not re-decide what an ADR decides. A fallback that C022-ADR-002 names with "no revision" needs no approval; "**revision**" does.

**Order and tests**
- One task at a time, in the order of the list. C022-T-002 comes first. It opens with Trial 1, before any code, and that trial can stop the
  change. C022-T-001 follows and makes no code of the product; the conductor reads its record before C022-T-003 starts.
- Write the tests of a task first and see them fail. No commit holds a failing test.
- Every commit leaves the test command and both checks usable. A new module of `scripts/test.mjs` goes into the two copy lists in the same commit
  (`plan.md`, "Names and places").
- Which check runs at which task: `plan.md`, "When which check runs". The rule of CHG-021, a full check at each commit, does not apply here.
- One commit per task, its message starting with the task ID. C022-T-008 to C022-T-010 can have more: the record of a trial
  or of a check by hand that needs the committed code, and in C022-T-010 its check, a fix that a record names, and the records.

**Set-up** (this tree and every clone)
- Node, `PATH` and the two `npm ci` commands: as in `handoff.md` of CHG-021, "Set-up" (its folder is in `.sdd/` or, after its archive, in `.sdd/_archive/`).
  In this shared tree keep to its conditions for `npm ci`.
- In every clone also `npm run build`, and again after a change to another commit: `build/` is not tracked, and without it the tests that start the
  MCP server or use the packed package fail at once.
- Node 22.22.3 and Node 20.20.2 are both installed. Changing a setting of the computer is P-01's decision.

**Long runs** (every run above 10 minutes)
- Times, and what may run beside them: `plan.md`, "Long runs". Tell the conductor before a run that needs the machine for itself.
- Before the run: mains power, no automatic standby, at least 2 GB free on `C:`, and keep-awake on. After it: no standby event of Windows in
  that time (Kernel-Power 506 and 507). Use the tools that you used for the checks of CHG-021, and note both readings with the result.
- Keep-awake is off only for C022-TS-125. The logger of Trial 9 is no long run: it has no keep-awake of its own and may run beside everything except Trial 1.
- Run no `sdd` command, build or test in the same folder while a check or a series runs there.
- **For the conductor:** while a full check runs in this tree, no session runs a build, test or check there, and there is no gate, revision or edit of an
  approved phase under `.sdd/`, also for other changes. A test of the check copies `.sdd/` and lints it. The step `tests` holds that test, so the same goes
  for a daily check in this tree. Tell the conductor before the start and after the end of each.
- While a run has no progress lines of its own, report its progress every few minutes.

**Shared tree**
- The rules "Shared tree" of the same hand-off of CHG-021 apply: no `git checkout --`, `restore`, `reset`, `stash` or `clean`; commit your own changes
  only, by name; leave the files of others out. In a clone that you made yourself you may switch commits.
- In `package.json` change only lines under `scripts`.
- End only processes that you or your tests have started, by their process ID.

**Records**
- Evidence goes into `docs/chg022-evidence.md`: date, commit, Node version and result, without a user name. Demo evidence goes into the reporting commit.
- `CHANGELOG.md` gets an entry only if `src/mcp/tools/shell.ts` is fixed (C022-T-010).

**Decisions that are not yours**
- P-01 decides, through the conductor: Trial 1 above 1,380 s, any revision, a change of `src/`, the limit of `C001-TS-705`, and a daily check above 20
  minutes.
- P-01 alone, in your session: push and archive. No version number, tag or publication belongs to this change.
- There are no paid runs. Approve no gate and run no revise.

**Reviewers.** Each check below is made by somebody who did not write the text or code. Ask the conductor, who appoints the reviewer.

| Task | Check |
|---|---|
| C022-T-010 | C022-DOD-004: both stability records, before their commit |
| C022-T-011 | C022-TS-110; C022-DOD-013; DOD-G-04, the code against C022-IF-001 to C022-IF-003 |
| C022-T-012 | C022-DOD-012: the glossary rows, before the archive commit |

**Moments to ask for early**

| Task | What | Who |
|---|---|---|
| C022-T-002 | Trial 1 with nothing else running | conductor |
| C022-T-002 | no appointment: say when the logger of Trial 9 runs. The next standby that P-01 makes anyway will do, if it is longer than 60 s, before C022-T-004 and outside a long run | conductor, who tells P-01 |
| C022-T-009 | a standby of 10 minutes for C022-TS-125 | P-01 |
| C022-T-010 | the two series | conductor, with P-01 |
| C022-T-011 | two daily checks and one full check with nothing else running, then C022-TS-118 | conductor, with P-01 |

## Ordered task list

| # | Task | Title | File |
|---|---|---|---|
| 1 | C022-T-002 | Daily check, step times and the rule in the README | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 2 | C022-T-001 | Trials before the first change of the test runner | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 3 | C022-T-003 | A coverage run that leaves the working tree as it was | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 4 | C022-T-004 | Progress line while test files run | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 5 | C022-T-005 | Running times and the slowest test files | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 6 | C022-T-006 | File limit: a hanging test file is ended with its own processes | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 7 | C022-T-007 | Output limit: a run does not wait for an output held open | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 8 | C022-T-008 | Failure details of the two unsteady tests | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 9 | C022-T-009 | Stability command, and the checks by hand | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 10 | C022-T-010 | Stability series, causes and records | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 11 | C022-T-011 | Evidence at the final commit | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |
| 12 | C022-T-012 | Archive CHG-022 with its glossary rows | `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md` |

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
  `CHG-022: C022-T-002 done (<sha>)`.
- C022-T-010 reports the final commit as its commit. C022-T-012 stays `in-progress` in the archive.

## Definition of change done

- C022-T-001 to C022-T-011 are `done` before C022-T-012 runs the archive.
- `docs/chg022-evidence.md` holds the evidence of C022-DOD-001 to C022-DOD-013 and DOD-G-01 to DOD-G-07, and the record of the trials.
- `docs/unsteady-tests.md` holds both stability records, and P-01 knows of every open ending.
- `docs/demos/022-cheaper-copilot-release-checks-and-stead/` holds a folder for each of C022-T-002, C022-T-003, C022-T-005, C022-T-007, C022-T-010 and
  C022-T-011; the demo of C022-T-012 is optional.
- No defect of CHG-022 is open (DOD-G-07).
- `.sdd/_archive/022-cheaper-copilot-release-checks-and-stead/` exists, and the living files and the glossary are updated (DOD-G-06, C022-DOD-012).
