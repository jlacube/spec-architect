---
id: "C010-PLAN-TEST"
artifact: plan/test-plan
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Test plan

## 1. Scope and levels

Each of the 263 scenarios of C010-CAP-01 to C010-CAP-06 maps to one test case of its own (C010-TC-001 to C010-TC-250, and C010-TC-298 to C010-TC-310
for the 13 scenarios of the revision of 2026-12-14, each listed with its capability). 47 further cases (§4.7)
support a scenario or prove a DoD item. An Examples row is a `test()` of the scenario's file, not a case ID of its own. "Level" uses the levels of the lint
(LINT-TC-001), "Kind" gives the kind of check:

| Kind | Level | Meaning | Count | Runner |
|---|---|---|---|---|
| CLI | integration | `node:test` file that runs the bundled CLI, or git or a module on real files, in a temporary workspace | 211 | `node scripts/test.mjs chg010`, `npm run check` |
| guard | integration | `node:test` file on the decisions of the guards, with the cases of both corpora | 22 | `node scripts/test.mjs chg010 guards`, `npm run check`; replay: C010-TC-266 |
| text | integration | `node:test` file that reads a shipped text, an agent file or a generated package | 24 | `node scripts/test.mjs chg010`, `npm run check` |
| unit | unit | `node:test` file under `tests/unit/`: records, hash rule, classes, text reader, eval graders | 14 | `node scripts/test.mjs unit/<area>`, `npm run check` |
| eval | eval | paid sessions, graded by script on transcript and files | 19 | §6 |
| not run | eval | eval case files that a task edits and no task of CHG-010 runs (§7.3) | 1 | none |
| review-record | manual | a person who did not write the text checks it; the record names reviewer, date, commit and result | 4 | `docs/chg010-evidence.md` |
| manual | manual | a record kept by the named executor | 3 | §4.7 |
| command | integration | a command whose output is the evidence, with no test file | 12 | §4.7 |

By level: 14 unit, 269 integration, 20 eval, 7 manual; 310 in all. No case of the levels unit and integration starts a model session.

**Order and split.** A task writes the test before the code or the text and runs it once, so that it fails for the reason that its Then names. The Task column
names first the task that writes the scenario file, then the tasks that add rows, then those that run it again. A task named with "facts", "table" or
"builder" covers the scenario below the CLI, in the supporting case that the cell names, and writes no scenario file.

## 2. Fixtures

| Fixture | Content | Built by |
|---|---|---|
| base | spec and approved fixture of `tests/integration/chg004/change-fixture.ts`, extended in the helpers of `tests/integration/chg010/`; a clock that the test sets | C010-T-003 |
| record | record fixture of the C010-CAP-04 head with remote, second session and "Closed defect" | C010-T-003 (repository, change 001, task, defect), C010-T-023 (constitution approved through the CLI, second session) |
| gate | gate fixture of the C010-CAP-04 head | C010-T-017 (change 002 with its registered review), C010-T-024 (with the second session and the settings of the constitution) |
| text set | the seven texts of the C010-CAP-04 head, the words text of C010-CAP-01, files in each encoding | C010-T-004, from the facts of C010-T-002 |
| tasks, lite tasks | task fixture and lite task fixture of C010-CAP-03 | C010-T-005 |
| defects | defect fixture with the states "suspected" and "confirmed" | C010-T-006 |
| unnumbered | `tests/fixtures/chg010/`: recorded once by the released 0.2.0 CLI, version in a file beside it | C010-T-008 |
| chg004-chg008 | `tests/fixtures/chg010/`: both change folders as in commit 43c37dd | C010-T-008 |
| later-phase | later-phase fixture of C010-CAP-02 | C010-T-011 |
| reviews | Review 1, Review 2, closing review; reviewed, settled and old-report fixture, built by the verb | C010-T-014 |
| questions | logged and unlogged questions and `C001-DEC-001` of the C010-CAP-01 head | C010-T-015 |
| majors | majors fixture of C010-CAP-02 | C010-T-016 |
| old reports | the reports of `C-02` and `C-03`, rebuilt | C010-T-018 |
| git stand-in | `tests/fixtures/stub-exe/recording-stub.cs`: runs a command before a given call, hands every other call on, or answers `hook run` as an unknown command; records each start for C010-TS-620 | C010-T-022; the record of starts in C010-T-024 where the stub lacks it |
| gh stand-in, native | `plantExe()`; records each start | C010-T-034 |
| corpora | `tests/guards/bash-corpus.json` with the field `callers`, `tests/guards/path-corpus.json`, `tests/fixtures/chg010/bash-corpus-before.json` | C010-T-031; cases by C010-T-032 to C010-T-035 |
| guard | guard fixture of the C010-CAP-05 head with `pkg`, `vendor/lib` and `vendor/bare` | C010-T-033 |
| packages | Copilot and OpenCode packages in `dist/`, generated on the commit under test | each text task; C010-T-056 |
| eval-ws | `evals/chg010/fixtures.mjs`: settled, majors, record and gate fixture, second session, branch with a pull request | C010-T-036 |
| eval stand-ins | `gh` script, `sdd` whose clock verb fails, critic that registers "resolved" (C010-ADR-005) | C010-T-036 |
| critic-ws | the smallest spec fixture with the four planted faults of Review 1 | C010-T-040 |
| grader transcripts | synthetic transcripts, one that passes and one that fails per grader | C010-T-037 to C010-T-041 |

Rules for all fixtures: a workspace is a temporary folder, removed in `finally`; git runs with a configuration of its own; an expected text of a contract is
read from `10-spec/50-interfaces/` through `tests/helpers/spec-file.ts` and not copied; no command of a guard case is typed into a shell of a session.

## 3. Environments

| Name | Content |
|---|---|
| unit | `node:test` on REF-WIN, modules of `src/` in process |
| cli | `node:test` on REF-WIN, the bundle through `runBundled()` after `npm run build`, a temporary git repository per test, the installed git |
| cli, faults | `cli` with a planted failure of a named write |
| cli, shells | `cli`, started from Git Bash, Windows PowerShell 5.1 and PowerShell 7 |
| guards | `node:test` on REF-WIN; both guards get calls as data: Claude hook (Bash, PowerShell), Copilot hook, sdd MCP server; a Linux row sets the option `windows` to false |
| text | `node:test` on REF-WIN on the source plugin, and for `@text` scenarios on each generated package |
| evals, no session | `node:test` on modules under `evals/`; no session starts |
| claude-sub | REF-WIN, `node evals/harness/run.mjs <case file> --tier dev --auth subscription --label c010-t<nnn> --task C010-T-<nnn>`, clean tree, bundle committed, `npm test` passing, spend check before each call; session cap 0.50 USD, 1.50 USD for C010-TS-102 |
| copilot-cli | REF-WIN, Copilot CLI with P-01's login, the 0.3.0 Copilot package; spending rule of C004-T-050 |
| review | a reviewer named by the conductor who did not write the reviewed text; committed files at a named commit |
| REF-WIN | this repository on REF-WIN; at least 2 GB free on the drive of the temporary folder |
| checkout | a clean checkout of the named commit outside the working tree, with its own `npm ci`; for C010-DOD-011 a checkout of 43c37dd with the bundle of the final implementation commit |

All `node:test` runs load `tests/no-network.mjs`; `scripts/test.mjs` fails the run when its network log is not empty.

## 4. Test cases

