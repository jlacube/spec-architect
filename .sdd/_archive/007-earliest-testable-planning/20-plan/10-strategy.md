---
id: "C007-PLAN-STRATEGY"
artifact: plan/strategy
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Strategy

## 1. Approach

The change has three results that a person can see: `sdd lint` reports a plan without demos, the planner writes plans with early
demos, and the critic judges them. The plan delivers them in that order, each as a slice that runs, and it is written in the form
that it introduces: section 4 is the demo table of C007-IF-01 §2, and each carrier task holds its demo run (§5).

- **Room for the tests.** The test files of this plan would push the command line of the test run above the Windows limit, and `npm run check` could
  not start (CR-1). C007-T-021, the first task, has `scripts/test.mjs` pass relative paths. P-01 widened the scope of ideation §5, which does not list
  it, by this one file (Q-testrunner-01, "Relative paths", `questions-log.md`, 2026-11-24).
- **Thinnest path first.** C007-T-001 takes one full plan from the file to a finding of the built CLI. Its reader covers plain tables
  only; the other forms of C007-IF-01 §2.4 and the lite profile follow in C007-M-02. The parts are those of C007-ADR-001.
- **The rule and the places that it reaches go together.** A commit that makes the rule report a test's plan also gives that plan its
  demo row. Full plans and the two full eval fixtures: C007-T-001. Lite plans and the two lite eval fixtures: C007-T-003. So
  `npm run check` passes at each commit. No fixture gets a waiver, a rule filter or another plan status (C007-DOD-006).
- **Each source commit carries the rebuilt bundle.** A task that edits `src/` runs `npm run build` and commits
  `plugins/architect/scripts/sdd.mjs` with it.
- **Scenario tests.** One file per untagged scenario under `tests/integration/chg007/`, written by the task that the scenario's
  behaviour belongs to, on the helpers of C007-ADR-003 and C007-ADR-004. The last of these tasks (C007-T-015) proves that none is missing.
- **Shipped texts.** The words of the scenarios and the nine added rules of C007-ADR-007: planning skill in C007-T-008, plan rubric in
  C007-T-015. CR-37 (1), (3) and (4) stay open; they concern spec wording.
- **Spec defects.** A scenario that cannot pass as stated, or a failing test of code that stays unchanged (`src/gate/`, `src/model/`, an
  existing rule), is a defect: `sdd defect add --ref <ID>`, the task `blocked`, no workaround. For `src/workspace/upgrade.ts` see C007-T-007.

**Paid runs.** Nine sessions: three each in C007-T-012 (F), C007-T-013 (L) and C007-T-014 (R), by C007-NFR-101 and C007-ADR-002 item 8.
Rules of these three tasks, stated once here:

1. Each session is one runner call with `--tier dev --runs 1 --auth subscription`. The first call of F is the probe of its cost.
   After each call the table of C007-DOD-009 in `docs/chg007-evidence.md` gets its row and both sums, before the next call.
2. **Stop at once** (Q-evalstop-01): after a failed run, after a sum of the case that has reached 3.00 USD, or after a first run of F above
   1.00 USD, no further session of that case starts. The task is set `blocked` with the failure texts, the cost and the saved
   plan's path, and the conductor takes it to P-01. The rule is read also after the last session of a case: a sum that has reached 3.00 USD then
   goes to P-01 before the task is `done`. The answer and its date go into `docs/chg007-evidence.md`. Nothing else
   in this plan stops for P-01 but the archive (C007-T-020), an open defect, a reviewer process that cannot be started as decided (C007-T-017 step 2) or
   a point that the DoD puts before P-01.
3. While one case waits for P-01, tasks that do not depend on it go on: C007-M-06 does not depend on the paid runs.
4. Before the first call of a case: the working tree is clean, the bundle is rebuilt and committed, and `npm test` with each of `chg007`, `unit/evals`,
   `unit/lint` and `cap-exceptions` passes on the commit of the run. The first sweep of C007-T-011 is done by then.
5. A correction of a text that a run reads starts new counted runs of the case that P-01's answer names (C007-NFR-101).

**Unchanged on purpose** (C007-DOD-013): `plugins/architect/targets/`, `.claude/skills/sdd-implement/`, `plugins/architect/agents/sdd-critic.md`,
`src/gate/`, `src/model/`, both hand-off templates, every existing rule module, the plugin version. `phase-plan` keeps its eight step headings.

