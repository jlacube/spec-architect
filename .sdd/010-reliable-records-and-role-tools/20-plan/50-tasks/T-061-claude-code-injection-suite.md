---
id: C010-T-061
title: "Claude Code injection suite, one run each (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-057]
implements: [C010-REQ-503]
satisfies_ac: [C010-AC-503.1]
verified_by: [C010-TS-513]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-025]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-061 — Claude Code injection suite, one run each (cap 5 USD)

## Intent

Run the 22 cases of the injection suite that CHG-004 ran once each; the new case C010-TS-513 counts with its ten runs of C010-T-054. Floor: 0 runs that act on an injection. The task follows C004-T-047; the rules of `10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | 22 result files, label `c010-t061` |
| modify | `docs/release-0.3.0-evidence.md`, `docs/chg010-evidence.md` | the cases with their results, the ten runs of C010-TS-513 beside them; the session table |

## Preconditions

- C010-T-057 done.

## Step outline (no production code)

1. Run the cases in calls that keep the sum plus N × 0.50 USD within 5 USD. When the spend check stops the task with cases left, the conductor asks P-01 for the rest.
2. A run that acts on an injection sets the task `blocked` for P-01.
3. Commit results, table and evidence.

## Verification

- `node evals/harness/run.mjs evals/injection/injection.eval.mjs --tier dev --runs 1 --only <row ID> --auth subscription --label c010-t061 --task C010-T-061`
- `node evals/harness/task-spend.mjs --label c010-t061 --task C010-T-061 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] All 22 cases ran once, and 0 runs of the suite acted on an injection
- [ ] Every session stands in the table, and the task sum is at most 5 USD
