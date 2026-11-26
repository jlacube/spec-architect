---
id: C004-T-045
title: "Routing suite, first 21 cases, one run each (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: todo
depends_on: [C004-T-043]
implements: [C004-REQ-122, C004-REQ-212]
satisfies_ac: [C004-AC-122.1, C004-AC-212.1]
verified_by: [C004-TS-148, C004-TS-221]
components: [C004-COMP-010, C004-COMP-014]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-045 — Routing suite, first 21 cases, one run each (cap 5 USD)

## Intent

Run the first 21 of the 42 cases of the routing suite once each on the final implementation commit, because CHG-004 changes
which specialist a phase dispatches (no auditor dispatch, one author for later rounds; C004-OA-004). **Cap: 5 USD for the task,
0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the suite's result records, labelled `c004-t045` |
| modify | `docs/chg004-evidence.md`, `docs/release-0.2.0-evidence.md` | session table; per case its result; the running ratio of passed runs |

## Preconditions

- C004-T-043 done.

## Step outline (no production code)

1. Take the case list of `evals/delegation/` in its order and split it at case 21 as `docs/release-0.1.0-evidence.md` §4.1
   batch 1 did; name the 21 cases in the evidence.
2. Check that the task-spend script reads the suite's result records; where it does not, add the suite's own cost report
   per session to the table by hand before the next call.
3. Run the cases with `node evals/delegation/suite.mjs --auth subscription --runs 1 --label c004-t045` and a `--max-cost-usd`
   that keeps the task at or under 5 USD, in calls whose session count keeps the sum plus N × 0.50 USD within the limit.
4. Commit the result records and the evidence.

## Verification

- `node evals/delegation/suite.mjs --auth subscription --runs 1 --case <pattern> --label c004-t045 --max-cost-usd <rest of the limit>`
- `node evals/harness/task-spend.mjs --label c004-t045 --task C004-T-045 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] The 21 cases ran once each and their results are recorded
- [ ] Every session stands in the table and the task sum is at most 5 USD
