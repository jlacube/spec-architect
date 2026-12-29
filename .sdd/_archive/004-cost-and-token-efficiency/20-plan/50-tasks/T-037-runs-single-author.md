---
id: C004-T-037
title: "Counted runs: one author after the first fix round, three rows (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: done
depends_on: [C004-T-030]
implements: [C004-REQ-209]
satisfies_ac: [C004-AC-209.1]
verified_by: [C004-TS-213]
components: [C004-COMP-010, C004-COMP-013]
risk_refs: []
estimate: S
report: { commit: 7b39b7df, completed_at: 2026-12-21, notes: "Counted runs: C004-TS-213-second-fix 3 of 3; C004-TS-213-third-fix 3 of 3; C004-TS-213-alignment 3 of 3; 1.6294 USD notional over 9 sessions" }
---

# C004-T-037 — Counted runs: one author after the first fix round, three rows (cap 5 USD)

## Intent

Run the cases of C004-TS-213 rows `second fix round`, `third fix round` and `alignment` three times each, nine sessions. **Cap:
5 USD for the task, 0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | nine result files labelled `c004-t037` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010; per case its runs, result files and which count |

## Preconditions

- C004-T-030 done; clean tree, bundle committed, texts unchanged since C004-T-029, `npm test` passing.

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t037 --task C004-T-037 --limit 5 --next-cap 0.50`.
2. Run each case three times; copy the table after each call. A failed run is recorded and the case's other runs go on; stop
   by rule 4 when a case can no longer reach 2 of 3. Pass no `--cap-exception` and run no row whose session cap in
   `evals/harness/caps.mjs` is above 0.50 USD (rule 2).
3. Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs evals/chg004/<TS-213 case file> --tier dev --runs <n> --only <row ID> --auth subscription --label c004-t037 --task C004-T-037`
- `node evals/harness/task-spend.mjs --label c004-t037 --task C004-T-037 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each of the three cases passed 3 of 3, or ended 2 of 3 and is named for the 10-run check of C004-T-039, or its result
      went to P-01 by rule 4
- [ ] Every session stands in the table with `caps.usd` 0.50 and the task sum is at most 5 USD
