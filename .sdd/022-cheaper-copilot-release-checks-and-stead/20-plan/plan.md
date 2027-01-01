---
id: "C022-PLAN"
artifact: plan/lite
change: "CHG-022"
phase: 20-plan
status: draft
---
# CHG-022 — Plan (lite)

## Strategy

### Approach

Decisions: C022-ADR-001 (coverage), C022-ADR-002 (running files, results, trials) and C022-ADR-003 (files and hand-over). Impact: `30-impact/`.
"Spec" is `../10-spec/spec.md`, "evidence file" is `docs/chg022-evidence.md`.

- **Daily check first.** It is the smallest part that a person can use, and every later task saves the coverage run with it. C022-T-002 opens with Trial 1,
  which can stop the change before any code.
- **Trials second.** Much of what the test runner will rest on was never tried. C022-T-001 tries it in a clone, before the first change of the test runner.
  Trial 9 waits for the next standby beside the work and is due before C022-T-004.
- **Coverage before the runner.** C022-T-003 and C022-T-004 change the same function of `scripts/test.mjs`. The smaller change goes first.
- **Runner in four steps:** progress lines, running times, file limit, output limit. Each leaves a working test command.
- **Unsteady tests after the runner,** because their series use its limits and its process list.
- **Measurements last,** at the final commit: the last commit of C022-T-010. Every later commit holds only `docs/` and `.sdd/`.

One implementer works through the tasks one after the other. Critical path: C022-T-002, C022-T-001, C022-T-003, C022-T-004, C022-T-005, C022-T-006,
C022-T-007, C022-T-009, C022-T-010, C022-T-011, C022-T-012.

**Rollback.** Nothing is released or migrated. Revert the commit of the faulty task, later commits of this change first, and reopen the task.

### Checkpoints

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C022-T-002 | `npm run daily-check` | Eight steps run, `fixtures` and `coverage` do not. The output ends with the time report (one line per step and `whole check`), the result lines under `=== npm run daily-check ===` and the notice that this was not the full check | C022-TS-103, C022-TS-105 | — | — |
| C022-T-003 | In a fresh clone at this commit:<br>1. `npm run build`<br>2. `git hash-object plugins/architect/scripts/sdd.mjs build/npm/sdd-mcp.mjs`<br>3. `node scripts/check.mjs --steps coverage`; kill it with its child processes after 3 minutes<br>4. `git status --porcelain`, then step 2 again | `git status` prints nothing and both hashes are those of step 2, without any command to restore a file | C022-TS-117 | — | — |
| C022-T-005 | `npm run check` (the full check of this row) | While test files run, a line with the clock time comes once per minute and names them. The time report holds the ten slowest test files of `tests` and of `coverage` | C022-TS-101, C022-TS-119 | — | — |
| C022-T-007 | In a fresh clone at this commit:<br>1. add to `tests/unit/demo/` the files `hang.test.ts` (waits without end), `left.test.ts` (passes and leaves a detached process with the same output) and `ok.test.ts` (passes)<br>2. in Git Bash: `SDD_TEST_PROGRESS_SECONDS=5 SDD_TEST_FILE_LIMIT_SECONDS=20 node scripts/test.mjs unit/demo`<br>3. end the process that was left | The run comes to its end by itself and fails. Progress lines name the running files. The last lines are `ended at the file limit of 20 s: tests/unit/demo/hang.test.ts` and `output held open for 30 s by tests/unit/demo/left.test.ts; …` | C022-TS-122, C022-TS-128 | — | — |
| C022-T-010 | 1. `npm run stability -- C001-TS-705 --runs 5`<br>2. open `docs/unsteady-tests.md` | Step 1 ends with a block `### Trial of …` with the load `none` and 5 runs. The file holds one record per unsteady test, each with its ending and its series of 100 runs | C022-TS-107, C022-TS-111 | — | — |
| C022-T-011 | In a fresh clone at the final commit, one after the other:<br>1. `npm run daily-check`<br>2. `npm run daily-check`<br>3. `npm run check` | All three pass. `whole check` is at most 20 min 0 s in both daily checks, or P-01's decision on the longer one is recorded (C022-DOD-010). The full check gives `PASS` for ten steps, `coverage` among them | C022-DOD-010, C022-DOD-011, DOD-G-02 | — | — |
| C022-T-012 | 1. `node plugins/architect/scripts/sdd.mjs status`<br>2. open `.sdd/_archive/022-cheaper-copilot-release-checks-and-stead/change.md` | CHG-022 is no longer listed as active, and its `change.md` has `status: archived` | DOD-G-06 | — | — |

Rows 1 to 5 are feature checkpoints, row 6 proves the change, row 7 archives it.

### When which check runs

| Task | Before its commit |
|---|---|
| C022-T-002, C022-T-003, C022-T-005, C022-T-007 | the full check, as the end of a checkpoint. In C022-T-002, Trial 1 runs in the clone before any code |
| C022-T-001 | no check of its own; Trial 7 is a run in the clone |
| C022-T-004, C022-T-006, C022-T-008, C022-T-009, C022-T-010 | the daily check |
| C022-T-011 | at the final commit two daily checks and one full check. This full check also closes the checkpoint of C022-T-010 and is the one before the archive |
| C022-T-012 | the daily check, with the change folder in the archive |

- These are five full checks, and Trial 7 is a sixth run of that length.
- Releases are outside this change; the rule of the README covers them (C022-REQ-104).
- **Red check.** A failure is fixed before the commit. If the only failure is the known failure of an unsteady test, its output goes into the evidence file,
  section "Checks", and the whole check runs again. In C022-T-011 the conductor is told first.

### Long runs

| Run | Task | Duration | Beside it |
|---|---|---|---|
| Trial 1, step `tests` | C022-T-002 | 17 to 20 minutes, measured with the tests of CHG-021 on 2027-01-01 | nothing |
| Trial 7, full check in the clone | C022-T-001 | 40 to 43 minutes measured, without the tests of CHG-021 | no other build, test or check |
| A full check | see above | as Trial 7, and the tests of this change twice | no build, test or check in this tree, by any session, and no gate, revision or edit of an approved phase under `.sdd/` |
| Series of `output-caps`, 100 runs | C022-T-010 | not known | no other build, test, check or benchmark on the machine. All processors are busy for the whole time |
| Series of `C001-TS-705`, 100 runs | C022-T-010 | not known | nothing if possible, because other work is a suspected cause |
| Two daily checks and one full check | C022-T-011 | at most 20 minutes each for the daily ones, plus a full check | nothing at all: no other session, no program started by a person |
| C022-TS-118, both rows | C022-T-011 | 26 to 27 minutes measured, and 10 minutes | nobody works in the clone; no other build, test or check |

