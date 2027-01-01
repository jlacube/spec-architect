---
id: "C022-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-022"
phase: 20-plan
status: draft
---
# CHG-022 — Questions log (20-plan)

## Round 1 — 2027-01-01

Basis: in the full check of CHG-021 on 2027-01-01, 18:20 to 19:16, the step `tests` took 19 min 36 s (1,176 s, each time read up to 2 s late), with
the tests of CHG-021 in it and other light work on the laptop. Estimate from it: a daily check of about 20 min 50 s, a slow run of about 24 min 30 s.

### Q-limit-01 — The 20 minutes of the daily check will probably be missed. What shall apply?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** the plan stopped the work above 1,130 s for the step `tests` until P-01 had decided; the time above is higher.
- **Options:**
  1. Go on, decide at the end (Recommended) — 20 minutes stays the goal, work stops only if the test step takes more than 23 minutes, and P-01 judges the real times and the slowest files at the end; CHG-023 should then make the tests faster.
  2. Raise the limit to 25 min — honest from the start, but the approved specification needs a small revision and a new gate G2 before this plan can be approved.
  3. Keep the stop rule — nothing changes: the work very probably stops right at its first step and waits for P-01.
- **Rejected:** speed up slow tests within this change first — it belongs to CHG-023, whose constraints on tests P-01 has set.
- **Sources:** CR-10; Trial 1 of C022-ADR-002; C022-NFR-001; C022-RISK-006
- **Answer:** Go on, decide at the end (Recommended)
- **Extracted instructions:** none
- **After the answer:** the next full check, in a clean checkout from 19:19 to 20:10, took 17 min 0 s for the step `tests`. From it a daily check
  takes about 18 min 10 s with the tests of this change. P-01 was told before gate G3.

### Q-start-01 — When may the implementation of CHG-022 start?
- **Blocking:** no · **Material:** no
- **Why it matters:** the hand-off left the moment to P-01; Trials 1 and 7 need the laptop for themselves.
- **Options:**
  1. After CHG-021 is archived (Recommended) — the release checks and the publication of 0.2.1 then don't compete with the first measurements for the laptop or for P-01's time.
  2. After its last code task — starts earlier, but every trial and every full check has to be fitted around the release work.
- **Sources:** CR-10; C022-RISK-011
- **Answer:** After CHG-021 is archived (Recommended)
- **Extracted instructions:** none