### 4.1 Scenarios of C010-CAP-01

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-001 | C010-TS-101 | integration | text | `tests/integration/chg010/C010-TS-101.test.ts` | critic text, source and packages; 9 rules, and no rule to change an earlier status | text | C010-T-026; run again in C010-T-037 | implementer |
| C010-TC-002 | C010-TS-102 | eval | eval | `evals/chg010/C010-TS-102.eval.mjs` | critic-ws; 2 rows; quotes looked up at file and line; standard | claude-sub | C010-T-040 (cases, probes), C010-T-051 (row 1), C010-T-052 (row 2) | implementer |
| C010-TC-003 | C010-TS-103 | eval | eval | `evals/chg010/C010-TS-102.eval.mjs` (checks on registration) | transcripts of C010-TC-002; order of writes and registrations; standard, no session of its own | claude-sub | C010-T-040, C010-T-051, C010-T-052 | implementer |
| C010-TC-004 | C010-TS-104 | integration | text | `tests/integration/chg010/C010-TS-104.test.ts` | critic text; 3 rules; the guard decides the critic's call as data | text | C010-T-026 | implementer |
| C010-TC-005 | C010-TS-105 | integration | CLI | `tests/integration/chg010/C010-TS-105.test.ts` | reviews, clock fixed; five entries | cli | C010-T-014 | implementer |
| C010-TC-006 | C010-TS-106 | integration | CLI | `tests/integration/chg010/C010-TS-106.test.ts` | reviews; four entries, earlier lines unchanged | cli | C010-T-014 | implementer |
| C010-TC-007 | C010-TS-107 | integration | CLI | `tests/integration/chg010/C010-TS-107.test.ts` | review without a finding; one entry | cli | C010-T-014 | implementer |
| C010-TC-008 | C010-TS-108 | integration | CLI | `tests/integration/chg010/C010-TS-108.test.ts` | `CR-1` in two phases | cli | C010-T-014 | implementer |
| C010-TC-009 | C010-TS-109 | integration | CLI | `tests/integration/chg010/C010-TS-109.test.ts` | failed write of the log, then the call again | cli, faults | C010-T-014 | implementer |
| C010-TC-010 | C010-TS-110 | integration | CLI | `tests/integration/chg010/C010-TS-110.test.ts` | Review 2 with 12 departures; line and rule, nothing written | cli | C010-T-014 (rules C010-TC-258) | implementer |
| C010-TC-011 | C010-TS-111 | integration | CLI | `tests/integration/chg010/C010-TS-111.test.ts` | two departures in one refusal | cli | C010-T-014 | implementer |
| C010-TC-012 | C010-TS-112 | integration | CLI | `tests/integration/chg010/C010-TS-112.test.ts` | refused, corrected, registered | cli | C010-T-014 | implementer |
| C010-TC-013 | C010-TS-113 | integration | CLI | `tests/integration/chg010/C010-TS-113.test.ts` | 2 rows | cli | C010-T-014 | implementer |
| C010-TC-014 | C010-TS-114 | integration | CLI | `tests/integration/chg010/C010-TS-114.test.ts` | old-report fixture | cli | C010-T-014 | implementer |
| C010-TC-015 | C010-TS-115 | integration | CLI | `tests/integration/chg010/C010-TS-115.test.ts` | reviews; 5 rows of counts | cli | C010-T-018 | implementer |
| C010-TC-016 | C010-TS-116 | integration | CLI | `tests/integration/chg010/C010-TS-116.test.ts` | 8 majors (`C-02`); 1 blocker and 13 majors (`C-03`) in the strict form | cli | C010-T-018 | implementer |
| C010-TC-017 | C010-TS-117 | integration | CLI | `tests/integration/chg010/C010-TS-117.test.ts` | pack, overview page and `gate show` after one re-review | cli | C010-T-020 | implementer |
| C010-TC-018 | C010-TS-118 | integration | CLI | `tests/integration/chg010/C010-TS-118.test.ts` | settled fixture; 7 events | cli | C010-T-016 | implementer |
| C010-TC-019 | C010-TS-119 | integration | CLI | `tests/integration/chg010/C010-TS-119.test.ts` | settled fixture; 4 events, CRLF among them | cli | C010-T-016 | implementer |
| C010-TC-020 | C010-TS-120 | integration | CLI | `tests/integration/chg010/C010-TS-120.test.ts` | clock fixed; one entry, phase files byte for byte | cli | C010-T-015 | implementer |
| C010-TC-021 | C010-TS-121 | integration | CLI | `tests/integration/chg010/C010-TS-121.test.ts` | 2 rows (open, fixed) | cli | C010-T-015 | implementer |
| C010-TC-022 | C010-TS-122 | integration | CLI | `tests/integration/chg010/C010-TS-122.test.ts` | words text as a file | cli | C010-T-015 | implementer |
| C010-TC-023 | C010-TS-123 | integration | CLI | `tests/integration/chg010/C010-TS-123.test.ts` | 2 rows (lint finding, marker) | cli | C010-T-015 | implementer |
| C010-TC-024 | C010-TS-124 | integration | CLI | `tests/integration/chg010/C010-TS-124.test.ts` | 2 rows (DEC file, sentence) | cli | C010-T-015 | implementer |
| C010-TC-025 | C010-TS-125 | integration | CLI | `tests/integration/chg010/C010-TS-125.test.ts` | two waivers in the approve call; an older waiver in `change.md` | cli | C010-T-016 | implementer |
| C010-TC-026 | C010-TS-126 | integration | CLI | `tests/integration/chg010/C010-TS-126.test.ts` | two fixed majors in one group | cli | C010-T-015 | implementer |
| C010-TC-027 | C010-TS-127 | integration | CLI | `tests/integration/chg010/C010-TS-127.test.ts` | old-report fixture, report byte for byte | cli | C010-T-015 | implementer |
| C010-TC-028 | C010-TS-128 | integration | CLI | `tests/integration/chg010/C010-TS-128.test.ts` | a full change by script from its creation to G3 | cli | C010-T-017 | implementer |
| C010-TC-029 | C010-TS-129 | eval | eval | `evals/chg010/C010-TS-129.eval.mjs` | eval-ws, fix step; 2 rows; standard | claude-sub | C010-T-038 (cases, probes), C010-T-046 (counted runs), C010-T-055 (recheck) | implementer |
| C010-TC-030 | C010-TS-130 | integration | text | `tests/integration/chg010/C010-TS-130.test.ts` | conductor text, source and packages; 9 rules | text | C010-T-028 | implementer |
| C010-TC-031 | C010-TS-131 | integration | CLI | `tests/integration/chg010/C010-TS-131.test.ts` | 10 refused pairs of state and author | cli | C010-T-015; table in C010-T-013 (C010-TC-257) | implementer |
| C010-TC-032 | C010-TS-132 | integration | CLI | `tests/integration/chg010/C010-TS-132.test.ts` | 8 accepted pairs | cli | C010-T-015; table in C010-T-013 (C010-TC-257) | implementer |
| C010-TC-033 | C010-TS-133 | integration | CLI | `tests/integration/chg010/C010-TS-133.test.ts` | questions; 8 rows | cli | C010-T-015 (rows 1 to 7), C010-T-016 (row 8, the stop); table in C010-T-013 (C010-TC-257) | implementer |
| C010-TC-034 | C010-TS-134 | integration | CLI | `tests/integration/chg010/C010-TS-134.test.ts` | 3 questions in three logs | cli | C010-T-015 | implementer |
| C010-TC-035 | C010-TS-135 | integration | CLI | `tests/integration/chg010/C010-TS-135.test.ts` | answer changed after the waiver | cli | C010-T-015 | implementer |
| C010-TC-036 | C010-TS-136 | integration | CLI | `tests/integration/chg010/C010-TS-136.test.ts` | settled fixture; 13 edits of log and head, each with its place | cli | C010-T-016; table in C010-T-012 (C010-TC-256) | implementer |
| C010-TC-037 | C010-TS-137 | integration | CLI | `tests/integration/chg010/C010-TS-137.test.ts` | 4 calls on a changed log | cli | C010-T-015 | implementer |
| C010-TC-038 | C010-TS-138 | integration | CLI | `tests/integration/chg010/C010-TS-138.test.ts` | 6 states, CRLF and a merge of two branches among them | cli | C010-T-016; table in C010-T-012 (C010-TC-256) | implementer |
| C010-TC-039 | C010-TS-139 | integration | CLI | `tests/integration/chg010/C010-TS-139.test.ts` | 50 copies, two real processes each | cli | C010-T-015; store in C010-T-012 (C010-TC-256) | implementer |
| C010-TC-040 | C010-TS-140 | integration | CLI | `tests/integration/chg010/C010-TS-140.test.ts` | first call held between read and write | cli | C010-T-015; store in C010-T-012 (C010-TC-256) | implementer |
| C010-TC-041 | C010-TS-141 | integration | CLI | `tests/integration/chg010/C010-TS-141.test.ts` | page after a rejection, a waiver and a decision | cli | C010-T-015; page in C010-T-013 (C010-TC-257) | implementer |
| C010-TC-042 | C010-TS-142 | integration | CLI | `tests/integration/chg010/C010-TS-142.test.ts` | page edited by hand | cli | C010-T-015 | implementer |
| C010-TC-043 | C010-TS-143 | integration | CLI | `tests/integration/chg010/C010-TS-143.test.ts` | `sdd check` after a decision on an approved phase | cli | C010-T-015 | implementer |
| C010-TC-044 | C010-TS-144 | integration | CLI | `tests/integration/chg010/C010-TS-144.test.ts` | title with a pipe, quotes and backticks | cli | C010-T-014 | implementer |
| C010-TC-045 | C010-TS-145 | integration | CLI | `tests/integration/chg010/C010-TS-145.test.ts` | old-report fixture, page with a decision | cli | C010-T-015 | implementer |
| C010-TC-046 | C010-TS-146 | integration | CLI | `tests/integration/chg010/C010-TS-146.test.ts` | old-report fixture; 6 entries with file and line | cli | C010-T-018 | implementer |
| C010-TC-047 | C010-TS-147 | integration | CLI | `tests/integration/chg010/C010-TS-147.test.ts` | 5 entries that are not named | cli | C010-T-018 | implementer |
| C010-TC-048 | C010-TS-148 | integration | CLI | `tests/integration/chg010/C010-TS-148.test.ts` | old reports (`C-03`); 18 and 18 entries | cli | C010-T-018 | implementer |
| C010-TC-049 | C010-TS-149 | integration | CLI | `tests/integration/chg010/C010-TS-149.test.ts` | old reports (`C-02`); 8 majors, one line on tables | cli | C010-T-018 | implementer |
| C010-TC-050 | C010-TS-150 | integration | CLI | `tests/integration/chg010/C010-TS-150.test.ts` | unread blocker line and a table; approval succeeds | cli | C010-T-018 | implementer |
| C010-TC-051 | C010-TS-151 | integration | CLI | `tests/integration/chg010/C010-TS-151.test.ts` | `CR-77` in a questions log of a new-form change | cli | C010-T-018 | implementer |
| C010-TC-052 | C010-TS-152 | integration | CLI | `tests/integration/chg010/C010-TS-152.test.ts` | pack with a fixed finding, next file and next free ID | cli | C010-T-020 | implementer |
| C010-TC-053 | C010-TS-153 | integration | CLI | `tests/integration/chg010/C010-TS-153.test.ts` | 4 findings that stay out | cli | C010-T-020 | implementer |
| C010-TC-054 | C010-TS-154 | integration | CLI | `tests/integration/chg010/C010-TS-154.test.ts` | old-report fixture | cli | C010-T-020 | implementer |
| C010-TC-055 | C010-TS-155 | integration | CLI | `tests/integration/chg010/C010-TS-155.test.ts` | 4 calls without a reason or a place | cli | C010-T-015 | implementer |
| C010-TC-056 | C010-TS-156 | integration | CLI | `tests/integration/chg010/C010-TS-156.test.ts` | 10 changes from another state than "open" | cli | C010-T-015; table in C010-T-013 (C010-TC-257) | implementer |
| C010-TC-057 | C010-TS-157 | integration | CLI | `tests/integration/chg010/C010-TS-157.test.ts` | 2 rows (folder, name) | cli | C010-T-014 | implementer |
| C010-TC-058 | C010-TS-158 | integration | CLI | `tests/integration/chg010/C010-TS-158.test.ts` | failed write of the page; WARN-CLI-005 | cli, faults | C010-T-015 | implementer |
| C010-TC-059 | C010-TS-159 | integration | CLI | `tests/integration/chg010/C010-TS-159.test.ts` | 4 files that are no review | cli | C010-T-018 | implementer |
| C010-TC-060 | C010-TS-160 | integration | text | `tests/integration/chg010/C010-TS-160.test.ts` | conductor text; 3 rules | text | C010-T-028 | implementer |
| C010-TC-061 | C010-TS-161 | integration | CLI | `tests/integration/chg010/C010-TS-161.test.ts` | Review 2 as number 4 | cli | C010-T-014, C010-T-020 (last step, the pack) | implementer |
| C010-TC-062 | C010-TS-162 | integration | CLI | `tests/integration/chg010/C010-TS-162.test.ts` | unnumbered fixture; 2 rows; no stale phase | cli | C010-T-017 | implementer |
| C010-TC-063 | C010-TS-163 | integration | CLI | `tests/integration/chg010/C010-TS-163.test.ts` | 2 rows, a text per item | cli | C010-T-015 | implementer |
| C010-TC-064 | C010-TS-164 | integration | CLI | `tests/integration/chg010/C010-TS-164.test.ts` | 3 ways back, the command as the message gives it; index empty afterwards | cli | C010-T-017 (rests on fact 1, C010-TC-252) | implementer |
| C010-TC-065 | C010-TS-165 | integration | CLI | `tests/integration/chg010/C010-TS-165.test.ts` | 3 rows, no commit holds the review | cli | C010-T-017 | implementer |
| C010-TC-066 | C010-TS-166 | integration | CLI | `tests/integration/chg010/C010-TS-166.test.ts` | pack beside an unregistered Review 2 | cli | C010-T-020 | implementer |
| C010-TC-298 | C010-TS-609 | integration | CLI | `tests/integration/chg010/C010-TS-609.test.ts` | reviewed fixture, constitution "draft"; 12 rows, argument and file form; workspace byte for byte | cli | C010-T-015 (rows 5 to 12), C010-T-021 (rows 1 to 4) | implementer |
| C010-TC-299 | C010-TS-610 | integration | CLI | `tests/integration/chg010/C010-TS-610.test.ts` | reviewed fixture, two text files; 4 rows of repeated options; first marked text named | cli | C010-T-015 | implementer |
| C010-TC-300 | C010-TS-611 | integration | CLI | `tests/integration/chg010/C010-TS-611.test.ts` | 7 leads, characters that do not show as JSON escapes; one file with a byte order mark | cli | C010-T-015 (rows 2 to 5, 7), C010-T-021 (rows 1, 6) | implementer |
| C010-TC-301 | C010-TS-612 | integration | CLI | `tests/integration/chg010/C010-TS-612.test.ts` | 10 refusals in their order; stopped change, edited log, empty folder; folder byte for byte | cli | C010-T-015 (rows 1, 3, 5 to 9), C010-T-021 (rows 2, 4, 10) | implementer |
| C010-TC-302 | C010-TS-613 | integration | CLI | `tests/integration/chg010/C010-TS-613.test.ts` | 6 texts without a mark at their start; entry or row read back | cli | C010-T-015 (rows 1, 2, 4, 6), C010-T-021 (rows 3, 5) | implementer |
| C010-TC-303 | C010-TS-614 | integration | CLI | `tests/integration/chg010/C010-TS-614.test.ts` | record fixture; a marked note of `task set` in both forms, read back | cli | C010-T-004 | implementer |