- Measured figures: `../10-spec/measurements.md` §1. Nobody has measured a single run of a series. C022-T-010 makes a short trial first, works the
  duration out from it and tells the conductor before the series starts.
- The conductor agrees with P-01 on the times at which the machine has to be free.
- The stability command prints its progress once per minute. Until C022-T-004 is done, the implementer reports the progress of a check by hand.
- Every run above 10 minutes has a power check before and after it, and the computer is kept awake meanwhile (`handoff.md`, "Long runs").

### Names and places

- **Clone.** Trials, series and measurements run in a clone outside the repository, at a short path such as `C:\Sandbox\runs\c22`. This working tree always
  holds uncommitted files of other sessions, so its `git status` is never empty. "Fresh" means cloned anew, or brought to the named commit
  with nothing left from before. Set-up: `handoff.md`.
- **Test files.** `chg022/` stands for `tests/integration/chg022/`. One file per scenario, `C022-TS-<nnn>.test.ts`, there or in `tests/unit/check/`.
  Two scenarios read the runs of another one and stand in its file: C022-TS-105 in that of C022-TS-103, and C022-TS-127 in that of C022-TS-126.
- **Fixtures.** `chg022/copies.ts` makes the four copies of the specification (Acceptance, "Fixtures"). It removes the links to `node_modules` one by one
  before it removes a copy, as `removeCopy()` of `tests/unit/check/test-runner.test.ts` does. It also holds the one function that starts a copy. Every
  start first removes `NODE_TEST_CONTEXT`, `SDD_TEST_OUTDIR`, `SDD_TEST_COVERAGE` and `NODE_V8_COVERAGE` from the environment, as `run()` of the same
  file does, and then adds what the case sets. Otherwise a copy started in the step `coverage` empties the output folder of the run around it.
- **Copy lists.** `tests/unit/check/test-runner.test.ts` copies fixed files at `:40` and `:129`. A task that gives `scripts/test.mjs` a new module adds it
  to both in the same commit. No expectation in that file changes (C022-DOD-008).

## Tasks

The sections stand in the order of their IDs. The work begins with C022-T-002, and C022-T-001 follows it (`handoff.md`, "Ordered task list").

### C022-T-001 — Trials before the first change of the test runner
- **Status:** todo
- **Depends on:** C022-T-002
- **Implements:** C022-REQ-107, C022-REQ-108, C022-REQ-109, C022-REQ-110
- **Satisfies AC:** none; the trials prepare C022-AC-107.1 to C022-AC-110.1
- **Verified by:** C022-TC-001
- **Components:** C022-COMP-001, C022-COMP-002, C022-COMP-003
- **Risk refs:** C022-RISK-005, C022-RISK-007
- **Estimate:** L
- **Intent:** find out whether the three ADRs hold on this machine, with a prototype in the clone. The repository gets a record and no code.
- **Targets:**
  - modify `docs/chg022-evidence.md` › section "Trials"
- **Preconditions:** Node 22.22.3 and Node 20.20.2, both installed.
- **Steps:**
  1. Bring the clone of C022-T-002 to the current commit. The logger of Trial 9 goes on meanwhile.
  2. Build the prototype in the clone: the notes, the second reporter, the start without waiting, the progress line, the result file with its reader in `check.mjs`, the process list and the coverage of C022-ADR-001.
  3. Trials 2, 3, 4, 5, 5b and 6 of C022-ADR-002. Trials 2 to 4 run on both Node versions.
  4. Trial 7 last, on the prototype with every fallback that the earlier trials have called for.
  5. Hold each result against the table of C022-ADR-002. A fallback "no revision" is noted as the decision, and the later tasks build it. At "**revision**" open a defect, set this task `blocked` and tell the conductor.
  6. Keep the prototype as a patch file outside the repository for C022-T-003 and C022-T-004.
- **Verification:**
  - the record names Trials 2 to 7 and 5b, each with its result, the limit from the table and the decision; Trial 8 is marked as open for C022-T-008, Trial 9 as due before C022-T-004 if it is still open, and Trial 10 as waiting for a Linux machine
  - `git show --stat HEAD` lists the evidence file only
  - the conductor has read the record before C022-T-003 starts
- **Done when:**
  - [ ] Each of Trials 2 to 7 and 5b has a recorded result and one decision: stands, named fallback, or revision done
  - [ ] No trial has led to a revision that is still open
  - [ ] The record holds no user name

### C022-T-002 — Daily check, step times and the rule in the README
- **Status:** todo
- **Depends on:** none
- **Implements:** C022-REQ-101, C022-REQ-102, C022-REQ-103, C022-REQ-104
- **Satisfies AC:** C022-AC-101.1, C022-AC-102.1, C022-AC-103.1, C022-AC-104.1
- **Verified by:** C022-TS-101, C022-TS-103, C022-TS-104, C022-TS-105, C022-TS-106, C022-TC-002, C022-TC-003, C022-TC-004, C022-TC-005, C022-TC-006, C022-TC-043
- **Components:** C022-COMP-001, C022-COMP-006
- **Risk refs:** C022-RISK-002, C022-RISK-004, C022-RISK-006, C022-RISK-013
- **Estimate:** M
- **Intent:** measure first whether 20 minutes can be kept. Then give daily work its shorter check, with the time of each step and the notice at the end (C022-IF-001). The lists of slowest files follow in C022-T-005.
- **Targets:**
  - add `docs/chg022-evidence.md`: section "Trials" with date, commit, Node version, result and decision per trial; section "Checks"; the error findings of `sdd lint` at the start, as the baseline of DOD-G-03
  - add `scripts/check/time-report.mjs`: arguments, time report and notice of the project check
  - modify `scripts/check.mjs` › step selection and closing output, and the comment at its head
  - modify `package.json` › `scripts`: `daily-check`. The version line stays
  - modify `README.md` › section "Developing"
  - add `chg022/copies.ts` with the check copy and the function that starts a copy, and the test files of the cases above
