---
id: "C004-IF-007"
artifact: spec/interface
change: "CHG-004"
phase: 10-spec
status: draft
kind: conventions
---
# C004-IF-007 — Cap exception of the planted-defect critic evals (delta to C002-IF-010 §2.2)

C002-IF-010 stays in force: matching by row ID, case file, host and auth mode, the runs rule and every exception row. CHG-004
adds one exception of the Claude Code subscription class, using the session cap of an exception (defect D-035 form), for the
planted-defect eval pair of C004-NFR-302: one fixture, one pair case file with two rows. Owner: C004-COMP-017.

## §1 Exception row

| Rows (row ID, case file) | Host | Auth | Row's own caps | Rerun cap (`--cap-exception`) | Runs | Approved |
|---|---|---|---|---|---|---|
| the scoped-brief row and the whole-phase-brief row of the one planted-defect pair case file that the plan adds under `evals/`, each named by row ID and case file in `evals/harness/caps.mjs` › `CAP_EXCEPTIONS` by the plan task that adds it; C004-TS-208 is graded on the runs of the scoped-brief row and C004-TS-209 on the runs of both rows, so neither has a row of its own | `claude-code` | `subscription` | 0.50 USD, 30 turns; **session cap 1.50 USD** | — | three counted runs per row (the floor of DOD-G-01); C004-TS-208 passes in 3 of 3 runs of the scoped-brief row, and its 2 of 3 result goes to P-01 as a proposed waiver at the gate instead of the ten-run check of DOD-G-01; C004-TS-209 passes or fails on the sums of planted defects over the three runs of each row (C004-NFR-302), with no per-run result and no 2 of 3 rule; the runs of the whole-phase-brief row have no result of their own; a session that ends at the 1.50 USD cap is a failed run, not replaced at a higher cap | P-01, Q-evalcap-01 (2026-11-26), "1.50 USD cap (Recommended)", and Q-evalspend-01 (2026-11-26), "One fixture, 8 USD task (Recommended)"; recorded critic sessions cost 0.55 to 1.13 USD (E-118) |

## §2 Rules around the row

1. Every session of a matched row runs at the session cap, 1.50 USD, without `--cap-exception`; a run that gives
   `--cap-exception` for such a row is refused, as for every exception with a session cap (C002-IF-010 §2.2).
2. Spend per plan task (C004-NFR-104): the sum of `cost_usd` of all eval sessions of one plan task, failed and repeated
   sessions included, stays at or under 8 USD for the one plan task that runs the pair case file, at or under 7.50 USD for
   the plan task that runs the Claude Code injection suite (Q-injspend-01: the replacement and new runs of its rows after a
   spend stop), and at or under 5 USD for every other plan task. The runner does not enforce it: the task's done-check does. It sums the result files under
   `evals/results/` after each call of the runner, and no further session starts when the sum plus the session cap of the
   next session would pass the task's limit (1.50 USD against 8 USD for the pair: six sessions at the highest recorded cost
   of E-118 sum to 6.78 USD, and a seventh session, for a failed run, starts only while the sum is at most 6.50 USD).
3. Every other eval session of CHG-004 runs at the defaults of C002-NFR-105 (0.50 USD, 30 turns) unless an existing row of
   C002-IF-010 §2.2 matches it.
4. The test that pins the list of cap exceptions and its length is updated with the two rows.