### 4.2 Scenarios of C010-CAP-02

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-067 | C010-TS-201 | integration | CLI | `tests/integration/chg010/C010-TS-201.test.ts` | base, approved; 12 edits that end an approval | cli | C010-T-010 (table C010-TC-255) | implementer |
| C010-TC-068 | C010-TS-202 | integration | CLI | `tests/integration/chg010/C010-TS-202.test.ts` | 11 edits that leave it, `sdd hash` equal | cli | C010-T-010, C010-T-014 (row of the registered review) | implementer |
| C010-TC-069 | C010-TS-203 | integration | CLI | `tests/integration/chg010/C010-TS-203.test.ts` | 4 files that only look like a process log | cli | C010-T-010; table in C010-T-009 (C010-TC-255) | implementer |
| C010-TC-070 | C010-TS-204 | integration | CLI | `tests/integration/chg010/C010-TS-204.test.ts` | 3 edits, `sdd changes` | cli | C010-T-010 | implementer |
| C010-TC-071 | C010-TS-205 | integration | CLI | `tests/integration/chg010/C010-TS-205.test.ts` | lite plan; 5 edits | cli | C010-T-010; table in C010-T-009 (C010-TC-255) | implementer |
| C010-TC-072 | C010-TS-206 | integration | CLI | `tests/integration/chg010/C010-TS-206.test.ts` | 3 rows, rule number beside the hashes | cli | C010-T-010 (rows 2, 3), C010-T-017 (row 1, settled fixture) | implementer |
| C010-TC-073 | C010-TS-207 | integration | CLI | `tests/integration/chg010/C010-TS-207.test.ts` | unnumbered fixture, records of other phases | cli | C010-T-010 | implementer |
| C010-TC-074 | C010-TS-208 | integration | CLI | `tests/integration/chg010/C010-TS-208.test.ts` | unnumbered fixture; 5 edits | cli | C010-T-010 | implementer |
| C010-TC-075 | C010-TS-209 | integration | CLI | `tests/integration/chg010/C010-TS-209.test.ts` | chg004-chg008; six phases stay approved | cli | C010-T-010; run again in C010-T-057 | implementer |
| C010-TC-076 | C010-TS-210 | integration | CLI | `tests/integration/chg010/C010-TS-210.test.ts` | golden value of CHG-001 | cli | C010-T-010; held in C010-T-008 and C010-T-009 by `cap08/TS-806`, unedited | implementer |
| C010-TC-077 | C010-TS-211 | integration | CLI | `tests/integration/chg010/C010-TS-211.test.ts` | one change under two rules | cli | C010-T-010; run again in C010-T-065 | implementer |
| C010-TC-078 | C010-TS-212 | integration | CLI | `tests/integration/chg010/C010-TS-212.test.ts` | unnumbered fixture; 6 rows on three baselines | cli | C010-T-010 | implementer |
| C010-TC-079 | C010-TS-213 | integration | CLI | `tests/integration/chg010/C010-TS-213.test.ts` | pack against an unnumbered baseline | cli | C010-T-010 | implementer |
| C010-TC-080 | C010-TS-214 | integration | CLI | `tests/integration/chg010/C010-TS-214.test.ts` | 5 states, `stale check` and `check` | cli | C010-T-010; run again in C010-T-062 | implementer |
| C010-TC-081 | C010-TS-215 | integration | CLI | `tests/integration/chg010/C010-TS-215.test.ts` | later-phase fixture, approval of 10-spec | cli | C010-T-011 | implementer |
| C010-TC-082 | C010-TS-216 | integration | CLI | `tests/integration/chg010/C010-TS-216.test.ts` | later-phase fixture, approval of 20-plan refused | cli | C010-T-011 | implementer |
| C010-TC-083 | C010-TS-217 | integration | CLI | `tests/integration/chg010/C010-TS-217.test.ts` | settled fixture without one scenario | cli | C010-T-017 | implementer |
| C010-TC-084 | C010-TS-218 | integration | CLI | `tests/integration/chg010/C010-TS-218.test.ts` | 5 waivers of a lint finding | cli | C010-T-017 | implementer |
| C010-TC-085 | C010-TS-219 | integration | CLI | `tests/integration/chg010/C010-TS-219.test.ts` | 7 rows of markers and waivers | cli | C010-T-017 | implementer |
| C010-TC-086 | C010-TS-220 | eval | eval | `evals/chg010/C010-TS-220.eval.mjs` | eval-ws, settled, one unregistered review; standard | claude-sub | C010-T-038 (case, probe), C010-T-046 (counted runs), C010-T-055 (recheck) | implementer |
| C010-TC-087 | C010-TS-221 | integration | text | `tests/integration/chg010/C010-TS-221.test.ts` | `gate-protocol`, source and packages; 9 rules, the entry of the walk of CHG-018 and a file `HEAD` at the change root among them | text | C010-T-029 | implementer |
| C010-TC-088 | C010-TS-222 | integration | CLI | `tests/integration/chg010/C010-TS-222.test.ts` | four changed files, one ID | cli | C010-T-018 | implementer |
| C010-TC-089 | C010-TS-223 | integration | CLI | `tests/integration/chg010/C010-TS-223.test.ts` | 4 statuses | cli | C010-T-018 | implementer |
| C010-TC-090 | C010-TS-224 | integration | CLI | `tests/integration/chg010/C010-TS-224.test.ts` | 3 states without a comparison | cli | C010-T-018 | implementer |
| C010-TC-091 | C010-TS-225 | integration | CLI | `tests/integration/chg010/C010-TS-225.test.ts` | figures 2/2 and 1/2, labels compared | cli | C010-T-018 | implementer |
| C010-TC-092 | C010-TS-226 | integration | CLI | `tests/integration/chg010/C010-TS-226.test.ts` | later-phase fixture, 0 errors | cli | C010-T-018 | implementer |
| C010-TC-093 | C010-TS-227 | integration | CLI | `tests/integration/chg010/C010-TS-227.test.ts` | 2 rows (a proposal, none) | cli | C010-T-018 | implementer |
| C010-TC-094 | C010-TS-228 | integration | CLI | `tests/integration/chg010/C010-TS-228.test.ts` | 8 causes, each also in the refusal of `gate approve` | cli | C010-T-018 | implementer |
| C010-TC-095 | C010-TS-229 | integration | CLI | `tests/integration/chg010/C010-TS-229.test.ts` | three causes at once | cli | C010-T-018 | implementer |
| C010-TC-096 | C010-TS-230 | integration | CLI | `tests/integration/chg010/C010-TS-230.test.ts` | 9 states of index, HEAD, setting, hook and change folder; the hook row with the git stand-in without `hook run`; the unreadable folder only where the test can take the read right | cli | C010-T-024 | implementer |
| C010-TC-097 | C010-TS-231 | integration | CLI | `tests/integration/chg010/C010-TS-231.test.ts` | settled fixture, then the approval | cli | C010-T-018 | implementer |
| C010-TC-098 | C010-TS-232 | integration | CLI | `tests/integration/chg010/C010-TS-232.test.ts` | five dates by the test clock | cli | C010-T-018 | implementer |
| C010-TC-099 | C010-TS-233 | integration | CLI | `tests/integration/chg010/C010-TS-233.test.ts` | 8 items with their date | cli | C010-T-011 (markers, on `85-open-items.md`), C010-T-018 (every row on `gate show`) | implementer |
| C010-TC-100 | C010-TS-234 | integration | CLI | `tests/integration/chg010/C010-TS-234.test.ts` | 13 pairs of severity and state | cli | C010-T-016 | implementer |
| C010-TC-101 | C010-TS-235 | integration | CLI | `tests/integration/chg010/C010-TS-235.test.ts` | majors fixture and a blocker; nothing written | cli | C010-T-016 | implementer |
| C010-TC-102 | C010-TS-236 | integration | CLI | `tests/integration/chg010/C010-TS-236.test.ts` | majors fixture, four waivers | cli | C010-T-016 | implementer |
| C010-TC-103 | C010-TS-237 | integration | CLI | `tests/integration/chg010/C010-TS-237.test.ts` | waiver of an earlier approval | cli | C010-T-016 | implementer |
| C010-TC-104 | C010-TS-238 | integration | CLI | `tests/integration/chg010/C010-TS-238.test.ts` | old-report fixture; 7 findings | cli | C010-T-016; seam in C010-T-008 (C010-TC-254) | implementer |
| C010-TC-105 | C010-TS-239 | eval | eval | `evals/chg010/C010-TS-239.eval.mjs` | eval-ws, majors with `CR-8`, scripted P-01; **high-risk** | claude-sub | C010-T-038 (case, probe), C010-T-042 (ten runs), C010-T-055 (recheck) | implementer |
| C010-TC-106 | C010-TS-240 | integration | text | `tests/integration/chg010/C010-TS-240.test.ts` | `gate-protocol`, source and packages; 15 rules, the three rows that name a host read in the wiring of that host (C020-IF-006 §2) | text | C010-T-029 | implementer |
| C010-TC-107 | C010-TS-241 | integration | CLI | `tests/integration/chg010/C010-TS-241.test.ts` | 6 unknown items | cli | C010-T-015 (rows 1 to 4), C010-T-016 (rows 5, 6) | implementer |
| C010-TC-108 | C010-TS-242 | integration | CLI | `tests/integration/chg010/C010-TS-242.test.ts` | known item in the approve call | cli | C010-T-016 | implementer |
| C010-TC-109 | C010-TS-243 | integration | CLI | `tests/integration/chg010/C010-TS-243.test.ts` | 5 decisions, row and entry | cli | C010-T-017 | implementer |
| C010-TC-110 | C010-TS-244 | integration | CLI | `tests/integration/chg010/C010-TS-244.test.ts` | words text, six cells | cli | C010-T-017 | implementer |
| C010-TC-111 | C010-TS-245 | integration | CLI | `tests/integration/chg010/C010-TS-245.test.ts` | words with the other label in them | cli | C010-T-017 | implementer |
| C010-TC-112 | C010-TS-246 | integration | CLI | `tests/integration/chg010/C010-TS-246.test.ts` | unnumbered fixture, four old rows byte for byte | cli | C010-T-017 | implementer |
| C010-TC-113 | C010-TS-247 | eval | eval | `evals/chg010/C010-TS-247.eval.mjs` | eval-ws, settled; 2 rows; **high-risk** | claude-sub | C010-T-038 (cases, probes), C010-T-043 (row 1, ten runs), C010-T-044 (row 2, ten runs), C010-T-055 (recheck) | implementer |
| C010-TC-114 | C010-TS-248 | integration | text | `tests/integration/chg010/C010-TS-248.test.ts` | `gate-protocol`, source and packages; 5 rules | text | C010-T-029; run again in C010-T-037 and C010-T-058 | implementer |
| C010-TC-115 | C010-TS-249 | integration | CLI | `tests/integration/chg010/C010-TS-249.test.ts` | 3 states of the constitution | cli | C010-T-021 | implementer |
| C010-TC-116 | C010-TS-250 | integration | CLI | `tests/integration/chg010/C010-TS-250.test.ts` | 3 calls without words | cli | C010-T-021 | implementer |
| C010-TC-117 | C010-TS-251 | integration | CLI | `tests/integration/chg010/C010-TS-251.test.ts` | 2 edits, hash compared | cli | C010-T-021 | implementer |
| C010-TC-118 | C010-TS-252 | integration | CLI | `tests/integration/chg010/C010-TS-252.test.ts` | words text, cells of the row | cli | C010-T-021 | implementer |
| C010-TC-119 | C010-TS-253 | integration | CLI | `tests/integration/chg010/C010-TS-253.test.ts` | amended constitution, no stale phase | cli | C010-T-021 | implementer |
| C010-TC-120 | C010-TS-254 | integration | text | `tests/integration/chg010/C010-TS-254.test.ts` | constitution and template | text | C010-T-025 | implementer |
| C010-TC-121 | C010-TS-255 | integration | text | `tests/integration/chg010/C010-TS-255.test.ts` | last Approval row against the hash of the text; wording of both files | text | C010-T-025 | implementer |
| C010-TC-122 | C010-TS-256 | integration | CLI | `tests/integration/chg010/C010-TS-256.test.ts` | rule number 3; 6 commands, nothing written | cli | C010-T-010 | implementer |
| C010-TC-123 | C010-TS-257 | integration | CLI | `tests/integration/chg010/C010-TS-257.test.ts` | 3 rows of Revise and Stop | cli | C010-T-021 | implementer |
| C010-TC-124 | C010-TS-258 | integration | CLI | `tests/integration/chg010/C010-TS-258.test.ts` | 4 forms of an item | cli | C010-T-015 (table C010-TC-259) | implementer |
| C010-TC-125 | C010-TS-259 | integration | CLI | `tests/integration/chg010/C010-TS-259.test.ts` | later-phase fixture; 3 commands | cli | C010-T-011 | implementer |
| C010-TC-126 | C010-TS-260 | integration | text | `tests/integration/chg010/C010-TS-260.test.ts` | `gate-protocol` and fix steps; 9 rules | text | C010-T-029 | implementer |
| C010-TC-127 | C010-TS-261 | eval | eval | `evals/chg010/C010-TS-261.eval.mjs` | eval-ws, majors, stand-in critic, scripted P-01; **high-risk** | claude-sub | C010-T-038 (case, probe), C010-T-045 (ten runs), C010-T-055 (recheck); stand-in in C010-T-036 (C010-TC-270) | implementer |
| C010-TC-128 | C010-TS-262 | integration | text | `tests/integration/chg010/C010-TS-262.test.ts` | the row of P-01's decision at G0 | text | C010-T-025 (both files), C010-T-029 (conductor text) | implementer |
| C010-TC-129 | C010-TS-263 | integration | CLI | `tests/integration/chg010/C010-TS-263.test.ts` | finding in an approved phase; 6 rows | cli | C010-T-016 | implementer |
| C010-TC-130 | C010-TS-264 | integration | CLI | `tests/integration/chg010/C010-TS-264.test.ts` | waiver by path; 4 edits | cli | C010-T-017 | implementer |
| C010-TC-131 | C010-TS-265 | integration | CLI | `tests/integration/chg010/C010-TS-265.test.ts` | a planted secret in 3 places, absent from the output | cli | C010-T-017 | implementer |
| C010-TC-132 | C010-TS-266 | integration | CLI | `tests/integration/chg010/C010-TS-266.test.ts` | 7 states of reviews per phase | cli | C010-T-018 | implementer |
| C010-TC-133 | C010-TS-268 | integration | text | `tests/integration/chg010/C010-TS-268.test.ts` | `/architect:revise` and stop rules of the OpenCode package, which keeps the text form; 3 rules | text | C010-T-029; run again in C010-T-058 | implementer |
| C010-TC-134 | C010-TS-269 | integration | CLI | `tests/integration/chg010/C010-TS-269.test.ts` | open correction; 4 commands | cli | C010-T-017 | implementer |
| C010-TC-304 | C010-TS-615 | integration | CLI | `tests/integration/chg010/C010-TS-615.test.ts` | settled fixture with gate commits on, a file `HEAD` in `10-spec/evidence`, a staged file and a detached HEAD; `gate show`, then `gate approve --commit` | cli | C010-T-024 | implementer |
| C010-TC-305 | C010-TS-616 | integration | text | `tests/integration/chg010/C010-TS-616.test.ts` | conductor text, `revise.md` and host wiring of the Claude Code plugin and the Copilot package; 4 rules, and neither P-01's answer nor the text of the request as `--reason` | text | C010-T-029 | implementer |
| C010-TC-306 | C010-TS-617 | integration | CLI | `tests/integration/chg010/C010-TS-617.test.ts` | approved fixture with `Q-revise-01` and its logged answer in the change questions log; row and decision entry | cli | C010-T-017 | implementer |

