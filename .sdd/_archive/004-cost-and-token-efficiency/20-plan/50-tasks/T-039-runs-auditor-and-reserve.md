---
id: C004-T-039
title: "Counted runs of the auditor case, and the reserve for one 10-run check (cap 5 USD)"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-07
status: done
depends_on: [C004-T-031, C004-T-032, C004-T-033, C004-T-034, C004-T-035, C004-T-036, C004-T-037, C004-T-038]
implements: [C004-REQ-213]
satisfies_ac: [C004-AC-213.1]
verified_by: [C004-TS-222]
components: [C004-COMP-014]
risk_refs: []
estimate: S
report: { commit: c083b276, completed_at: 2026-12-21, notes: "Auditor case 3 of 3; first 10-run check 9 of 10; the other case failed its 10-run check, then 3 of 3 on the fixed case after Q-ts503-01; demo run gave its result; 4.1507 USD over 17 sessions" }
---

# C004-T-039 — Counted runs of the auditor case, and the reserve for one 10-run check (cap 5 USD)

## Intent

Run the case of C004-TS-222 three times, then use the rest of the task limit for one 10-run check (seven further sessions) of a
standard case that ended 2 of 3 in C004-T-032 to C004-T-038, if any (DOD-G-01). **Cap: 5 USD for the task, 0.50 USD per
session.** The rules of `10-strategy.md` §1, "Paid runs", bind it. More than one such case needs a task that P-01 approves.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result files labelled `c004-t039` |
| modify | `docs/chg004-evidence.md` | session table of C004-DOD-010; runs of C004-TS-222; the 10-run check, if any, with its nine-of-ten result |
| modify | `evals/chg004/C004-TS-503.eval.mjs`, and its rows in `tests/unit/evals/chg004-round-cases.test.ts` if they move (Q-ts503-01) | the critic stand-in's CR-1 states the exact change it requires (the sentence that the spec-writer stand-in writes), so that nothing in the finding calls for a decision of P-01; the round fixture and the other cases stay unchanged |

## Preconditions

- C004-T-031 to C004-T-038 done or blocked with their results recorded; clean tree, bundle committed, texts unchanged since
  C004-T-029, `npm test` passing.

## Step outline (no production code)

1. Before each call run `node evals/harness/task-spend.mjs --label c004-t039 --task C004-T-039 --limit 5 --next-cap 0.50`.
   Pass no `--cap-exception` and run no row whose session cap in `evals/harness/caps.mjs` is above 0.50 USD (rule 2); a
   failed run is recorded and the other runs go on until the case can no longer reach its floor (rule 4).
2. Run C004-TS-222 three times; copy the table after each call.
3. If one case ended 2 of 3 elsewhere, run its seven further sessions here while the script says `start`; record 9 of 10 or
   fewer. If two or more did, the conductor takes them to P-01 with their cost.
   **After Q-tenrun-01** (`questions-log.md` round 10): run the seven further sessions of C004-TS-205 first, then those of
   C004-TS-503, both in this task, under steps 1 and 3. When the script no longer says `start` before C004-TS-503 has its
   seven sessions, stop, record the sessions run, set this task `blocked` and report to the conductor, who takes the result
   to P-01. A check that can no longer reach 9 of 10 stops early (rule 4) and its result also goes to P-01.
   **After Q-ts503-01** (`questions-log.md` round 11: C004-TS-503 stopped at 8 of 10 at most; both failures were sessions
   that reached the cap on a path with an interview of P-01 on CR-1 and an alignment, before the re-review): fix the case as
   the Targets row of Q-ts503-01 says, run its grader tests and the full check, and commit. The 14 sessions run so far stay
   in the table; the failed check is recorded as such. Then run C004-TS-503 three times on the fixed case, one session per
   call, under steps 1 and 3 (3 × 0.50 USD fits the 1.866 USD left). 3 of 3: the case meets its floor. Fewer: stop by
   rule 4, set this task `blocked` and report to the conductor, who takes the result to P-01 as a proposed waiver.
4. Commit the result files and the evidence.
5. Make the demo run of C004-M-07 and record it.

## Verification

- `node evals/harness/run.mjs evals/chg004/<TS-222 case file> --tier dev --runs <n> --auth subscription --label c004-t039 --task C004-T-039`
- `node evals/harness/task-spend.mjs --label c004-t039 --task C004-T-039 --limit 5 --next-cap 0.50` after the last call
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-039/`

## Done when

- [ ] C004-TS-222 passed 3 of 3, or its result went to P-01 by rule 4
- [ ] Every case of C004-M-07 has 3 of 3 or 9 of 10 recorded, or P-01's recorded answer
- [ ] Every session stands in the table with `caps.usd` 0.50 and the task sum is at most 5 USD
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-039/`
