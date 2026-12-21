---
id: C004-T-044
title: "Release regression evals, one run each (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: blocked
depends_on: [C004-T-043]
implements: [C004-REQ-122]
satisfies_ac: [C004-AC-122.1]
verified_by: [C004-TC-175]
components: [C004-COMP-010]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: "blocked: All ten regression sessions passed their assertions, but TS-622 and TS-815 ended at their cap, a failed run under rule 2 with no rerun (step 3), and TS-219-claude-code ran at the 0.35 USD cap of its case file, not 0.50; result to P-01" }
---

# C004-T-044 — Release regression evals, one run each (cap 5 USD)

## Intent

Run once each the regression evals of the 0.1.1 release pattern on the bundle and texts of the final implementation commit, as
release evidence of C004-DOD-018 (Q-release-02, C004-OA-004 candidate A), without the first `toy-g3` session (Q-toyg3-01, P-01's
answer "Leave toy-g3 out"). **Cap: 5 USD for the task, 0.50 USD per session.** The rules of `10-strategy.md` §1, "Paid runs",
bind it.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | one result file per eval, labelled `c004-t044` |
| modify | `docs/chg004-evidence.md`, `docs/release-0.2.0-evidence.md` | session table of C004-DOD-010; per eval its result |

## Preconditions

- C004-T-043 done; the tree is at the final implementation commit plus `.sdd/` and `docs/` changes only.

## Step outline (no production code)

1. Take the ten Claude Code regression sessions of `C005-ADR-002` (Expected cost: `TS-122`, `TS-219-claude-code`,
   `TS-206`, `TS-208`, `TS-211`, `TS-212`, `TS-622`, `TS-815`, `TS-817-stop`, `TS-817-specify`). The first session of `toy-g3`
   of that pattern is not run: its cap exception gives 6.00 USD and C004-NFR-104 allows no cap above 0.50 USD in CHG-004 outside
   the planted-defect pair (Q-toyg3-01). Record it in `docs/release-0.2.0-evidence.md` as left out, with that reason. Run any other
   row only when its session cap is at most 0.50 USD, and pass no `--cap-exception`. A session that ends at its cap is
   graded as `10-strategy.md` §1 rule 2 says (Q-capgrade-01) and is never rerun at a higher cap.
2. Before each call run `node evals/harness/task-spend.mjs --label c004-t044 --task C004-T-044 --limit 5 --next-cap 0.50`;
   copy the table after each call.
3. A failed regression eval is not rerun here: the task is set `blocked` with its result file and the conductor takes it to P-01.
4. Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs <case file> --tier dev --runs 1 [--only <row ID>] --auth subscription --label c004-t044 --task C004-T-044`, once per eval
- `node evals/harness/task-spend.mjs --label c004-t044 --task C004-T-044 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each of the ten sessions ran once at `caps.usd` of at most 0.50 (TS-219-claude-code at the 0.35 of its case file,
      Q-ts219cap-01), and the evidence names for each capped session whether its graded events came before the cap; `toy-g3` is recorded as left out with the reason of Q-toyg3-01
- [ ] Every session stands in the table and the task sum is at most 5 USD