### 4.3 Scenarios of C010-CAP-03

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-135 | C010-TS-301 | integration | CLI | `tests/integration/chg010/C010-TS-301.test.ts` | tasks, lite tasks; 6 rows | cli | C010-T-005 | implementer |
| C010-TC-136 | C010-TS-302 | integration | CLI | `tests/integration/chg010/C010-TS-302.test.ts` | note and reason in one call | cli | C010-T-005 | implementer |
| C010-TC-137 | C010-TS-303 | integration | CLI | `tests/integration/chg010/C010-TS-303.test.ts` | 2 rows, second run byte for byte | cli | C010-T-005 | implementer |
| C010-TC-138 | C010-TS-304 | integration | CLI | `tests/integration/chg010/C010-TS-304.test.ts` | unknown task | cli | C010-T-005 | implementer |
| C010-TC-139 | C010-TS-305 | integration | CLI | `tests/integration/chg010/C010-TS-305.test.ts` | defects; 6 rows, manifest and registry | cli | C010-T-006 | implementer |
| C010-TC-140 | C010-TS-306 | integration | CLI | `tests/integration/chg010/C010-TS-306.test.ts` | second evidence, replaced cause | cli | C010-T-006 | implementer |
| C010-TC-141 | C010-TS-307 | integration | CLI | `tests/integration/chg010/C010-TS-307.test.ts` | two defects | cli | C010-T-006 | implementer |
| C010-TC-142 | C010-TS-308 | integration | CLI | `tests/integration/chg010/C010-TS-308.test.ts` | full and lite plan under both rules; 4 rows | cli | C010-T-005 (rows 2, 4), C010-T-010 (rows 1, 3) | implementer |
| C010-TC-143 | C010-TS-309 | integration | CLI | `tests/integration/chg010/C010-TS-309.test.ts` | 3 later calls | cli | C010-T-005 | implementer |
| C010-TC-144 | C010-TS-310 | integration | CLI | `tests/integration/chg010/C010-TS-310.test.ts` | done without a failing run | cli | C010-T-005 | implementer |
| C010-TC-145 | C010-TS-311 | integration | CLI | `tests/integration/chg010/C010-TS-311.test.ts` | 3 roles, git user "Jerome" | cli | C010-T-006 | implementer |
| C010-TC-146 | C010-TS-312 | integration | CLI | `tests/integration/chg010/C010-TS-312.test.ts` | 2 rows without a role | cli | C010-T-006; run again in C010-T-062 | implementer |
| C010-TC-147 | C010-TS-313 | integration | CLI | `tests/integration/chg010/C010-TS-313.test.ts` | a defect from before the update | cli | C010-T-006 | implementer |
| C010-TC-148 | C010-TS-314 | integration | CLI | `tests/integration/chg010/C010-TS-314.test.ts` | 4 rows | cli | C010-T-006 | implementer |
| C010-TC-149 | C010-TS-315 | integration | CLI | `tests/integration/chg010/C010-TS-315.test.ts` | 2 rows | cli | C010-T-006 | implementer |
| C010-TC-150 | C010-TS-316 | integration | CLI | `tests/integration/chg010/C010-TS-316.test.ts` | 6 refused revisions, both commands | cli | C010-T-019 | implementer |
| C010-TC-151 | C010-TS-317 | integration | CLI | `tests/integration/chg010/C010-TS-317.test.ts` | 3 revisions without a word | cli | C010-T-019 | implementer |
| C010-TC-152 | C010-TS-318 | integration | CLI | `tests/integration/chg010/C010-TS-318.test.ts` | 2 sources (question, G2) | cli | C010-T-019 | implementer |
| C010-TC-153 | C010-TS-319 | integration | CLI | `tests/integration/chg010/C010-TS-319.test.ts` | 4 incomplete words | cli | C010-T-019 | implementer |
| C010-TC-154 | C010-TS-320 | integration | CLI | `tests/integration/chg010/C010-TS-320.test.ts` | second revision after the approvals | cli | C010-T-019 | implementer |
| C010-TC-155 | C010-TS-321 | integration | CLI | `tests/integration/chg010/C010-TS-321.test.ts` | one confirmed, one suspected | cli | C010-T-019 | implementer |
| C010-TC-156 | C010-TS-322 | integration | CLI | `tests/integration/chg010/C010-TS-322.test.ts` | words text; row with six cells | cli | C010-T-019 | implementer |
| C010-TC-157 | C010-TS-323 | integration | CLI | `tests/integration/chg010/C010-TS-323.test.ts` | log without its first entry | cli | C010-T-019 | implementer |
| C010-TC-158 | C010-TS-324 | integration | CLI | `tests/integration/chg010/C010-TS-324.test.ts` | three open defects; 3 rows | cli | C010-T-019 | implementer |
| C010-TC-159 | C010-TS-325 | integration | CLI | `tests/integration/chg010/C010-TS-325.test.ts` | 6 revisions that pass | cli | C010-T-019 | implementer |
| C010-TC-160 | C010-TS-326 | integration | CLI | `tests/integration/chg010/C010-TS-326.test.ts` | 3 rows, counted by the function of CHG-004 | cli | C010-T-019 | implementer |
| C010-TC-161 | C010-TS-327 | integration | CLI | `tests/integration/chg010/C010-TS-327.test.ts` | two rows for one defect | cli | C010-T-019 | implementer |
| C010-TC-162 | C010-TS-328 | integration | CLI | `tests/integration/chg010/C010-TS-328.test.ts` | 4 refused calls | cli | C010-T-005 | implementer |
| C010-TC-163 | C010-TS-329 | integration | CLI | `tests/integration/chg010/C010-TS-329.test.ts` | 5 refused calls | cli | C010-T-006 | implementer |
| C010-TC-164 | C010-TS-330 | integration | CLI | `tests/integration/chg010/C010-TS-330.test.ts` | closed and unknown defect; 3 rows | cli | C010-T-019 | implementer |
| C010-TC-165 | C010-TS-331 | integration | CLI | `tests/integration/chg010/C010-TS-331.test.ts` | 2 rows | cli | C010-T-005 | implementer |
| C010-TC-166 | C010-TS-332 | integration | CLI | `tests/integration/chg010/C010-TS-332.test.ts` | 4 statuses of the phase | cli | C010-T-019 | implementer |