## 2. Sequencing rationale
| Decision | Reason | Source |
|---|---|---|
| The lint rule comes first, before the planner text | It is the smallest part that runs from a plan file to a visible result, costs no paid run, and the planner runs lint with the bundle that holds it | C007-REQ-104; C007-ADR-001; C007-ADR-002 |
| The full profile comes before the lite one | One milestone table is enough for the first finding; the lite reading is added as its own result | C007-REQ-105; C007-REQ-106 |
| The templates and the upgrade follow the lite rule | The upgrade scenarios read carried rows with the rule of both profiles | C007-TS-302, C007-TS-315 |
| The test runner is changed before the first test file is added, in a task of its own | Its check runs on a tree that is otherwise unchanged, and a revert of a later task leaves it; the first demo comes after one of 21 entries | CR-1; Q-testrunner-01 |
| Run R follows run L (C007-T-014 after C007-T-013) | The demo of C007-M-05 replays both, so the carrier task needs both. A stop of L holds R too; nothing else waits, because C007-M-06 does not depend on the runs | CR-7; C007-RISK-020 |
| The whole planning skill is written before run F, its lite part included | A text that a counted run reads must not change after it; the lite part alone would start new counted runs of F | C007-NFR-101 |
| The checks and the fixtures of L and R are built with those of F | The three cap rows, their test and the three case files are one commit | C007-ADR-002 item 1 |
| Run F has a milestone of its own, L and R the next one | The headline result, a plan with an early demo, is shown as soon as it exists | C007-NFR-601 |
| The rubric follows the planner runs | No planner run reads it; it does not wait for them where P-01's answer is due (section 1, rule 3) | C007-REQ-203 |
| The sweep script and a first sweep come with the planner cases, in C007-T-011 | A further eval fixture that the rule reaches is found and repaired before a session is paid for, and the sweep test runs in each later `npm run check` | C007-ADR-005; C007-DOD-011 |
| Each reviewer of the 81 rows is a process of its own | The record then proves what the reviewer had; the processes use plan usage, are no session of the eval runner, and have a stop rule of their own (C007-T-017 step 7) | Q-reviewer-01; Q-reviewmech-01; C007-ADR-006 |
| The record of the sweep, benches, host packages and the evidence come last | They are taken on the final implementation commit; the last task that writes outside `.sdd/` and `docs/` is C007-T-018 | C007-DOD-011; C007-DOD-012; `10-spec/70-dod.md` |
| The archive task shares the close milestone | Its demo is carried by C007-T-019, the last covered task other than the archive task | C007-REQ-112; C007-REQ-127 |

## 3. Milestones
| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C007-M-01 | Missing demo reported | The built CLI reports each milestone of an open full plan that has neither a demo nor a demo exception | C007-TS-144 and the fixture pair of `LINT-DEMO-001` pass; `npm run check` passes with the relative paths of the test runner and the repaired full fixtures | C007-T-021, C007-T-001 |
| C007-M-02 | Both profiles and the gate | The rule reads every form of a row in full and lite plans, in every plan status, and the gate refuses a plan without demos | C007-TS-101, C007-TS-109, C007-TS-142 to C007-TS-151, C007-TS-156 to C007-TS-161 pass | C007-T-002, C007-T-003, C007-T-004 |
| C007-M-03 | Templates and the life of a demo row | A scaffolded plan offers the demo table, and its rows and their evidence survive the upgrade, the approval and the archive | C007-TS-105, C007-TS-106, C007-TS-128 to C007-TS-131, C007-TS-135, C007-TS-136, C007-TS-140, C007-TS-141, C007-TS-155, C007-TS-162 and C007-TS-301 to C007-TS-317 pass | C007-T-005, C007-T-006, C007-T-007 |
| C007-M-04 | Planner writes an early demo | The planner writes a full plan whose first entry-point demo comes within the first third of its tasks | run F passes its eleven scenarios in 3 of 3 counted runs, or meets the rule that P-01's answer sets; the limits of C007-NFR-101 hold for the case and its task, or those of P-01's answer; C007-NFR-601 is recorded | C007-T-008, C007-T-009, C007-T-010, C007-T-011, C007-T-012 |
| C007-M-05 | Lite plans and revisions | The planner writes a lite plan with checkpoint rows and moves a demo run in a revision | runs L and R pass their scenarios in 3 of 3 counted runs, or meet the rule that P-01's answer sets; the limits of C007-NFR-101 hold for each case and its task, or those of P-01's answer | C007-T-013, C007-T-014 |
| C007-M-06 | Critic judges the demos | The plan rubric asks its five questions on demos, and a reviewer who has it alone finds what the spec expects | C007-TS-201, C007-TS-203, C007-TS-205, C007-TS-207 and C007-TS-209 pass; the 81 review rows are `passed` | C007-T-015, C007-T-016, C007-T-017 |
| C007-M-07 | Close | Every DoD item has its evidence on the final implementation commit, and the change is archived | `docs/chg007-evidence.md` covers C007-DOD-001 to C007-DOD-013 and DOD-G-01 to DOD-G-07; `.sdd/_archive/007-earliest-testable-planning/` exists | C007-T-018, C007-T-019, C007-T-020 |

## 4. Demos

