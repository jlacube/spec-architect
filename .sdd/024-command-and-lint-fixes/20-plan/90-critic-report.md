---
artifact: critic-report
change: CHG-024
phase: 20-plan
reviewed_ids: all
---
# Critic report — CHG-024 20-plan

First review of the lite plan, of 2027-01-01: `plan.md`, `handoff.md`, `questions-log.md` and `30-impact/`, held against `10-spec/`, the source code, the tests and the plan of CHG-022.
`sdd lint 024 --phase 20-plan`: 0 findings. No test, build or other check was run.
Paths that start with `20-plan/`, `10-spec/` or `00-ideation/` lie in the folder of CHG-024; all others start at the repository root.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 0 | 5 |

## Findings
### CR-01 — A failure in C024-T-007 that no review found has no route
- **Severity:** minor
- **Refs:** C024-T-007, C024-T-006, C024-DOD-007
- **Evidence:** "A failure is fixed before the commit." — `20-plan/plan.md:53`. "This task changes no code." — `20-plan/plan.md:304`. Only a review can reopen a task: "A finding reopens the task that it concerns. Its commit is then the new final commit, and what it touches is reviewed again." — `20-plan/plan.md:310`; "or of a task that a review reopens later" — `20-plan/plan.md:21`; "A task that a review reopens gets a further one." — `20-plan/handoff.md:39`.
- **Why it matters:** The runs of steps 3 to 6 can fail too: a test under Node 20, which no earlier task runs, a benchmark limit in the clone, or the full check. The fix needs code, which this task may not change. The plan does not say that the task concerned is reopened, that its commit becomes the final commit, or which evidence is repeated. The implementer has to ask, or records evidence of two different commits.
- **Suggested fix:** Word step 2 as: "A review finding, or a failure in steps 3 to 6 that needs a change of code or text, reopens the task that it concerns. Its commit is then the new final commit: what it touches is reviewed again, and steps 3 to 6 are repeated." In `plan.md:21` and `handoff.md:39` replace "that a review reopens" by "that is reopened".
- **Status:** open

### CR-02 — The benchmark result files are written in the clone and ignored by git
- **Severity:** minor
- **Refs:** C024-T-007, C024-T-002, C024-DOD-007
- **Evidence:** "add the result files of the three benchmarks under `bench/results/`" — `20-plan/plan.md:307`. The benchmarks run "In a fresh clone at the final commit" — `20-plan/plan.md:37`. "bench/results/" — `.gitignore:14`. "const dir = join(ROOT, "bench", "results");" — `bench/lib.mjs:43`, where ROOT is the tree that runs the benchmark. For the first reading: "Run the three benchmarks once, and write the results into the evidence file as a first reading." — `20-plan/plan.md:153`.
- **Why it matters:** The files arise in the clone, and `git status` lists them in neither tree. A commit by name fails without `-f`, and a clone that has been removed takes the files with it. For C024-T-002 it stays open whether its three files are committed. The files of earlier changes are tracked, so the intent is clear, but no step says how.
- **Suggested fix:** Add to step 8 of C024-T-007: "Copy the three result files from the clone into `bench/results/` of this repository and add them with `git add -f`, because git ignores the folder." Add to step 5 of C024-T-002: "The result files of this reading are not committed."
- **Status:** open

### CR-03 — The demo of C024-T-006 uses a folder that the rules have removed
- **Severity:** minor
- **Refs:** C024-T-006, C024-T-002, C024-TS-136
- **Evidence:** "in Git Bash, in the folder of the first row after its step 7: `sdd check 001; echo "exit $?"`" — `20-plan/plan.md:36`. "Tests and demos remove the temporary folders that they made." — `20-plan/handoff.md:61`.
- **Why it matters:** The first row is run in C024-T-002, four tasks earlier. By the hand-off its folder no longer exists. The row of C024-T-004 avoids this with "In a folder after steps 1 and 2 of the first row" (`20-plan/plan.md:35`).
- **Suggested fix:** Begin step 1 with: "in Git Bash, in a new empty folder outside the repository, after steps 1, 2 and 7 of the first row:".
- **Status:** open

### CR-04 — The risk of a daily check above 20 minutes is rated too low, and a miss has no done-check
- **Severity:** minor
- **Refs:** C024-RISK-006, C024-T-007, C024-T-001, C022-NFR-001
- **Evidence:** "The 43 new test files lengthen the daily check beyond the 20 minutes of C022-NFR-001, which CHG-022 itself expects to meet narrowly | medium | medium" — `20-plan/plan.md:432`. CHG-022 rates the same miss without these files: "18 to 21 minutes are expected, and more in a slow run (`questions-log.md`, Round 1) | high" — `.sdd/022-cheaper-copilot-release-checks-and-stead/20-plan/plan.md:550`. "So in a slow run almost no reserve is left for the tests that other changes have added since the measurement." — `.sdd/022-cheaper-copilot-release-checks-and-stead/10-spec/spec.md:673`. The mitigation names "the time reports of each daily check against the baseline" (`20-plan/plan.md:432`), but the only step is in C024-T-007: "Hold the time report of the last daily check against the baseline. Above 20 min 0 s, give the conductor the report for P-01." — `20-plan/plan.md:315`.
- **Why it matters:** A miss is likely and can show as early as C024-T-001. As written, P-01 hears of it in the last task before the archive, when all test files exist. No box under "Done when" of C024-T-007 asks for P-01's decision, so the task can be closed with the question open. The count is also one short: 43 scenario files and `chg024/C024-TS-121-treatments.test.ts` make 44.
- **Suggested fix:** Set the likelihood to high and the count to 44. Add to "When which check runs": "After each daily check hold its time report against the baseline; tell the conductor at the first one above 20 min 0 s." Add to "Done when" of C024-T-007: "The last daily check is within 20 min 0 s, or P-01's decision is recorded." CHG-022 has the same box (its `plan.md:449`).
- **Status:** open