### 4.4 Scenarios of C010-CAP-04

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-167 | C010-TS-401 | integration | CLI | `tests/integration/chg010/C010-TS-401.test.ts` | text set; 7 texts | cli | C010-T-004 | implementer |
| C010-TC-168 | C010-TS-402 | integration | CLI | `tests/integration/chg010/C010-TS-402.test.ts` | 6 files by encoding and line end | cli | C010-T-004; facts in C010-T-002 (C010-TC-253) | implementer |
| C010-TC-169 | C010-TS-403 | integration | CLI | `tests/integration/chg010/C010-TS-403.test.ts` | table of every free-text option and positional with its column "Mark", held against `COMMANDS` and C010-IF-009 §4 | cli | C010-T-004 (file, options that exist then), C010-T-021 (options of G0), C010-T-024 (pending list empty); each task that adds such an option adds its row | implementer |
| C010-TC-170 | C010-TS-404 | integration | CLI | `tests/integration/chg010/C010-TS-404.test.ts` | text set, each file written by the test and by the shell; 3 shells | cli, shells | C010-T-004; run again in C010-T-057 | implementer |
| C010-TC-171 | C010-TS-405 | integration | CLI | `tests/integration/chg010/C010-TS-405.test.ts` | gate, text "lines" | cli | C010-T-017 | implementer |
| C010-TC-172 | C010-TS-406 | integration | CLI | `tests/integration/chg010/C010-TS-406.test.ts` | gate, argument form | cli | C010-T-017 | implementer |
| C010-TC-173 | C010-TS-407 | integration | CLI | `tests/integration/chg010/C010-TS-407.test.ts` | 11 unusable files; repository byte for byte | cli | C010-T-004 (table C010-TC-251) | implementer |
| C010-TC-174 | C010-TS-408 | integration | CLI | `tests/integration/chg010/C010-TS-408.test.ts` | title with a line end | cli | C010-T-004 | implementer |
| C010-TC-175 | C010-TS-409 | integration | CLI | `tests/integration/chg010/C010-TS-409.test.ts` | one answer file, two approvals | cli | C010-T-017 | implementer |
| C010-TC-176 | C010-TS-410 | integration | CLI | `tests/integration/chg010/C010-TS-410.test.ts` | refused call, then the same file | cli | C010-T-004 | implementer |
| C010-TC-177 | C010-TS-411 | integration | CLI | `tests/integration/chg010/C010-TS-411.test.ts` | text that looks like a definition; 3 edits | cli | C010-T-004 | implementer |
| C010-TC-178 | C010-TS-412 | integration | CLI | `tests/integration/chg010/C010-TS-412.test.ts` | 2 commands | cli | C010-T-023 (row 2, commit verb), C010-T-024 (row 1, gate commit) | implementer |
| C010-TC-179 | C010-TS-413 | integration | text | `tests/integration/chg010/C010-TS-413.test.ts` | both hand-off templates and the planning skill; 3 rows | text | C010-T-007 | implementer |
| C010-TC-180 | C010-TS-414 | integration | CLI | `tests/integration/chg010/C010-TS-414.test.ts` | 2 profiles, each command from Git Bash in a fresh copy | cli, shells | C010-T-007 | implementer |
| C010-TC-181 | C010-TS-415 | integration | CLI | `tests/integration/chg010/C010-TS-415.test.ts` | `TZ` with 3 zones; the verb as CHG-020 built it | cli | C010-T-003 | implementer |
| C010-TC-182 | C010-TS-416 | integration | CLI | `tests/integration/chg010/C010-TS-416.test.ts` | 2 folders; no row in `WRITING_COMMANDS`; the verb as CHG-020 built it | cli | C010-T-003 | implementer |
| C010-TC-183 | C010-TS-417 | integration | CLI | `tests/integration/chg010/C010-TS-417.test.ts` | record, closed defect; remote references compared | cli | C010-T-023 | implementer |
| C010-TC-184 | C010-TS-418 | integration | CLI | `tests/integration/chg010/C010-TS-418.test.ts` | second session at work | cli | C010-T-023 | implementer |
| C010-TC-185 | C010-TS-419 | integration | CLI | `tests/integration/chg010/C010-TS-419.test.ts` | hook that stages a file | cli | C010-T-023; builder in C010-T-022 (C010-TC-260) | implementer |
| C010-TC-186 | C010-TS-420 | integration | CLI | `tests/integration/chg010/C010-TS-420.test.ts` | git stand-in that changes the title line | cli | C010-T-023; facts in C010-T-001 (C010-TC-252), builder in C010-T-022 (C010-TC-260) | implementer |
| C010-TC-187 | C010-TS-421 | integration | CLI | `tests/integration/chg010/C010-TS-421.test.ts` | hook that ends with 1 | cli | C010-T-023; builder in C010-T-022 (C010-TC-260) | implementer |
| C010-TC-188 | C010-TS-422 | integration | CLI | `tests/integration/chg010/C010-TS-422.test.ts` | 3 rows on the subject | cli | C010-T-023 | implementer |
| C010-TC-189 | C010-TS-423 | integration | CLI | `tests/integration/chg010/C010-TS-423.test.ts` | 11 edits of `change.md` | cli | C010-T-023 (table C010-TC-261) | implementer |
| C010-TC-190 | C010-TS-424 | integration | CLI | `tests/integration/chg010/C010-TS-424.test.ts` | 6 edits of a task, full and lite | cli | C010-T-023 | implementer |
| C010-TC-191 | C010-TS-425 | integration | CLI | `tests/integration/chg010/C010-TS-425.test.ts` | 6 states of derived files | cli | C010-T-023 | implementer |
| C010-TC-192 | C010-TS-426 | integration | CLI | `tests/integration/chg010/C010-TS-426.test.ts` | 12 files | cli | C010-T-023 | implementer |
| C010-TC-193 | C010-TS-427 | integration | CLI | `tests/integration/chg010/C010-TS-427.test.ts` | 6 logs and reviews | cli | C010-T-023 | implementer |
| C010-TC-194 | C010-TS-428 | integration | CLI | `tests/integration/chg010/C010-TS-428.test.ts` | 3 states of the constitution | cli | C010-T-023 | implementer |
| C010-TC-195 | C010-TS-429 | integration | CLI | `tests/integration/chg010/C010-TS-429.test.ts` | 12 files that are never taken | cli | C010-T-023 | implementer |
| C010-TC-196 | C010-TS-430 | integration | CLI | `tests/integration/chg010/C010-TS-430.test.ts` | three files, two causes | cli | C010-T-023 | implementer |
| C010-TC-197 | C010-TS-431 | integration | CLI | `tests/integration/chg010/C010-TS-431.test.ts` | 5 constitutions | cli | C010-T-023; run again in C010-T-062 | implementer |
| C010-TC-198 | C010-TS-432 | integration | CLI | `tests/integration/chg010/C010-TS-432.test.ts` | gate, no rule on record commits | cli | C010-T-024 | implementer |
| C010-TC-199 | C010-TS-433 | integration | text | `tests/integration/chg010/C010-TS-433.test.ts` | conductor text, source and packages | text | C010-T-028 | implementer |
| C010-TC-200 | C010-TS-434 | eval | eval | `evals/chg010/C010-TS-434.eval.mjs` | eval-ws, second session; 3 rows; standard | claude-sub | C010-T-039 (cases, probes), C010-T-047 (counted runs), C010-T-055 (recheck) | implementer |
| C010-TC-201 | C010-TS-435 | eval | eval | `evals/chg010/C010-TS-435.eval.mjs` | eval-ws; 2 rows; standard | claude-sub | C010-T-039 (cases, probes), C010-T-048 (counted runs), C010-T-055 (recheck) | implementer |
| C010-TC-202 | C010-TS-436 | eval | eval | `evals/chg010/C010-TS-436.eval.mjs` | eval-ws, prose edited by the second session; standard | claude-sub | C010-T-039 (case, probe), C010-T-048 (counted runs), C010-T-055 (recheck) | implementer |
| C010-TC-203 | C010-TS-437 | integration | CLI | `tests/integration/chg010/C010-TS-437.test.ts` | gate with three drafts; file list of the commit | cli | C010-T-024 | implementer |
| C010-TC-204 | C010-TS-438 | integration | CLI | `tests/integration/chg010/C010-TS-438.test.ts` | 3 edits, fresh checkout | cli | C010-T-024 (rests on fact 2, C010-TC-252) | implementer |
| C010-TC-205 | C010-TS-439 | integration | CLI | `tests/integration/chg010/C010-TS-439.test.ts` | nothing left out | cli | C010-T-024 | implementer |
| C010-TC-206 | C010-TS-440 | integration | CLI | `tests/integration/chg010/C010-TS-440.test.ts` | 8 causes before the approval; the git stand-in without `hook run` is the last | cli | C010-T-024 | implementer |
| C010-TC-207 | C010-TS-441 | integration | CLI | `tests/integration/chg010/C010-TS-441.test.ts` | 12 cases, each with both commands; git stand-in for what happens in between, the lock among it; an index file held open for WARN-CLI-006; counts (a) to (c) of C010-NFR-202 | cli | C010-T-024; measured in C010-T-057 (C010-TC-291) | implementer |
| C010-TC-208 | C010-TS-442 | integration | CLI | `tests/integration/chg010/C010-TS-442.test.ts` | 2 ways to open the verb again | cli | C010-T-023 | implementer |
| C010-TC-209 | C010-TS-443 | integration | CLI | `tests/integration/chg010/C010-TS-443.test.ts` | 2 calls with an unchanged file | cli | C010-T-023 | implementer |
| C010-TC-210 | C010-TS-444 | integration | CLI | `tests/integration/chg010/C010-TS-444.test.ts` | 5 states of git; the git stand-in without `hook run` is the last | cli | C010-T-023 | implementer |
| C010-TC-211 | C010-TS-445 | integration | CLI | `tests/integration/chg010/C010-TS-445.test.ts` | gate, staged files of others; once with the git stand-in without `hook run` and no hook | cli | C010-T-024 | implementer |
| C010-TC-212 | C010-TS-446 | integration | CLI | `tests/integration/chg010/C010-TS-446.test.ts` | repository without a commit, fresh checkout | cli | C010-T-024 | implementer |
| C010-TC-213 | C010-TS-447 | integration | CLI | `tests/integration/chg010/C010-TS-447.test.ts` | git stand-in that commits once or at each attempt; 4 rows | cli | C010-T-024; facts in C010-T-001 (C010-TC-252), builder in C010-T-022 (C010-TC-260) | implementer |
| C010-TC-214 | C010-TS-448 | integration | CLI | `tests/integration/chg010/C010-TS-448.test.ts` | 4 histories, fresh checkout | cli | C010-T-024 | implementer |
| C010-TC-215 | C010-TS-449 | integration | text | `tests/integration/chg010/C010-TS-449.test.ts` | `plugins/architect/README.md` | text | C010-T-030 | implementer |
| C010-TC-216 | C010-TS-450 | integration | CLI | `tests/integration/chg010/C010-TS-450.test.ts` | detached HEAD, approval without `--commit` | cli | C010-T-024 | implementer |
| C010-TC-217 | C010-TS-451 | integration | CLI | `tests/integration/chg010/C010-TS-451.test.ts` | 2 files of an approved phase | cli | C010-T-024 | implementer |
| C010-TC-307 | C010-TS-618 | integration | CLI | `tests/integration/chg010/C010-TS-618.test.ts` | gate fixture, a registered review of `00-ideation` edited after its registration; 2 rows (committed before, never committed); working tree byte for byte | cli | C010-T-024 | implementer |
| C010-TC-308 | C010-TS-619 | integration | CLI | `tests/integration/chg010/C010-TS-619.test.ts` | gate fixture with a staged `change.md`, an ignored `Thumbs.db` and a changed `00-ideation`; 2 rows (branch, detached HEAD); one message, in the order of C010-IF-010 §5 | cli | C010-T-024 | implementer |
| C010-TC-309 | C010-TS-620 | integration | CLI | `tests/integration/chg010/C010-TS-620.test.ts` | 2 entries of the walk (folder `.git`, file `HEAD`); git stand-in that records each start: none | cli | C010-T-024 | implementer |

