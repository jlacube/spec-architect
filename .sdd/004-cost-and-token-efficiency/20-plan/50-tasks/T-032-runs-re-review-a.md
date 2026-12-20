---
id: C004-T-032
title: "Counted runs: re-review after a fixed blocker or major, rows 1 to 3 (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: in-progress
depends_on: [C004-T-030]
implements: [C004-REQ-201]
satisfies_ac: [C004-AC-201.1]
verified_by: [C004-TS-201]
components: [C004-COMP-010]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: "Counted runs of C004-TS-201 rows n0-blocker, n0-major and n1-major, three each, on the final texts after C004-T-027" }
---

# C004-T-032 — Counted runs: re-review after a fixed blocker or major, rows 1 to 3 (cap 5 USD)

## Intent

Run the cases of C004-TS-201 for the rows `n 0 / blocker`, `n 0 / major` and `n 1 / major` three times each on the final texts,
nine sessions. **Cap: 5 USD for the task, 0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid runs", bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | nine result files labelled `c004-t032` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010; per case its runs, result files and which count (C004-DOD-004) |

## Preconditions

- C004-T-030 done; clean tree, bundle committed, texts unchanged since C004-T-029, `npm test` passing.

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t032 --task C004-T-032 --limit 5 --next-cap 0.50`.
2. Run each case three times; a call may hold several sessions while the sum plus their caps stays at or under 5 USD.
3. Copy the table after each call; record per case its result of three runs. A failed run is recorded and the case's other
   runs go on; stop by rule 4 when a case can no longer reach 2 of 3. Pass no `--cap-exception` and run no row whose session
   cap in `evals/harness/caps.mjs` is above 0.50 USD (rule 2).
4. Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs evals/chg004/<TS-201 case file> --tier dev --runs <n> --only <row ID> --auth subscription --label c004-t032 --task C004-T-032`
- `node evals/harness/task-spend.mjs --label c004-t032 --task C004-T-032 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each of the three cases passed 3 of 3, or ended 2 of 3 and is named for the 10-run check of C004-T-039, or its result
      went to P-01 by rule 4
- [ ] Every session stands in the table with `caps.usd` 0.50 and the task sum is at most 5 USD
