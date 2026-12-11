---
id: C010-T-058
title: "Release regression evals, one run each (cap 5 USD)"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-11
status: todo
depends_on: [C010-T-057]
implements: [C010-REQ-211, C010-REQ-214]
satisfies_ac: [C010-AC-211.1, C010-AC-214.1]
verified_by: [C010-TS-248, C010-TS-268]
components: [C010-COMP-015]
risk_refs: [C010-RISK-022, C010-RISK-025, C010-RISK-026, C010-RISK-030]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-058 — Release regression evals, one run each (cap 5 USD)

## Intent

Run the ten regression evals of the 0.2.0 release once each on the final implementation commit (C010-ADR-001 item 5). The task follows C004-T-044, which has the list and the reasons; the rules of `10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | ten result files, label `c010-t058` |
| add | `docs/release-0.3.0-evidence.md` | the release evidence, begun here with this set and with what is left out and why |
| modify | `docs/chg010-evidence.md` | the session table |

## Preconditions

- C010-T-057 done; the tree is the final implementation commit plus changes below `.sdd/` and `docs/`.

## Step outline (no production code)

1. Run the ten sessions, each after the spend check. Pass no `--cap-exception`.
2. A failed run is not repeated: the task is set `blocked`, and the conductor takes it to P-01.
3. Commit results, table and evidence.

## Verification

- `node evals/harness/run.mjs <case file> --tier dev --runs 1 [--only <row ID>] --auth subscription --label c010-t058 --task C010-T-058`
- `node evals/harness/task-spend.mjs --label c010-t058 --task C010-T-058 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each of the ten sessions ran once and passed, or went to P-01
- [ ] Every session stands in the table, and the task sum is at most 5 USD
