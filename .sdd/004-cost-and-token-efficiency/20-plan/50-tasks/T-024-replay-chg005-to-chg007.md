---
id: C004-T-024
title: "Replay of the critic reports and fix rounds of CHG-005 to CHG-007"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-05
status: done
depends_on: [C004-T-022, C004-T-023]
implements: [C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-206, C004-REQ-209]
satisfies_ac: [C004-AC-201.1, C004-AC-202.1, C004-AC-203.1, C004-AC-204.1, C004-AC-206.1, C004-AC-209.1]
verified_by: [C004-TC-182]
components: [C004-COMP-003, C004-COMP-010, C004-COMP-012]
risk_refs: []
estimate: M
report: { commit: 64f02329, completed_at: 2026-12-19, notes: "Replay passed: 16 re-reviews (12 kept, 4 dropped), no lost blocker or major, every kept finding inside its scoped set; reviewer confirmed; demo as expected" }
---

# C004-T-024 — Replay of the critic reports and fix rounds of CHG-005 to CHG-007

## Intent

Produce the review record of C004-DOD-019: replay each re-review of CHG-005, CHG-006 and CHG-007 under the round budget and
the scoped re-review as committed by C004-T-019 and C004-T-023, and decide by the rule of C004-GOAL-01 whether any finding
would have been lost. With the pair of C004-T-022 it is the condition of C004-REQ-209. No paid session.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg004-evidence.md` | the replay record: reviewer, date, commit of the replayed rules, one row per re-review (`kept` or `dropped`, its blocker and major findings, for a kept one its scoped set), result `passed` or `failed` |

## Preconditions

- C004-T-023 done; the commit of the replayed rules is the one that completes it.
- C004-T-022 done: the demo of C004-M-05 that this task carries reads the pair's sessions and record.
- A reviewer who did not write the replayed rules, named by the conductor (P-01 or a reviewer process).

## Step outline (no production code)

1. List every critic report and fix round of the three archived changes from their `90-critic-report.md` files, questions logs
   and Gate logs, in order.
2. Apply the round budget to each re-review: kept or dropped (C004-REQ-201 to C004-REQ-204).
3. For each kept re-review take its scoped set as changed IDs plus linked IDs (Q-replayscope-01, `questions-log.md` round 7;
   D-003: the critiques ran on uncommitted trees, so no commit of a critique exists):
   - changed IDs: the IDs that the fix round before the re-review changed, as the edition notes and Status lines of the
     phase's critic report name them;
   - linked IDs: the IDs linked to them in the `trace.json` of the change at the gate commit that closes the phase;
   - record the source line of each changed ID; the reviewer checks each row.
4. Mark a dropped re-review that holds a blocker or major finding, and a finding of a kept re-review outside its scoped set.
   For a finding that lies outside the scoped set of step 3, or that the reviewer marks as doubtful, rebuild the phase at that
   critique in a scratch clone from the Write and Edit calls of the session transcripts, commit that state and the state
   before the fix round, and run `sdd changes <NNN> --since <commit> --phase <phase>` with the built CLI, the change folder at
   its active path; that output decides the row. A state that the transcripts cannot rebuild: the row stays as step 3 gives
   it, marked `not rebuilt`, and the reviewer decides it.
5. State `passed` when neither occurs, else `failed`; the reviewer checks the record and signs it with the date. On `failed`, set
   this task `done` with the result recorded and tell the conductor that C004-T-029 must not start.

## Verification

- Per kept re-review, the source lines of its changed IDs and the `trace.json` commit of its linked IDs, kept with the record
- `node plugins/architect/scripts/sdd.mjs changes <NNN> --since <commit> --phase <phase>` per rebuilt row of step 4, outputs kept with the record
- The record names the reviewer, the date and the commit, and states `passed` or `failed`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-024/`

## Done when

- [ ] Every re-review of CHG-005 to CHG-007 has its row
- [ ] The result follows the rule of C004-GOAL-01 and the reviewer has signed it
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-024/`
