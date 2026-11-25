---
id: C007-T-013
title: "Planner eval case L, three runs"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-05
status: done
depends_on: [C007-T-012]
implements: [C007-NFR-101, C007-REQ-119, C007-REQ-120]
satisfies_ac: [C007-AC-104.1, C007-AC-105.1, C007-AC-112.1, C007-AC-113.1, C007-AC-116.1, C007-AC-119.1, C007-AC-120.1]
verified_by: [C007-TS-107, C007-TS-110, C007-TS-116, C007-TS-118, C007-TS-121, C007-TS-124, C007-TS-132, C007-TS-134, C007-TS-138]
components: [C007-COMP-09, C007-COMP-01, C007-COMP-02]
risk_refs: [C007-RISK-006, C007-RISK-007, C007-RISK-011, C007-RISK-015, C007-RISK-020, C007-RISK-021]
estimate: S
report: { commit: 26cf8c7, completed_at: 2026-11-25, notes: "3 of 3 counted runs pass the nine scenarios (sessions 7 to 9, commit e6d9434); sum 2.4732 USD of the case limit 4.50 USD and session cap 1.50 USD of P-01's answer of 2026-11-25" }
---

# C007-T-013 — Planner eval case L, three runs

## Intent

Run the planner on the lite fixture change three times and record whether its plans hold the checkpoint table and the demo runs. This task
runs no other case; the rules of `../10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result file and the saved plan of each session of `C007-run-L` |
| modify | `docs/chg007-evidence.md` | session table of C007-DOD-009 and runs of C007-DOD-002 for case L |

## Preconditions

- C007-T-012 done; the working tree is clean. No text that the run reads has changed since, or P-01's answer names case L.
- `npm test -- chg007`, `npm test -- unit/evals`, `npm test -- unit/lint` and `npm test -- cap-exceptions` pass on the commit of the run, before the first
  call.
- The eval environment of `evals/README.md`.

## Step outline (no production code)

1. Note the commit of the run.
2. Call one run at a time, and after each extend the session table and the sums as C007-T-012 step 2 and step 4 say.
3. Stop by the rules of the strategy: a failed run, or a sum that has reached 3.00 USD, stops the case at once; the task is set `blocked`.
   The rules are read also after the last session. After P-01's answer proceed as C007-T-012 step 5 says.
4. Record the counted runs. Commit the result files, the saved plans and the evidence document.

## Verification

- `node evals/harness/run.mjs evals/chg007/C007-run-L.eval.mjs --tier dev --runs 1 --auth subscription --label c007-t013`, once per run, three runs
- `node evals/chg007/regrade.mjs` with each saved plan gives the results that the runner recorded

## Done when

- [ ] 3 of 3 counted runs pass the nine scenarios, or the rule of P-01's recorded answer is met
- [ ] Every session of the case stands in the table, has the auth mode `subscription` and the cap 1.00 USD, and none started between a stop and its answer
- [ ] The sums of the case and of this task are within C007-NFR-101, or within the limit that P-01's recorded answer sets in its place
- [ ] Progress reported