- **Preconditions:** CHG-021 is archived (P-01, `questions-log.md`, Q-start-01), and the conductor has given the go.
- **Steps:**
  1. Trial 1 of C022-ADR-002, before any code. Make the clone at the current commit and set it up, with the packages of `evals/` and `npm run build`. Run the trial with nothing else running, and record it with the baseline of `sdd lint`. Keep to its stop rule (P-01, Q-limit-01): above 950 s tell the conductor and go on; above 1,380 s stop until P-01 has decided.
  2. Start Trial 9 in the clone: a small logger that notes both clocks of Node once per second. It runs beside the work until the next standby of more than 60 s has come and gone. Until then the clone stays in place, and a fresh clone gets another folder.
  3. Write the tests and see them fail. The daily check with a refused setting (last row of C022-TS-103) comes in C022-T-004, and the clause of C022-TS-101 on the slowest files in C022-T-005.
  4. Take the order of the steps from the time lines and not from the notes of the planted programs: until C022-T-003 the step `coverage` starts the planted build once more.
  5. Build the module, then the selection and the output. `--steps` stays as it is, and so does the message on an unknown step.
  6. Write the README: one command line for each check, and the sentence word for word.
- **Verification:**
  - the record gives the time of Trial 1, its limit from the table and the decision
  - `npm test -- C022-TS-101 C022-TS-103 C022-TS-104 C022-TS-106 integration/cap11/TS-1118 integration/cap11/TS-1120 integration/cap06/structure-checks unit/check/coverage`
  - `npm test -- integration/chg004/C004-TS-105 integration/chg004/C004-TS-144 integration/chg004/C004-TS-146 integration/cap11/TS-1116 integration/cap11/TS-1101 integration/cli/version smoke`
  - `npm run check`: exit 0
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-002/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The conductor has the result of Trial 1, and P-01's decision is recorded where the stop rule asks for one
  - [ ] The cases above pass, and no expectation in the tests of `C001-TS-1118`, `C001-TS-1120` and `C002-TS-601` has changed (C022-DOD-001)
  - [ ] C022-TS-106 passes (C022-DOD-002)
  - [ ] The full check passes and ends with the time report, without the notice
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-002/`

### C022-T-003 — A coverage run that leaves the working tree as it was
- **Status:** todo
- **Depends on:** C022-T-001
- **Implements:** C022-REQ-107
- **Satisfies AC:** C022-AC-107.1
- **Verified by:** C022-TS-116, C022-TS-117, C022-TC-007, C022-TC-008, C022-TC-009, C022-TC-010
- **Components:** C022-COMP-001, C022-COMP-002, C022-COMP-006
- **Risk refs:** C022-RISK-001, C022-RISK-011, C022-RISK-013
- **Estimate:** M
- **Intent:** build C022-ADR-001, so that a coverage run, also a killed one, changes no tracked file and no shipped bundle. If Trial 6 or 7 has chosen the copy of the repository, build that option as the ADR describes it.
- **Targets:**
  - modify `scripts/test.mjs` › `buildMappedBundles()`: writes to `build/coverage-bundles/`, which each coverage run empties first
  - modify `scripts/test.mjs` › coverage mode: comparison of the bundles before the first test file and after the last batch; the comment at its head
  - modify `scripts/check/coverage-raw.mjs`: option for that folder; the map is added to a script without one whose length is that of a shipped bundle
  - modify `scripts/check.mjs` › step `coverage`: the restore goes; the comment at its head
  - modify `docs/nfr-results.md` §4: a dated paragraph on today's method, with the rule to build first when the step is started alone. Older results stay
  - modify `chg022/copies.ts` with the coverage copy; add the test files of the cases above
- **Steps:**
  1. Write the tests and see them fail.
  2. Build from the prototype of C022-T-001.
  3. Read both head comments and §4 once more: no text may say that a coverage run rewrites or restores the shipped bundles (C022-DOD-013).
  4. In the full check, hold lines and branches against 96.80 % and 84.85 %. More than 2 points off: find the cause first (Trial 7 of C022-ADR-002).
- **Verification:**
  - `npm test -- C022-TS-116 C022-TS-117 C022-TS-101 unit/check/coverage unit/check/encoding unit/check/test-runner`
  - `npm run check`: exit 0. `git hash-object` of both bundles gives the same before and after the step `coverage`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-003/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The cases above pass; no threshold and no expectation in `tests/unit/check/coverage.test.ts` has changed (C022-DOD-006)
  - [ ] Coverage mode refuses missing or outdated bundles, and fails when a bundle has changed during the run
  - [ ] The full check passes, and its coverage figures are in the evidence file
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-003/`

### C022-T-004 — Progress line while test files run
- **Status:** todo
- **Depends on:** C022-T-003
- **Implements:** C022-REQ-102, C022-REQ-108
- **Satisfies AC:** C022-AC-102.1, C022-AC-108.1
- **Verified by:** C022-TS-103, C022-TS-119, C022-TS-120, C022-TS-129, C022-TC-011, C022-TC-012, C022-TC-013, C022-TC-014, C022-TC-044
- **Components:** C022-COMP-002
- **Risk refs:** C022-RISK-001, C022-RISK-005, C022-RISK-010
- **Estimate:** L
- **Intent:** let the test runner watch the test files instead of waiting for them, and print the line of C022-IF-002, "Progress line". Form of the output, batches and exit codes stay.
- **Targets:**
  - add `scripts/check/test-watch.mjs`: settings, interval, standby gaps and the text of the progress line, all without side effects
  - add `scripts/check/test-notes.mjs`: the second reporter
  - modify `tests/no-network.mjs`: notes of start and end in the process of a test file; the comment at its head names this second task
  - modify `scripts/test.mjs` › `coverageRun()`, `batchRun()`, the run of the timing file, `cutBatches()` (the new options count) and the comment at its head
  - modify `tests/unit/check/test-runner.test.ts` › the two copy lists: both new modules
  - modify `chg022/copies.ts` with the runner copy; add the test files of the cases above
  - modify `docs/chg022-evidence.md`: Trial 9
- **Preconditions:** the logger of Trial 9 has noted a standby, and its result is recorded with the decision from the table of C022-ADR-002. At "**revision**" proceed as in C022-T-001. If no standby has come by then, tell the conductor, who asks P-01 for one.
- **Steps:**
  1. Write the tests and see them fail. Of C022-TS-129 only the last row belongs here, of C022-TS-103 only the row with the refused setting.
  2. Extend the two copy lists.
  3. Build the module of rules, then the notes, then the start without waiting, with the decisions of Trials 2 to 4 and 9.
  4. Empty the file of the notes only after the file filters have matched. `tests/unit/replay/expect.test.ts:239` starts the real runner with the output folder of the run around it, and that call must not touch the notes of this run.
  5. Both settings are checked from now on. The file limit takes effect in C022-T-006.
