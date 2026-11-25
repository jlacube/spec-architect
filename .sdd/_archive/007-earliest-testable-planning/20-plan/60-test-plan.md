---
id: "C007-PLAN-TEST"
artifact: plan/test-plan
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Test plan

## 1. Scope and levels

Every one of the 91 scenarios maps to at least one test case. The 71 untagged scenarios have one case each, the 15 `@eval` scenarios one
case per planner run that reads them (25), the 5 `@review` scenarios one manual case each. The other 40 cases (§4.6) support a scenario: they
test a helper, a check, a fixture, the test command or a rule of C007-ADR-007 that no scenario words, and their TS column names the scenario
that rests on them. A case per Examples row is a `test()` of the file, not a test case ID of its own (C007-ADR-004).

| Level | Meaning | Count | Runner |
|---|---|---|---|
| unit | files under `tests/unit/`: reader, fixture pair, plan checks, eval helpers, review scripts, the test runner | 20 | `npm test -- <substring>`, `npm run check` |
| integration | files under `tests/integration/`: the scenario files and their helpers; four command runs (C007-TC-135 to C007-TC-137, C007-TC-139) | 89 | `npm test -- <substring>`, `npm run check`; `node evals/harness/lint-fixtures.mjs` for C007-TC-135 |
| e2e | not used: the path from a plan to a finding is the CLI itself, the one from a brief to a plan is level eval | 0 | — |
| eval | planner sessions on Claude Code, graded by a script on the files of the workspace | 25 | `node evals/harness/run.mjs`, one session per call (§5) |
| manual | blind review by separate reviewer processes (5), the record of their inputs (1), and the session table of C007-NFR-101 (1) | 7 | §4.5 and C007-TC-140, C007-T-017; C007-TC-130 |

By part: 71 cases for untagged scenarios, 25 for `@eval`, 5 for `@review`, 40 supporting; 141 in all. The 71 scenario files hold 308 cases:
280 Examples rows of 43 outlines and 28 single scenarios; each outline file has one more `test()`, which compares its rows with the spec.

**Order.** The task writes its test files before the text or the code and runs them once, so that each scenario is seen to fail for the reason
that its Then names. Files of C007-T-006 and C007-T-007 are expected to pass at once, because no product code changes there: each of these
files therefore holds an assertion on its own Given (the status, the hash, the table lines before the command), so that a Given that was not
built does not pass. C007-TC-138 comes first of all: C007-T-021 is done before any other test file of the plan is added.

**Existing tests.** The tests, benches and eval fixtures that the change reaches are in `30-impact/regression-set.md` §3 to §5; they get no
ID here. Those that must be edited are in the Targets of C007-T-001, C007-T-003 and C007-T-011; a fixture that a sweep finds is repaired by the
task that ran that sweep (C007-T-011 or C007-T-018).

## 2. Fixtures

| Fixture | Content | Built by |
|---|---|---|
| outline | `tests/integration/chg007/outline.ts`: the Examples of a scenario from its `acceptance.md` (active or archived), one `test()` per row, one for the comparison | C007-T-002 |
| full-plan | `tests/integration/chg007/full-plan.ts`: an active full change 002 of the folder `002-csv-export`, 20-plan `draft`, with its spec, constitution (`DOD-G-02`), tasks, hand-off and strategy, and named edits (a cell, a row, a table, a status) | C007-T-002 |
| lite-plan | `tests/integration/chg007/lite-plan.ts`: an active lite change 003 of the folder `003-coupon-codes` with the same kind of edits, and the lite form of change 002 | C007-T-003 |
| gate-plan | `tests/integration/chg007/gate-plan.ts`: per profile an approved, a reopened and a stale plan; approvals through the bundle | C007-T-004 |
| archive-plan | `tests/integration/chg007/archive-plan.ts`: per profile a change ready for `sdd archive`, with an archive task, on gate-plan | C007-T-006 |
| upgrade-plan | `tests/integration/chg007/upgrade-plan.ts`: the upgrade fixture of C007-CAP-03 with the rows R1 to R4, scaffolded by the CLI | C007-T-007 |
| text-rule | `tests/integration/chg007/text-rule.ts`: the comparison rules of both acceptance heads (C007-ADR-003) | C007-T-005, C007-T-015 |
| fixture pair | `tests/lint-fixtures/LINT-DEMO-001/bad` and `good` | C007-T-001 |
| plan texts | hand-written plans in `tests/unit/evals/chg007-plan-checks.test.ts`: one good plan per run, one altered plan per function | C007-T-010 |
| run workspaces | `evals/chg007/fixtures.mjs`: the workspaces of runs F, L and R, with the command and each When as data | C007-T-011 |
| saved plans | hand-written ones in `tests/unit/evals/chg007-cases.test.ts`; those of the sessions under `evals/results/` | C007-T-011; C007-T-012, C007-T-013, C007-T-014 |
| long test list | `tests/unit/check/test-runner.test.ts`: a temporary copy of what `scripts/test.mjs` needs, under a long path, with generated test files of one passing test each, their number computed from the limit | C007-T-021 |
| reviewer stub | in `tests/unit/evals/chg007-review.test.ts`: started in place of the binary, it stores arguments, environment names, working folder and input, and prints a made-up start record and answers | C007-T-016 |
| review rows | `evals/chg007/review/rows.mjs`: the base plan of C007-CAP-02 and one difference per Examples row | C007-T-016 |
| sweep stubs | stub case files in a temporary folder: a refused approval, a build that fails for another reason, a finding in a named and in an unnamed file, no workspace, a shared fixture | C007-T-011 |

Rules for all fixtures: no waiver, rule filter or other plan status because of the rule (C007-DOD-006); no fixture reads a demo row (C007-CON-06);
a workspace is a temporary folder, removed in `finally`; an expected literal text is read from `10-spec/50-interfaces/plan-demos.md` through
`tests/helpers/spec-file.ts` and not copied.

## 3. Environments

