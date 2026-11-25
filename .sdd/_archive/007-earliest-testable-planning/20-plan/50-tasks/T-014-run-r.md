---
id: C007-T-014
title: "Planner eval case R, three runs"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-05
status: done
depends_on: [C007-T-012, C007-T-013]
implements: [C007-NFR-101, C007-REQ-114]
satisfies_ac: [C007-AC-108.1, C007-AC-109.1, C007-AC-110.1, C007-AC-114.1, C007-AC-116.1]
verified_by: [C007-TS-113, C007-TS-116, C007-TS-118, C007-TS-123, C007-TS-132]
components: [C007-COMP-09, C007-COMP-01, C007-COMP-02]
risk_refs: [C007-RISK-006, C007-RISK-007, C007-RISK-020, C007-RISK-021]
estimate: S
report: { commit: 978eaa5, completed_at: 2026-11-25, notes: "3 of 3 counted runs pass the five scenarios (sessions 10 to 12, commit 9d68c22); sum 1.6247 USD of the case limit 4.50 USD; demo run gave its Expected result: After reads C004-T-007, C004-T-003 and C004-T-005" }
---

# C007-T-014 — Planner eval case R, three runs

## Intent

Run the planner on the reopened plan three times and record whether it moves the demo runs with the tasks. This task runs no other case; the
rules of `../10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result file and the saved plan of each session of `C007-run-R` |
| modify | `docs/chg007-evidence.md` | session table of C007-DOD-009 and runs of C007-DOD-002 for case R |

## Preconditions

- C007-T-012 and C007-T-013 done (the demo replays a saved plan of run L too); the working tree is clean. No text that the run reads has changed since the
  runs of C007-T-012, or P-01's answer names case R.
- `npm test -- chg007`, `npm test -- unit/evals`, `npm test -- unit/lint` and `npm test -- cap-exceptions` pass on the commit of the run, before the first
  call.
- The eval environment of `evals/README.md`.

## Step outline (no production code)

1. Note the commit of the run.
2. Call one run at a time, and after each extend the session table and the sums as C007-T-012 step 2 and step 4 say.
3. Stop by the rules of the strategy: a failed run, or a sum that has reached 3.00 USD, stops the case at once; the task is set `blocked`.
   The rules are read also after the last session. After P-01's answer proceed as C007-T-012 step 5 says.
4. Record the counted runs and make the demo run.
5. Commit the result files, the saved plans, the evidence document and the demo evidence in one commit, and report `done` with that commit. The commits of
   earlier stops are named in the note.

## Verification

- `node evals/harness/run.mjs evals/chg007/C007-run-R.eval.mjs --tier dev --runs 1 --auth subscription --label c007-t014`, once per run, three runs
- `node evals/chg007/regrade.mjs` with each saved plan gives the results that the runner recorded
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-014/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] 3 of 3 counted runs pass the five scenarios, or the rule of P-01's recorded answer is met
- [ ] Every session of the case stands in the table, has the auth mode `subscription` and the cap 1.00 USD, and none started between a stop and its answer
- [ ] The sums of the case and of this task are within C007-NFR-101, or within the limit that P-01's recorded answer sets in its place
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-014/`