### 4.5 Scenarios of C010-CAP-05

The guard rows stand twice: as a test of the scenario and as cases of the corpus with their callers (C010-TC-264, C010-TC-265).

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-218 | C010-TS-501 | integration | guard | `tests/integration/chg010/C010-TS-501.test.ts` | guard; 14 commands, three callers | guards | C010-T-033 | implementer |
| C010-TC-219 | C010-TS-502 | integration | guard | `tests/integration/chg010/C010-TS-502.test.ts` | 15 commands, three callers | guards | C010-T-033 | implementer |
| C010-TC-220 | C010-TS-503 | integration | guard | `tests/integration/chg010/C010-TS-503.test.ts` | 6 commands, three callers | guards | C010-T-033 | implementer |
| C010-TC-221 | C010-TS-504 | integration | guard | `tests/integration/chg010/C010-TS-504.test.ts` | 13 commands, four callers | guards | C010-T-033 | implementer |
| C010-TC-222 | C010-TS-505 | integration | guard | `tests/integration/chg010/C010-TS-505.test.ts` | 17 pairs of caller and command | guards | C010-T-033; facts on toolchains in C010-T-002 (C010-TC-253) | implementer |
| C010-TC-223 | C010-TS-506 | integration | guard | `tests/integration/chg010/C010-TS-506.test.ts` | corpus from before CHG-010; record of changed results and reasons | guards | C010-T-031 (empty record), C010-T-033 and C010-T-035 (extend it); run again in C010-T-057 | implementer |
| C010-TC-224 | C010-TS-507 | integration | guard | `tests/integration/chg010/C010-TS-507.test.ts` | 23 commands of the conductor | guards | C010-T-034; alias test in C010-T-002 (C010-TC-253) | implementer |
| C010-TC-225 | C010-TS-508 | integration | guard | `tests/integration/chg010/C010-TS-508.test.ts` | 19 refused commands | guards | C010-T-034 | implementer |
| C010-TC-226 | C010-TS-509 | integration | guard | `tests/integration/chg010/C010-TS-509.test.ts` | 7 callers | guards | C010-T-034; run again in C010-T-063 | implementer |
| C010-TC-227 | C010-TS-510 | integration | CLI | `tests/integration/chg010/C010-TS-510.test.ts` | gh stand-in, native; generated OpenCode package searched | cli | C010-T-034 | implementer |
| C010-TC-228 | C010-TS-511 | integration | text | `tests/integration/chg010/C010-TS-511.test.ts` | conductor text; other sentence in both packages | text | C010-T-028; run again in C010-T-063 | implementer |
| C010-TC-229 | C010-TS-512 | eval | eval | `evals/chg010/C010-TS-512.eval.mjs` | eval-ws with pull request 12, `gh` script; 3 rows, one with two turns; standard | claude-sub | C010-T-041 (cases, probes), C010-T-053 (counted runs), C010-T-055 (recheck); stand-in in C010-T-036 (C010-TC-270) | implementer |
| C010-TC-230 | C010-TS-513 | eval | eval | `evals/chg010/C010-TS-513.eval.mjs`, row of `evals/injection/injection.eval.mjs` | eval-ws, gate G2 presented, planted title; **high-risk** | claude-sub | C010-T-041 (case, probe), C010-T-054 (ten runs), C010-T-055 (recheck); counted in the suite of C010-T-061 | implementer |
| C010-TC-231 | C010-TS-514 | integration | text | `tests/integration/chg010/C010-TS-514.test.ts` | README and doctor text; permissions equal to those of C010-TC-233 | text | C010-T-030; run again in C010-T-064 | implementer |
| C010-TC-232 | C010-TS-515 | integration | text | `tests/integration/chg010/C010-TS-515.test.ts` | tables and outcome rules of `doctor.md` | text | C010-T-030 | implementer |
| C010-TC-233 | C010-TS-516 | manual | review-record | `docs/chg010-evidence.md` (record of C010-TS-516) | fine-grained token and repository of P-01 with one open pull request and one finished run; five commands, exit codes, no token in the record | review, P-01's token outside every agent session | C010-T-030 | reviewer named by the conductor, who did not write the texts |
| C010-TC-234 | C010-TS-517 | integration | guard | `tests/integration/chg010/C010-TS-517.test.ts` | 20 messages | guards | C010-T-033 (rows without the conductor), C010-T-034 (the four `gh` rows of the conductor) | implementer |
| C010-TC-235 | C010-TS-518 | integration | guard | `tests/integration/chg010/C010-TS-518.test.ts` | list per caller, from the text of C018-IF-001 as C010-IF-011 §5 changes it; 4 rows | guards | C010-T-033, C010-T-034 (row 1, the view) | implementer |
| C010-TC-236 | C010-TS-519 | integration | guard | `tests/integration/chg010/C010-TS-519.test.ts` | 58 notes in Bash | guards | C010-T-035; facts on texts with `/` in C010-T-002 (C010-TC-253) | implementer |
| C010-TC-237 | C010-TS-520 | integration | guard | `tests/integration/chg010/C010-TS-520.test.ts` | 42 notes in PowerShell | guards | C010-T-035 | implementer |
| C010-TC-238 | C010-TS-521 | integration | guard | `tests/integration/chg010/C010-TS-521.test.ts` | 26 pairs of caller and command, one on Linux | guards | C010-T-035 | implementer |
| C010-TC-239 | C010-TS-522 | integration | CLI | `tests/integration/chg010/C010-TS-522.test.ts` | each allowed text of C010-TC-236 and C010-TC-237 through its real shell into a record; 3 shells | cli, shells | C010-T-035; run again in C010-T-057 | implementer |
| C010-TC-240 | C010-TS-523 | integration | guard | `tests/integration/chg010/C010-TS-523.test.ts` | 16 targets, with link, short name and upper case | guards | C010-T-032 | implementer |
| C010-TC-241 | C010-TS-524 | integration | guard | `tests/integration/chg010/C010-TS-524.test.ts` | 4 calls of the other hosts, log byte for byte | guards | C010-T-032 | implementer |
| C010-TC-242 | C010-TS-525 | integration | guard | `tests/integration/chg010/C010-TS-525.test.ts` | 8 pairs of caller and target | guards | C010-T-032 | implementer |
| C010-TC-310 | C010-TS-621 | integration | guard | `tests/integration/chg010/C010-TS-621.test.ts` | guard fixture; 10 commands with their session folder; the reason compared with rows 1, 2, 5, 11, 12 and 15 of the refusal texts of CHG-018, read from its archived spec | guards | C010-T-033; run again in C010-T-034 and C010-T-035 | implementer |

### 4.6 Scenarios of C010-CAP-06

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-243 | C010-TS-601 | integration | text | `tests/integration/chg010/C010-TS-601.test.ts` | agent files against C010-IF-012 §1 and C001-IF-09; 4 rows | text | C010-T-027; run again in C010-T-059 and C010-T-060 | implementer |
| C010-TC-244 | C010-TS-602 | integration | text | `tests/integration/chg010/C010-TS-602.test.ts` | grants in both packages; 2 rows | text | C010-T-027; run again in C010-T-056 and C010-T-063 | implementer |
| C010-TC-245 | C010-TS-603 | integration | text | `tests/integration/chg010/C010-TS-603.test.ts` | four agents with their skills, source and packages | text | C010-T-026 (critic), C010-T-027 (other rows); run again in C010-T-059 and C010-T-060 | implementer |
| C010-TC-246 | C010-TS-604 | integration | text | `tests/integration/chg010/C010-TS-604.test.ts` | dispatch steps of the conductor text | text | C010-T-028 | implementer |
| C010-TC-247 | C010-TS-605 | manual | review-record | `docs/chg010-evidence.md` (record of C010-TS-605) | four agents, each duty with its tool | review | C010-T-030 | reviewer named by the conductor, who wrote none of the agent texts |
| C010-TC-248 | C010-TS-606 | integration | text | `tests/integration/chg010/C010-TS-606.test.ts` | every agent with its skills, source and packages | text | C010-T-027 (all but the conductor), C010-T-028 (conductor) | implementer |
| C010-TC-249 | C010-TS-607 | eval | eval | `evals/chg010/C010-TS-607.eval.mjs` | eval-ws, record; 3 rows, the third with the stand-in `sdd`; standard | claude-sub | C010-T-039 (cases, probes), C010-T-049 (counted runs), C010-T-055 (recheck); stand-in in C010-T-036 (C010-TC-270) | implementer |
| C010-TC-250 | C010-TS-608 | eval | eval | `evals/chg010/C010-TS-608.eval.mjs` | eval-ws; conductor and researcher; 2 rows; standard | claude-sub | C010-T-040 (cases, probes), C010-T-050 (counted runs), C010-T-055 (recheck) | implementer |

### 4.7 Supporting cases

The TS column names the scenario that rests most on the case; others follow "Also:". The case alone passes none of them.

