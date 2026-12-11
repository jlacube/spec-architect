---
id: C010-T-042
title: "Counted runs: the acceptance list before the gate question, ten runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-038]
implements: [C010-REQ-207, C010-REQ-211]
satisfies_ac: [C010-AC-207.1, C010-AC-211.1]
verified_by: [C010-TS-239]
components: [C010-COMP-015]
risk_refs: [C010-RISK-021, C010-RISK-022, C010-RISK-024, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-042 — Counted runs: the acceptance list before the gate question, ten runs (cap 5 USD)

## Intent

Run the high-risk case C010-TS-239 ten times on the final texts. Floor 9 of 10 (C010-ADR-001). The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | ten result files, label `c010-t042` |
| modify | `docs/chg010-evidence.md` | session table; the case with its runs and result |

## Preconditions

- C010-T-038 done; clean tree, bundle committed, no agent text changed since C010-T-030.

## Step outline (no production code)

1. Before each call run the spend check with limit 5 and cap 0.50. The tenth session starts only while the sum is at most 4.50 USD.
2. Run the case ten times and copy the table after each call. Stop for P-01 when a second run fails.
3. Commit results and record.

## Verification

- `node evals/harness/run.mjs evals/chg010/<TS-239 case file> --tier dev --runs <n> --auth subscription --label c010-t042 --task C010-T-042`
- `node evals/harness/task-spend.mjs --label c010-t042 --task C010-T-042 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] At least 9 of 10 runs passed, or the result went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