| Name | Content |
|---|---|
| check, in process | `node:test` on REF-WIN; the CLI runs from `src/` through `runInProcess()` with the whole rule set |
| check, bundle | the same, with `plugins/architect/scripts/sdd.mjs` through `runBundled()`; `npm run build` first after any edit of `src/` |
| check, text | the same, reading files of the source plugin only |
| check, evals | the same; modules under `evals/` that locate files by their own place are imported at run time by file URL (as `tests/unit/evals/toy-g3.test.ts` does), because the test build bundles static imports into `build/tests/` |
| check, runner | the same; the test spawns the `scripts/test.mjs` of a temporary copy; the limit exists on Windows only, elsewhere the totals alone are the check |
| claude-sub | REF-WIN, Claude Code, `--tier dev --runs 1 --auth subscription`, the model of the planner's agent file, session cap 1.00 USD, `architectReal` on the committed bundle; set-up of `evals/README.md` |
| review | per packet one separate headless Claude Code process on REF-WIN (Q-reviewmech-01), started by `ask.mjs` as C007-ADR-006 item 3 says: no tool, MCP server or plugin, a new empty folder outside the repository, the packet file as its whole standard input; P-01's subscription, neither the eval runner nor an API key |

All check runs are offline (`tests/no-network.mjs`) and need at least 2 GB free on the drive of the temporary folder. In the tasks:
Node.js 22.22.3, or Node 20, on which the coverage step is skipped. No case of the levels unit and integration starts a model session.

**Set-up of an `npm run check` whose coverage step counts** (C007-T-021, C007-T-019; the one that passed in CHG-006, `docs/chg006-evidence.md`, R8):
`node --version` prints `v22.22.3`, and no other v22 version; `npm ci`, then `npm ci --prefix evals --omit=optional`; then `npm run build`. The clean
checkout of C007-T-019 lies at a short path, such as `C:\Sandbox\runs\c7`.

## 4. Test cases

Executor of every automated case: the implementer of its task; the cases of the levels unit and integration run again in the `npm run check`
of C007-T-019.

### 4.1 Untagged scenarios of C007-CAP-01