- **Verification:**
  - `npm test -- C022-TS-103 C022-TS-119 C022-TS-120 C022-TS-129 unit/check/test-runner integration/contracts/claude-behaviour unit/replay/expect security/no-network`
  - `npm test -- C022-TS-119 C022-TS-120 C022-TS-129 unit/check/test-runner` once with Node 20
  - `npm run daily-check`: exit 0, with a progress line once per 60 s while test files run
- **Done when:**
  - [ ] The cases above pass on Node 22, and those of the second command on Node 20
  - [ ] In `tests/unit/check/test-runner.test.ts` only the two copy lists have changed
  - [ ] Trial 9 is recorded with its decision, and the logger has ended
  - [ ] The daily check passes
- **Try it:** in Git Bash, `SDD_TEST_PROGRESS_SECONDS=1 npm test -- unit/check` prints a line per second with the running test files

### C022-T-005 — Running times and the slowest test files
- **Status:** todo
- **Depends on:** C022-T-002, C022-T-004
- **Implements:** C022-REQ-101
- **Satisfies AC:** C022-AC-101.1
- **Verified by:** C022-TS-101, C022-TS-102, C022-TC-015, C022-TC-016
- **Components:** C022-COMP-001, C022-COMP-002
- **Risk refs:** C022-RISK-002
- **Estimate:** S
- **Intent:** hand the running time of each test file to the project check through the result file of C022-ADR-003, and print the ten slowest per step.
- **Targets:**
  - modify `scripts/test.mjs`: writes `<output folder>-result.json` when it ends, and removes an old one before it reads its settings
  - modify `scripts/check/time-report.mjs`: the blocks of the slowest files
  - modify `scripts/check.mjs`: removes an old result file before a step and reads the new one after it
  - modify the test file of C022-TS-101; add that of C022-TS-102
- **Steps:**
  1. Write the tests and see them fail.
  2. Build the hand-over, or its fallback if Trial 4 has chosen it.
  3. The steps `tests`, `fixtures` and `coverage` have output folders of their own, so they have result files of their own too.
- **Verification:**
  - `npm test -- C022-TS-101 C022-TS-102 C022-TS-103 unit/check/test-runner unit/check/coverage integration/cap11/TS-1118 unit/replay/expect`
  - `npm run check`: exit 0; this run also serves the demo run
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-005/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] Every clause of C022-TS-101 and C022-TS-102 passes
  - [ ] The full check passes, and its time report is in the evidence file
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-005/`

### C022-T-006 — File limit: a hanging test file is ended with its own processes
- **Status:** todo
- **Depends on:** C022-T-005
- **Implements:** C022-REQ-109, C022-REQ-110
- **Satisfies AC:** C022-AC-109.1, C022-AC-110.1
- **Verified by:** C022-TS-122, C022-TS-123, C022-TS-124, C022-TS-126, C022-TS-127, C022-TS-129, C022-TC-017, C022-TC-018, C022-TC-019, C022-TC-020, C022-TC-021, C022-TC-022
- **Components:** C022-COMP-001, C022-COMP-002, C022-COMP-003
- **Risk refs:** C022-RISK-001, C022-RISK-002, C022-RISK-008, C022-RISK-012
- **Estimate:** L
- **Intent:** end a test file that runs too long, with the processes shown to belong to it and no other. Let the rest of the run go on, and name the file at the end.
- **Targets:**
  - add `scripts/check/processes.mjs`: list, choice and ending of processes; the only code for one platform
  - modify `scripts/check/test-watch.mjs`: file limit without standby gaps; the lines of an ended file
  - modify `scripts/test.mjs`: ends the file, goes on, prints the closing lines; the result file gets the ended files
  - modify `scripts/check.mjs`, `scripts/check/time-report.mjs`: the lines on ended files below the result line of the step
  - modify `tests/unit/check/test-runner.test.ts` › the two copy lists: `processes.mjs`
  - add the test files of the cases above; C022-TS-129 gets its first four rows
- **Steps:**
  1. Write C022-TS-123 and the rows of C022-TS-129 first; they need no process. Then the scenarios with real processes.
  2. Build the choice with planted lists before the ending. The start time is compared once more directly before a process is ended (C022-ADR-002, "Ending a file").
  3. Windows with the source that Trial 5 has confirmed; Linux through `/proc`; macOS through `ps`.
  4. The tests end every process that they leave behind, by the process ID that they started.
- **Verification:**
  - `npm test -- C022-TS-122 C022-TS-123 C022-TS-124 C022-TS-126 C022-TS-129 C022-TS-119 C022-TS-101 unit/check/test-runner integration/contracts/claude-behaviour unit/replay/expect security/no-network`
  - `npm test -- C022-TS-122 C022-TS-123 C022-TS-124 C022-TS-129` once with Node 20
  - `npm run daily-check`: exit 0, and no file is ended
- **Done when:**
  - [ ] The cases above pass on Node 22, and those of the second command on Node 20
  - [ ] No process that a test has started is left after the runs
  - [ ] The daily check passes, and the time report has no line on an ended file

### C022-T-007 — Output limit: a run does not wait for an output held open
- **Status:** todo
- **Depends on:** C022-T-006
- **Implements:** C022-REQ-110
- **Satisfies AC:** C022-AC-110.1
- **Verified by:** C022-TS-128, C022-TS-129, C022-TC-023, C022-TC-024
- **Components:** C022-COMP-001, C022-COMP-002
- **Risk refs:** C022-RISK-001, C022-RISK-005, C022-RISK-007
- **Estimate:** M
- **Intent:** end a `node --test` that waits for an output which a left process holds open, name the file and the missing results, and run the files that had not started (C022-IF-002, "Output held open").
- **Targets:**
  - modify `scripts/check/test-watch.mjs`: output limit with its own span, arrived results, the file that holds the output, the two lines
  - modify `scripts/test.mjs`: ends the `node --test`, starts a further one for the files that had not started, fails the run; the result file gets the outputs held open
  - modify `scripts/check.mjs`, `scripts/check/time-report.mjs`: the line below the result line
  - add the test file of C022-TS-128; C022-TS-129 gets its rows on `node --test`
- **Steps:**
  1. Write the tests and see them fail.
  2. Build the rules "When the results of a file have arrived" and "Which file holds the output" of C022-ADR-002, with the decision of Trial 3.
  3. In coverage mode the coverage of such a batch counts as lost.
- **Verification:**
  - `npm test -- C022-TS-119 C022-TS-122 C022-TS-126 C022-TS-128 C022-TS-129 unit/check/test-runner integration/contracts/claude-behaviour unit/replay/expect security/no-network`
  - `npm test -- C022-TS-128 C022-TS-129 unit/check/test-runner` once with Node 20
  - `npm run check`: exit 0, without a line on an output held open
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-007/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] C022-TS-119, C022-TS-120, C022-TS-122 to C022-TS-124 and C022-TS-126 to C022-TS-129 pass with every row (C022-DOD-008)
  - [ ] Since the start of CHG-022 only the two copy lists of `tests/unit/check/test-runner.test.ts` have changed
  - [ ] The full check passes
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-007/`