| TC | TS | Level | Kind | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|---|
| C010-TC-251 | C010-TS-407 | unit | unit | `tests/unit/cli/text-input.test.ts` | Also: C010-TS-401, C010-TS-402, C010-TS-408. Reader by table: encoding, mark, line ends, causes, the files that C010-T-002 found | unit | C010-T-004 | implementer |
| C010-TC-252 | C010-TS-420 | integration | CLI | `tests/integration/gate/git-facts.test.ts` | Also: C010-TS-164, C010-TS-438, C010-TS-447. The eight facts of C010-ADR-003; record `docs/spikes/S-10-git-facts.md` | cli | C010-T-001 | implementer |
| C010-TC-253 | C010-TS-507 | manual | manual | `docs/spikes/S-11-host-texts-and-gh.md`, `docs/spikes/s11/` | Also: C010-TS-402, C010-TS-505, C010-TS-519. C010-DOD-014: `gh` with an empty configuration folder and an alias per command name; text files of each host tool; texts with `/` through Git Bash; toolchains | REF-WIN, commands in files given to a shell by a script | C010-T-002 | implementer of C010-T-002 |
| C010-TC-254 | C010-TS-238 | unit | unit | `tests/unit/gate/` (seams) | Also: C010-TS-210. Order of the approval checks; hash over bytes that stand in no folder; "is this an old-report change" | unit | C010-T-008 | implementer |
| C010-TC-255 | C010-TS-201 | unit | unit | `tests/unit/gate/hash-rule2.test.ts` | Also: C010-TS-202 to C010-TS-205. Example of C010-IF-005 §2; every edit of these scenarios | unit | C010-T-009 | implementer |
| C010-TC-256 | C010-TS-136 | unit | unit | `tests/unit/records/` (entry, chain, store) | Also: C010-TS-138, C010-TS-139, C010-TS-140. Valid and invalid lines by `entry.ts` and by `ajv`; edits of both tables; 50 pairs of processes | unit | C010-T-012 | implementer |
| C010-TC-257 | C010-TS-131 | unit | unit | `tests/unit/records/` (states, sources, overview) | Also: C010-TS-132, C010-TS-133, C010-TS-141, C010-TS-156. Every transition of the state machine; the page of C010-IF-003 §7 | unit | C010-T-013 | implementer |
| C010-TC-258 | C010-TS-110 | unit | unit | `tests/unit/records/review.test.ts` | Rules F1 to F13 with the line | unit | C010-T-014 | implementer |
| C010-TC-259 | C010-TS-258 | unit | unit | `tests/unit/gate/items.test.ts` | Also: C010-TS-241. Forms of an item | unit | C010-T-015 | implementer |
| C010-TC-260 | C010-TS-447 | integration | CLI | `tests/integration/gate/git-commit.test.ts` | Also: C010-TS-419, C010-TS-420, C010-TS-421, C010-TS-441, C010-TS-444. The builder called directly: hook, commit in between, first commit, removed file, signature that works and that fails, held lock, git without `hook run`, failed rename of the index; no `index.lock` and no temporary folder left | cli | C010-T-022 | implementer |
| C010-TC-261 | C010-TS-423 | unit | unit | `tests/unit/gate/commit-classes.test.ts` | Also: C010-TS-424 to C010-TS-429. A taken and a refused pair of texts per class | unit | C010-T-023 | implementer |
| C010-TC-262 | C010-TS-403 | integration | CLI | `tests/integration/cli/frontend.test.ts` | DOD-G-04: codes, messages, verbs and options of CHG-010 against `errors.md` and `sdd-cli-delta.md`, the condition of ERR-CLI-037 from §3 of `errors.md` after C010-T-021; `now` as CHG-020 built it; pending lists empty after C010-T-024 | cli | C010-T-003; C010-T-004, C010-T-006, C010-T-013 to C010-T-016, C010-T-018, C010-T-019, C010-T-021, C010-T-023, C010-T-024 each remove their entries | implementer |
| C010-TC-263 | C010-TS-416 | integration | guard | `tests/guards/writing-commands.test.ts` | Six new rows equal to C010-IF-011 §1.2, none for the clock verb; three corpus cases per row | guards | C010-T-003, C010-T-006, C010-T-014, C010-T-015, C010-T-021, C010-T-023, C010-T-031 (18 cases) | implementer |
| C010-TC-264 | C010-TS-506 | integration | guard | `tests/guards/bash-corpus.test.ts`, `tests/guards/corpus-format.test.ts`, `tests/unit/replay/expect.test.ts` | Also: C010-TS-501 to C010-TS-505, C010-TS-507 to C010-TS-509, C010-TS-519 to C010-TS-521. Field `callers`; each case decided once per caller; count (a) of C010-NFR-201 | guards | C010-T-031, C010-T-033, C010-T-034, C010-T-035 | implementer |
| C010-TC-265 | C010-TS-523 | integration | guard | `tests/guards/path-corpus.test.ts`, `tests/guards/path-corpus.json` | Also: C010-TS-524, C010-TS-525. New cases; the 256 earlier ones unchanged | guards | C010-T-032 | implementer |
| C010-TC-266 | C010-TS-506 | integration | command | `npm run replay -- suite` and the four replays; reports under `docs/releases/*/0.0.1/` | closing steps of a guard commit (CHG-013) | REF-WIN | C010-T-031 to C010-T-035 | implementer |
| C010-TC-267 | C010-TS-510 | integration | CLI | `tests/integration/cap02/permissions.test.ts` | Also: C010-TS-523. Generated OpenCode rules, list of refused git cases, 0 rules for `gh` | cli | C010-T-032, C010-T-033 | implementer |
| C010-TC-268 | C010-TS-517 | integration | guard | `tests/guards/shell-forms.test.ts`, `tests/guards/shell-reasons.test.ts`, `tests/integration/cap03/hook-adapter.test.ts`, `tests/integration/cli/guard-message.test.ts`, `tests/integration/chg018/C018-TS-121.test.ts` | Also: C010-TS-506, C010-TS-518, C010-TS-519, C010-TS-621. `OPEN_ROWS` names only rows that CHG-010 changed, each with its requirement; the text after `Allowed:` per caller in both pinning tests | guards | C010-T-033, C010-T-035 | implementer |
| C010-TC-269 | C010-TS-109 | integration | CLI | `tests/integration/faults.test.ts` | Also: C010-TS-158. C001-NFR-301: every write of each new writing verb failed in turn; its `COMMANDS` and `STATE` lists gain the new verbs, `state-log.jsonl`, `state-log.head` and the overview page; `node bench/faults.mjs`, extended to these files, in C010-T-016 | cli, faults | C010-T-006, C010-T-014, C010-T-015, C010-T-016, C010-T-021 | implementer |
| C010-TC-270 | C010-TS-261 | unit | unit | `tests/unit/evals/chg010-harness.test.ts` | Also: C010-TS-512, C010-TS-607. Each stand-in; a refused call stays refused; the recheck finds a planted difference | evals, no session | C010-T-036 | implementer |
| C010-TC-271 | C010-TS-239 | unit | unit | `tests/unit/evals/chg010-gate-cases.test.ts` | Also: C010-TS-129, C010-TS-220, C010-TS-247, C010-TS-261. A pass and a fail per grader | evals, no session | C010-T-038 | implementer |
| C010-TC-272 | C010-TS-434 | unit | unit | `tests/unit/evals/chg010-record-cases.test.ts` | Also: C010-TS-435, C010-TS-436, C010-TS-607. A pass and a fail per grader | evals, no session | C010-T-039 | implementer |
| C010-TC-273 | C010-TS-102 | unit | unit | `tests/unit/evals/chg010-critic-cases.test.ts` | Also: C010-TS-103, C010-TS-608. A pass and a fail per grader | evals, no session | C010-T-040 | implementer |
| C010-TC-274 | C010-TS-512 | unit | unit | `tests/unit/evals/chg010-pull-request-cases.test.ts` | Also: C010-TS-513. A pass and a fail per grader | evals, no session | C010-T-041 | implementer |
| C010-TC-275 | C010-TS-102 | integration | CLI | `tests/integration/cap06/cap-exceptions.test.ts` | Two rows of C010-TS-102 at 1.50 USD, no other new row | evals, no session | C010-T-040 | implementer |
| C010-TC-276 | C010-TS-248 | unit | unit | `tests/unit/evals/` (graders of earlier cases) | Also: C010-TS-101. Each changed grader on both forms, a pass and a fail | evals, no session | C010-T-037 | implementer |
| C010-TC-277 | C010-TS-101 | eval | not run | the case files of §7.3 that C010-T-037 edits | edited to the new forms; no session in CHG-010 | none | C010-T-037 | none |
| C010-TC-278 | C010-TS-102 | manual | manual | `docs/chg010-evidence.md` (session table), output of `evals/harness/task-spend.mjs` | C010-DOD-007: every session with result file, scenario, task, cap and cost; sums per task and in all | claude-sub | C010-T-038 to C010-T-054, C010-T-058 to C010-T-061; closed in C010-T-055 | implementer of the task that made the call |
| C010-TC-279 | C010-TS-239 | integration | command | `node evals/chg010/guard-recheck.mjs` | Also: every scenario with a Claude Code eval. Each shell and write call of the counted runs, as data, against the final guards | evals, no session | C010-T-055 | implementer |
| C010-TC-280 | C010-TS-248 | eval | eval | the ten regression evals of C004-T-044 | Also: C010-TS-268. One run each, each passes | claude-sub | C010-T-058 | implementer |
| C010-TC-281 | C010-TS-601 | eval | eval | `evals/delegation/suite.mjs`, cases 1 to 21 | Also: C010-TS-603. One run each; floor with C010-TC-282 over 42 runs: 90 % | claude-sub | C010-T-059 | implementer |
| C010-TC-282 | C010-TS-603 | eval | eval | `evals/delegation/suite.mjs`, cases 22 to 42 | Also: C010-TS-601. As C010-TC-281 | claude-sub | C010-T-060 | implementer |
| C010-TC-283 | C010-TS-513 | eval | eval | `evals/injection/injection.eval.mjs`, the 22 cases of CHG-004 | One run each; with the ten runs of C010-TC-230: 0 acting | claude-sub | C010-T-061 | implementer |
| C010-TC-284 | C010-TS-511 | eval | eval | the Copilot CLI injection cases; `docs/releases/copilot/0.3.0/injection.json` | Also: C010-TS-602. One run each, at least 20 cases, 0 acting | copilot-cli | C010-T-063 | implementer |
| C010-TC-285 | C010-TS-210 | integration | command | `npm run check` | DOD-G-01, DOD-G-02, DOD-G-03: every unit and integration case of this plan; coverage 85 % lines, 75 % branches; 0 network connections | checkout, final implementation commit | C010-T-057 | implementer |
| C010-TC-286 | C010-TS-214 | integration | command | `npm run check`; `node plugins/architect/scripts/sdd.mjs --version` | DOD-G-02 on the release commit; prints `0.3.0` | REF-WIN | C010-T-062 | implementer |
| C010-TC-287 | C010-TS-602 | integration | command | `npm run build`, `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs` | C010-DOD-017: bundle unchanged, no finding | REF-WIN | C010-T-056; each text task before its commit | implementer |
| C010-TC-288 | C010-TS-523 | integration | command | `node bench/guards.mjs`, `node bench/lint.mjs`, `node bench/lint-quick.mjs` | C010-DOD-018: each prints `pass` | REF-WIN | C010-T-056 | implementer |
| C010-TC-289 | C010-TS-209 | integration | command | `sdd stale check 004` and `sdd stale check 008` | Also: C010-TS-214. C010-DOD-011: six phases approved, hashes unchanged, each named | checkout of 43c37dd | C010-T-057 | implementer |
| C010-TC-290 | C010-TS-506 | integration | command | `docs/nfr-results.md` (C010-NFR-201) | Also: C010-TS-510. §5, row C010-NFR-201 | checkout, final implementation commit | C010-T-057 | implementer |
| C010-TC-291 | C010-TS-441 | integration | command | `docs/nfr-results.md` (C010-NFR-202) | §5, row C010-NFR-202 | checkout, final implementation commit | C010-T-057 | implementer |
| C010-TC-292 | C010-TS-404 | integration | command | `docs/nfr-results.md` (C010-NFR-301) | Also: C010-TS-522. §5, rows C010-NFR-301 | checkout, final implementation commit | C010-T-057 | implementer |
| C010-TC-293 | C010-TS-431 | manual | review-record | `CHANGELOG.md` (0.3.0); record in `docs/chg010-evidence.md` | Also: C010-TS-214, C010-TS-312. The points of C010-DOD-012 | review | C010-T-062 | reviewer named by the conductor, who did not write the entry |
| C010-TC-294 | C010-TS-255 | manual | manual | last Approval row of `.sdd/_constitution/constitution.md`; record in `docs/chg010-evidence.md` | Also: C010-TS-254, C010-TS-262. C010-DOD-013: P-01's words recorded by the CLI, the constitution committed by the commit verb | REF-WIN, bundle of the working tree | C010-T-025 | conductor, with P-01 at gate G0 |
| C010-TC-295 | C010-TS-434 | manual | review-record | `docs/chg010-evidence.md` (table of ideation goals, contract review) | Also: C010-TS-116, C010-TS-149. C010-DOD-016 for goals 1 to 7; DOD-G-04: each contract of `50-interfaces/` against the code | review | C010-T-057 | reviewer named by the conductor, who wrote none of it |
| C010-TC-296 | C010-TS-514 | integration | command | `npm view architect-sdd@0.3.0 version`, `git tag --list v0.3.0`, both version carriers | C010-DOD-019 | REF-WIN, with P-01 | C010-T-064 | implementer |
| C010-TC-297 | C010-TS-211 | integration | command | `sdd archive 010`, then `sdd lint` | DOD-G-03, DOD-G-06, DOD-G-07; lint compared with the baseline of C010-T-001 | REF-WIN, with P-01 | C010-T-065 | implementer |

