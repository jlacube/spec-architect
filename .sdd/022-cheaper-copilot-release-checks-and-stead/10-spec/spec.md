---
id: "C022-SPEC"
artifact: spec/lite
change: "CHG-022"
phase: 10-spec
status: draft
---
# CHG-022 — Specification (lite)

## Context

Problem, goals G-1 to G-7, non-goals NG-1 to NG-4, scope, design direction and risks: `../00-ideation/ideation.md` §2, §4, §5, §8 and §9,
approved at G1. Scope decisions: C022-DEC-002 and C022-DEC-003. P-01's answers: `questions-log.md`, Rounds 1 and 2. Figures: `measurements.md`.
"Survey" is `../00-ideation/evidence/baseline-survey.md`. Line numbers of `scripts/` and `tests/` are those of commit `e43399a4`.

The title of the change is out of date: nothing here concerns the Copilot release checks (C022-DEC-002).

### C022-CAP-01 — Project check
The only capability of this lite change, ID block 01: the checks that a developer of this repository runs take less time in daily work, show that
they are alive, come to an end, and leave a result and a working tree that can be trusted.

| Goal (ideation §4.1) | Story | Requirements |
|---|---|---|
| G-1 | C022-US-101 | C022-REQ-101 |
| G-2 | C022-US-101 | C022-REQ-102, C022-REQ-103, C022-NFR-001 |
| G-3 | C022-US-101 | C022-REQ-103, C022-REQ-104; "What stays as it is" |
| G-4 | C022-US-102 | C022-REQ-105, C022-REQ-106 |
| G-5 | C022-US-102 | C022-REQ-107 |
| G-6 | C022-US-103 | C022-REQ-108 |
| G-7 | C022-US-103 | C022-REQ-109, C022-REQ-110 |

### Personas
Numbers and meaning as in `../../_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`.

#### P-01 — Spec owner
Owns the reference machine, reads the results of long runs, and decides on archives and releases.

#### P-02 — Implementer
Runs the checks while carrying out a plan, often in a session that works unattended.

### What stays as it is
These behaviours get no requirement, because they do not change. The acceptance checks them under the requirement named.

| Behaviour | Source | Checked under |
|---|---|---|
| `npm run check` keeps its name, its ten steps, its exit code and its result line per step | G-3, NG-4; C002-REQ-601 | C022-REQ-101 |
| The option `--steps` of `scripts/check.mjs`, and the file filters and options of `npm test` | `scripts/check.mjs:76`, `scripts/test.mjs:34` | C022-REQ-101, C022-REQ-108 |
| The coverage thresholds, and the step `coverage` that reports itself as skipped on Node 20 | C001-NFR-502 | C022-REQ-107 |
| A failed batch of test files fails the run and does not stop the later batches | C021-ADR-004 | C022-REQ-110 |
| `C001-TS-705` runs alone after the other test files, with its limit of 800 ms. No unsteady test gets a retry, a skip or a higher limit while its cause is unknown | NG-3; `scripts/test.mjs:223` | C022-REQ-105; C022-REQ-110 for running alone |
| `src/mcp/tools/shell.ts`, unless a stability record confirms the cause there. Such a fix also goes into `CHANGELOG.md` | ideation §5 | C022-REQ-105 |

### Known limits
- C022-REQ-108 to C022-REQ-110 hold while each test file has a process of its own. CHG-023 puts several files into one process (C023-DEC-001); its
  specification settles what they mean for a group.
- The file limit ends test files only. A hang in another step of a check is not ended.
- When a test file is ended, a process that it started can stay: one whose parent has already ended, because nothing shows any more that it belongs
  to the file. Here C022-REQ-109 is narrower than G-7. The line of the ended file says so.