### C022-T-008 — Failure details of the two unsteady tests
- **Status:** todo
- **Depends on:** C022-T-006
- **Implements:** C022-REQ-106
- **Satisfies AC:** C022-AC-106.1
- **Verified by:** C022-TS-114, C022-TS-115, C022-TC-025, C022-TC-026, C022-TC-027
- **Components:** C022-COMP-003, C022-COMP-005
- **Risk refs:** C022-RISK-003, C022-RISK-009
- **Estimate:** M
- **Intent:** let both tests print what their cause can be found with (C022-IF-003, "Failure details"). Neither gets a retry, a skip or a higher limit.
- **Targets:**
  - modify `tests/integration/mcp/shell.test.ts` › `RECORDER` and the test "output caps and timeout": the process ID of each start, and the clean-up with failure details
  - modify `tests/integration/mcp/client.ts`: a clean-up with failure details beside the one of `serverWorkspace()`, which stays as it is for the other tests
  - modify `tests/integration/cap07/TS-705.test.ts`: times in the order of the runs, a judgement that planted times can reach, and the variable `SDD_TEST_TIMED_BUNDLE` (C022-ADR-001)
  - add the test files of the cases above
  - modify `docs/chg022-evidence.md`: Trial 8
- **Steps:**
  1. Write the tests and see them fail.
  2. Build the details. The attempts to remove the folder again only measure the time: the test fails in any case.
  3. Report the process ID on a line of its own. The lines `SPAWN-CALL` stay as they are, because other tests count them.
  4. Trial 8 in the clone, at the commit with the changed test. After `npm run build`, coverage mode with one filter builds both mapped bundles; in Git Bash: `SDD_TEST_COVERAGE=1 node scripts/test.mjs unit/check/encoding`. Then `C001-TS-705` runs once against the mapped `sdd.mjs`.
- **Verification:**
  - `npm test -- C022-TS-114 C022-TS-115 integration/mcp/shell integration/cap07/TS-705 unit/replay/adapters chg018`
  - `npm test -- C022-TS-114 C022-TS-115` once with Node 20
  - Trial 8: the test prints the path of the mapped bundle
  - `npm run daily-check`: exit 0
- **Done when:**
  - [ ] C022-TS-114 and C022-TS-115 pass with every row (C022-DOD-005), on Node 22 and on Node 20
  - [ ] Limit and median of `C001-TS-705` are as before, and no other test uses the new clean-up
  - [ ] Trial 8 is recorded with its decision, and the daily check passes

### C022-T-009 — Stability command, and the checks by hand
- **Status:** todo
- **Depends on:** C022-T-007, C022-T-008
- **Implements:** C022-REQ-105, C022-REQ-108, C022-REQ-109
- **Satisfies AC:** C022-AC-105.1, C022-AC-108.1
- **Verified by:** C022-TS-111, C022-TS-112, C022-TS-113, C022-TS-125, C022-TC-028, C022-TC-029, C022-TC-030, C022-TC-031
- **Components:** C022-COMP-002, C022-COMP-003, C022-COMP-004
- **Risk refs:** C022-RISK-004, C022-RISK-010, C022-RISK-013
- **Estimate:** L
- **Intent:** build `npm run stability` (C022-IF-003), and make the checks that need load or a standby before the long series rest on them.
- **Targets:**
  - add `scripts/stability.mjs`
  - modify `package.json` › `scripts`: `stability`. The version line stays
  - modify `chg022/copies.ts` with the stability copy; add the test files of C022-TS-111 and C022-TS-112
  - modify `docs/chg022-evidence.md`: C022-TS-113 and C022-TS-125
- **Steps:**
  1. Ask the conductor for the moment of the standby: P-01 starts it and ends it after 10 minutes. Keep-awake is off for this run only.
  2. Write the tests and see them fail. Then build the command. With `SDD_TEST_TIMED_BUNDLE` its result is always a trial.
  3. A load process ends by itself when the command is gone, so that a kill leaves none.
  4. Check every path mark with the spellings of C022-IF-003, "Paths". The block goes into a tracked file.
  5. Daily check and commit. Then, in a fresh clone at this commit, both rows of C022-TS-113.
  6. C022-TS-125: start the runs of both rows together, so that one standby serves both.
  7. A fault found by hand is fixed here, and the check by hand that it concerns is made again.
- **Verification:**
  - `npm test -- C022-TS-111 C022-TS-112 C022-TS-114 C022-TS-115 C022-TS-119 C022-TS-128`
  - `npm test -- C022-TS-111 C022-TS-112` once with Node 20
  - `npm run daily-check`: exit 0
  - the records of C022-TS-113 and C022-TS-125 hold the output of the commands for every row
- **Done when:**
  - [ ] C022-TS-111 and C022-TS-112 pass with every row, on Node 22 and on Node 20
  - [ ] C022-TS-113 and C022-TS-125 are recorded with every row (C022-DOD-009)
  - [ ] The daily check passes
- **Try it:** `npm run stability -- C001-TS-705 --runs 2` ends with the result block of a trial

### C022-T-010 — Stability series, causes and records
- **Status:** todo
- **Depends on:** C022-T-009
- **Implements:** C022-REQ-105
- **Satisfies AC:** C022-AC-105.1
- **Verified by:** C022-TS-107, C022-TS-108, C022-TC-032, C022-TC-033, C022-TC-034
- **Components:** C022-COMP-004, C022-COMP-005, C022-COMP-006, C022-COMP-007
- **Risk refs:** C022-RISK-003, C022-RISK-009, C022-RISK-011
- **Estimate:** L
- **Intent:** give each unsteady test the ending that its runs show. An open ending is a valid result.
- **Targets:**
  - add `docs/unsteady-tests.md`: two stability records
  - add `chg022/stability-record.ts`, the check that judges a record, and the test files of C022-TS-107 and C022-TS-108
  - modify, only when a cause is found in a test: that test or its helper
  - modify, only with P-01's consent: `src/mcp/tools/shell.ts`, the rebuilt bundles and `CHANGELOG.md`
