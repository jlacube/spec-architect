---
id: C004-T-045
title: "Routing suite, first 21 cases, one run each (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: done
depends_on: [C004-T-043]
implements: [C004-REQ-122, C004-REQ-212]
satisfies_ac: [C004-AC-122.1, C004-AC-212.1]
verified_by: [C004-TC-176]
components: [C004-COMP-010, C004-COMP-014]
risk_refs: []
estimate: S
report: { commit: 7668f82794ac60784ad691bda7c0085a713d9b84, completed_at: 2026-12-21, notes: "Routing suite first 21 cases: 21 of 21 pass after re-grade (4 timed out, re-graded pass), no ceiling reached, 3.3845 USD of 5" }
---

# C004-T-045 — Routing suite, first 21 cases, one run each (cap 5 USD)

## Intent

Run the first 21 of the 42 cases of the routing suite once each on the final implementation commit, because CHG-004 changes
which specialist a phase dispatches (no auditor dispatch, one author for later rounds; C004-OA-004). **Cap: 5 USD for the task,
0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid runs", bind it. The suite runs through `claude plugin eval`,
whose only spend bound is `--max-cost-usd`, a ceiling per call (`docs/release-0.1.0-evidence.md` §4.1); so each call runs one
case once with `--max-cost-usd 0.50`, which makes that ceiling the session cap of C004-NFR-104.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the suite's result files, one per call, labelled `c004-t045` |
| modify | `docs/chg004-evidence.md`, `docs/release-0.2.0-evidence.md` | session table; how the pre-call sum is taken (step 2); per case its result; the running ratio of passed runs |

## Preconditions

- C004-T-043 done.

## Step outline (no production code)

1. Take the case list of `evals/delegation/` in its order and split it at case 21 as `docs/release-0.1.0-evidence.md` §4.1
   batch 1 did; name the 21 cases in the evidence.
2. Before the first call, settle the pre-call sum: run `node evals/harness/task-spend.mjs --label release-routing --limit 100
   --next-cap 0.50` (read-only) over the routing result files of 0.1.0. When it lists their records with `cost_usd`, the
   script with `--label c004-t045` is this task's pre-call check (rule 2). When it does not, the pre-call sum is the sum of
   `cost_usd` over this task's result files, which the suite prints after each call (`evals/delegation/suite.mjs:146`); add it
   to the table by hand after each call and apply the start condition of rule 2 to it. Record which way applies.
3. Run each case in a call of its own with `--runs 1 --max-cost-usd 0.50 --label c004-t045`, only while the pre-call sum plus
   0.50 USD stays at or under 5 USD. The suite takes no `--task` option (`evals/delegation/suite.mjs:23-24`); the label names
   the task (C004-ADR-005 item 1).
4. A run cut by its ceiling (`partial_reason` set) or failed after the suite's re-grade is recorded as failed and not
   repeated; the floor is the ratio over the 42 runs, taken in C004-T-046 (rule 4).
5. Commit the result files and the evidence.

## Verification

- `node evals/delegation/suite.mjs --auth subscription --runs 1 --case <case name> --max-cost-usd 0.50 --label c004-t045`, once per case
- `node evals/harness/task-spend.mjs --label c004-t045 --task C004-T-045 --limit 5 --next-cap 0.50` after the last call, or the
  hand sum of step 2

## Done when

- [ ] The way the pre-call sum is taken is recorded before the first call
- [ ] The 21 cases ran once each, one call per case at `--max-cost-usd 0.50`, and their results are recorded
- [ ] Every session stands in the table and the task sum is at most 5 USD