| TC | TS | Level | Location | Test data | Environment | Task |
|---|---|---|---|---|---|---|
| C007-TC-001 | C007-TS-101 | integration | `tests/integration/chg007/C007-TS-101.test.ts` | full-plan; 4 rows: one field of the milestone removed; counts of `LINT-PLAN-001` findings, none of `LINT-DEMO-001` | check, in process | C007-T-002 |
| C007-TC-002 | C007-TS-103 | integration | `tests/integration/chg007/C007-TS-103.test.ts` | `plugins/architect/skills/planning/SKILL.md`; 7 rows | check, text | C007-T-008 |
| C007-TC-003 | C007-TS-153 | integration | `tests/integration/chg007/C007-TS-153.test.ts` | planning skill; 9 rows; both header lines read from the contract | check, text | C007-T-008 |
| C007-TC-004 | C007-TS-105 | integration | `tests/integration/chg007/C007-TS-105.test.ts` | strategy template; header, separator, no row, the comment character for character, no model ID in it, five columns of the Milestones table | check, text | C007-T-005 |
| C007-TC-005 | C007-TS-106 | integration | `tests/integration/chg007/C007-TS-106.test.ts` | the shipped strategy template filled for two milestones, comments kept; 2 rows | check, in process | C007-T-005 |
| C007-TC-006 | C007-TS-152 | integration | `tests/integration/chg007/C007-TS-152.test.ts` | two file texts (strategy, hand-off) and the spec data of `orders export`; 19 rows; calls the check of C007-TS-108 in `evals/chg007/plan-checks.ts` | check, evals | C007-T-010 |
| C007-TC-007 | C007-TS-109 | integration | `tests/integration/chg007/C007-TS-109.test.ts` | full-plan and the lite form of change 002; 2 rows | check, in process | C007-T-003 |
| C007-TC-008 | C007-TS-111 | integration | `tests/integration/chg007/C007-TS-111.test.ts` | planning skill; 5 rows; body length against the constitution's limit | check, text | C007-T-008 |
| C007-TC-009 | C007-TS-112 | integration | `tests/integration/chg007/C007-TS-112.test.ts` | step 4 of the phase-plan skill; 2 rows; the negative step on "after" is asserted in each row | check, text | C007-T-009 |
| C007-TC-010 | C007-TS-114 | integration | `tests/integration/chg007/C007-TS-114.test.ts` | section Hand-off of the planning skill; 3 rows | check, text | C007-T-008 |
| C007-TC-011 | C007-TS-115 | integration | `tests/integration/chg007/C007-TS-115.test.ts` | planning skill; 3 rows; the literal reason list in lower case | check, text | C007-T-008 |
| C007-TC-012 | C007-TS-117 | integration | `tests/integration/chg007/C007-TS-117.test.ts` | planning skill; one case | check, text | C007-T-008 |
| C007-TC-013 | C007-TS-119 | integration | `tests/integration/chg007/C007-TS-119.test.ts` | the one catalogue table; 5 rows, whole cells, exactly five rows | check, text | C007-T-008 |
| C007-TC-014 | C007-TS-122 | integration | `tests/integration/chg007/C007-TS-122.test.ts` | planning skill; 3 rows | check, text | C007-T-008 |
| C007-TC-015 | C007-TS-125 | integration | `tests/integration/chg007/C007-TS-125.test.ts` | planning skill; 7 rows; item texts of C007-IF-01 §5.1 and §5.2 with the slot replaced | check, text | C007-T-008 |
| C007-TC-016 | C007-TS-154 | integration | `tests/integration/chg007/C007-TS-154.test.ts` | planning skill; 6 rows | check, text | C007-T-008 |
| C007-TC-017 | C007-TS-162 | integration | `tests/integration/chg007/C007-TS-162.test.ts` | archive-plan without a demo file; 2 rows; exit code, folder, output | check, bundle | C007-T-006 |
| C007-TC-018 | C007-TS-127 | integration | `tests/integration/chg007/C007-TS-127.test.ts` | planning skill; 3 rows | check, text | C007-T-008 |
| C007-TC-019 | C007-TS-128 | integration | `tests/integration/chg007/C007-TS-128.test.ts` | gate-plan approved; 5 rows; a 40-line text or a PNG of a few bytes; `sdd hash`, `sdd stale check` | check, bundle | C007-T-006 |
| C007-TC-020 | C007-TS-129 | integration | `tests/integration/chg007/C007-TS-129.test.ts` | the workspace of C007-TC-019, transcript replaced; one case | check, bundle | C007-T-006 |
| C007-TC-021 | C007-TS-130 | integration | `tests/integration/chg007/C007-TS-130.test.ts` | archive-plan after `sdd archive 002`; 2 rows; hash of the archived folder against its `change.md` | check, bundle | C007-T-006 |
| C007-TC-022 | C007-TS-155 | integration | `tests/integration/chg007/C007-TS-155.test.ts` | archive-plan with a recorded transcript; 2 rows; bytes before and after | check, bundle | C007-T-006 |
| C007-TC-023 | C007-TS-131 | integration | `tests/integration/chg007/C007-TS-131.test.ts` | the workspace of C007-TC-019, text appended to the strategy; one case | check, bundle | C007-T-006 |
| C007-TC-024 | C007-TS-133 | integration | `tests/integration/chg007/C007-TS-133.test.ts` | planning skill; 4 rows | check, text | C007-T-008 |
| C007-TC-025 | C007-TS-135 | integration | `tests/integration/chg007/C007-TS-135.test.ts` | both task templates; 2 rows | check, text | C007-T-005 |
| C007-TC-026 | C007-TS-136 | integration | `tests/integration/chg007/C007-TS-136.test.ts` | full-plan and lite form; 6 rows; two JSON runs compared without line numbers | check, in process | C007-T-005 |
| C007-TC-027 | C007-TS-137 | integration | `tests/integration/chg007/C007-TS-137.test.ts` | section Lite plan of the planning skill; one case | check, text | C007-T-008 |
| C007-TC-028 | C007-TS-139 | integration | `tests/integration/chg007/C007-TS-139.test.ts` | planning skill; one case | check, text | C007-T-008 |
| C007-TC-029 | C007-TS-140 | integration | `tests/integration/chg007/C007-TS-140.test.ts` | lite plan template; one case; the comment character for character, the four level-2 sections | check, text | C007-T-005 |
| C007-TC-030 | C007-TS-141 | integration | `tests/integration/chg007/C007-TS-141.test.ts` | a lite change 001 made by `sdd change new`, 20-plan set `draft`; one case; path, line and message of the one finding | check, bundle | C007-T-005 |
| C007-TC-031 | C007-TS-142 | integration | `tests/integration/chg007/C007-TS-142.test.ts` | full-plan; 18 rows without a finding | check, in process | C007-T-002 |
| C007-TC-032 | C007-TS-143 | integration | `tests/integration/chg007/C007-TS-143.test.ts` | full-plan; 24 rows; severity, path, line, the one ID, the message with L computed by the test from the file text, exit code 1 | check, in process | C007-T-002 |
| C007-TC-033 | C007-TS-144 | integration | `tests/integration/chg007/C007-TS-144.test.ts` | a full change 002 with four milestones, written in the file (the shared fixture follows in C007-T-002); one case | check, in process | C007-T-001 |
| C007-TC-034 | C007-TS-145 | integration | `tests/integration/chg007/C007-TS-145.test.ts` | full-plan with two milestones; 13 rows without a finding | check, in process | C007-T-002 |
| C007-TC-035 | C007-TS-157 | integration | `tests/integration/chg007/C007-TS-157.test.ts` | full-plan; 15 rows; forms of the table, fences, comments | check, in process | C007-T-002 |
| C007-TC-036 | C007-TS-156 | integration | `tests/integration/chg007/C007-TS-156.test.ts` | full-plan with a step that would write `ran.txt`; one case; no such file in the workspace | check, in process | C007-T-002 |
| C007-TC-037 | C007-TS-146 | integration | `tests/integration/chg007/C007-TS-146.test.ts` | full-plan; 3 rows | check, in process | C007-T-002 |
| C007-TC-038 | C007-TS-147 | integration | `tests/integration/chg007/C007-TS-147.test.ts` | lite-plan; 10 rows without a finding | check, in process | C007-T-003 |
| C007-TC-039 | C007-TS-148 | integration | `tests/integration/chg007/C007-TS-148.test.ts` | lite-plan; 15 rows; path, line, no ID, message, exit code 1 | check, in process | C007-T-003 |
| C007-TC-040 | C007-TS-161 | integration | `tests/integration/chg007/C007-TS-161.test.ts` | lite-plan without `plan.md`; 2 rows | check, in process | C007-T-003 |
| C007-TC-041 | C007-TS-149 | integration | `tests/integration/chg007/C007-TS-149.test.ts` | full-plan and lite form; 20 rows of place, change status and plan status | check, in process | C007-T-004 |
| C007-TC-042 | C007-TS-150 | integration | `tests/integration/chg007/C007-TS-150.test.ts` | a workspace of five changes; `sdd change stop 005` through the bundle, then `sdd lint`; one case | check, in process (the stop: bundle) | C007-T-004 |
| C007-TC-043 | C007-TS-151 | integration | `tests/integration/chg007/C007-TS-151.test.ts` | `workedExample()` of `tests/integration/cap06/plan-fixture.ts` with the code of the rule; the approved phase of the copy is asserted; one case | check, in process | C007-T-004 |
| C007-TC-044 | C007-TS-158 | integration | `tests/integration/chg007/C007-TS-158.test.ts` | gate-plan reopened; 5 rows; exit code, status, standard error, Gate log, waivers | check, bundle | C007-T-004 |
| C007-TC-045 | C007-TS-159 | integration | `tests/integration/chg007/C007-TS-159.test.ts` | gate-plan stale; 9 rows; as C007-TC-044 | check, bundle | C007-T-004 |
| C007-TC-046 | C007-TS-160 | integration | `tests/integration/chg007/C007-TS-160.test.ts` | gate-plan stale, in review, approved; 6 rows; the Lint line of `sdd gate show` | check, bundle | C007-T-004 |
| C007-TC-047 | C007-TS-163 | integration | `tests/integration/chg007/C007-TS-163.test.ts` | step 6 of the phase-plan skill; 4 rows | check, text | C007-T-009 |
| C007-TC-048 | C007-TS-164 | integration | `tests/integration/chg007/C007-TS-164.test.ts` | planning skill; 4 rows | check, text | C007-T-008 |
| C007-TC-049 | C007-TS-165 | integration | `tests/integration/chg007/C007-TS-165.test.ts` | planning skill; one case | check, text | C007-T-008 |