- A process that stays can keep the output of its test file open. The run then fails, and results can be lost, at worst those of nearly all files of the
  batch, failed tests among them. This limits what C022-US-103 promises. The output names every file whose results are missing (C022-IF-002, "Output held
  open").
- No line can appear during a standby. The gap shows afterwards, by the clock times of the progress lines.

## Stories

### C022-US-101 — A shorter check for daily work that shows where its time goes
- **As a** P-02 implementer
- **I want** a check that runs the test suite once, reports its times, and says what it leaves out
- **So that** I can check each piece of work without waiting for the coverage run, and nobody takes the short check for the full one
- **Value / outcome:** about 16 and 14 minutes instead of 43 and 40 in the two measured runs (`measurements.md` §1, §5)
- **Priority:** Must · **Size hint:** M · **Capability:** C022-CAP-01
- **Context & notes:** Q-dailytime-01 and Q-fullcheck-01 are decided. Of the full check, the daily check lacks only the coverage threshold: the lint fixtures also run in the step `tests` (ideation §8).
- **Out of scope:** making single tests or steps faster; the check on P-01's second machine; the approved plan of CHG-021, which keeps the full check at each commit of a source task (ideation §5).
- **Requirements:** C022-REQ-101, C022-REQ-102, C022-REQ-103, C022-REQ-104
- **Traces to:** ideation §4.1 G-1 to G-3, §8 "Two checks"; Q-dailytime-01, Q-fullcheck-01

### C022-US-102 — Results and a working tree that can be trusted
- **As a** P-02 implementer
- **I want** the two unsteady tests settled on evidence, and a coverage run that never changes my tracked files
- **So that** a red check points at a fault, and a stopped check leaves nothing to clean up before a commit
- **Value / outcome:** each unsteady test has a recorded ending; no measuring bundle can reach a commit
- **Priority:** Must · **Size hint:** M · **Capability:** C022-CAP-01
- **Context & notes:** Q-runs-01 and Q-load-01 are decided. The causes are not known (survey §5), so no fix is promised: each of the three endings of G-4 meets the story. Coverage in a copy of the repository or by an override of the paths stays open for the plan (ideation §11).
- **Out of scope:** the other unsteady items that survey §5 names.
- **Requirements:** C022-REQ-105, C022-REQ-106, C022-REQ-107
- **Traces to:** ideation §4.1 G-4 and G-5, §8 "Unsteady tests" and "Coverage"; Q-runs-01, Q-load-01

### C022-US-103 — A test run that shows it is alive and comes to an end
- **As a** P-01 spec owner who lets long checks run unattended
- **I want** a regular line that names the running test files, and a stop for a test file that hangs
- **So that** I see within a minute whether a run still works, and one hanging file does not cost me the results of the others
- **Value / outcome:** a standstill like the one of 2027-01-01 can be read from the output, with its start and its end
- **Priority:** Must · **Size hint:** M · **Capability:** C022-CAP-01
- **Context & notes:** Q-progress-01 is decided. That standstill was a standby of the laptop (ideation §2), so the line carries the clock time, and a standby does not count towards the limit.
- **Out of scope:** keeping the laptop awake; ending a check step other than a test file.
- **Requirements:** C022-REQ-108, C022-REQ-109, C022-REQ-110
- **Traces to:** ideation §4.1 G-6 and G-7, §8 "Progress and hanging tests"; C022-DEC-003; Q-progress-01

## Requirements

Terms, system names and values: Domain notes. Commands, output forms and settings: Interfaces.

**Living requirements touched by this change.** None is modified, so all ten requirements are ADDED.

| Living requirement | In this change |
|---|---|
| C002-REQ-601 | Keeps its text: `npm run check` runs the same steps and fails in the same cases (`scripts/check.mjs:25-74`) |
| C001-REQ-705 | Keeps its text and its scenario `C001-TS-705`; the limit of C001-NFR-102 stays |
| C002-REQ-406 | Keeps its text, also when the cause of the EBUSY failure is fixed in `src/mcp/tools/shell.ts` |

C001-NFR-502 has no entry in `_living/`; its text in the archive of CHG-001 stays too.

### C022-REQ-101 — Time report at the end of a check
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the last step of a project check has ended, THE project check SHALL print a time report.
- **Rationale:** G-1. Today no time is printed per step or per file (ideation §2). The report also comes when a step has failed. Ten files, as in `measurements.md` §3; its figures add up test durations, while the report gives the running time of the file, so the two are close but not equal.
- **Stories:** C022-US-101
- **Priority:** Must
- **Acceptance:** C022-AC-101.1

### C022-REQ-102 — Steps of the daily check
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the daily check is started, THE project check SHALL run every step of the full check except `coverage` and `fixtures`, and exit non-zero if any of them fails.
- **Rationale:** G-2. The suite then runs once, in the step `tests`, on the shipped bundles (ideation §8). Steps that a test starts itself do not count. A step added to the full check later joins the daily check too.
- **Stories:** C022-US-101
- **Priority:** Must
- **Acceptance:** C022-AC-102.1

### C022-REQ-103 — The daily check says that it is not the full one
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a daily check ends, THE project check SHALL end its output with a notice that this was not the full check, naming the steps left out and the command of the full check.
- **Rationale:** G-3; ideation §9, the risk that the full check is forgotten because the short one is green. The notice also comes after a failed daily check.
- **Stories:** C022-US-101
- **Priority:** Must
- **Acceptance:** C022-AC-103.1

### C022-REQ-104 — README states when the full check is due
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL describe the daily check and the full check with the rule that the full check passes at the end of each milestone (in a lite plan: at each checkpoint), before a change is archived and before a release.
- **Rationale:** G-3; Q-fullcheck-01. The README names only `npm run check` today, in one comment line (`README.md:136`).
- **Stories:** C022-US-101
- **Priority:** Must
- **Acceptance:** C022-AC-104.1

### C022-REQ-105 — Each unsteady test reaches a recorded ending
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL hold for each unsteady test a stability record with one of the endings "fixed", "reproduced, open" and "not reproduced, open".
- **Rationale:** G-4; Q-runs-01, Q-load-01. The endings are defined under "Endings of an unsteady test". None of them is a promise: which one applies follows from the runs. An open test is reported to P-01 as open.
- **Stories:** C022-US-102
- **Priority:** Must
- **Acceptance:** C022-AC-105.1

### C022-REQ-106 — An unsteady test prints what its cause can be found with
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an unsteady test ends with its known failure, THEN THE test suite SHALL print the failure details of that test.
- **Rationale:** G-4; survey §5, "Settles it". Today the EBUSY message does not show which process holds the folder, and `C001-TS-705` prints its times sorted (`tests/integration/cap07/TS-705.test.ts:34`). The details serve the runs of C022-REQ-105, and a failure after them when a test stays open.
- **Stories:** C022-US-102
- **Priority:** Must
- **Acceptance:** C022-AC-106.1

### C022-REQ-107 — A coverage run leaves the working tree as it was
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE coverage run SHALL change the content of no tracked file and of no shipped bundle in the working tree at any moment between its start and its end.
- **Rationale:** G-5. Today it overwrites both shipped bundles and restores them only when it is not killed (`scripts/test.mjs:157-201`, `scripts/check.mjs:60-69`; survey §6). A run that changes nothing needs no restoring, so a stop at any moment does no harm. The thresholds and what they measure stay (C001-NFR-502).
- **Stories:** C022-US-102
- **Priority:** Must
- **Acceptance:** C022-AC-107.1

### C022-REQ-108 — Progress line while test files run
- **Delta:** ADDED
- **Pattern:** state-driven
- **Statement:** WHILE a test file runs, THE test runner SHALL print once per progress interval a line with the clock time and the name of every test file that is running.
- **Rationale:** G-6; C022-DEC-003. The step `tests`, the step `coverage` and `npm test` all use the test runner, which prints nothing of its own today until a batch has ended (`scripts/test.mjs:264`, `:336`, `:343`). The clock time shows a standby as a gap between two lines. A run shorter than the interval prints no line.
- **Stories:** C022-US-103
- **Priority:** Must
- **Acceptance:** C022-AC-108.1

### C022-REQ-109 — A hanging test file is ended with its own processes only
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the running time of a test file exceeds the file limit, THEN THE test runner SHALL end the processes of that test file and no process of another test file or from outside the run.
- **Rationale:** G-7; C022-DEC-003. The limits of single tests are no replacement: a test that waits for a child process in a synchronous call blocks the timer of its own limit (`tests/unit/check/test-runner.test.ts:64`, read from code). Other sessions work on the same machine, and Windows reuses process IDs; "Processes of a test file" says how the two are kept apart. A `node --test` that the test runner has started itself is neither; C022-IF-002, "Output held open", says when it is ended.
- **Stories:** C022-US-103
- **Priority:** Must
- **Acceptance:** C022-AC-109.1

### C022-REQ-110 — An ended test file fails the run, and the others still run
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the test runner has ended a test file at the file limit or a `node --test` at the output limit, THE test runner SHALL run the other test files of the run and then end the run as failed, with a line that names the files concerned and the limit that applied.
- **Rationale:** G-7. The line gives the limit, so that a file that was only slow can be told from one that hung (ideation §9). At the output limit the files concerned are the one that holds the output and those whose results are missing (C022-IF-002, "Output held open"). Nothing is retried (NG-3). The output limit is needed because a process that a test file leaves behind can keep `node --test` waiting without end, also after a file that ended by itself (general knowledge, not tried here).
- **Stories:** C022-US-103
- **Priority:** Must
- **Acceptance:** C022-AC-110.1

## Acceptance

**Level.** 23 of the 27 scenarios are automated (`node:test`, no cost) and run in the step `tests`. None starts the real suite, and none puts load on
the machine. They run beside other test files, so their time bounds leave room for a busy machine; exact limits are checked with planted clock times
(C022-TS-129). The other four are done once for this change, with an executed record:

| Scenario | How | Why not automated |
|---|---|---|
| C022-TS-110 | reviewed at the final commit | it judges the commits of this change, which a later change would alter |
| C022-TS-113 | by hand | the load on all processors would disturb the tests beside it |
| C022-TS-118 | by hand | it is the real coverage run, 26 to 27 minutes (`measurements.md` §1) |
| C022-TS-125 | by hand | it needs a standby of the computer. Even a suspended test runner would cost more than 60 s in every check, so C022-TS-129 covers the arithmetic of the gap with planted clock times |

**Few runs.** Scenarios with the same state share a run where their text says so. In an outline with the column "given to", the row `command` runs the
real command, and each row `function` gives the same input to the function with which that command reads it.

**Time.** The automated scenarios take an estimated 5.2 minutes of test time together, most of it waiting for a limit. Spread over the processors as in
the timing run (5,355 s of tests in 946 s, `measurements.md` §1, §3) this adds about 55 seconds to a daily check. Nothing of this was measured.

**Fixtures.** Each is a temporary folder of its own; nothing in the repository or in a shipped file is altered to get a failure.

- "Runner copy": the real `scripts/test.mjs` with what it needs, and planted test files that do only what the scenario says. "Coverage mode" is
  `SDD_TEST_COVERAGE=1`; its scenarios need Node 22, because on Node 20 the step is skipped (C001-NFR-502).
- "Check copy": a runner copy with the real `scripts/check.mjs` and `package.json`. Planted programs stand for Claude Code and for every step that
  does not use the test runner; each notes its start and passes, unless the scenario says otherwise. Its test files are
  `tests/unit/lint/fixtures.test.ts`, one other and the planted timing file, unless the scenario says otherwise. Small planted sources, covered in
  full by the planted tests, stand for `src/`.
- "Coverage copy": a runner copy in a git repository without uncommitted changes, with the `.gitignore` of this repository, small planted sources for
  both shipped bundles and both bundles built from them.
- "Stability copy": a runner copy in a git repository, with a planted build script and, at the paths of the two unsteady tests, planted tests of the
  same names.
- "The planted timing file" stands at `tests/integration/cap07/TS-705.test.ts`, the place of the file that the test runner runs alone.

**Complete record.** A stability record is complete when

- it has the five fields of C022-IF-003, "Stability records", in their order, each with a value of that table;
- every series has the heading `### Series of …`, all lines of the printed form, 100 runs, the load stated for its test (Values, "Stated load"), and
  the line on other work;
- each known failure is counted and listed with its failure details, and a list of processes ends with the number of the others;
- the series, the cause, the fix and the decision fit the ending (Domain notes, "Endings of an unsteady test");
- it holds no absolute path, because such a path can hold the user name.

#### C022-AC-101.1 — Every check ends with its times, whatever the result
```gherkin
Scenario Outline: C022-TS-101 — end of "<command>" when <state>
  Given the check copy, in which the planted step "structure" waits 2 seconds and <state>
  When "<command>" runs
  Then standard output ends with the time report and the result lines, in the form of C022-IF-001 and without the notice
  And the time report has one line for each of <timed>, in this order, and then "whole check"
  And the line of "structure" gives at least 2.0 s, and "whole check" gives no less than any step and no more than the caller measured
  And a block of slowest test files follows for <blocks> and for no other step, with every file that the step ran, the planted timing file included
  And the result lines stand under "=== npm run check ===", with "FAIL" for <failed> only, and the exit code is <exit>
  Examples:
    | command                                                    | state                         | timed                          | blocks             | failed    | exit |
    | npm run check                                              | every step passes             | the ten steps of today         | tests and coverage | no step   | 0    |
    | node scripts/check.mjs --steps structure,typecheck,encoding | "typecheck" fails            | structure, typecheck, encoding | no step            | typecheck | 1    |
    | node scripts/check.mjs --steps structure,validate          | Claude Code is not found      | structure                      | no step            | no step   | 0    |
    | node scripts/check.mjs --steps structure,tests             | there is no test file         | structure, tests               | no step            | tests     | 1    |
```
Note: on Node 20 the step `coverage` of the first row is skipped, so it has neither a time line nor a block.

```gherkin
Scenario: C022-TS-102 — the ten slowest test files, the longest running time first
  Given the running times of the step "tests" are 1.0 s for "tests/unit/f01.test.ts", 2.0 s for "tests/unit/f02.test.ts" and so on up to 12.0 s for "tests/unit/f12.test.ts"
  When the project check makes the block of the slowest test files from them
  Then the block has the heading "slowest test files of tests, running time" and ten lines, from "    12.0 s  tests/unit/f12.test.ts" down to "     3.0 s  tests/unit/f03.test.ts"
```
Note: the times are planted, because on a busy machine a file that ends at once can take longer than one that waits.

#### C022-AC-102.1 — The daily check runs eight steps and fails when one of them fails
```gherkin
Scenario Outline: C022-TS-103 — daily check when <state>
  Given the check copy, in which <state>
  When "npm run daily-check" runs
  Then the steps that ran are typecheck, validate, build, tests, encoding, structure, targets and tarball, in this order
  And these are the steps of the full check in the first run of C022-TS-101 without "fixtures" and "coverage"
  And no test file has run more than once
  And the result lines stand under "=== npm run daily-check ===", with "<result>" for "<step>", and the exit code is <exit>
  Examples:
    | state                                       | step      | result | exit |
    | every step passes                           | tests     | PASS   | 0    |
    | "typecheck" fails                           | typecheck | FAIL   | 1    |
    | one planted test fails                      | tests     | FAIL   | 1    |
    | SDD_TEST_FILE_LIMIT_SECONDS is set to "60s" | tests     | FAIL   | 1    |
```
Note: that a skipped step does not fail a check is part of C022-TS-101.

```gherkin
Scenario Outline: C022-TS-104 — refused call with "<arguments>"
  Given the check copy
  When the <given to> of the project check gets "<arguments>"
  Then it refuses them with "<message>"
  And the command has printed the message on standard error, has started no step and has the exit code 1
  Examples:
    | given to | arguments                 | message                                     |
    | command  | --daily --steps structure | --daily and --steps cannot be used together |
    | function | --steps structure --daily | --daily and --steps cannot be used together |
    | function | --steps foo               | unknown step foo                            |
```

#### C022-AC-103.1 — The last line of a daily check names what is missing
```gherkin
Scenario Outline: C022-TS-105 — notice of a daily check when <state>
  Given the run of C022-TS-103 in which <state>
  When its output is read
  Then the last two lines on standard output are an empty line and "This was the daily check, not the full check. Steps left out: fixtures, coverage. Full check: npm run check"
  Examples:
    | state             |
    | every step passes |
    | "typecheck" fails |
```
Note: that the other calls give no notice is part of C022-TS-101.

#### C022-AC-104.1 — The README gives both commands and the rule
```gherkin
Scenario: C022-TS-106 — both checks in the section "Developing"
  Given "README.md" and "package.json" of the repository
  When the section "Developing" is read
  Then its command list has exactly one line that begins with "npm run daily-check" and one that begins with "npm run check"
  And below the list stands the sentence of C022-IF-001, "README", word for word
  And "package.json" has the scripts "check" with "node scripts/check.mjs" and "daily-check" with "node scripts/check.mjs --daily"
```

#### C022-AC-105.1 — Both unsteady tests have a complete record, and no failure is hidden
```gherkin
Scenario: C022-TS-107 — the two stability records of the repository
  Given "docs/unsteady-tests.md" of the repository
  When it is read
  Then its sections are "output-caps" and "C001-TS-705" and no other
  And each of them is a complete record with one of the endings "fixed", "reproduced, open" and "not reproduced, open"
```

```gherkin
Scenario Outline: C022-TS-108 — a record with the ending "<ending>" and <content> is <judgement>
  Given a planted text of a stability record of "output-caps", or of "C001-TS-705" where the row says so, with the ending "<ending>" and <content>, otherwise complete
  When the check of C022-TS-107 judges it
  Then it finds the record <judgement>
  Examples:
    | ending               | content                                                                                                    | judgement  |
    | fixed                | a series with 3 known failures, the cause, the commit of the fix and a later series with 0                 | complete   |
    | reproduced, open     | a series with 1 known failure, the cause "not found" and the decision "not needed"                         | complete   |
    | reproduced, open     | a series with 1 known failure, a cause "outside: …" and the decision "awaited"                             | complete   |
    | reproduced, open     | a cause "in the product: …", the fix "none, tracked in …" and a decision of P-01 with its date             | complete   |
    | reproduced, open     | for "C001-TS-705" a series with 1 known failure and the cause "not found" with the results of both trials  | complete   |
    | not reproduced, open | a series with 0 known failures                                                                             | complete   |
    | not reproduced, open | for "C001-TS-705" a series with the load "none" and 0 known failures                                       | complete   |
    | fixed                | a series with 3 known failures and no later one                                                            | incomplete |
    | fixed                | a later series with 1 known failure                                                                        | incomplete |
    | fixed                | a later series under fewer load processes than logical processors                                          | incomplete |
    | fixed                | the fix "none"                                                                                             | incomplete |
    | reproduced, open     | a series with 0 known failures                                                                             | incomplete |
    | reproduced, open     | a cause "in the product: …" and the decision "not needed"                                                  | incomplete |
    | reproduced, open     | for "C001-TS-705" the cause "not found" without the result of the trial against the mapped bundle          | incomplete |
    | not reproduced, open | a series with 1 known failure                                                                              | incomplete |
    | not reproduced, open | a series of 99 runs                                                                                        | incomplete |
    | not reproduced, open | a trial of 100 runs without load in place of the series                                                    | incomplete |
    | not reproduced, open | for "C001-TS-705" a series with 8 load processes                                                           | incomplete |
    | not reproduced, open | "no" under "Prints its failure details"                                                                    | incomplete |
    | reproduced, open     | a known failure without its failure details                                                                | incomplete |
    | reproduced, open     | a list of processes without the number of the others                                                       | incomplete |
    | reproduced, open     | the path of a temporary folder in full, without "<tmp>"                                                    | incomplete |
```
Note: `<tmp>` stands as written. The planted texts show that the check tells the endings apart; they are no result of a test.

```gherkin
Scenario: C022-TS-110 — no unsteady test passes by a retry, a skip or a higher limit (reviewed)
  Given all commits of CHG-022 and "docs/unsteady-tests.md"
  When a reviewer who wrote none of them reads the changes
  Then neither unsteady test nor the test runner has gained a retry, a skip or a wait that hides the known failure
  And the limit of "C001-TS-705" is 800 ms on the median of five times, unless its record gives a decision of P-01 on it
  And "src/mcp/tools/shell.ts" is unchanged, unless the record of "output-caps" gives a confirmed cause there and "CHANGELOG.md" names the fix
```

```gherkin
Scenario Outline: C022-TS-111 — result of a trial of "<test>"
  Given the stability copy, a progress interval of 1 second and a file limit of 10 seconds, in which <behaviour>
  When "npm run stability -- <test> <options>" runs
  Then the last block on standard output begins with "### Trial of", has the form of C022-IF-003 and gives <commit>, the load "none" and <runs> runs
  And it lists <known> under "Known failures" and <other> under "Other failures"
  And at least one line "[HH:MM:SS] <test>: <done> of <runs> runs done" came before it, with the local time and the number of runs done
  And the output of a failed run is printed, that of a passed run is not
  And the build script has run once, no tracked file has changed except by it, and the exit code is 0
  Examples:
    | test        | options            | runs | commit | behaviour | known | other |
    | C001-TS-705 | --runs 4           | 4    | the commit of the copy | run 1 passes, run 2 prints the failure details of C022-IF-003 and fails, run 3 fails with "planted error: " and the full paths of an invented file "a.txt" in the temporary, the home and the repository folder, run 4 never ends | "run 2: median 964 ms, limit 800 ms, times in run order: 568, 1058, 964, 854, 993 ms" | run 3 with "planted error: <tmp>/a.txt, <home>/a.txt, <repo>/a.txt" and run 4 with "ended at the file limit of 10 s" |
    | output-caps | --runs 1 --no-load | 1    | the commit of the copy and ", with uncommitted changes", because the planted build script changes the tracked bundle | the test waits 3 seconds, prints failure details whose list holds its own process, one that it has started and one that ran before the command, and fails; another test of the file fails always | run 1 with its path, its own process, the started one and "; others: 1" | nothing |
```
Note: `<done>` stands for a number; `<tmp>`, `<home>` and `<repo>` stand as written. The copy lies in the temporary folder, so its paths also show that the
longest folder counts. The planted failures exist in the copy only; a trial proves no ending.

```gherkin
Scenario Outline: C022-TS-112 — refused call of the stability command with "<arguments>"
  Given the stability copy
  When the <given to> of the stability series gets "<arguments>"
  Then it refuses them with the usage line of C022-IF-003
  And the command has printed that line on standard error, has started neither the build nor a run, and has the exit code 1
  Examples:
    | given to | arguments                    |
    | command  | output-caps --runs 0         |
    | function |                              |
    | function | shell                        |
    | function | output-caps --runs 1001      |
    | function | output-caps --runs 1.5       |
    | function | output-caps --load --no-load |
```

```gherkin
Scenario Outline: C022-TS-113 — the load ends with the command that <end> (by hand)
  Given REF-WIN, where "npm run stability -- output-caps --runs 5" has begun its second run, with one computing process per logical processor since before the first
  When the command <end>
  Then none of these load processes runs 10 seconds later
  Examples:
    | end                                                            |
    | comes to its end                                               |
    | is killed, its own process only, without a chance to clean up |
```

#### C022-AC-106.1 — A known failure brings its details along
```gherkin
Scenario Outline: C022-TS-114 — "C001-TS-705" with the times <times> ms
  Given five times of <times> ms, measured in this order
  When the judgement that "C001-TS-705" uses gets them
  Then the test <result>
  And its output holds <line>
  Examples:
    | times                    | result | line                                                                                                                       |
    | 568, 1058, 964, 854, 993 | fails  | "known failure of C001-TS-705: median 964 ms, limit 800 ms, times in run order: 568, 1058, 964, 854, 993 ms"               |
    | 700, 900, 800, 750, 850  | passes | no line with "known failure"                                                                                               |
```

```gherkin
Scenario Outline: C022-TS-115 — "output caps and timeout" when its folder is held and <state> (Windows)
  Given a temporary folder of the kind that the test uses, the working folder of a planted process that counts as started by the server, and <state>
  When the clean-up that the test uses removes the folder
  Then it fails with "EBUSY" and prints "known failure of output-caps: EBUSY <tmp>/" with the name of the folder
  And the second line is "started by the server and still running at the failure (name, process ID): " with the name and the ID of the planted process
  And the third line is <folder>, and the fourth is <list>
  And the output holds no command line and no absolute path
  Examples:
    | state                                                                                                | folder                                     | list                                            |
    | the planted process runs on                                                                          | "folder not removed within 5 s"            | the list of C022-IF-003                         |
    | the planted process is ended 1 second after the clean-up has begun                                   | "folder removed <ms> ms after the failure" | the list of C022-IF-003                         |
    | the planted process is ended 1 second after the clean-up has begun and the processes cannot be listed | "folder removed <ms> ms after the failure" | "processes could not be listed: " with a reason |
```
Note: `<tmp>` stands as written, `<ms>` for a number. In the first row the list holds the planted process with its ID, its parent ID and its age, and the
process of the test stands first. The planted process holds the folder, so nothing in the product is made to fail.

#### C022-AC-107.1 — Tracked files and shipped bundles stay as they were, also after a kill
```gherkin
Scenario Outline: C022-TS-116 — coverage by "<way>" when <state>
  Given the coverage copy, in which <state> and a planted leftover stands in the fixed place of C022-IF-002, "Files of a coverage run"
  And one test file starts the CLI, and one reads, by absolute path, both shipped bundles of the working tree in which the run was started
  When <way> runs
  Then every tracked file and both shipped bundles have the same bytes and the same time of last change as before the run
  And the test file has read the bytes from before the run, and the planted leftover has gone
  And "coverage/lcov.info" gives a line of "src/cli.ts" that only the started CLI reaches as covered
  And the exit code is <exit>
  Examples:
    | way                                                | state            | exit  |
    | "node scripts/check.mjs --steps coverage"          | every test passes | 0    |
    | "node scripts/test.mjs", in coverage mode by hand  | every test passes | 0    |
    | "node scripts/test.mjs", in coverage mode by hand  | one test fails    | not 0 |
```
Note: a write that is taken back before the end would show in the time of last change.

```gherkin
Scenario Outline: C022-TS-117 — a coverage run killed when <moment>
  Given the coverage copy, in which "node scripts/test.mjs" runs in coverage mode and <moment>
  When the process of the test runner is killed without a chance to clean up
  Then every tracked file and both shipped bundles have the same bytes as before the run
  And "git status --porcelain" is empty, so git ignores whatever the run has left
  Examples:
    | moment                                |
    | its first line of output has appeared |
    | a test file is running                |
```

```gherkin
Scenario Outline: C022-TS-118 — the real coverage run <end> (by hand)
  Given the repository on REF-WIN with Node 22, no uncommitted change and nobody working in it
  When "node scripts/check.mjs --steps coverage" runs and <end>
  Then "git status --porcelain" is empty and both shipped bundles have the same hash, before the run, once a minute during it and after it
  And <result>
  Examples:
    | end                                            | result                                                                                   |
    | comes to its end                               | it prints the thresholds 85.00% for lines and 75.00% for branches and "PASS" for coverage |
    | is killed with its child processes after 10 minutes | no command was needed to restore a file                                             |
```

#### C022-AC-108.1 — A line per interval names the running test files
```gherkin
Scenario Outline: C022-TS-119 — progress lines <mode>
  Given the runner copy, a progress interval of 1 second, a file limit of 600 seconds and the test files "tests/unit/p1.test.ts", "tests/unit/p2.test.ts", "tests/unit/p3.test.ts" and "tests/unit/q.test.ts"
  And "p1.test.ts" ends only after "p3.test.ts" has noted its end, and the two others note their end 4 seconds after they and "p1.test.ts" have started
  And "p2.test.ts" fails when it, or a process that it starts, sees one of the two settings
  When "node scripts/test.mjs unit/p --test-concurrency=2" runs <mode>
  Then each progress line stands on a line of its own on standard output, in the form of C022-IF-002 and with the local time
  And from the start of "p1.test.ts" to its end, the clock times show no span of more than 5 seconds without a line
  And the first line comes no sooner than 1 second after the start of the command, there are no more lines than the command took seconds, and none follows the results of "node --test"
  And while the first two files run, a line ends with "0 of 3 test files done, 2 running: " and the paths of "p1.test.ts" and "p2.test.ts" in either order
  And while the third file runs beside the first, a line ends with "1 of 3 test files done, 2 running: tests/unit/p1.test.ts, tests/unit/p3.test.ts"
  And "q.test.ts" has not run, the output holds "running 3 test file(s): " and the exit code is 0
  Examples:
    | mode             |
    | without coverage |
    | in coverage mode |
```

```gherkin
Scenario Outline: C022-TS-120 — settings: progress "<progress>", limit "<limit>"
  Given the runner copy, with SDD_TEST_PROGRESS_SECONDS set to "<progress>" and SDD_TEST_FILE_LIMIT_SECONDS set to "<limit>"
  When the <given to> of the test runner reads them
  Then the result is <result>
  And there is one line for each refused value and for no other, of the form "SDD_TEST_FILE_LIMIT_SECONDS must be a whole number from 1 to 86400: 60s", with its name and value
  And the command has printed these lines on standard error, has built nothing, has started no test file and has the exit code 1
  Examples:
    | given to | progress | limit | result                                       |
    | command  | 0        | 60s   | both values refused                          |
    | function | -5       |       | the progress interval refused                |
    | function | 86401    |       | the progress interval refused                |
    | function |          | 1.5   | the file limit refused                       |
    | function |          | 060   | the file limit refused                       |
    | function |          |       | the figures under "Values", 60 s and 1,200 s |
    | function | 1        | 86400 | 1 s and 86,400 s                             |
```
Note: an empty cell stands for an empty value, and the function gives the same for a variable that is not set. That the test files do not see the settings
is part of C022-TS-119.

#### C022-AC-109.1 — Only processes shown to belong to the hanging file are ended
```gherkin
Scenario: C022-TS-122 — a hanging test file with its processes, beside a process of somebody else
  Given the runner copy, a file limit of 10 seconds and a process of the same program name, started before the run and not by it
  And "tests/unit/hang.test.ts", which starts a process that starts another one, apart from itself and with an output of its own, and ends
  And the same file then waits without end for a child process in a synchronous call, and "tests/unit/other.test.ts" ends after 1 second
  When "node scripts/test.mjs" runs
  Then the process of "hang.test.ts" has ended, no sooner than 10 and no later than 60 seconds after its start, and the child it waited for has ended too
  And the process started before the run still runs, and so does the one whose parent has ended, because nothing shows any more that it belongs to the file
  And the run has come to its end although that process still runs, and "other.test.ts" has passed
  And standard error holds a line "[HH:MM:SS] ended at the file limit of 10 s: tests/unit/hang.test.ts; processes whose parent had ended were not looked for", with the local time
```
Note: the upper bound leaves room for a busy machine; how soon the ending begins is part of C022-TS-129. The test ends the two processes that are left.

```gherkin
Scenario Outline: C022-TS-123 — choice from a planted process list: <process>
  Given a process list in which the test file runs in process 4312, started at 14:00:05.000, and <process>
  When the processes of the test file are chosen and ended
  Then process <ID> is <outcome>
  Examples:
    | process                                                                                          | ID   | outcome      |
    | 9044 with parent 4312, started at 14:00:06.000                                                   | 9044 | ended        |
    | 9044 with parent 4312, started at 14:00:05.000                                                   | 9044 | ended        |
    | 9044 with parent 4312, started at 13:59:00.000                                                   | 9044 | left running |
    | 9120 with parent 9044, started one second after it, and 9044 with parent 4312, from 14:00:06.000 | 9120 | ended        |
    | 9120 with parent 9044, started one second after it, and 9044 with parent 4312, from 13:59:00.000 | 9120 | left running |
    | 9120 with parent 9044, started at 14:00:07.000, and no process 9044                              | 9120 | left running |
    | 9120 with parent 5000, the process of another test file                                          | 9120 | left running |
    | 9044 with parent 4312, from 14:00:06.000, whose ID has another start time directly before the end | 9044 | left running |
    | 9044 with parent 4312, which started only after the first list was taken                         | 9044 | ended        |
```

```gherkin
Scenario: C022-TS-124 — the processes cannot be listed
  Given the runner copy, a file limit of 10 seconds, a hanging test file, another test file that passes, a process started before the run, and no way to list processes
  When "node scripts/test.mjs" runs
  Then the process of the hanging file has ended and the process started before the run still runs
  And the line of the ended file on standard error ends with "; its other processes could not be listed"
  And the other test file has passed and the exit code is not 0
```

```gherkin
Scenario Outline: C022-TS-129 — limits with planted values: <situation>
  Given the figures under "Values", planted clock times, one second apart except in the gap that a row names, and planted test result lines
  When <situation>
  Then <judgement>
  Examples:
    | situation                                                                                                     | judgement                                     |
    | a test file has run for 1,200 s                                                                               | it goes on                                    |
    | a test file has run for 1,205 s                                                                               | its ending has begun                          |
    | a test file has run for 1,800 s by the clock, 600 s of them in one gap                                        | it goes on                                    |
    | a test file has run for 1,205 s by the clock, 60 s of them in one gap                                         | its ending has begun                          |
    | the last running file of a "node --test" ended 30 s ago, and no test result line has come since               | "node --test" goes on                         |
    | the last running file of a "node --test" ended 35 s ago, 5 s of them in one gap, and no test result line has come since | the ending of "node --test" has begun |
    | the last running file of a "node --test" ended 630 s ago, 600 s of them in one gap, and no test result line has come since | "node --test" goes on            |
    | the last running file of a "node --test" ended 95 s ago, and the last test result line came 40 s ago, 10 s of these 40 in one gap | "node --test" goes on     |
    | a "node --test" is ended at the output limit, the final test result lines of all its files are there, and nothing shows which file holds the output | both lines on it end with "output held open for 30 s by a test file that could not be identified; no results missing" |
    | test files run on after a gap of 600 s                                                                        | one progress line comes for the gap, not ten |
```
Note: a gap of exactly 60 s is no standby gap, and a gap of exactly 5 s is not left out of the output limit, so both count.

```gherkin
Scenario Outline: C022-TS-125 — a standby of 10 minutes during <run> (by hand)
  Given REF-WIN and <run>, with the progress interval of 60 seconds
  When the computer goes into standby and wakes up 10 minutes later
  Then two progress lines that follow each other are at least 10 minutes apart by their clock times, and from the second on one comes per minute
  And <result>
  Examples:
    | run                                                                                  | result                                                                    |
    | a run of the runner copy whose one test file computes for 4 minutes, at a file limit of 360 seconds | the file is not ended and passes                             |
    | a trial of the stability copy with 6 runs of 1 minute each, without load             | the result says "6; repeated after a standby gap: 1" under "Runs"         |
```

#### C022-AC-110.1 — The rest of the run goes on, and the end names the ended file
```gherkin
Scenario Outline: C022-TS-126 — <hanging> among other test files, <mode>
  Given the <copy> with a file limit of 10 seconds, <hanging>, three test files that pass and the planted timing file, each noting its start, and its end if it has one
  When "<command>" runs <mode>
  Then the three files and the planted timing file have passed, and the timing file has started after the end of every other file
  And each hanging file has started once and counts as failed
  And the output of the test runner ends, after the line "network calls during the tests: 0 (C001-NFR-202)", with one line "ended at the file limit of 10 s: " and the source path per hanging file
  And <coverage>, and the exit code is not 0
  Examples:
    | copy        | hanging           | command                                        | mode                                | coverage                                                                                    |
    | check copy  | two hanging files | node scripts/check.mjs --steps tests,structure | without coverage                    | no folder "coverage" was written                                                            |
    | runner copy | one hanging file  | node scripts/test.mjs                          | in coverage mode, in batches of two | "coverage/lcov.info" does not exist and only the batch of the hanging file is named as lost |
```

```gherkin
Scenario: C022-TS-127 — the project check repeats the ended files
  Given the first run of C022-TS-126, whose hanging files are "tests/unit/hang1.test.ts" and "tests/unit/hang2.test.ts"
  When the closing output of the project check is read
  Then the line "FAIL  unit and integration tests" is followed by one line "      ended at the file limit of 10 s: " and the source path for each of these two files
  And "structure" has run after it with "PASS", and the exit code is 1
  And the block of the slowest test files begins with these two files, each with at least 10.0 s
```

```gherkin
Scenario Outline: C022-TS-128 — a process that holds the output of a test file open does not stop the run, at most <n> files side by side
  Given the runner copy with "tests/unit/left.test.ts", which passes, starts a process that uses the same standard output and runs on, and then ends by itself
  And <others>, and the planted timing file; each file has one test with a name of its own and notes its start
  When "node scripts/test.mjs --test-concurrency=<n>" runs
  Then the run comes to its end, no sooner than 30 and no later than 120 seconds after "left.test.ts" has ended, and the process that it has started still runs
  And each test file has started once, and the planted timing file has passed
  And standard error holds one line that begins with "[HH:MM:SS] output held open for 30 s by tests/unit/left.test.ts; ", with the local time
  And this line names after "no results from: " exactly the files that had started and whose test result line the output lacks, <named>, or it ends with "no results missing" if there is none
  And the output ends with "output held open for 30 s by tests/unit/left.test.ts; no results from <count> test file(s)", or with "no results missing" in place of the count, as the line on standard error does
  And the exit code is not 0
  Examples:
    | n | others                                                                              | named                                         |
    | 1 | "tests/unit/other.test.ts", which passes                                            | "other.test.ts" not among them                |
    | 3 | "tests/unit/other.test.ts", which passes, and "tests/unit/red.test.ts", which fails | "other.test.ts" and "red.test.ts" among them  |
```
Note: `<count>` stands for the number of files that the line on standard error names. "left.test.ts" comes first in the order of the run. In the first row nothing
but the output held open makes the run fail; in the second the result of a failed test is lost. The test ends the process that is left.

### Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C022-REQ-101 | TS-101 | TS-101, TS-102 | TS-101, TS-102 | TS-101, TS-127 | n/a: no roles in a local script | TS-101 (files side by side) | n/a: the report only reads clocks and takes no input |
| C022-REQ-102 | TS-103 | TS-103 | n/a: a fixed list of steps | TS-103, TS-104 | n/a: no roles in a local script | TS-103 (no file runs twice) | TS-104 (two selections in one call) |
| C022-REQ-103 | TS-105 | TS-101 (no notice) | n/a: a fixed text | TS-105 | n/a: no roles in a local script | n/a: a fixed text, no state | TS-105 (a green short check taken for the full one) |
| C022-REQ-104 | TS-106 | n/a: one text | n/a: a fixed text | n/a: a text has no error path | n/a: no roles in a text | n/a: a fixed text, no state | n/a: a text takes no input |
| C022-REQ-105 | TS-107, TS-111 | TS-108 | TS-108, TS-112 | TS-108, TS-112 | TS-108, TS-110 (decision of P-01) | TS-113 (load beside the runs), TS-126 (the timing file alone) | TS-108, TS-110, TS-111 (a failure hidden, private data in a record) |
| C022-REQ-106 | TS-114, TS-115 | TS-114 (passes), TS-115 (the folder comes free) | TS-114 | TS-115 | n/a: no roles in a test | n/a: each failure prints its own details | TS-115 (private data in the output) |
| C022-REQ-107 | TS-116, TS-118 | TS-116 (by hand) | TS-117 | TS-116, TS-117 | n/a: no roles in a local script | TS-116 (bundles read during the run) | TS-117, TS-118 (kill at a bad moment) |
| C022-REQ-108 | TS-119 | TS-119 | TS-120, TS-129 | TS-120 | n/a: no roles in a local script | TS-119 (files side by side), TS-125 | TS-120 (values that are no number) |
| C022-REQ-109 | TS-122 | TS-123 | TS-123, TS-125, TS-129 | TS-124 | TS-122 (a process of somebody else) | TS-123 (an ID given to a new process) | TS-122 (a process that leaves the file) |
| C022-REQ-110 | TS-126 | TS-126, TS-127, TS-129 (no results missing) | TS-126 (several ended files), TS-129 | TS-126, TS-127, TS-128 | n/a: no roles in a local script | TS-126, TS-128 (no second start) | TS-128 (a process that stays holds the output open) |

## NFRs

Beyond this one, the defaults of `../../_constitution/constitution.md` apply, among them no network connection during the test suite.

### C022-NFR-001 — Duration of the daily check
- **Category:** Performance efficiency / time behaviour
- **Statement:** WHEN the daily check runs on the reference machine with nothing else running, THE project check SHALL end within the threshold.
- **Metric:** duration of the whole daily check in minutes, from its time report (C022-REQ-101)
- **Threshold:** ≤ 20 minutes in each of two runs
- **Method:** two daily checks and one full check, one after the other, at the same commit, each passed; the three time reports are recorded side by side (G-2). A run with a standby gap is repeated. Making tests faster is out of scope (C022-US-101), so a daily check over the threshold goes to P-01 with the list of slowest test files from its time report.
- **Environment:** REF-WIN, Node 22; no other session, build, test run or program started by a person
- **Rationale:** Q-dailytime-01. Two runs, because the step `tests` took about 19 % longer in the slower of the two measured runs (796.5 s and 946.0 s, `measurements.md` §1). That run needed 16.0 minutes for the steps of the daily check. Another 19 % on top gives 19.0 minutes, and the tests of this change add about 55 seconds (Acceptance, "Time"), which makes about 19.9 minutes. So in a slow run almost no reserve is left for the tests that other changes have added since the measurement.
- **DoD:** the item for this NFR in `dod.md`

## Domain notes

No new entity and no state machine. **Glossary:** the archive carries no glossary rows of a lite change (`src/archive/plan.ts:399`), so an item of
`dod.md` has to bring the rows of the next two tables into `_constitution/glossary.md`.

### Domain terms

| Term | Definition |
|---|---|
| Full check | The command `npm run check` with all its steps |
| Daily check | The second, shorter command for daily work (C022-REQ-102); its name: Interfaces |
| Time report | The duration of each step that ran and of the whole check, by the clock, and for each step that ran the test suite (`tests`, `coverage`) its ten slowest test files with their running time |
| Shipped bundles | `plugins/architect/scripts/sdd.mjs`, which is tracked, and `build/npm/sdd-mcp.mjs`, which is not |
| Progress interval, file limit | The time between two progress lines, and the longest running time of one test file; figures under "Values" |
| Output limit | The longest time for which a `node --test` may go on while none of its test files runs any more and no test result line comes. It is counted from the end of the last file, or from the last test result line if that came later. Spans in which the test runner itself did not run are left out when they are longer than a figure set for this limit alone; it is smaller than that of the standby gap. Both figures of this limit: "Values" |
| Test result line | A line that `node --test` prints with the result of one test or of one test file. The result lines of the project check are something else: one per step (C022-IF-001) |
| Running time | The time by the clock since the process of a test file started, without the standby gaps |
| Standby gap | A span by the clock in which the test runner itself did not run, longer than the figure under "Values". It is taken as a standby of the computer, whatever its cause |
| Processes of a test file | The process in which the file runs, and every process started by one of them. The ID of a parent process alone is no proof, because Windows gives the ID of an ended process to a new one within minutes: the child must also not have started before its parent. A process for which this cannot be shown does not count and is left running, because a leftover does less harm than ending a process of another session |
| Unsteady test | One of the two tests under "Unsteady tests" |
| Stability series | 100 runs of one unsteady test alone, one after the other, on REF-WIN under the load stated for that test, each run in a process of its own. It is no part of a check. Once per progress interval it prints the clock time and the number of runs done. A run with a standby gap is repeated |
| Stability record | The written result for one unsteady test: its ending, and for each stability series the date, the commit, the Node version, the load, the number of runs, the number of known failures with their failure details, and any other failure. Of the processes, the record names only those shown to belong to the run: the processes of the test file, and those that the server of the test has started. It gives the number of all others, because the file is tracked; the full list stays in the output of the run |

### System names

| Name | Component |
|---|---|
| project check | `scripts/check.mjs`, which runs the full check, the daily check, or the steps given with `--steps` |
| test runner | `scripts/test.mjs`, which starts the test files for `npm test` and for the steps `tests`, `fixtures` and `coverage` |
| test suite | The test files under `tests/` that the test runner collects when no filter is given |
| coverage run | One run of the step `coverage`, or of the test runner in coverage mode |

### Values

Set by this specification. The number of runs, the 20 minutes and the series of `C001-TS-705` without load processes come from P-01
(`questions-log.md`).

| Value | Set to | Reason |
|---|---|---|
| Progress interval | 60 s | `tests` took 13 to 16 minutes and `coverage` 26 to 27 (`measurements.md` §1), so a full check gets about 40 lines beside the results of more than 4,000 tests, and a standstill shows after one minute |
| File limit | 1,200 s | Above the longest limit of a single test, 900 s (`tests/unit/check/test-runner.test.ts:164`). It is 4.5 times the slowest file (265.5 s, `measurements.md` §3), and it would still hold if all 678 s that no file could be matched to belonged to that file (943.5 s). `coverage` took 1.7 to 2.0 times as long as `tests`, which puts the slowest file there near 530 s |
| Progress interval and file limit for one run | A value given with the call replaces the figure above for that run only; its form: Interfaces | On REF-WIN the measurements do not call for it. The acceptance does: a planted file that hangs cannot take 20 minutes in a suite whose daily check has 20. A slower computer may need it too |
| Output limit | 30 s, which start again with each test result line; no setting. A span of more than 5 s in which the test runner itself did not run is not counted | When no test file runs any more, `node --test` only has results left to print, and the next one should come in far less (not measured; "Checks that the plan has to make"). The limit is below the progress interval, so such a standstill lasts no longer than one missing progress line. The 60 s of the standby gap are too long here: a standby of 30 to 60 s would use up the whole limit, and a healthy `node --test` would be ended after it |
| Standby gap | longer than 60 s; not counted towards the file limit | A wrong guess does little harm: a gap that was no standby only adds its own length to the file limit, and a standby below 60 s uses up at most a twentieth of it. The output limit has a shorter span of its own |
| Waiting for a held folder (failure details of `output-caps`) | at most 5 s, with a new attempt at least every 100 ms | The suspected holder, `taskkill`, should end within a fraction of a second (general knowledge). A holder that is still there after 5 s can be looked up in the process list |
| Stated load of `output-caps` | One process per logical processor of the machine that computes without a pause, from before the first run until after the last | Its recorded failures came in the step `tests`, where other test files share the processors (survey §5): 7,305 processes started within 13 minutes in the counting run (`measurements.md` §1, §4). It did not come up in the two measured runs, so the load of the suite alone shows it too rarely. One process per processor is the smallest number that keeps all of them busy, and it stays the same while the suite grows |
| Stated load of `C001-TS-705` | None: no load processes | Q-load-01. This test runs alone after the other files, so the processes of the step `tests` explain none of its failures (survey §5). Under planted load its result is known in advance: 900 to 1,200 ms are on record under load against 285 ms p95 alone, at a limit of 800 ms (`scripts/test.mjs:221`) |

Other work may run on the machine during a stability series (ideation §10); the record then says so. For `C001-TS-705` such work is one of the suspected
causes (survey §5). Runs under another load than the stated one, and runs of `C001-TS-705` against the mapped bundle, which a coverage run builds for
measuring, only help to find a cause. They do not count towards the 100 and lead to no ending.

These trials are required in one case only: the stability series of `C001-TS-705` has shown its known failure, and the cause is to be recorded as "not
found". Before that, one trial with `--load` and one against the mapped bundle without load have been made. The number of runs of each is free, and the
record gives both results under "Cause" (C022-IF-003, "Stability records").

### Unsteady tests

| Test | Known failure | Failure details |
|---|---|---|
| "output caps and timeout" in `tests/integration/mcp/shell.test.ts` (`:696`) | `EBUSY` when a temporary folder of the test is removed | The path that could not be removed. Which of the processes that the server of the test has started, `taskkill` included, still run at that moment. After how many milliseconds the folder could be removed. The processes of a list begun directly after the failure, each with name, process ID, parent process ID and its age at the failure, with the time until the list was complete. No command lines, because they can hold private data |
| `C001-TS-705` in `tests/integration/cap07/TS-705.test.ts` | The median of the five times is above 800 ms | The five times in milliseconds, in the order of the runs |

### Endings of an unsteady test
The three endings of ideation G-4, in its order.

| Ending | Reached when | The stability record also holds |
|---|---|---|
| fixed | The known failure came up in a first stability series, its cause was removed, and a second series under the same load has no known failure | The cause with its evidence, and the commit of the fix |
| reproduced, open | The known failure came up in the first series and its cause was not removed | The cause with its evidence, or that it was not found, for `C001-TS-705` with the results of the two trials ("Values"). Cause known and outside the test and the product: P-01's decision on the limit or the way of measuring, or that it is awaited. Cause known, inside the test or the product, and not fixed: P-01's decision with its date, and the defect or change that tracks the fault. Cause not found: the limit stays (NG-3) |
| not reproduced, open | The first series has no known failure | That the test prints its failure details (C022-REQ-106) |

## Interfaces

Each interface is a delta: what it does not name stays as it is. Figures and file names in the examples are invented. A file is always named by its
source path, relative to the repository and with `/`, such as `tests/integration/mcp/shell.test.ts`.

### C022-IF-001 — Commands and closing output of the project check
- **Changes:** `scripts/check.mjs`, the `scripts` of `package.json`, the section "Developing" of `README.md`
- **Provider:** C022-COMP-001; C022-COMP-006 for the README · **Consumers:** P-01, P-02, `.github/workflows/check.yml`, tests
- **Requirements:** C022-REQ-101 to C022-REQ-104, C022-REQ-110, C022-NFR-001

#### Commands

| Command | Steps | Heading of the result lines | Time report | Notice |
|---|---|---|---|---|
| `npm run check` | all, as today | `=== npm run check ===` | yes | no |
| `npm run daily-check` | all except `fixtures` and `coverage`, in the order of the full check | `=== npm run daily-check ===` | yes | yes |
| `node scripts/check.mjs --steps <a>,<b>` | those named, in the order given, as today | `=== npm run check ===`, as today | yes | no, the caller has named the steps |

- **Name.** `daily-check` is the term of this specification. A name such as `check:daily` would contain the text `npm run check`, which
  `scripts/check/ci.mjs:26` and a search through the evidence files take for the full check.
- **Behind it** stands `node scripts/check.mjs --daily`.
- **Refused:** `--daily` together with `--steps`. No step starts, standard error holds the line below, exit code 1.

```text
--daily and --steps cannot be used together
```

**Exit code:** 0 when every step passed or was skipped; 1 when a step failed or the call was refused. An unknown step ends the run as today.

#### End of the output
On standard output, in this order: the time report, the result lines, and in a daily check the notice. All three come whether the steps passed or
not. End of a daily check:

```text
=== time report ===
     2.5 s  typecheck
     2.2 s  validate
     0.5 s  build
   946.0 s  tests
     5.2 s  encoding
     0.9 s  structure
     1.5 s  targets
     2.1 s  tarball
   961.0 s  whole check (16 min 1 s)

slowest test files of tests, running time
   265.5 s  tests/integration/cap06/injection-summary.test.ts
   165.5 s  tests/integration/cap06/release-check.test.ts
   150.9 s  tests/integration/cap03/install.test.ts
   145.3 s  tests/integration/cap01/serena-launch.test.ts
    99.3 s  tests/integration/cap06/copilot-runner.test.ts
    99.1 s  tests/integration/cli/frontend.test.ts
    91.4 s  tests/integration/cap10/TS-1007.test.ts
    90.5 s  tests/integration/mcp/shell.test.ts
    84.4 s  tests/unit/check/test-runner.test.ts
    81.9 s  tests/integration/chg006/C006-TS-121.test.ts

=== npm run daily-check ===
PASS  typecheck (tsc)
PASS  claude plugin validate
PASS  build (bundle, license allowlist, notices)
PASS  unit and integration tests
PASS  artifact encoding scan (C001-NFR-404)
PASS  plugin structure checks
PASS  target structure checks (opencode, copilot)
PASS  architect-sdd tarball check (TGT-NPM-001, SPDX)

This was the daily check, not the full check. Steps left out: fixtures, coverage. Full check: npm run check
```

| Part | Rule |
|---|---|
| Time line | two blanks; the seconds with one decimal and a decimal point, filled with blanks on the left to at least six characters; ` s`; two blanks; the name |
| Steps | one line per step that ran, whatever its result, in the order of the run, under the name that `--steps` takes. A skipped step has no line; its result line says `SKIP`, as today |
| `whole check` | from the start of the first step to the end of the last, so it can exceed the sum. In brackets the same time in whole minutes and seconds, `0 min 9 s` below one minute |
| Slowest files | one block each for `tests` and `coverage`, after an empty line: the heading, then up to ten files, the longest running time first. An ended file counts with its time until it was ended. No block for a step in which no test file ran |
| Result lines | form as today, for every command of the table |
| Limits | the lines of C022-IF-002 on ended files and on outputs held open, in their form without the clock time, below the result line of the step, with six blanks in front |
| Notice | the last line that the project check prints, after an empty line; the steps in the order of the full check |

The result line of a step in which a file was ended; the file then also stands in the block of the slowest files, here with at least 1200.0 s:

```text
FAIL  unit and integration tests
      ended at the file limit of 1200 s: tests/integration/mcp/shell.test.ts
```

#### README
The command list of "Developing" holds one line for `npm run daily-check` and one for `npm run check`. Below the list stands this sentence:

```text
Run `npm run check` at the end of each milestone (in a lite plan: at each checkpoint), before a change is archived and before a release; `npm run daily-check` is for the work in between.
```

### C022-IF-002 — Settings and output of the test runner
- **Changes:** `scripts/test.mjs`, in every use: `npm test`, the steps `tests`, `fixtures` and `coverage`, a stability series
- **Provider:** C022-COMP-002 · **Consumers:** C022-COMP-001, C022-COMP-004, P-01, P-02, tests
- **Requirements:** C022-REQ-107 to C022-REQ-110; C022-REQ-101 for the running times

#### Settings for one run

| Environment variable | Replaces |
|---|---|
| `SDD_TEST_PROGRESS_SECONDS` | the progress interval |
| `SDD_TEST_FILE_LIMIT_SECONDS` | the file limit |

- **Why variables.** Every argument of `npm test` that starts with `-` goes on to `node --test` (`scripts/test.mjs:34-37`). A variable reaches the
  test runner through all commands alike and stands beside `SDD_TEST_COVERAGE` and `SDD_TEST_OUTDIR`.
- **Values:** a whole number of seconds from 1 to 86400, digits only, without a leading zero. Not set or empty: the figure under "Values".
- **Any other value**, such as `0`, `-5`, `1.5`, `60s` or `86401`, is refused before the test runner builds or starts a test file: one line on standard
  error for each wrong variable, exit code 1. In a project check each step that starts the test runner fails this way, and the other steps run.
- **Reach.** The test files and the processes they start do not get the two variables. A test run that a test starts has the figures under
  "Values", unless the test sets them.

```text
SDD_TEST_FILE_LIMIT_SECONDS must be a whole number from 1 to 86400: 60s
```

#### Progress line
On standard output, on a line of its own:

```text
[14:05:00] 318 of 653 test files done, 3 running: tests/integration/cap06/injection-summary.test.ts, tests/integration/mcp/shell.test.ts, tests/unit/io/paths.test.ts
```

| Part | Rule |
|---|---|
| Time | local time, 24 hours, `HH:MM:SS` |
| Done, total | files that have ended, whatever their result, and all files of the run. The total is the number of the line `running <n> test file(s): …`, so it counts across batches and includes the timing file |
| Running files | all of them, separated by a comma and a blank, the longest running first; files that started together in any order. The line is never cut or wrapped. `node --test` runs at most one file less than the machine has logical processors, so REF-WIN has up to 7 names, about 350 characters |
| When | first one progress interval after the first test file has started, then once per interval. No line when no test file runs at that moment, such as between two batches. After a standby gap one line comes, and the missed ones are not made up for |

#### Ended file
When a file is ended, standard error gets the first line at once. The second form stands on standard output at the very end of the run, one line per
ended file, after the line on network calls or network access; C022-IF-001 repeats it below the result line.

```text
[14:25:07] ended at the file limit of 1200 s: tests/integration/mcp/shell.test.ts; processes whose parent had ended were not looked for
ended at the file limit of 1200 s: tests/integration/mcp/shell.test.ts
```

- The figure is the limit that applied, so a value set for the run shows.
- The test runner begins to end a file at most 5 s after its running time has passed the limit. A file that ends by itself before that keeps its own
  result and gets no line.
- When the processes cannot be listed, only the process in which the file runs is ended, and the first line ends with
  `; its other processes could not be listed` in place of the words on the parent.
- In coverage mode an ended file leaves no coverage of its own. So the coverage of its batch counts as lost and `coverage/lcov.info` is not written, as
  for a killed file today (`scripts/check/coverage-raw.mjs:65`).

#### Output held open
`node --test` waits for the end of each test file and for the end of its standard output (general knowledge, not tried here). A process that a test
file leaves behind can keep this output open, whether the file was ended at the file limit or ended by itself.

- When no test file of a `node --test` runs any more and it goes on for longer than the output limit, the test runner ends this `node --test`, at most
  5 s later. Each test result line starts the limit again ("Values"). The test runner ends nothing else. It has started this process itself, so it needs
  no process list to know it.
- This `node --test` counts as failed, and so does the run, also when no results are missing.
- The results of a test file have arrived when its final test result line, the last one that `node --test` prints for this file, is in the output of the
  run. Those before it are not enough. A file for which this cannot be shown counts as one without results, so none is missing without a word.
- Results that have not arrived by then are lost, also those of files that passed. The test runner prints no results in their place and starts none of
  these files again (NG-3). The time report still has their running times.
- Test files of this `node --test` that had not started are run by a further `node --test`. Then the run goes on with the next batch.
- In coverage mode the coverage of the batch counts as lost, as for an ended file.

The lines come like those of an ended file: the first at once on standard error, the second at the end of the run, one for each `node --test` ended this
way.

```text
[14:31:12] output held open for 30 s by tests/unit/check/ci.test.ts; no results from: tests/unit/io/paths.test.ts, tests/unit/lint/rules.test.ts
output held open for 30 s by tests/unit/check/ci.test.ts; no results from 2 test file(s)
```

| Part | Rule |
|---|---|
| After `by` | the test file whose output is held open. When several are, the first of them in the order of the run. When it cannot be shown which file it is, `a test file that could not be identified` |
| After the semicolon | in the first line `no results from: ` and every test file of this `node --test` that had started and whose results have not arrived, in the order of the run, separated by a comma and a blank, and never cut. The file after `by` is among them only when its own results have not arrived. In the second line their number |
| No results missing | both lines end with `; no results missing` |

#### Files of a coverage run
What a coverage run makes beyond today's files, such as a copy of the repository or bundles built for measuring, stands in one fixed place below `build/`
or `coverage/`, which git ignores (`.gitignore:5`, `:7`). The next coverage run replaces what it finds there. So a run that was killed leaves at most
one such set behind, and nobody has to remove it. The plan names the place.

**Exit code:** 0 when every test passed, no file and no `node --test` was ended, and no network access was attempted; otherwise not 0. That covers a
wrong setting and, as today, a filter that matches no file.

**Lines that stay** word for word: `running <n> test file(s): …`, `test batch <i> of <n> (<k> file(s))`, `… did not start: <code>`,
`no test files match: …`, `network calls during the tests: 0 (C001-NFR-202)`, and everything that `node --test` prints. How the running times, the
ended files and the outputs held open reach the project check is internal to C022-COMP-001 and C022-COMP-002.

### C022-IF-003 — Stability series, failure details and stability records
- **Changes:** new script in `package.json`; messages of the two unsteady tests; new file `docs/unsteady-tests.md`
- **Provider:** C022-COMP-004 (command), C022-COMP-005 (failure details), C022-COMP-006 (records) · **Consumers:** P-01, P-02
- **Requirements:** C022-REQ-105, C022-REQ-106

#### Command

```text
npm run stability -- <output-caps|C001-TS-705> [--runs <n>] [--load|--no-load]
```

| Part | Meaning |
|---|---|
| `output-caps` | the test "output caps and timeout" of `tests/integration/mcp/shell.test.ts`, without the other tests of the file |
| `C001-TS-705` | the test of `tests/integration/cap07/TS-705.test.ts` |
| `--runs <n>` | whole number from 1 to 1000; default 100 |
| `--load` | with one computing process per logical processor; the default for `output-caps` |
| `--no-load` | without load processes; the default for `C001-TS-705` |

- The defaults are the stated loads ("Values"). `--load` and `--no-load` together are refused.
- The command builds the shipped bundles first, as `npm test` does. Each run is one call of the test runner for that one test, so the no-network
  check, the file limit and the output limit hold. The output of a run is printed only when the run fails.
- With another number of runs than 100, or with another load than the one stated for the test, it is a trial and no stability series: the result says
  so, and it proves no ending.
- The load ends at most 10 s after the command, also when the command is killed.
- **Exit code:** 0 when all runs are done, whatever they gave; 1 when the call is refused, with the usage line above on standard error, or when the
  series could not be completed.

Progress, once per progress interval (`SDD_TEST_PROGRESS_SECONDS` applies), on standard output:

```text
[21:20:05] output-caps: 37 of 100 runs done
```

#### Failure details
Printed by the test when it fails with its known failure; the test still fails, without a retry. The reporter of `node --test` may put blanks or `# ` in
front of each line.

```text
known failure of output-caps: EBUSY <tmp>/sdd-fx-srv-Ab12Cd
started by the server and still running at the failure (name, process ID): taskkill.exe 9120
folder removed 240 ms after the failure
processes, listed 1850 ms after the failure (name, process ID, parent process ID, age at the failure in seconds): node.exe 4312 1200 6.4, node.exe 1200 1044 7.1, powershell.exe 9260 4312 -0.1, editor.exe 11840 11200 5230.0
```
```text
known failure of C001-TS-705: median 964 ms, limit 800 ms, times in run order: 568, 1058, 964, 854, 993 ms
```

| Line | Rule |
|---|---|
| Path | `<tmp>` stands for the temporary folder of the system, so that no user name gets into a record |
| Started by the server | the processes that the server of the test has started and that still run directly after the failure, by process ID and separated by a comma and a blank, or `none`. The test keeps the process ID of each such start, so the look needs no new process |
| Folder | the test tries again to remove the folder, as "Values" says, and prints after how many milliseconds that worked, or `folder not removed within 5 s`. The test fails in both cases |
| Processes | all processes of the machine on one line: first the process of the test file, then the others by process ID. The age is given with one decimal; a process that started after the failure has a minus sign. The list is begun directly after the failure and does not wait for the folder. If it fails, the line is `processes could not be listed: <reason>` |

#### Result of a series
The last thing that the command prints, on standard output, ready for the record. Apart from the build at its start, which writes the shipped bundles, the
command writes no tracked file.

```markdown
### Series of 2027-01-12, 21:14:05 to 22:03:41
- **Commit:** e43399a4
- **Node and platform:** v22.22.3, win32
- **Load:** none
- **Runs:** 100; repeated after a standby gap: 2
- **Known failures:** 1
  - run 37: median 964 ms, limit 800 ms, times in run order: 568, 1058, 964, 854, 993 ms
- **Other failures:** 0
```

The same failure line for `output-caps`, from the example under "Failure details":

```markdown
  - run 37: EBUSY <tmp>/sdd-fx-srv-Ab12Cd
    - started by the server and still running at the failure (name, process ID): taskkill.exe 9120
    - folder removed 240 ms after the failure
    - processes, listed 1850 ms after the failure (name, process ID, parent process ID, age at the failure in seconds): node.exe 4312 1200 6.4, powershell.exe 9260 4312 -0.1; others: 2
```

- **Heading.** A trial has the heading `### Trial of …`.
- **Commit.** The state of the working tree is read after the build. With uncommitted changes the line reads `e43399a4, with uncommitted changes`, also when
  only the build has changed the tracked bundle.
- **Load.** `<n> processes on <n> logical processors`, or `none`.
- **Known failures.** Each is listed with the text of its failure details after `known failure of <test>: `, and every further line of the details as an
  item below it. The line on processes names only those that belong to the run, and `; others: <n>` gives the number of all others. To the run belong the
  first process of the list, those that the list shows to be processes of the same test file (Domain terms), and those in the line on the server. The
  command prints the full line above the result block.
- **Other failures.** Any other failed run is listed with the first line of its error, or with `ended at the file limit of <n> s` or
  `output held open for <n> s`.
- **Paths.** In every line of the block `<tmp>`, `<home>` and `<repo>` stand for the temporary, the home and the repository folder; where several fit, the
  longest counts. This holds for every spelling: with `\` or `/`, as a file URL, and on Windows in other case or as a short name. An absolute path
  outside these folders begins with `<root>` in place of its drive or its first `/`. A `/` follows each mark, and the rest of the line stays as printed.

#### Stability records
`docs/unsteady-tests.md`, one section per unsteady test, its heading the name that the command takes. Below the fields stand the results of its
series, as printed, each with one line added by hand: `- **Other work on the machine:** <none, or what ran>`. The file outlives this change, because
a test may stay open.

```markdown
## C001-TS-705
- **Ending:** reproduced, open
- **Cause:** not found; known failures in trials: with load 17 of 20 runs, against the mapped bundle 1 of 20 runs
- **Fix:** none
- **Decision of P-01:** not needed
- **Prints its failure details:** yes
```

| Field | Values |
|---|---|
| Ending | `fixed`, `reproduced, open` or `not reproduced, open` |
| Cause | `not found`; or `in the test: `, `in the product: ` or `outside: `, followed by the cause with its evidence. For `C001-TS-705` with the ending `reproduced, open`, `not found` is followed by the results of the two trials ("Values"), in the form of the example |
| Fix | the commit, or `none`; for a cause in the test or the product that is not fixed, `none, tracked in <defect or change>` |
| Decision of P-01 | `not needed`, `awaited`, or the decision with its date; when each applies: "Endings of an unsteady test" |
| Prints its failure details | `yes` |

With the ending `fixed` the section holds two series: one with a known failure, and a later one under the same load, at a commit that contains the fix,
without one.

## Architecture notes

The change stays inside the scripts, the tests and the texts of this repository; no shipped package changes, except in the case of C022-COMP-007. It adds
no dependency. No ADR yet; the plan decides these five:

- coverage in a copy of the repository, or by an override of the two paths;
- the fixed place for the files of a coverage run (C022-IF-002);
- how the test runner learns which files run, which results have arrived and which file holds an output open;
- where the code of C022-COMP-003 stands;
- how running times, ended files and outputs held open get from the test runner to the project check.

### Components
Code read at commit `e43399a4`; the layer grep includes reading the file. The plan gives the two new scripts their file names.

#### C022-COMP-001 — Project check
- **Name:** `scripts/check.mjs`, `scripts` of `package.json`
- **Status:** modified
- **Responsibility:** run the steps of the full check, of the daily check or of `--steps`; measure them; print time report, result lines and notice
- **Realizes:** C022-REQ-101, C022-REQ-102, C022-REQ-103, C022-NFR-001
- **Interfaces:** C022-IF-001 (provider); C022-IF-002 (consumer)
- **Depends on:** C022-COMP-002
- **Owned data:** the list of steps
- **Evidence:** `scripts/check.mjs:25` › `STEPS` (the ten steps; selection, result lines and exit code at `:76-88`, layer: grep); E-22 of the survey (restore after coverage)

#### C022-COMP-002 — Test runner
- **Name:** `scripts/test.mjs`, coverage mode included
- **Status:** modified
- **Responsibility:** start the test files in batches and the timing file alone, as today; meanwhile print the progress line, watch the file limit and have a hanging file ended; end a `node --test` at the output limit; keep the running times; measure coverage without writing to a tracked file or a shipped bundle
- **Realizes:** C022-REQ-107, C022-REQ-108, C022-REQ-109, C022-REQ-110
- **Interfaces:** C022-IF-002 (provider)
- **Depends on:** C022-COMP-003
- **Owned data:** running times, ended files and outputs held open of one run; `coverage/lcov.info` (form unchanged)
- **Evidence:** `scripts/test.mjs:331` › `batchRun()` (waits in `spawnSync`, as `coverageRun()` at `:247` and the timing run at `:343` do, layer: grep); E-21 of the survey (`scripts/test.mjs:157` › `buildMappedBundles()`, writes to the shipped paths, layer: grep)

#### C022-COMP-003 — Process list
- **Name:** new code under `scripts/`; its place is open
- **Status:** new
- **Responsibility:** list the processes of the machine with name, ID, parent ID and start time; say which of them are the processes of a test file (Domain terms); end these and no other
- **Realizes:** C022-REQ-106, C022-REQ-109
- **Interfaces:** internal
- **Depends on:** the operating system (see "Reading the processes")
- **Owned data:** none

#### C022-COMP-004 — Stability series
- **Name:** new script under `scripts/`, `stability` in `package.json`
- **Status:** new
- **Responsibility:** put the load of the test on the machine, if it has one; run one unsteady test again and again, count the results, print them in the form of the record, without private data
- **Realizes:** C022-REQ-105
- **Interfaces:** C022-IF-003 (provider, command); C022-IF-002 (consumer)
- **Depends on:** C022-COMP-002, C022-COMP-003 (which processes belong to a run), C022-COMP-005
- **Owned data:** none

#### C022-COMP-005 — Unsteady tests
- **Name:** `tests/integration/mcp/shell.test.ts` with its helper `tests/integration/mcp/client.ts`, `tests/integration/cap07/TS-705.test.ts`
- **Status:** modified
- **Responsibility:** as today, and print the failure details; for these, `output-caps` also keeps the process ID of each process that its server starts
- **Realizes:** C022-REQ-106
- **Interfaces:** C022-IF-003 (provider, failure details)
- **Depends on:** C022-COMP-003, C022-COMP-007
- **Owned data:** none
- **Evidence:** E-17 of the survey (`tests/integration/mcp/client.ts:176` › `serverWorkspace()`, folder removed without a retry, layer: serena); `tests/integration/mcp/shell.test.ts:38` › `RECORDER` (reports each start of the server before it happens, without a process ID, layer: grep); E-20 (`tests/integration/cap07/TS-705.test.ts:34` › `times`, sorted before they are printed, layer: grep)

#### C022-COMP-006 — Developer texts
- **Name:** `README.md`, section "Developing"; `docs/unsteady-tests.md` (new)
- **Status:** modified
- **Responsibility:** say which check is due when; keep the stability records
- **Realizes:** C022-REQ-104, C022-REQ-105
- **Interfaces:** C022-IF-001 (README), C022-IF-003 (records)
- **Depends on:** C022-COMP-001, C022-COMP-004
- **Owned data:** the stability records
- **Evidence:** `README.md:136` › `npm run check` (one comment line, layer: grep)

#### C022-COMP-007 — Command tool of the MCP server
- **Name:** `src/mcp/tools/shell.ts`
- **Status:** existing
- **Responsibility:** run the commands of a host and end them at their time limit. It changes only when a stability record confirms the cause of the EBUSY failure here; `src/mcp/` would then be a third module, and P-01 is asked first (ideation §9)
- **Realizes:** C022-REQ-105, in that case only
- **Interfaces:** none of this change
- **Depends on:** nothing of this change
- **Owned data:** none
- **Evidence:** E-18 of the survey (`src/mcp/tools/shell.ts:140` › `killTree()`, `taskkill` is started and not awaited, layer: grep)

### Component view
An arrow means "uses".

```mermaid
flowchart LR
  C022_COMP_006["C022-COMP-006 Developer texts"] --> C022_COMP_001["C022-COMP-001 Project check"]
  C022_COMP_006 --> C022_COMP_004["C022-COMP-004 Stability series"]
  C022_COMP_001 --> C022_COMP_002["C022-COMP-002 Test runner"]
  C022_COMP_004 --> C022_COMP_002
  C022_COMP_004 --> C022_COMP_003["C022-COMP-003 Process list"]
  C022_COMP_004 --> C022_COMP_005["C022-COMP-005 Unsteady tests"]
  C022_COMP_002 --> C022_COMP_003
  C022_COMP_005 --> C022_COMP_003
  C022_COMP_005 --> C022_COMP_007["C022-COMP-007 Command tool of the MCP server"]
```

### Test run with progress and file limit

```mermaid
sequenceDiagram
  %% Realizes C022-REQ-108, C022-REQ-109, C022-REQ-110
  participant C022_COMP_001 as C022-COMP-001 Project check
  participant C022_COMP_002 as C022-COMP-002 Test runner
  participant NT as node --test
  participant F as Test file and its processes
  participant C022_COMP_003 as C022-COMP-003 Process list
  C022_COMP_001->>C022_COMP_002: start (npm test starts it directly)
  loop each batch, then the timing file
    C022_COMP_002->>NT: start with the files of the batch
    NT->>F: one process per test file
    F-->>C022_COMP_002: started, later ended
    loop once per progress interval while a file runs
      C022_COMP_002->>C022_COMP_002: print the progress line
    end
    opt running time above the file limit
      C022_COMP_002->>C022_COMP_003: end the processes of this file
      C022_COMP_003->>C022_COMP_003: list all processes, keep those shown to belong to it
      C022_COMP_003->>F: end these
      C022_COMP_002->>C022_COMP_002: print the line of the ended file
    end
    alt node --test ends by itself
      NT-->>C022_COMP_002: results, an ended file failed
    else no file runs any more and the output limit has passed
      C022_COMP_002->>NT: end this node --test
      C022_COMP_002->>C022_COMP_002: print the line on the output held open, run the files that had not started
    end
  end
  C022_COMP_002-->>C022_COMP_001: running times, ended files, outputs held open, exit code
```

### As-is to to-be

| Component | As-is | To-be |
|---|---|---|
| C022-COMP-001 | ten steps or `--steps`; no times; builds the shipped bundles again after coverage (`scripts/check.mjs:64-69`) | C022-IF-001; nothing to restore after coverage |
| C022-COMP-002 | waits for each batch and prints nothing meanwhile; no limit for a file or for a `node --test` that waits; coverage mode overwrites both shipped bundles | C022-IF-002; the shipped bundles stay untouched, also when coverage mode is started by hand |
| C022-COMP-003 | none | one place that reads and ends processes |
| C022-COMP-004 | none; an unsteady test is repeated by hand | C022-IF-003 |
| C022-COMP-005 | the EBUSY error alone; five times, sorted | failure details of C022-IF-003 |
| C022-COMP-006 | one check named, no rule; failures noted in several evidence files (survey §5) | both checks with the rule; one file with both records |
| C022-COMP-007 | `taskkill` not awaited | the same, unless a record confirms the cause there |

### Constraints

| Constraint | Source |
|---|---|
| Node 20 and 22 behave alike. What the test runner uses to learn the running files has to exist on both | C001-NFR-403; `scripts/test.mjs:2` |
| The form of the results of `node --test` stays. Node chooses it by whether standard output is a terminal, and a caller may pass a reporter option of his own | C022-IF-002, "Lines that stay"; `scripts/test.mjs:336` |
| Every Node process of a run loads `tests/no-network.mjs`. More work in a preload also lengthens the five timed starts of `C001-TS-705` | C001-NFR-202; `scripts/test.mjs:213-214` |
| Batches by command length, at most 30,000 characters; a failed batch does not stop the later ones; paths relative to the root; `C001-TS-705` alone at the end. New arguments of `node --test` count towards the length | C021-ADR-004; `scripts/test.mjs:307` › `cutBatches()` |
| Coverage mode keeps its batches of 16, its raw files per process and the rule that lost coverage fails the run | C001-NFR-502; `scripts/test.mjs:247` |
| C022-REQ-107 also holds when coverage mode is started by hand (`docs/nfr-results.md` §4), so the protection belongs to the test runner and not to the step | Domain notes, "coverage run" |
| `scripts/test.mjs` stays a single file, or `tests/unit/check/test-runner.test.ts` copies what it needs besides | `tests/unit/check/test-runner.test.ts:40`, `:129` |
| Windows and Linux. Code for one platform stands in C022-COMP-003 only; the structure check looks for such code in `src/` alone | constitution, principle 6; `scripts/check/port.mjs:2` |
| A standby gap is read from the clock, at steps well below 60 s; while the output limit counts, at steps well below its span of 5 s | Domain terms, "Standby gap", "Output limit"; "Values" |

### Reading the processes
No dependency is needed, and Node itself offers no such list. The list is taken only when a file is ended and when the EBUSY failure comes up, never
in a run without either. The table is from general knowledge of both systems; nothing in it was tried here.

| | Windows | Linux |
|---|---|---|
| Source | the CIM class `Win32_Process`, read through Windows PowerShell: name, ID, parent ID, creation time. `tasklist` gives no parent ID; `wmic` is no longer part of a new Windows 11; `taskkill /T` goes by the parent ID alone | `/proc/<pid>/stat`: name, ID, parent ID, start time. No process is started |
| Cost | one PowerShell start and one query: an estimated 1 to 2 s, more under load (not measured) | a few milliseconds (not measured) |
| Parent ID | stays when the parent has ended and its ID has gone to another process. The start order shows such a case | the system gives an orphan a new parent, so the ID names a living process |
| Start time | finer than a millisecond | steps of 10 ms, so a parent and its child can have the same value |

- **List first, then end.** Once the process of the file has ended, the chain to its children can no longer be shown. Windows also ends children of
  a Node process with it, but not all descendants (C023-R-001, Q6).
- **Check again.** Between list and end an ID can pass to another process, so ID and start time are compared once more directly before a process is
  ended. Processes that started meanwhile need a second list.
- **macOS** has no `/proc`; `ps` gives the same fields. Only the dormant workflow would run it there.

### Checks that the plan has to make
None of this was run; each row is unverified.

| Behaviour | Check |
|---|---|
| How a running file is learnt. First way: a preload in the process of the test file reports path and process ID; the ID is needed for ending. Second way: the events of `node --test` for whole files, which give no ID | On Node 20 and 22: three files, one that hangs, one that fails, one that starts Node processes of its own; compare the reports with the processes |
| `node --test` reports a file as failed when its process is ended from outside, and goes on | The same three files |
| `node --test` waits for the end of a file's output, holds back the results of later files until then, and starts no other file in its place. This is the reason for the output limit | A file that ends and leaves a process with the same output, beside others that pass; once more with `--test-concurrency=1`, and once with a process that holds only standard error |
| How the test runner learns that a test result line has come and that the final one of a file is in the output, while the form of the output stays. An event alone does not show that its line has been printed | The events of `node --test` in a second reporter, on Node 20 and 22, compared with the output when `node --test` is ended |
| Which file holds the output. The order of the results points to it, but its own test result lines may have been printed already. Then the first file without results is the one after it | The runs of the two rows above; C022-TS-128 expects the right file in both of its rows |
| The output limit of 30 s, which is not measured | One full check before the limit is built in: for every `node --test` the time from the end of its last file to its own end, and the longest time without a test result line in it. If one is longer than 30 s, its cause is removed or the figure is set anew |
| How `C001-TS-705` runs against the mapped bundle. The stability command builds the shipped bundles, and after this change no mapped one stands at their paths | One run that shows that the test has started the mapped bundle; its result counts as a trial, never as a stability series |
| Option: processes whose parent has ended. `tests/no-network.mjs` is loaded into every Node process of a run. If it noted process ID, parent ID and start time, the chain would show even after a parent that was a Node process has ended | Whether the gain is worth the longer timed starts of `C001-TS-705` (Constraints). If the plan takes it up, the known limit and the line of an ended file change with it |
| The step `tests` at the start of the implementation, because the reserve below 20 minutes is small (C022-NFR-001) | One run of `node scripts/check.mjs --steps tests` with nothing else running, held against the 946.0 s of `measurements.md` §1 |
| An open handle keeps a process ID from being used again on Windows | Microsoft's documentation, then a trial |
| Process list on REF-WIN: time, resolution of the start time, and whether Windows PowerShell starts from the test runner | Ten lists idle and ten under the stated load of `output-caps` |
| Process list on Linux: fields and resolution of `/proc/<pid>/stat` | The manual pages of Linux; a run on Linux when one is available |
| Timers and the clocks of Node during a standby | One short standby of REF-WIN with a test run going on; the automated scenario C022-TS-129 uses planted clock times |
| Starting `node --test` without waiting: `ENAMETOOLONG` arrives in another way than today, and a progress line may fall into a line of `node --test` | `tests/unit/check/test-runner.test.ts` unchanged; a run with much output, standard output being a pipe |
| No test of the suite writes a tracked file | `git status` and the hashes of both bundles before, during and after a coverage run |
| Coverage in a copy | The copy needs `evals/node_modules`, without which one test fails (`measurements.md` §2); `src/` paths in `coverage/lcov.info` must lead back to the repository |
| Coverage by an override | Every reader of the two paths; the list of E-24 is not complete, and 33 files under `tests/` name a bundle or its folder |

### Existing tests and checks that depend on what changes

| Test | Depends on | Effect |
|---|---|---|
| `tests/unit/check/test-runner.test.ts` | a copy with `scripts/test.mjs` alone (`:40`, `:129`); the totals of each `node --test` run; `test batch <i> of 3`; `running 1 test file(s)`; `ENAMETOOLONG` | stays; if the runner gets files of its own beside it, the copy takes them along |
| `tests/integration/contracts/claude-behaviour.test.ts` | a copy with all of `scripts/` and `tests/no-network.mjs`; names of failed tests in the output | stays |
| `tests/unit/replay/expect.test.ts:239` | `no test files match: …` | stays |
| `tests/unit/check/coverage.test.ts:113` | on Node 20 the step `coverage` is skipped and prints no `coverage mode:` | stays; the time report must not hold that text |
| `tests/integration/cap11/TS-1118.test.ts:22`, `tests/integration/cap06/structure-checks.test.ts:139`, `:258` | `--steps`, the heading `=== npm run check ===`, result lines, exit code | stay |
| `tests/integration/cap11/TS-1120.test.ts`, `scripts/check/ci.mjs` | the text `npm run check` in the workflow | stay; reason for the name `daily-check` |
| The two unsteady tests | their own messages | change with C022-IF-003 |

**CHG-023** has to revisit the names and the count in the progress line, the running time, the file limit, the output limit, the list of slowest files
and what an ended group means for the results of its other files, because with several test files in one process none of them can be read from processes
any more.

The automated scenarios of this change also add process starts: about 300 per run of the suite, so about 600 in a full check (estimated from the
scenarios, not counted). Baseline A of CHG-023 has 14,983 starts (`measurements.md` §4) and none of these. Its goal of 70 % fewer leaves about 4,500, so
CHG-023 has to win these 600 back as well.
