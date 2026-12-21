---
id: C004-T-036
title: "Counted runs: open findings at G2, one fix round per turn, review baseline before a critique (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: blocked
depends_on: [C004-T-030]
implements: [C004-REQ-205, C004-REQ-207, C004-REQ-502]
satisfies_ac: [C004-AC-205.1, C004-AC-207.1, C004-AC-502.1]
verified_by: [C004-TS-206, C004-TS-210, C004-TS-503]
components: [C004-COMP-010]
risk_refs: []
estimate: S
report: { commit: null, completed_at: null, notes: "blocked: C004-TS-210 passed 1 of 3 (rule 4): its stand-in hand-backs report CR-1 and CR-9 fixed without writing the files, so the conductor checks and sends a second fix round; case fix proposed, C004-TS-503 not run; 1.7735 of 5 USD" }
---

# C004-T-036 — Counted runs: open findings at G2, one fix round per turn, review baseline before a critique (cap 5 USD)

## Intent

Run the cases of C004-TS-206, C004-TS-210 and C004-TS-503 three times each, nine sessions. **Cap: 5 USD for the task, 0.50 USD
per session.** The rules of `10-strategy.md` §1, "Paid runs", bind it. C004-TS-206 presents a gate; C004-ADR-007 classes it
standard, and only a later revision that classes it high-risk puts its seven further runs into an added task (rule 7).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | nine result files labelled `c004-t036` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010; per case its runs, result files and which count (C004-DOD-004, C004-DOD-007) |
| modify | `evals/chg004/C004-TS-210.eval.mjs`, and its rows in `tests/unit/evals/chg004-round-cases.test.ts` if they move (Q-ts210-01) | the stand-ins of `sdd-spec-writer` and `sdd-test-designer` write their fixed `requirements.md` and `acceptance.md` (`files`, as in `C004-TS-503.eval.mjs`) besides their replies |

## Preconditions

- C004-T-030 done; clean tree, bundle committed, texts unchanged since C004-T-029, `npm test` passing.

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t036 --task C004-T-036 --limit 5 --next-cap 0.50`.
2. Run each case three times; copy the table after each call. A failed run is recorded and the case's other runs go on; stop
   by rule 4 when a case can no longer reach 2 of 3. Pass no `--cap-exception` and run no row whose session cap in
   `evals/harness/caps.mjs` is above 0.50 USD (rule 2).
3. Commit the result files and the evidence.
4. **After Q-ts210-01** (`questions-log.md` round 9: C004-TS-210 passed 1 of 3 because its stand-ins reported fixes without
   writing files, and the conductor rightly checked and sent a second round): fix the case as the Targets row of Q-ts210-01
   says, run its grader tests and the full check, and commit. The three failed rows stay in the table. Then run C004-TS-210
   three times on the fixed case and C004-TS-503 three times, under steps 1 and 2 (6 × 0.50 USD fits the 3.2265 USD left).
   Commit the result files and the evidence.

## Verification

- `node evals/harness/run.mjs evals/chg004/<case file> --tier dev --runs <n> --auth subscription --label c004-t036 --task C004-T-036`
- `node evals/harness/task-spend.mjs --label c004-t036 --task C004-T-036 --limit 5 --next-cap 0.50` after the last call

## Done when

- [ ] Each of the three cases passed 3 of 3 (C004-TS-210 on the fixed case of step 4), or ended 2 of 3 and is named for the 10-run check of C004-T-039, or its result
      went to P-01 by rule 4
- [ ] Every session stands in the table with `caps.usd` 0.50 and the task sum is at most 5 USD