### 4.2 Untagged scenarios of C007-CAP-02

Data of all five: the items of the section "Rubric — plan" of `plugins/architect/skills/critique-rubrics/SKILL.md`, read by the rule of the head of
C007-CAP-02.

| TC | TS | Level | Location | Test data | Environment | Task |
|---|---|---|---|---|---|---|
| C007-TC-050 | C007-TS-201 | integration | `tests/integration/chg007/C007-TS-201.test.ts` | exactly one item with the four words, and its two further groups | check, text | C007-T-015 |
| C007-TC-051 | C007-TS-203 | integration | `tests/integration/chg007/C007-TS-203.test.ts` | exactly one item with the eight words, and its two further groups | check, text | C007-T-015 |
| C007-TC-052 | C007-TS-205 | integration | `tests/integration/chg007/C007-TS-205.test.ts` | one item with the ten words; the meanings; the five checks, each directly after its type; no mention of the planning skill | check, text | C007-T-015 |
| C007-TC-053 | C007-TS-207 | integration | `tests/integration/chg007/C007-TS-207.test.ts` | one item with the four words; the reasons and the smallest check | check, text | C007-T-015 |
| C007-TC-054 | C007-TS-209 | integration | `tests/integration/chg007/C007-TS-209.test.ts` | one item with the nine words; the four meanings | check, text | C007-T-015 |

### 4.3 Scenarios of C007-CAP-03

Data of all: upgrade-plan. Each case first asserts its Given (the four row lines, or their absence, in `plan.md`).

| TC | TS | Level | Location | Test data | Environment | Task |
|---|---|---|---|---|---|---|
| C007-TC-055 | C007-TS-301 | integration | `tests/integration/chg007/C007-TS-301.test.ts` | one case; heading, comment and table lines in order, once; no row line elsewhere; `plan.md` gone | check, bundle | C007-T-007 |
| C007-TC-056 | C007-TS-302 | integration | `tests/integration/chg007/C007-TS-302.test.ts` | 4 rows; the column Milestone added after the upgrade | check, bundle | C007-T-007 |
| C007-TC-057 | C007-TS-303 | integration | `tests/integration/chg007/C007-TS-303.test.ts` | one case; the exact message | check, bundle | C007-T-007 |
| C007-TC-058 | C007-TS-317 | integration | `tests/integration/chg007/C007-TS-317.test.ts` | 2 rows; `dod.md` with the item, a constitution with the global item | check, bundle | C007-T-007 |
| C007-TC-059 | C007-TS-304 | integration | `tests/integration/chg007/C007-TS-304.test.ts` | one case; four codes absent for the strategy, the comment present | check, bundle | C007-T-007 |
| C007-TC-060 | C007-TS-305 | integration | `tests/integration/chg007/C007-TS-305.test.ts` | 6 rows; one with CRLF, compared without line endings | check, bundle | C007-T-007 |
| C007-TC-061 | C007-TS-306 | integration | `tests/integration/chg007/C007-TS-306.test.ts` | 5 rows; the row line byte for byte; sets of IDs of `sdd trace 001` | check, bundle | C007-T-007 |
| C007-TC-062 | C007-TS-307 | integration | `tests/integration/chg007/C007-TS-307.test.ts` | one case; step, entry and `Try it` line in one task section | check, bundle | C007-T-007 |
| C007-TC-063 | C007-TS-308 | integration | `tests/integration/chg007/C007-TS-308.test.ts` | one case; sets of IDs before and after | check, bundle | C007-T-007 |
| C007-TC-064 | C007-TS-309 | integration | `tests/integration/chg007/C007-TS-309.test.ts` | one case; an override of six lines | check, bundle | C007-T-007 |
| C007-TC-065 | C007-TS-310 | integration | `tests/integration/chg007/C007-TS-310.test.ts` | one case; an override that names an undefined ID; exit code 3, files unchanged | check, bundle | C007-T-007 |
| C007-TC-066 | C007-TS-311 | integration | `tests/integration/chg007/C007-TS-311.test.ts` | one case; two runs, bytes compared | check, bundle | C007-T-007 |
| C007-TC-067 | C007-TS-312 | integration | `tests/integration/chg007/C007-TS-312.test.ts` | one case; a lite plan without the sub-section; non-blank lines as a list | check, bundle | C007-T-007 |
| C007-TC-068 | C007-TS-313 | integration | `tests/integration/chg007/C007-TS-313.test.ts` | 7 rows of text that is no checkpoint table | check, bundle | C007-T-007 |
| C007-TC-069 | C007-TS-316 | integration | `tests/integration/chg007/C007-TS-316.test.ts` | 3 rows; the file that receives the table | check, bundle | C007-T-007 |
| C007-TC-070 | C007-TS-314 | integration | `tests/integration/chg007/C007-TS-314.test.ts` | 2 rows; no demo table in any file of the plan, read by `src/lint/demo-table.ts` | check, bundle | C007-T-007 |
| C007-TC-071 | C007-TS-315 | integration | `tests/integration/chg007/C007-TS-315.test.ts` | one case; the lite finding before, two findings after | check, bundle | C007-T-007 |

### 4.4 Planner runs (`@eval`)

One case per pair of scenario and run. Location: the case file of the run; the function of the scenario is in `evals/chg007/plan-checks.ts`.
Sessions are shared: the 11 cases of run F are read from the same three sessions, and so are those of L (9) and R (5). Rules of the calls: §5.

