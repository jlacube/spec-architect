---
id: "C022-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-022"
phase: 10-spec
status: draft
---
# CHG-022 — Questions log (10-spec)

## Round 1 — 2027-01-01

Asked after the entry check of the phase, before any specialist ran. The first three settle the deferred questions of `../00-ideation/ideation.md`
§11.

### Q-dailytime-01 — How long may the new daily check take at most on P-01's laptop, with nothing else running?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5, by the conductor, without an analysis file
- **Why it matters:** It is the target of G-2. Measured: 16 and 14 minutes for its steps, against 43 and 40 for the full check
  (`measurements.md` §1).
- **Options:**
  1. 20 minutes (Recommended) — Leaves room for the tests added since the measurement and for the 16 percent difference between runs, and is still
     less than half of the full check.
  2. 25 minutes — Rarely needs attention as the test suite grows, but would hide a slowdown of several minutes.
  3. 15 minutes — One of the two measured runs would already have missed it, so this change would also have to speed up slow test files, which is
     outside its approved scope.
- **Rejected:** A share of the full check — a slower suite would raise its own limit; No limit — G-2 asks for a figure.
- **Sources:** `measurements.md` §1, §5; ideation §4.1 G-2
- **Answer:** 20 minutes (Recommended)
- **Extracted instructions:** none

### Q-fullcheck-01 — When must the full check run, besides before a change is archived and before a release?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4, by the conductor, without an analysis file
- **Why it matters:** The daily check does not measure coverage, so the answer decides how late a drop is seen (ideation §9).
- **Options:**
  1. End of each milestone (Recommended) — Finds a drop in coverage after a few tasks at most, for one run of about 45 minutes per milestone.
  2. Only archive and release — Saves the most time, but a coverage problem can stay hidden until the end of a change.
  3. Every source task too — Keeps today's rule and its safety, but the daily check would then save time only between commits.
- **Rejected:** Once a day — tied to the calendar and not to the work, so a day with one small task costs as much as a day with five.
- **Sources:** ideation §5 (open plans), §9, §11
- **Answer:** End of each milestone (Recommended)
- **Extracted instructions:** none

### Q-runs-01 — How many runs without a failure, under load, count as "not reproduced" and prove a fix?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4, by the conductor, without an analysis file
- **Why it matters:** G-4 needs the number for each of its endings. No failure rate is on record (`../00-ideation/evidence/baseline-survey.md` §5).
- **Options:**
  1. 100 runs per test (Recommended) — Would very probably show a failure that occurs in 3 percent of runs or more; only the affected test runs,
     unattended and with a progress line.
  2. 30 runs per test — The quickest, but a failure that occurs in fewer than about 10 percent of runs could be missed.
  3. 300 runs per test — Would very probably show a failure at 1 percent or more, but occupies the laptop three times as long as 100 runs.
- **Rejected:** Run until it fails, without an upper number — it may never end.
- **Sources:** survey §5; ideation §4.1 G-4, §11
- **Answer:** 100 runs per test (Recommended)
- **Extracted instructions:** none

### Q-progress-01 — Shall this change also add a regular progress line to the checks, and stop and report a test file that hangs?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4, by the conductor, without an analysis file
- **Why it matters:** P-01 asked on 2027-01-01 for long runs that always show progress, after a check had hung for hours. The approved ideation
  covers the report of the times (G-1), but neither of these two.
- **Options:**
  1. Add it here (Recommended) — Changes the same script that will report the times anyway and would have exposed the check that hung for hours;
     costs one short extra approval and may bring us close to the limit of 10 requirements.
  2. Separate small change — Keeps this change as approved, but the same script is then changed and tested once more later.
  3. Keep it as an idea — Nothing is built now; the implementer goes on posting progress by hand, and a hanging test is noticed only by a person.
- **Rejected:** Add it to CHG-023 — it is implemented later, and its subject is processes and folders.
- **Sources:** P-01's message of 2027-01-01; `scripts/test.mjs` and `scripts/check.mjs`
- **Answer:** Add it here (Recommended)
- **Extracted instructions:** none beyond the answer; it needs a revision of `00-ideation`, approved by P-01 at G1

## Round 2 — 2027-01-01

Asked after the first critique (`90-critic-report.md`, CR-1).

### Q-load-01 — How shall the 100 runs of the speed test `C001-TS-705` be done?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4, by the conductor, without an analysis file
- **Why it matters:** Q-runs-01 spoke of a processor kept busy on purpose, for both tests. Under that load this test would fail because of the load
  itself: 900 to 1,200 ms are on record under load, 285 ms without (`scripts/test.mjs:221`), at a limit of 800 ms.
- **Options:**
  1. Without artificial load (Recommended) — Matches how the test really runs, alone after all others; runs under load are still made, but only to
     help find the cause.
  2. Keep the artificial load — Keeps your first answer, but the result is known in advance: it fails because of our own load, and the real cause
     stays unknown.
  3. Both, judged separately — Gives the fullest picture, but takes about twice as long and needs a rule for when the two results differ.
- **Rejected:** A lighter load — every choice of its size would decide the result again.
- **Sources:** critic report CR-1; changes Q-runs-01 for this test only; the number of runs stays
- **Answer:** Without artificial load (Recommended)
- **Extracted instructions:** none

## Remarks of P-01 outside a round

- 2027-01-01, on the full check of C021-T-003 that stood still while the laptop was in standby: "ok for the 3 hours. probably for next runs, we
  would need to make sure we always try to have progress output"