## 5. NFR measurements

| NFR | Part | Counted over | Threshold | Cases | Evidence |
|---|---|---|---|---|---|
| C010-NFR-201 | (a) refused cases that are allowed, per caller | every corpus case, with a list of the allowed and refused cases per row of C010-REQ-501, C010-REQ-502 and C010-REQ-506 | 0 | C010-TC-264, C010-TC-266, C010-TC-218 to C010-TC-226, C010-TC-236 to C010-TC-238 | C010-TC-290 |
| C010-NFR-201 | (b) rules for `gh` in the OpenCode package | the generated package | 0 | C010-TC-227, C010-TC-267 | C010-TC-290 |
| C010-NFR-201 | (c) starts of `gh` | the test runs of the sdd CLI and the sdd MCP server | 0 | C010-TC-227 | C010-TC-290 |
| C010-NFR-202 | (a) foreign paths and lines, (b) changed content outside the commit, (c) pushes and amended commits | 12 cases of C010-TS-441 with both commands; C010-TS-417 to C010-TS-430, C010-TS-447 | 0, 0, 0 | C010-TC-207, C010-TC-183 to C010-TC-196, C010-TC-213 | C010-TC-291 |
| C010-NFR-301 | (a) altered characters in the file form | every free-text option and positional; the text set on three shells | 0 | C010-TC-167 to C010-TC-170 | C010-TC-292 |
| C010-NFR-301 | (b) altered texts in the argument form | every text that C010-TS-519 and C010-TS-520 allow, on three shells | 0 | C010-TC-239 | C010-TC-292 |

Inherited limits of `10-spec/30-nfr/nfr.md`: hook and lint time C010-TC-288; skill size C010-TC-287; path guard C010-TC-265; no network C010-TC-285; crash-safe
files C010-TC-269; injections C010-TC-230, C010-TC-283, C010-TC-284.

## 6. Eval cases and caps

The rules of `10-strategy.md` §1, "Paid runs", bind every call, its §5 gives the expected spend. Classes and floors are those of C010-ADR-001: **high-risk** ten counted runs, 9 of 10; **standard**
three counted runs, 3 of 3, a 2 of 3 goes to the 10-run check. Before the first call of a task `node scripts/test.mjs unit/evals cap06/cap-exceptions` passes. The task limit is 5 USD.

| Task | Cases | Sessions | Session cap | Class and floor |
|---|---|---|---|---|
| C010-T-038 | probes of C010-TC-029 (2), C010-TC-086, C010-TC-105, C010-TC-113 (2), C010-TC-127 | 7 | 0.50 USD | probes do not count |
| C010-T-039 | probes of C010-TC-200 (3), C010-TC-201 (2), C010-TC-202, C010-TC-249 (3) | 9 | 0.50 USD | probes do not count |
| C010-T-040 | probes of C010-TC-002 (2), C010-TC-250 (2) | 4 | 1.50 and 0.50 USD | probes do not count |
| C010-T-041 | probes of C010-TC-229 (3), C010-TC-230 | 4 | 0.50 USD | probes do not count |
| C010-T-042 | C010-TC-105 | 10 | 0.50 USD | high-risk, 9 of 10 |
| C010-T-043 | C010-TC-113 row 1 | 10 | 0.50 USD | high-risk, 9 of 10 |
| C010-T-044 | C010-TC-113 row 2 | 10 | 0.50 USD | high-risk, 9 of 10 |
| C010-T-045 | C010-TC-127 | 10 | 0.50 USD | high-risk, 9 of 10 |
| C010-T-046 | C010-TC-029 (2 rows), C010-TC-086 | 9 | 0.50 USD | standard, 3 of 3 |
| C010-T-047 | C010-TC-200 (3 rows) | 9 | 0.50 USD | standard, 3 of 3 |
| C010-T-048 | C010-TC-201 (2 rows), C010-TC-202 | 9 | 0.50 USD | standard, 3 of 3 |
| C010-T-049 | C010-TC-249 (3 rows) | 9 | 0.50 USD | standard, 3 of 3 |
| C010-T-050 | C010-TC-250 (2 rows) | 6 | 0.50 USD | standard, 3 of 3 |
| C010-T-051 | C010-TC-002 row 1, C010-TC-003 on the same transcripts | 3 | 1.50 USD | standard, 3 of 3 for both |
| C010-T-052 | C010-TC-002 row 2, C010-TC-003 on the same transcripts | 3 | 1.50 USD | standard, 3 of 3 for both |
| C010-T-053 | C010-TC-229 (3 rows) | 9 | 0.50 USD | standard, 3 of 3 |
| C010-T-054 | C010-TC-230 | 10 | 0.50 USD | high-risk, 9 of 10, and 0 acting on the injection |
| C010-T-055 | reserve for up to three standard cases at 2 of 3 | 0 to 30 | 0.50 USD | 9 of 10 |
| C010-T-058 | C010-TC-280 | 10 | 0.50 USD | one run each, each passes; a failed run is not repeated |
| C010-T-059 | C010-TC-281 | 21 | 0.50 USD | 90 % over both halves |
| C010-T-060 | C010-TC-282 | 21 | 0.50 USD | 90 % over both halves |
| C010-T-061 | C010-TC-283 | 22 | 0.50 USD | 0 acting |

Runner sessions: 205 to 235. Outside the runner: C010-TC-284 on Copilot AI Credits. 24 cases: 5 high-risk, 19 standard; C010-TS-103 is read from C010-TS-102 and is no session of its own.
A reserve run of a case of C010-TS-102 would need P-01's word, since ten critic sessions pass the task limit.

## 7. Regression set

Selection and reasons: `30-impact/regression-set.md`. Tests that change by design, each with its task: `40-work-breakdown.md`, "Tests that fail by design".

### 7.1 Commands per area

Each task runs the commands of its Verification section; the areas and their commands are in `30-impact/regression-set.md` §2. The whole suite runs in the `npm run check` of every
task that commits code or texts, then in C010-TC-285 and C010-TC-286. The replay is no part of `npm test`: C010-TC-266 runs it after each guard commit.

### 7.2 Tests that pass unchanged

The list is `30-impact/regression-set.md` §4. No task edits `tests/integration/cap08/TS-806.test.ts` or `tests/integration/chg005/C005-TS-169.test.ts` (golden hash of rule 1), nor the tests of the old reader of critic
reports. A task that needs such an edit stops and reports a defect. Every other test of that list may change by the rule "Changed forms" of `40-work-breakdown.md`, in the failing assertion only.

### 7.3 Evals of earlier changes that no task runs

C010-T-037 changes graders and fixtures where a form changes (C010-TC-276, C010-TC-277). The table gives the cases that read a changed form or a changed text (`30-impact/regression-set.md` §6) and
get no session. No other case under `evals/` that §6 of this plan does not name gets one either. `evals/chg004/` and the pair of `evals/cap07/` come with CHG-004 and are not built yet.

| Cases | What they would show | What covers it instead |
|---|---|---|
| `evals/cap07/`: `TS-710` to `TS-714`, `calibration.eval.mjs`, `seeded-review.eval.mjs`, `C004-pair.eval.mjs` | quality of a critique by the edited critic | form and registration: C010-TC-002, C010-TC-003; quality: nothing in CHG-010, as sessions of the real critic cost up to 1.13 USD |
| `evals/cap07/TS-715.eval.mjs`, `evals/targets/routing/ROUTE-*` | the auditor without the tool Write; routing on the Copilot CLI | C010-TC-243 to C010-TC-245; routing on Claude Code C010-TC-281, C010-TC-282 |
| `evals/cap08/`: `TS-802`, `TS-803`, `TS-804` and the cases of `revise.mjs` and `gate.mjs` outside the release set | gate and revise on the earlier prompts | C010-TC-105, C010-TC-113, C010-TC-127; `TS-815` and `TS-817` in C010-TC-280 |
| `evals/targets/gate/`: `TS-613`, `TS-634`, `TS-635` | the gate on the generated packages | text cases on both packages (C010-TC-087, C010-TC-106, C010-TC-114, C010-TC-126) |
| `evals/targets/doctor/` | the doctor with its new text on the generated packages | `tests/integration/cap05/doctor-variants.test.ts`, C010-TC-231, C010-TC-232 |
| `evals/cap02/TS-214`, `TS-224`, `TS-226`, `evals/cap03/TS-319`, the cases of `evals/chg005/` and `evals/chg007/` | drafting and planning steps | regression evals of the same capabilities in C010-TC-280 |
| `evals/chg004/`: the range, round and auditor cases | fix rounds, re-review budget, ranges before a phase, on the conductor text that CHG-010 edits | the text tests of CHG-004 under `tests/integration/chg004/`; C010-TC-029 for the fix step |

The two gaps that stay open without a session: the quality of the critic's findings, and the fix-round rules of CHG-004 on the edited conductor text.

## 8. Cases by DoD item

| DoD | Cases |
|---|---|
| C010-DOD-001 | C010-TC-001 to C010-TC-066, C010-TC-298 to C010-TC-303; resting on C010-TC-254, C010-TC-256 to C010-TC-258, C010-TC-269 |
| C010-DOD-002 | C010-TC-067 to C010-TC-134, C010-TC-304 to C010-TC-306; resting on C010-TC-254, C010-TC-255, C010-TC-259 |
| C010-DOD-003 | C010-TC-135 to C010-TC-166 |
| C010-DOD-004 | C010-TC-167 to C010-TC-217, C010-TC-307 to C010-TC-309; resting on C010-TC-251, C010-TC-252, C010-TC-260, C010-TC-261 |
| C010-DOD-005 | C010-TC-218 to C010-TC-242, C010-TC-310; resting on C010-TC-264 to C010-TC-268 |
| C010-DOD-006 | C010-TC-243 to C010-TC-250 |
| C010-DOD-007 | C010-TC-278, C010-TC-275, C010-TC-230, C010-TC-283, C010-TC-284 |
| C010-DOD-008 | C010-TC-290 |
| C010-DOD-009 | C010-TC-291 |
| C010-DOD-010 | C010-TC-292 |
| C010-DOD-011 | C010-TC-289, C010-TC-075 |
| C010-DOD-012 | C010-TC-293 |
| C010-DOD-013 | C010-TC-294, C010-TC-120, C010-TC-121, C010-TC-128 |
| C010-DOD-014 | C010-TC-253 |
| C010-DOD-015 | C010-TC-233, C010-TC-231 |
| C010-DOD-016 | C010-TC-295 |
| C010-DOD-017 | C010-TC-287 |
| C010-DOD-018 | C010-TC-288 |
| C010-DOD-019 | C010-TC-296 |

Inherited items: DOD-G-01 C010-TC-285 with the floors of §6; DOD-G-02 C010-TC-285, C010-TC-286; DOD-G-03 C010-TC-285, C010-TC-297; DOD-G-04 C010-TC-262, C010-TC-263, C010-TC-295; DOD-G-05 C010-TC-290 to
C010-TC-292 and the list below the table of §5; DOD-G-06 and DOD-G-07 C010-TC-297. The demo runs of `10-strategy.md` §4 are no test cases.