- **Steps:**
  1. Write the check with the planted texts of C022-TS-108 and see it fail. Build it, and commit it after the daily check. The test file of C022-TS-107 comes with the records in step 10.
  2. In a fresh clone at this commit, run `npm run stability -- output-caps --runs 5` and `npm run stability -- C001-TS-705 --runs 5`. Work out the duration of both series and tell the conductor, who agrees with P-01 on their times.
  3. Run both series with their defaults, one after the other. Note what else ran on the machine.
  4. No known failure: the ending is "not reproduced, open".
  5. Known failure: look for the cause in the failure details and in survey §5. For `C001-TS-705` with no cause found, make the two trials under "Values" of the spec, 20 runs each. The mapped bundle for the second one is built as in step 4 of C022-T-008.
  6. Cause in the test: fix it in a commit of its own, without a retry that hides the failure, and run a second series under the same load at that commit.
  7. Cause in the product: change nothing. Report the evidence to the conductor, who asks P-01. With consent, fix it, run the filters for the MCP command tool (`30-impact/regression-set.md` §1) and the replays that the conductor names, write the entry in `CHANGELOG.md`, and run a second series. Without consent, the record names P-01's decision and what tracks the fault.
  8. Cause outside: the ending is "reproduced, open", and the conductor takes the question of the limit or the way of measuring to P-01.
  9. If the cause is not found within this task, write "not found". The task does not wait for one.
  10. Write both records. A reviewer appointed by the conductor reads them before the commit (C022-DOD-004). The conductor reports open endings to P-01.
- **Verification:**
  - `npm test -- C022-TS-107 C022-TS-108 integration/mcp/shell integration/cap07/TS-705`
  - `npm run daily-check`: exit 0
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-010/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] C022-TS-107 and C022-TS-108 pass with every row (with C022-T-009: C022-DOD-003)
  - [ ] The reviewer has found no fault in either record, and the review is in the evidence file (C022-DOD-004)
  - [ ] Each open ending has been reported to P-01
  - [ ] `src/` is unchanged, or P-01's consent is recorded with its date
  - [ ] The daily check passes at the last commit of this task, the final commit
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-010/`

### C022-T-011 — Evidence at the final commit
- **Status:** todo
- **Depends on:** C022-T-010
- **Implements:** C022-REQ-101, C022-REQ-102, C022-REQ-105, C022-REQ-107, C022-NFR-001
- **Satisfies AC:** C022-AC-105.1, C022-AC-107.1
- **Verified by:** C022-TS-110, C022-TS-118, C022-TC-035, C022-TC-036, C022-TC-037, C022-TC-038, C022-TC-039, C022-TC-040
- **Components:** C022-COMP-001, C022-COMP-002, C022-COMP-006
- **Risk refs:** C022-RISK-006, C022-RISK-011
- **Estimate:** M
- **Intent:** prove the Definition of Done at the final commit. This task changes no code.
- **Targets:**
  - modify `docs/chg022-evidence.md`: one entry per DoD item except C022-DOD-012 and DOD-G-06
- **Steps:**
  1. Reviews first, because they can still change the code. The conductor appoints a reviewer for C022-TS-110, C022-DOD-013 and DOD-G-04.
  2. A finding reopens the task that it concerns. Its commit is then the new final commit, and what it touches is reviewed again.
  3. Fresh clone at the final commit with its set-up. Run the tests of this change once with Node 20.
  4. At the agreed time, with nothing else running: two daily checks, then the full check. A run with a standby gap is repeated.
  5. If a daily check takes more than 20 min 0 s, give the conductor the list of slowest test files for P-01, and record P-01's decision. Do not speed up tests on your own.
  6. C022-TS-118, both rows, with the readings once a minute.
  7. Write the entries. C022-DOD-003, C022-DOD-004, C022-DOD-005 and C022-DOD-009 point to the records of the earlier tasks.
- **Verification:**
  - with Node 20: `npm test -- C022-TS unit/check/test-runner`
  - `git diff --stat <final commit> HEAD` lists files under `docs/` and `.sdd/` only
  - `node plugins/architect/scripts/sdd.mjs lint`: no new error finding against the baseline of C022-T-002
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-011/`, without secrets such as passwords, tokens and keys.
- **Done when:**
  - [ ] The three time reports stand side by side; both daily checks are within 20 min 0 s, or P-01's decision is recorded (C022-DOD-010)
  - [ ] The full check has passed with ten steps, `coverage` not skipped (C022-DOD-011, DOD-G-02)
  - [ ] C022-TS-118 is recorded with both rows (C022-DOD-007), and the three reviews name their reviewer and result
  - [ ] Every DoD item except C022-DOD-012 and DOD-G-06 has its entry, and no defect of CHG-022 is open (DOD-G-07)
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-011/`

### C022-T-012 — Archive CHG-022 with its glossary rows
- **Status:** todo
- **Archive task:** true
- **Depends on:** C022-T-011
- **Implements:** C022-REQ-104
- **Satisfies AC:** C022-AC-104.1
- **Verified by:** C022-TS-106, C022-TC-041, C022-TC-042
- **Components:** C022-COMP-006
- **Risk refs:** C022-RISK-011
- **Estimate:** S
- **Intent:** move the ten requirements into the living specification, and add by hand the glossary rows that the archive of a lite change does not carry (C022-DOD-012).
- **Targets:**
  - modify `.sdd/_living/`, and rename the change folder to `.sdd/_archive/022-cheaper-copilot-release-checks-and-stead/`, both by `sdd archive`
  - modify `.sdd/_constitution/glossary.md`: every row of "Domain terms" and "System names" of the spec
  - modify `docs/nfr-results.md` §9: the lite value of the four rows (C021-ADR-003)
  - modify `docs/chg022-evidence.md`: C022-DOD-012, DOD-G-03, DOD-G-06
- **Preconditions:** every other task `done`, no open defect, and P-01's go for the archive, given in the implementer's own session.
- **Steps:**
  1. Set this task `in-progress`; it keeps that status in the archive.
  2. Read the lines on the usage targets and on quality with `sdd gate show 022 20-plan`. Write each as the lite value with its limit, its verdict and its number of entries. A missed limit is recorded as missed.
  3. Run `sdd stale check 022`, `sdd lint` and `sdd archive 022 --dry-run`. P-01 sees the preview and every warning, and confirms.
  4. Commit the state of the change folder. Run `sdd archive 022`, then `sdd lint` again and compare the errors.
  5. Write the glossary rows. A reviewer appointed by the conductor holds each row against the archived spec.
  6. Run the daily check, then commit archive, glossary and evidence together. On a fault commit nothing, leave the files as they are and tell the conductor.
- **Verification:**
  - `node plugins/architect/scripts/sdd.mjs archive 022 --dry-run`: exit 0 before step 4
  - `npm run daily-check`: exit 0 with the change folder in the archive
  - Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-012/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive.
- **Done when:**
  - [ ] `.sdd/_living/` holds the ten requirements as added (DOD-G-06), and `sdd lint` has no new error finding (DOD-G-03)
  - [ ] The glossary holds every row, and the reviewer has found no fault (C022-DOD-012)
  - [ ] The four rows of `docs/nfr-results.md` §9 hold their lite value
  - [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/022-cheaper-copilot-release-checks-and-stead/C022-T-012/`; not required when P-01 archives the change by /architect:archive

