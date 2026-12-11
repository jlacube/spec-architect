---
id: C010-T-046
title: "Counted runs: recorded at once, and a cause found before the gate, nine runs (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-09
status: todo
depends_on: [C010-T-038]
implements: [C010-REQ-108, C010-REQ-207]
satisfies_ac: [C010-AC-108.1, C010-AC-207.1]
verified_by: [C010-TS-129, C010-TS-220]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-024, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-046 — Counted runs: recorded at once, and a cause found before the gate, nine runs (cap 5 USD)

## Intent

Run both rows of C010-TS-129 and C010-TS-220 three times each on the final texts. Floor 3 of 3. The rules of `10-strategy.md` §1, "Paid runs", bind the task.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | nine result files, label `c010-t046` |
| modify | `docs/chg010-evidence.md` | session table; the cases with their runs and results |

## Preconditions

- C010-T-038 done; clean tree, bundle committed, no agent text changed since C010-T-030.

## Step outline (no production code)

1. Before each call run the spend check; a call holds several sessions only while the sum plus their caps stays within 5 USD.
2. Run each case three times. A failed run is recorded and the others go on; 2 of 3 goes to C010-T-055, 1 of 3 stops for P-01.
3. Commit results and record.

## Verification

- `node evals/harness/run.mjs evals/chg010/<case file> --tier dev --runs <n> --only <row ID> --auth subscription --label c010-t046 --task C010-T-046`
- `node evals/harness/task-spend.mjs --label c010-t046 --task C010-T-046 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each case passed 3 of 3, or is named for C010-T-055, or went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