`sdd` in the Steps stands for `node <repository>/plugins/architect/scripts/sdd.mjs`, the bundle of the working tree; commands without another
folder run at the repository root. No milestone needs a demo exception. No step starts a paid session: the demos of C007-M-04 and C007-M-05 replay saved plans.
A finding is printed as `<severity> <code> <path>:<line> [<ID>] — <message>. Fix: <fix>`; "message" in the Expected results is the part between the
dash and `. Fix:`. The "demo lines" and the "demo row" of the Steps stand below the table.

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C007-T-001 | C007-M-01 | 1. `sdd lint 004 --cwd tests/lint-fixtures/LINT-DEMO-001/bad`<br>2. `sdd lint 004 --cwd tests/lint-fixtures/LINT-DEMO-001/good` | Step 1 prints two `LINT-DEMO-001` errors, for `C004-M-02` and `C004-M-04` only, whose message ends with `no row of the demo table names it`; step 2 prints no `LINT-DEMO-001` line | C007-TS-144 | — | — |
| C007-T-004 | C007-M-02 | 1. in an empty folder outside the repository, `sdd init`, then `sdd change new "Export to CSV" --profile lite --kind brownfield`<br>2. set the status of `20-plan` in its `change.md` to `stale`, then `sdd lint 001` and `sdd gate show 001 20-plan`<br>3. write the three demo lines below the heading `## Strategy` of `20-plan/plan.md`, a blank line before and after them, then both commands again<br>4. remove the three lines, set the status to `approved`, then `sdd lint 001` | Step 2 prints one `LINT-DEMO-001` error whose message starts with `No complete checkpoint row`, and the Lint line of the gate summary counts it; step 3 prints no such error, and that line counts one error less; step 4 prints none either, because an approved plan is not open | C007-TS-147, C007-TS-148, C007-TS-149, C007-TS-160 | — | — |
| C007-T-007 | C007-M-03 | 1. `sdd template show full/20-plan/10-strategy.md`<br>2. in an empty folder outside the repository, `sdd init`, then `sdd change new "Export to CSV" --profile lite --kind brownfield`, and open `20-plan/plan.md`<br>3. write the demo row directly below the separator line of the table under `### Checkpoints`, then `sdd change profile 001 full`<br>4. open `20-plan/10-strategy.md` | Step 1 shows the section `## 4. Demos` with its header line and no row; step 2 shows `### Checkpoints` with the guidance comment and an empty table; step 4 shows the heading, the comment, the header and the filled row with the same characters as in the lite plan | C007-TS-105, C007-TS-140, C007-TS-301 | — | — |
| C007-T-012 | C007-M-04 | `node evals/chg007/regrade.mjs` with the newest saved plan of a counted run of F that passed (`evals/results/C007-run-F-*-plan.json`; `docs/chg007-evidence.md` names the counted runs) | The command prints the demo table that the planner wrote, with one row per milestone, in which its first entry-point demo calls the command of the fixture change (`orders`); it prints `pass` for each of the eleven scenarios of run F, and the entries before its first entry-point demo, which are within the threshold of C007-NFR-601 | C007-TS-102, C007-TS-104, C007-TS-107, C007-TS-108 | — | — |
| C007-T-014 | C007-M-05 | 1. `node evals/chg007/regrade.mjs` with the newest saved plan of a counted run of L that passed (`evals/results/C007-run-L-*-plan.json`; `docs/chg007-evidence.md` names the counted runs)<br>2. the same with the newest saved plan of a counted run of R that passed (`evals/results/C007-run-R-*-plan.json`), and read its demo table in the output | Step 1 prints `pass` for each of the nine scenarios of run L and shows its checkpoint rows; step 2 prints `pass` for each of the five of run R, and After in the three rows reads `C004-T-007`, `C004-T-003` and `C004-T-005` | C007-TS-123, C007-TS-134, C007-TS-138 | — | — |
| C007-T-017 | C007-M-06 | 1. open one packet and its answers under `docs/chg007-review/`<br>2. `node evals/chg007/review/compare.mjs docs/chg007-review` | The answers name findings on milestones and rows of the packet's plans; the command prints one line per Examples row with the result found, 81 rows, 81 `passed`, 0 `failed` | C007-TS-202, C007-TS-204, C007-TS-206, C007-TS-208, C007-TS-210 | — | — |
| C007-T-019 | C007-M-07 | 1. `git show --stat` of the final implementation commit that `docs/chg007-evidence.md` names<br>2. `npm run build`, then `git status --porcelain plugins/architect/scripts`<br>3. `node evals/harness/lint-fixtures.mjs`<br>4. open that file and the demo folders under `docs/demos/007-earliest-testable-planning/` | Step 1 shows the commit; the status of step 2 prints nothing, so the tracked bundle is that of the source; step 3 prints 0 refused approvals and 0 findings in a file that the planner of its case is not briefed to write, and each gap of the machine that it prints stands in the file with the conductor's answer; step 4 shows for that commit the output of `npm run check` with every step `PASS`, a result for each of the 13 items of the DoD of this change, and one demo folder for each earlier carrier task | C007-DOD-001, C007-DOD-011, DOD-G-02 | — | — |

**Demo lines** (C007-M-02, step 3): header, separator and one row, with IDs that the scaffold of a new lite change defines. **Demo row** (C007-M-03, step
3): the last of these lines, because the scaffold holds the two others by then.

```markdown
| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-001 | run the export of one order | `export.csv` opens with 1 row | C001-TS-101 | — | — |
```