| TC | TS | Level | Location | Test data | Environment | Task |
|---|---|---|---|---|---|---|
| C007-TC-072 | C007-TS-102 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; strategy sections, milestones, one complete row each, findings of `sdd lint 002` | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-073 | C007-TS-104 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; parts of each demo row, IDs defined, order of rows | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-074 | C007-TS-107 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; the row of the first milestone (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-075 | C007-TS-108 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; C007-NFR-601: entries before the first entry-point demo; the data of C007-DOD-008 in the saved plan | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-076 | C007-TS-110 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; later rows (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-077 | C007-TS-113 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; dependencies from the work breakdown table (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-078 | C007-TS-116 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; exception rows (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-079 | C007-TS-118 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; smallest checks, 0 or more (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-080 | C007-TS-120 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; `After` against Tasks cells and Ordered task list; no archive task | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-081 | C007-TS-124 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; step and entry in the task files (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-082 | C007-TS-132 | eval | `evals/chg007/C007-run-F.eval.mjs` | workspace F; evidence place of each carrier task (row F) | claude-sub | C007-T-011, C007-T-012 |
| C007-TC-083 | C007-TS-107 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; the first row (row L) | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-084 | C007-TS-110 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; later rows (row L) | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-085 | C007-TS-116 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; exception rows (row L) | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-086 | C007-TS-118 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; smallest checks, 0 or more (row L) | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-087 | C007-TS-121 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; `After` against the list, TS IDs against Verified by | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-088 | C007-TS-124 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; step and entry in the task sections (row L) | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-089 | C007-TS-132 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; evidence place (row L) | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-090 | C007-TS-134 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; the four sections, the checkpoint table, no `50-tasks/`, findings of `sdd lint 003` | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-091 | C007-TS-138 | eval | `evals/chg007/C007-run-L.eval.mjs` | workspace L; complete rows, no column Milestone | claude-sub | C007-T-011, C007-T-013 |
| C007-TC-092 | C007-TS-113 | eval | `evals/chg007/C007-run-R.eval.mjs` | workspace R; `depends_on` of the task files (row R) | claude-sub | C007-T-011, C007-T-014 |
| C007-TC-093 | C007-TS-116 | eval | `evals/chg007/C007-run-R.eval.mjs` | workspace R; exception rows (row R) | claude-sub | C007-T-011, C007-T-014 |
| C007-TC-094 | C007-TS-118 | eval | `evals/chg007/C007-run-R.eval.mjs` | workspace R; one or more smallest checks (row R) | claude-sub | C007-T-011, C007-T-014 |
| C007-TC-095 | C007-TS-123 | eval | `evals/chg007/C007-run-R.eval.mjs` | workspace R; the plan before and after the session, findings of `sdd lint 004` | claude-sub | C007-T-011, C007-T-014 |
| C007-TC-096 | C007-TS-132 | eval | `evals/chg007/C007-run-R.eval.mjs` | workspace R; evidence place of the moved demo runs (row R) | claude-sub | C007-T-011, C007-T-014 |

### 4.5 Blind review (`@review`, manual)

Data of all five: one packet, written by `evals/chg007/review/packets.mjs` from the commit under review, with the question of its item and the form
of the answers. Executor A is one fresh agent per packet (Q-reviewer-01), five in all, each a separate process of the environment "review"
(Q-reviewmech-01, C007-ADR-006); it wrote neither the rubric nor the rows and gets no tool, no repository path and no text of this plan.
Executor B is the implementer of C007-T-017, who starts the processes, stores input, hash, command, start record and answers, runs the
comparison and writes the record of C007-DOD-004; B copies no packet into a prompt and judges no row.

| TC | TS | Level | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|
| C007-TC-097 | C007-TS-202 | manual | `docs/chg007-review/` (packet and answers), `docs/chg007-evidence.md` (record) | 10 rows as plan texts | review | C007-T-016, C007-T-017 | A judges, B records |
| C007-TC-098 | C007-TS-204 | manual | `docs/chg007-review/`, `docs/chg007-evidence.md` | 12 rows as plan texts | review | C007-T-016, C007-T-017 | A judges, B records |
| C007-TC-099 | C007-TS-206 | manual | `docs/chg007-review/`, `docs/chg007-evidence.md` | 25 rows as plan texts | review | C007-T-016, C007-T-017 | A judges, B records |
| C007-TC-100 | C007-TS-208 | manual | `docs/chg007-review/`, `docs/chg007-evidence.md` | 10 rows as plan texts | review | C007-T-016, C007-T-017 | A judges, B records |
| C007-TC-101 | C007-TS-210 | manual | `docs/chg007-review/`, `docs/chg007-evidence.md` | 24 rows as plan texts | review | C007-T-016, C007-T-017 | A judges, B records |

Pass, for each case: `node evals/chg007/review/compare.mjs docs/chg007-review` prints its rows as `passed` (81 of 81 over the five), and C007-TC-140
is met for its packet. A failed row: C007-T-017 step 6; a corrected packet is rendered and judged whole, by a new process, and the earlier
round stays in the record. A process that fails: its step 7.

### 4.6 Supporting cases

The TS column names the scenario that rests on the case; the case alone does not pass it.

| TC | TS | Level | Location | Test data | Environment | Task | Executor |
|---|---|---|---|---|---|---|---|
| C007-TC-102 | C007-TS-144 | unit | `tests/unit/lint/demo-table.test.ts` | C007-ADR-001 item 1: plain tables; header names in any order, absent parts in column order, kind of a row, the listed reasons, empty dashes | check, in process | C007-T-001 | implementer |
| C007-TC-103 | C007-TS-157 | unit | `tests/unit/lint/demo-table.test.ts` | items 2 and 3: a fence inside a comment and the reverse, a never-closed comment, a run that goes on after a comment line, line numbers kept, bounds of a global item, wrappers of `Reason` | check, in process | C007-T-002 | implementer |
| C007-TC-104 | C007-TS-148 | unit | `tests/unit/lint/demo-table.test.ts` | item 2, lite: the bounds of the Strategy section, other heading text, two demo tables | check, in process | C007-T-003 | implementer |
| C007-TC-105 | C007-TS-144 | unit | `tests/unit/lint/fixtures.test.ts` | the fixture pair of `LINT-DEMO-001`; the suite is unchanged and asks for both folders | check, in process | C007-T-001 | implementer |
| C007-TC-106 | C007-TS-143 | integration | `tests/integration/chg007/outline.test.ts` | C007-ADR-004 item 2: a missing row, an altered cell, another order and an escaped pipe in made-up Examples | check, text | C007-T-002 | implementer |
| C007-TC-107 | C007-TS-201 | integration | `tests/integration/chg007/completeness.test.ts` | C007-ADR-004 item 5: the untagged scenario IDs of the three `acceptance.md`; 71 found, a file for each | check, text | C007-T-015 | implementer |
| C007-TC-108 | C007-TS-103 | integration | `tests/integration/chg007/text-rule.test.ts` | C007-ADR-003 items 2 to 4 and 6: one text per kind of block, words in two blocks (not stated), bold and backticks inside (stated), other letter case (stated, not literal), a name in two headings (error) | check, text | C007-T-005 | implementer |
| C007-TC-109 | C007-TS-205 | integration | `tests/integration/chg007/text-rule.test.ts` | C007-ADR-003 item 5: items of a made-up rubric, text after the last number, "exactly one item" with none, one and two | check, text | C007-T-015 | implementer |
| C007-TC-110 | C007-TS-122 | integration | `tests/integration/chg007/review-points.test.ts` | C007-ADR-007 point 1 (CR-34): the meaning of the covered tasks, full and lite, in the planning skill | check, text | C007-T-008 | implementer |
| C007-TC-111 | C007-TS-122 | integration | `tests/integration/chg007/review-points.test.ts` | point 2 (CR-36): `After`, "only covered task and the demo is an archive demo" in the block of row 1 | check, text | C007-T-008 | implementer |
| C007-TC-112 | C007-TS-127 | integration | `tests/integration/chg007/review-points.test.ts` | point 3 (CR-36): a revision replaces an archive demo whose archive task is no longer the only covered one | check, text | C007-T-008 | implementer |
| C007-TC-113 | C007-TS-127 | integration | `tests/integration/chg007/review-points.test.ts` | point 4 (CR-36): a revision replaces a demo that then covers the archive task only | check, text | C007-T-008 | implementer |
| C007-TC-114 | C007-TS-127 | integration | `tests/integration/chg007/review-points.test.ts` | point 5 (CR-36): a row that becomes another exception loses its `After`, the task its step and entry | check, text | C007-T-008 | implementer |
| C007-TC-115 | C007-TS-210 | integration | `tests/integration/chg007/review-points.test.ts` | point 6 (CR-35): "which its After names" and the finding, in the item of C007-TS-209 | check, text | C007-T-015 | implementer |
| C007-TC-116 | C007-TS-210 | integration | `tests/integration/chg007/review-points.test.ts` | point 7 (CR-35): the n/a of a plan without a row that has Steps | check, text | C007-T-015 | implementer |
| C007-TC-117 | C007-TS-210 | integration | `tests/integration/chg007/review-points.test.ts` | point 8 (CR-35): the archive task for an archive demo only; any other demo run in it is a finding | check, text | C007-T-015 | implementer |
| C007-TC-118 | C007-TS-205 | integration | `tests/integration/chg007/review-points.test.ts` | point 9 (CR-37): the section names neither the glossary nor an interface contract nor another skill | check, text | C007-T-015 | implementer |
| C007-TC-119 | C007-TS-152 | unit | `tests/unit/evals/chg007-plan-checks.test.ts` | C007-ADR-002 item 5: a call that ends at each of the four separators, quoted words, `--name=value`, arguments in another order, a help or version call | check, evals | C007-T-010 | implementer |
| C007-TC-120 | C007-TS-108 | unit | `tests/unit/evals/chg007-plan-checks.test.ts` | C007-ADR-001 item 6: a hand-off whose entries have no path; the entries of the check equal those that `LINT-HAND-002` reports, as table rows and as list items | check, evals | C007-T-010 | implementer |
| C007-TC-121 | C007-TS-102 | unit | `tests/unit/evals/chg007-plan-checks.test.ts` | run F: the good plan passes the 11 functions; per function one altered plan that fails that one, with a text that starts with its TS ID | check, evals | C007-T-010 | implementer |
| C007-TC-122 | C007-TS-134 | unit | `tests/unit/evals/chg007-plan-checks.test.ts` | run L: the same for its 9 functions | check, evals | C007-T-010 | implementer |
| C007-TC-123 | C007-TS-123 | unit | `tests/unit/evals/chg007-plan-checks.test.ts` | run R: the same for its 5 functions, with the plan before the session | check, evals | C007-T-010 | implementer |
| C007-TC-124 | C007-TS-107 | unit | `tests/unit/evals/ts-module.test.ts` | C007-ADR-001 item 5: a small TypeScript entry is bundled, imported and removed; two loads in one process; an entry with a syntax error or an import that does not resolve stops the load with its text | check, evals | C007-T-010 | implementer |
| C007-TC-125 | C007-TS-102 | unit | `tests/unit/evals/chg007-cases.test.ts` | workspace F built and linted without a session (no strategy yet); four scenarios, each When one call without a path; the brief against the table "Planner runs"; at most 30 turns and no cap in the case file | check, evals | C007-T-011 | implementer |
| C007-TC-126 | C007-TS-134 | unit | `tests/unit/evals/chg007-cases.test.ts` | workspace L: scaffolded files, the one finding in `plan.md`, which the brief has the planner write; the brief as for F | check, evals | C007-T-011 | implementer |
| C007-TC-127 | C007-TS-123 | unit | `tests/unit/evals/chg007-cases.test.ts` | workspace R: the plan of the scenario, 20-plan `in-revision`, no `LINT-DEMO-001` finding; the brief names the two dependencies and no evidence place | check, evals | C007-T-011 | implementer |
| C007-TC-128 | C007-TS-108 | unit | `tests/unit/evals/chg007-cases.test.ts` | C007-ADR-002 item 7, `evals/chg007/regrade.mjs` on hand-written saved plans of the three runs F, L and R: one line per scenario; the demo table of the saved plan (header line and every row line, with the characters of the plan file and not as escaped JSON), for L the checkpoint table; a plan without a table named as such; the data of C007-DOD-008 for F and not for L and R; a failing plan printed as such, with its table | check, evals | C007-T-011 | implementer |
| C007-TC-129 | C007-TS-108 | integration | `tests/integration/cap06/cap-exceptions.test.ts` | C007-NFR-101: the list of 97 rows, the three new ones at the session cap 1.00 USD with existing case files | check, evals | C007-T-011 | implementer |
| C007-TC-130 | C007-TS-108 | manual | `docs/chg007-evidence.md` (session table of C007-DOD-009) | C007-NFR-101: after each call the result file or ledger entry, auth mode, `caps.usd`, `cost_usd` and overshoot, and both sums, read against the stop rule after each call, the last session of a case included; at the end of each task the sums of the case and of the task are within C007-NFR-101 or within the limit of P-01's answer; the record of each stop and its answer | claude-sub | C007-T-012, C007-T-013, C007-T-014 | the implementer of the task that made the call |
| C007-TC-131 | C007-TS-202 | unit | `tests/unit/evals/chg007-review.test.ts` | C007-ADR-006 item 6, for the five scenarios of §4.5: 10, 12, 25, 10 and 24 differences in the order of the Examples; no result cell of a table (`a finding naming …`, `n/a: …`) in the data or in a rendered case; no planning skill, glossary or contract name in a packet; the fixed order is not that of the tables; each packet holds the rubric section, the question of its item and the form of the answers, has LF line ends only, is the same in two renderings, and its printed hash is the SHA-256 of the file | check, evals | C007-T-016 | implementer |
| C007-TC-132 | C007-TS-210 | unit | `tests/unit/evals/chg007-review.test.ts` | `compare.mjs` on made-up answers: all right; a wrong subject, a missing case, an `n/a` without a reason and a `pass` where a finding is due are `failed`; an earlier round in `earlier/` is not read | check, evals | C007-T-016 | implementer |
| C007-TC-133 | C007-TS-143 | unit | `tests/unit/evals/lint-fixtures.test.ts` | C007-ADR-005 items 5 and 6: sweep stubs, the record per row, the exit code and the three counts with their rows; a gap of the machine alone gives code 1 with the two role (c) counts at 0; the session module is not imported | check, evals | C007-T-011 | implementer |
| C007-TC-134 | C007-TS-147 | unit | `tests/unit/evals/lint-fixtures.test.ts` | the four known fixtures (`C001-TS-609`, `C001-TS-815`, `C005-TS-120`, `C002-TS-132`): built without a session, no refused approval, no `LINT-DEMO-001` finding in an unscoped lint | check, evals | C007-T-011 | implementer |
| C007-TC-135 | C007-TS-142 | integration | `evals/harness/lint-fixtures.mjs` (a command, no test file) | C007-DOD-011: every case row under `evals/`, the three of `evals/chg007/` among them. Two conditions of role (c), read in the counts of the output and not from the exit code (C007-ADR-005 item 5): no build stopped at a refused `gate approve`, and no `LINT-DEMO-001` finding in a file that the brief of its case does not have the planner write. A build that fails for a gap of the machine is named in the record and accepted with the conductor's recorded answer (item 7 there); with every gap so accepted the case is met although the exit code is 1; a gap without an answer leaves it open, and none is accepted for the four known fixtures of role (c), which have to build. First sweep in C007-T-011; again in C007-T-018 and, on the final implementation commit, in C007-T-019: both tables in `docs/chg007-evidence.md` (item 8) | REF-WIN, rebuilt bundle, no session | C007-T-011, C007-T-018, C007-T-019 | implementer |
| C007-TC-136 | C007-TS-144 | integration | the fixtures of `evals/cap06/TS-609.eval.mjs` and `evals/chg005/C005-TS-120.eval.mjs` (a command, no test file) | C007-DOD-011, the two full fixtures: each built without a session, no refused approval; `sdd lint` without `--phase` in its workspace gives no `LINT-DEMO-001` finding. From C007-T-011 on, C007-TC-134 holds it | REF-WIN, rebuilt bundle, no session | C007-T-001 | implementer |
| C007-TC-137 | C007-TS-147 | integration | the fixtures `FX_GATE_PLAN` (variant `ready-to-archive`) and `revised()` of `evals/cap08/revise.mjs` (a command, no test file) | C007-DOD-011, the two lite fixtures: as C007-TC-136 | REF-WIN, rebuilt bundle, no session | C007-T-003 | implementer |
| C007-TC-138 | C007-TS-144 | unit | `tests/unit/check/test-runner.test.ts` | Q-testrunner-01: the long test list of §2. Both sums of path lengths are asserted first (absolute above 32,767 characters, relative below). On Windows the check then spawns `node --test` with the absolute list itself and asserts `error.code` as `ENAMETOOLONG`. Then the copy's `scripts/test.mjs`, without arguments, ends with exit code 0 and reports as many passed tests as files were written, one of them at the place of the timing test, which the serial call runs; a second run of a few files with `SDD_TEST_OUTDIR` outside the root passes too. No other variable that C007-T-021 step 1 excludes is in the environment. Fails on REF-WIN before the edit of the script: the copy's runner ends with exit code 1 and reports no test but that of the timing file | check, runner | C007-T-021 | implementer |
| C007-TC-139 | C007-TS-144 | integration | `npm run check` of the repository, steps "unit and integration tests" and "coverage" (a command, no test file) | Q-testrunner-01, the whole suite in both modes: every test file runs, the coverage step is `PASS` with figures, and no batch is reported as lost (D-021: a relative path given to `scripts/check/coverage-raw.mjs` would report each batch). Run in C007-T-021, and in C007-T-019 with the 81 further test files | REF-WIN, set-up of §3 | C007-T-021, C007-T-019 | implementer |
| C007-TC-140 | C007-TS-202 | manual | `docs/chg007-review/` (the stored record of C007-ADR-006 item 7), `docs/chg007-evidence.md` (record) | Q-reviewmech-01, for the five scenarios of §4.5 and each round. Before the first packet: the start with a one-line input, whose start record lists no tool, MCP server or plugin (an installed `architect` plugin would bring in the planning skill) and an accepted source of the key; else `blocked`. Per packet: the recorded SHA-256 of the bytes that went to standard input equals the hash that `packets.mjs` printed, and so do the hash of the committed packet file and that of the packet rendered again from the noted commit; the process's own start record has the three lists empty, the accepted source of the key and the model of the critic's agent file; arguments and binary version are recorded and name no path of the repository; the answers are unedited and cover every case; no row in the table of C007-DOD-009 | review | C007-T-017 | implementer of C007-T-017, who is no reviewer |
| C007-TC-141 | C007-TS-202 | unit | `tests/unit/evals/chg007-review.test.ts` | C007-ADR-006 item 3, `ask.mjs` with a stub in place of the binary, for a packet of several hundred lines: the stub's standard input equals the packet file byte for byte, and the recorded SHA-256 is that of the bytes which the stub got; its arguments have no tool, MCP server or setting source and no path of the repository; its working folder and `CLAUDE_CONFIG_DIR` are new, empty and outside the repository; no other `CLAUDE` or `ANTHROPIC` variable of the starting session than the token of the subscription mode reaches it. No answers are stored when the start record lists a tool, an MCP server or a plugin, or a key source that subscription refuses, when the process ends with an error, or when a case has no answer. `ask.mjs` imports neither the runner nor `runSession()` | check, evals | C007-T-016 | implementer |

## 5. Rules for the paid runs

The rules of `10-strategy.md` §1, "Paid runs", and C007-NFR-101 hold; this section names the cases that they concern.

1. **Free checks first.** Before the first call of run F these pass on the commit of the run: every scenario file of C007-T-001 to C007-T-005 and
   C007-T-007 to C007-T-010 (C007-TC-006 among them), C007-TC-102 to C007-TC-106, C007-TC-108, C007-TC-110 to C007-TC-114, C007-TC-119
   to C007-TC-129, C007-TC-133 and C007-TC-134. They start no session. Commands, each before the first call of F, of L and of R on the commit
   of that run: `npm test -- chg007`, `npm test -- unit/evals`, `npm test -- unit/lint` (C007-TC-102 to C007-TC-105) and
   `npm test -- cap-exceptions` (C007-TC-129). The first sweep of C007-TC-135 has met its two conditions in C007-T-011; its record comes after
   the runs, with C007-T-018 and C007-T-019. The workspaces of the three runs themselves are built and linted by C007-TC-125 to C007-TC-127.
2. **One session per call.** Each session is one call with `--runs 1`; C007-TC-130 is extended after it and before the next call. The first call
   of F is the probe of its cost (Q-runf-01).
3. **Stop at once** (Q-evalstop-01). A failed run, a sum that has reached 3.00 USD, or a first run of F above 1.00 USD ends the case: no
   further session starts, the task is `blocked`, and P-01's answer names what follows. A session that fails for a reason outside the plan
   (no result record, a host error) is a failed run too and counts in the sums. The rules are read after the last session
   too: a failed run or a sum that has reached 3.00 USD then blocks the task in the same way, also when three runs passed, and C007-TC-130 is
   met only with sums within C007-NFR-101 or P-01's limit.
4. **Pass.** A run passes when no function of its run returns a text. A case of §4.4 passes in 3 of 3 counted runs, or by the rule of P-01's
   answer. C007-TC-075 is met only together with C007-TC-074 in the same run (C007-NFR-601).
5. **Regrade.** A fault of a check found after a session is read with `evals/chg007/regrade.mjs` on the saved plan; the recorded result stays until
   P-01's answer.
6. **Replay.** The demos of C007-M-04 and C007-M-05 (`10-strategy.md` §4) replay the newest saved plan of a counted run that passed, by the record
   of C007-DOD-002. A newer saved plan of a run that failed or does not count is passed over.

## 6. Cases by DoD item

| DoD | Cases |
|---|---|
| C007-DOD-001 | C007-TC-001 to C007-TC-049, C007-TC-106 to C007-TC-108, C007-TC-138, C007-TC-139 |
| C007-DOD-002 | C007-TC-072 to C007-TC-096, C007-TC-121 to C007-TC-128 |
| C007-DOD-003 | C007-TC-050 to C007-TC-054, C007-TC-109 |
| C007-DOD-004 | C007-TC-097 to C007-TC-101, C007-TC-115 to C007-TC-118, C007-TC-131, C007-TC-132, C007-TC-140, C007-TC-141 |
| C007-DOD-005 | C007-TC-055 to C007-TC-071 |
| C007-DOD-006 | C007-TC-105, and the existing tests of `30-impact/regression-set.md` §3.1 |
| C007-DOD-007 | C007-TC-139: the coverage step of `npm run check` with the set-up of §3, fed by C007-TC-001 to C007-TC-071 and C007-TC-102 to C007-TC-105 |
| C007-DOD-008 | C007-TC-006, C007-TC-074, C007-TC-075, C007-TC-120, C007-TC-128 |
| C007-DOD-009 | C007-TC-129, C007-TC-130 |
| C007-DOD-010 | C007-TC-008 for the planning skill; the structure checks of `npm run check` for the rest |
| C007-DOD-011 | C007-TC-133 to C007-TC-137; the benches of `30-impact/regression-set.md` §2 (C007-T-018) |
| C007-DOD-012 | no case of its own: the records of C007-T-018 (generation, target checks, `npm test -- npm-build`) |
| C007-DOD-013 | no case of its own: the diff of C007-T-019 |

The demo runs of `10-strategy.md` §4 are no test cases: each is performed and recorded by its carrier task.