### CR-05 — The plan drops the eval runs that the approved ideation announced, without naming the departure
- **Severity:** minor
- **Refs:** C024-DOD-006, C024-T-006, C001-ADR-003
- **Evidence:** "The plan names no eval run for C024-DOD-006. Every scenario is an integration test, no rule of the repository asks for an eval on a changed text" — `20-plan/plan.md:79`. The ideation: "Few, short text changes; the plan names the tier under C001-ADR-003 and stays within the approved limits" — `00-ideation/ideation.md:141`. The DoD item points there: "The eval runs that the plan names for the changed skill, agent and command texts (C001-ADR-003; ideation §9)" — `10-spec/dod.md:20`. Cost of the one fitting run: "0.0033 USD for one of `TS-715` (subscription, notional), cap 0.50 USD" — `20-plan/30-impact/blast-radius.md:75-76`.
- **Why it matters:** The reasons hold, and DOD-G-01 asks for no eval here. But P-01 approved a mitigation that the plan replaces by "no run", and the section does not say so. Whoever approves G3 cannot see it, and the evidence entry of C024-DOD-006 would rest on an unstated change.
- **Suggested fix:** Either add to "Evals": "This departs from ideation §9, which expected the plan to name a tier; the run of `TS-715` moves to the next release", and name it in the gate summary. Or add one dev-tier run of `TS-715` to C024-T-006, and adapt "There are no paid runs." (`20-plan/handoff.md:70`).
- **Status:** open

## Rubric
| Row | Result |
|---|---|
| P1 | pass: C024-REQ-101 to C024-REQ-111 each stand under "Implements" of a building task (C024-T-001 to C024-T-006) |
| P2 | CR-01, CR-02: both in C024-T-007. All eight tasks have targets, verification and done-checks, and every symbol named in the targets exists in the code |
| P3 | pass: the dependencies have no cycle, and the critical path follows them |
| P4 | pass: the 43 scenarios C024-TS-101 to C024-TS-143 each have a test case; the ten further cases tie DoD items and contract rules to a scenario. For evals see CR-05 |
| P5 | CR-04. The hotspots of `30-impact/hotspots.md` that the tasks touch have a risk with a mitigation in a task |
| P6 | pass: "Rollback" (`20-plan/plan.md:27`); the rollout belongs to the next release, by P-01's decision |
| P7 | pass: "No ADR: the spec settles every choice" (`20-plan/plan.md:14`) holds; where the comparison module stands is a local choice |
| P8 | pass: the first row shows `lint`, `trace`, `check` and `status` on a new lite change after two tasks. `sdd check` needs both |
| P9 | pass: rows 2 and 3 show new command results; row 4 proves the change, row 5 archives it |
| P10 | CR-03. No demo repeats the result of an earlier one |
| P11 | n/a: no row claims an exception |
| P12 | pass: the ordered list keeps the order of the checkpoint rows and of the dependencies |

## Why no further findings
There are five findings, so this section is not required. It names what was checked without a finding, and what stays below the threshold.

**Checked and correct**
- The 26 rows of `WRITING_COMMANDS` match the table "Change at rest" of C024-IF-001 one to one. The ways around `lookupChange()` are as C024-T-003 describes them.
- The three pinned texts of CHG-004 and the seven call lines are as listed. A search found no other test that quotes a changed call.
- No other open change cites C001-REQ-118, C001-REQ-905 or C001-REQ-704, so the archive replaces them without a conflict.
- Every scenario that a demo row names is defined, and each demo stands in the task that its After names. The full checks at C024-T-002, C024-T-004 and C024-T-007 follow C022-REQ-104.

**Below the threshold**
- The effect of the exception on the MCP write tools (C024-IF-002, "Effect") has no test case of its own. A write makes the file differ from its template, so the exception ends there anyway.
- `20-plan/30-impact/regression-set.md:34-35` explains by the exception why `lite-architecture.test.ts` stays green. That test lints inside its own process, where no template is found; it stays green either way.
- The steps of C024-T-004 do not say that the brief without a number keeps the phase status of its rows. C024-TS-127 would show a fault.
- C024-T-001 has no "Try it" line, although `sdd lint 001` on a new lite change shows its result.