## Test mapping

Environment of all automated cases: REF-WIN with Node 22; those of coverage mode are skipped on Node 20. Test data: the fixtures of the spec
(Acceptance, "Fixtures"). A case for a DoD item or an ADR names the scenario closest to it.

| TC | TS | Level | Location | Covers | Task | Executor |
|---|---|---|---|---|---|---|
| C022-TC-001 | C022-TS-128 | manual | evidence file, "Trials" | Trials 2 to 7 and 5b against the table of C022-ADR-002 | C022-T-001 | implementer |
| C022-TC-002 | C022-TS-101 | integration | `chg022/C022-TS-101.test.ts` | every row, without the clause on the slowest files | C022-T-002 | automated |
| C022-TC-003 | C022-TS-103 | integration | `chg022/C022-TS-103.test.ts` | the first three rows | C022-T-002 | automated |
| C022-TC-004 | C022-TS-104 | integration | `chg022/C022-TS-104.test.ts` | every row | C022-T-002 | automated |
| C022-TC-005 | C022-TS-105 | integration | `chg022/C022-TS-103.test.ts` | both rows, on the runs of C022-TC-003 | C022-T-002 | automated |
| C022-TC-006 | C022-TS-106 | integration | `chg022/C022-TS-106.test.ts` | the scenario | C022-T-002 | automated |
| C022-TC-007 | C022-TS-116 | integration | `chg022/C022-TS-116.test.ts` | every row | C022-T-003 | automated |
| C022-TC-008 | C022-TS-117 | integration | `chg022/C022-TS-117.test.ts` | both rows | C022-T-003 | automated |
| C022-TC-009 | C022-TS-116 | integration | `chg022/C022-TS-116.test.ts` | C022-ADR-001: a missing and an outdated bundle are refused; a bundle changed during the run fails it | C022-T-003 | automated |
| C022-TC-010 | C022-TS-116 | unit | `tests/unit/check/C022-TS-116-map.test.ts` | C022-ADR-001: the map is found by the length of the script, also for a copy whose folder is gone; another script gets none | C022-T-003 | automated |
| C022-TC-011 | C022-TS-119 | integration | `chg022/C022-TS-119.test.ts` | both rows | C022-T-004 | automated |
| C022-TC-012 | C022-TS-120 | integration | `chg022/C022-TS-120.test.ts` | every row | C022-T-004 | automated |
| C022-TC-013 | C022-TS-129 | unit | `tests/unit/check/C022-TS-129.test.ts` | the row on the progress line after a gap | C022-T-004 | automated |
| C022-TC-014 | C022-TS-103 | integration | `chg022/C022-TS-103.test.ts` | the row with the refused setting | C022-T-004 | automated |
| C022-TC-015 | C022-TS-102 | unit | `tests/unit/check/C022-TS-102.test.ts` | the scenario | C022-T-005 | automated |
| C022-TC-016 | C022-TS-101 | integration | `chg022/C022-TS-101.test.ts` | the clause on the slowest files | C022-T-005 | automated |
| C022-TC-017 | C022-TS-123 | unit | `tests/unit/check/C022-TS-123.test.ts` | every row | C022-T-006 | automated |
| C022-TC-018 | C022-TS-122 | integration | `chg022/C022-TS-122.test.ts` | the scenario | C022-T-006 | automated |
| C022-TC-019 | C022-TS-124 | integration | `chg022/C022-TS-124.test.ts` | the scenario, with a changed `processes.mjs` in the copy | C022-T-006 | automated |
| C022-TC-020 | C022-TS-129 | unit | `tests/unit/check/C022-TS-129.test.ts` | the four rows on the running time of a test file | C022-T-006 | automated |
| C022-TC-021 | C022-TS-126 | integration | `chg022/C022-TS-126.test.ts` | both rows | C022-T-006 | automated |
| C022-TC-022 | C022-TS-127 | integration | `chg022/C022-TS-126.test.ts` | the scenario, on the first run of C022-TC-021 | C022-T-006 | automated |
| C022-TC-023 | C022-TS-128 | integration | `chg022/C022-TS-128.test.ts` | both rows | C022-T-007 | automated |
| C022-TC-024 | C022-TS-129 | unit | `tests/unit/check/C022-TS-129.test.ts` | the five rows on `node --test` | C022-T-007 | automated |
| C022-TC-025 | C022-TS-114 | unit | `tests/unit/check/C022-TS-114.test.ts` | both rows | C022-T-008 | automated |
| C022-TC-026 | C022-TS-115 | integration | `chg022/C022-TS-115.test.ts` | every row; Windows only | C022-T-008 | automated |
| C022-TC-027 | C022-TS-114 | manual | evidence file, "Trials" | Trial 8 | C022-T-008 | implementer |
| C022-TC-028 | C022-TS-111 | integration | `chg022/C022-TS-111.test.ts` | both rows | C022-T-009 | automated |
| C022-TC-029 | C022-TS-112 | integration | `chg022/C022-TS-112.test.ts` | every row | C022-T-009 | automated |
| C022-TC-030 | C022-TS-113 | manual | evidence file, C022-DOD-009 | both rows | C022-T-009 | implementer |
| C022-TC-031 | C022-TS-125 | manual | evidence file, C022-DOD-009 | both rows, in one standby | C022-T-009 | P-01 starts and ends the standby; the implementer records |
| C022-TC-032 | C022-TS-108 | unit | `tests/unit/check/C022-TS-108.test.ts` | every row | C022-T-010 | automated |
| C022-TC-033 | C022-TS-107 | integration | `chg022/C022-TS-107.test.ts` | the scenario | C022-T-010 | automated |
| C022-TC-034 | C022-TS-107 | manual | evidence file, C022-DOD-004 | review of both records | C022-T-010 | reviewer appointed by the conductor, who wrote neither record |
| C022-TC-035 | C022-TS-110 | manual | evidence file, C022-DOD-004 | review of all commits of CHG-022 | C022-T-011 | reviewer appointed by the conductor, who wrote none of the commits |
| C022-TC-036 | C022-TS-118 | manual | evidence file, C022-DOD-007 | both rows | C022-T-011 | implementer |
| C022-TC-037 | C022-TS-103 | manual | evidence file, C022-DOD-010 | C022-NFR-001: two daily checks and one full check | C022-T-011 | implementer |
| C022-TC-038 | C022-TS-118 | manual | evidence file, C022-DOD-013 | review of both head comments and of `docs/nfr-results.md` §4 | C022-T-011 | reviewer appointed by the conductor, who wrote none of the texts |
| C022-TC-039 | C022-TS-101 | manual | evidence file, DOD-G-04 | review of the code against C022-IF-001 to C022-IF-003 | C022-T-011 | reviewer appointed by the conductor, who wrote none of the code |
| C022-TC-040 | C022-TS-119 | manual | evidence file, "Checks" | the tests of this change with Node 20 | C022-T-011 | implementer |
| C022-TC-041 | C022-TS-106 | manual | evidence file, DOD-G-06 | the daily check with the change folder in the archive | C022-T-012 | implementer |
| C022-TC-042 | C022-TS-106 | manual | evidence file, C022-DOD-012 | review of the glossary rows | C022-T-012 | reviewer appointed by the conductor, who wrote none of the rows |
| C022-TC-043 | C022-TS-103 | manual | evidence file, "Trials" | Trial 1 against the table of C022-ADR-002 | C022-T-002 | implementer |
| C022-TC-044 | C022-TS-129 | manual | evidence file, "Trials" | Trial 9 against the table of C022-ADR-002 | C022-T-004 | implementer; P-01 makes the standby |

