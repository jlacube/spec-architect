---
id: C004-T-046
title: "Routing suite, other 21 cases, one run each (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: todo
depends_on: [C004-T-045]
implements: [C004-REQ-122, C004-REQ-212]
satisfies_ac: [C004-AC-122.1, C004-AC-212.1]
verified_by: [C004-TS-148, C004-TS-221]
components: [C004-COMP-010, C004-COMP-014]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-046 — Routing suite, other 21 cases, one run each (cap 5 USD)

## Intent

Run the other 21 cases of the routing suite once each and record the suite's ratio over its 42 runs against the floor of
DOD-G-01 (at least 90 % of runs). **Cap: 5 USD for the task, 0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid
runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the suite's result records, labelled `c004-t046` |
| modify | `docs/chg004-evidence.md`, `docs/release-0.2.0-evidence.md` | session table; per case its result; the ratio over 42 runs |

## Preconditions

- C004-T-045 done; the split named in its evidence.

## Step outline (no production code)

1. Run the 21 cases that C004-T-045 did not run, as that task did.
2. Compute the ratio of passed runs over the 42; below 90 % the task is set `blocked` and the conductor takes it to P-01.
3. Commit the result records and the evidence.

## Verification

- `node evals/delegation/suite.mjs --auth subscription --runs 1 --case <pattern> --label c004-t046 --max-cost-usd <rest of the limit>`
- `node evals/harness/task-spend.mjs --label c004-t046 --task C004-T-046 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] All 42 cases have one recorded run and the ratio is at least 90 %, or P-01's recorded answer
- [ ] Every session stands in the table and the task sum is at most 5 USD