## Risks

| ID | Risk | Likelihood | Impact | Mitigation | Concerns |
|---|---|---|---|---|---|
| C022-RISK-001 | Hotspot `scripts/test.mjs`: all output and every exit code pass through the changed runner, so a fault there shows in every run or hides a failure | medium | high | Prototype and Trials 2 to 4 before the code (C022-T-001); four small steps (C022-T-004 to C022-T-007); `tests/unit/check/test-runner.test.ts` keeps its expectations; a check at each step | C022-T-003, C022-T-004, C022-T-006, C022-T-007 |
| C022-RISK-002 | Hotspot `scripts/check.mjs`: tests and the workflow pin its output and exit code | low | medium | The filters for the project check run in C022-T-002; result lines and heading stay as they are | C022-T-002, C022-T-005, C022-T-006 |
| C022-RISK-003 | Hotspot `tests/integration/mcp/shell.test.ts` and its helper `client.ts`: many MCP tests share them, and a changed clean-up could hide their failures | medium | medium | A clean-up of its own for the one test; the MCP filters in C022-T-008; the review of C022-TS-110 | C022-T-008, C022-T-010 |
| C022-RISK-004 | Hotspot `package.json`: another session changes the version in the same file | medium | low | Only lines under `scripts` change; the implementer commits only these lines | C022-T-002, C022-T-009 |
| C022-RISK-005 | A trial shows that Node or Windows behaves otherwise than assumed, and a requirement needs a revision | medium | high | C022-T-001 makes the trials before the first change of the test runner, and Trial 9 is due before C022-T-004; fallbacks without a revision are named; a revision stops the work at once and not after the build | C022-T-001, C022-T-004, C022-T-007 |
| C022-RISK-006 | The daily check takes more than 20 minutes: 18 to 21 minutes are expected, and more in a slow run (`questions-log.md`, Round 1) | high | medium | Trial 1 with its stop rule opens C022-T-002, before anything is built; the time reports from C022-T-002 on show the trend; P-01 decides on a miss | C022-T-002, C022-T-011 |
| C022-RISK-007 | The output limit of 30 s ends a healthy `node --test` under load, and results are lost | low | high | Trial 7 measures the longest gap first (C022-T-001); the run fails and names every file without results, so no failure is hidden | C022-T-001, C022-T-007 |
| C022-RISK-008 | The runner ends a process of another session | low | high | C022-T-006 chooses by start order and compares a second time directly before the end; C022-TS-122 and C022-TS-123 with a foreign process and a reused ID | C022-T-006 |
| C022-RISK-009 | The series end without a cause, or one that only P-01 can decide on | high | low | Open endings are valid results; the steps of C022-T-010 say who decides; the task does not wait for a cause | C022-T-008, C022-T-010 |
| C022-RISK-010 | No standby comes before C022-T-004, or P-01 has no time for the one of C022-T-009, and the task waits | medium | medium | The logger of Trial 9 starts in C022-T-002 and takes any standby, such as the one for the night; that of C022-T-009 is asked for at the start of the task and serves both rows of C022-TS-125 | C022-T-004, C022-T-009 |
| C022-RISK-011 | Another session builds, tests or commits during a long run, and the run is lost or measures the wrong thing | medium | medium | Series and measurements in a clone; times agreed through the conductor; power check and a note on other work at every run | C022-T-003, C022-T-010, C022-T-011, C022-T-012 |
| C022-RISK-012 | The process list for Linux and macOS is written without a run there | medium | low | Trial 10 stays recorded as open until a Linux machine is available; if the list fails there, only the process of the file is ended | C022-T-006 |
| C022-RISK-013 | Removing a copy or clone follows a link and deletes the real packages, or leftovers fill the disk | low | high | The fixtures of C022-T-002 remove links one by one first, as the existing tests do; at least 2 GB free before each long run; only own temporary folders are removed | C022-T-002, C022-T-003, C022-T-009 |
