---
id: "C021-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Questions log (20-plan)

## Round 1 — 2026-12-30

### Q-relcheck-01 — Which checks shall 0.2.1 pass before you are asked to publish it?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C021-OA-003)
- **Why it matters:** It sets the spending limits and the release tasks of the plan, and what must be passed before each go-ahead (C021-DOD-010).
- **Options:**
  1. Required plus one Stop session (Recommended) — Adds the one existing Claude Code case whose behaviour 0.2.1 changes, stopping a change: about 0.31 USD and 3 minutes, capped at 0.50 USD.
  2. Required checks only — No Claude Code session; the changed Stop behaviour then rests on the automated tests alone.
  3. Everything 0.2.0 ran — Also repeats the regression, routing and injection suites: 78 sessions, about 15.93 USD and 2.5 hours, although the agent and skill texts do not change.
- **Rejected:** A shorter VS Code checklist by a new rule — needs a revision of the spec and its gate first, and saves little; Free checks only, with the Copilot evidence of 0.2.0 — breaks C002-REQ-618, C002-REQ-621 and C021-DEC-003
- **Sources:** C021-OA-003, C021-ADR-002, `docs/release-0.2.0-evidence.md`, `docs/chg004-evidence.md`
- **Answer:** Required plus one Stop session (Recommended)
- **Extracted instructions:** none

### Q-litechange-01 — Which lite change shall supply the lite values of the four measurements waived for CHG-004?
- **Blocking:** yes · **Material:** no
- **Why it matters:** It decides what is recorded. CHG-020 has 6 errors after a gate against a limit of 1, and its other three values cannot be measured.
- **Options:**
  1. Next lite change to start (Recommended) — All four values can be measured from start to finish; the record still names CHG-020 and its 6 errors, and the lite values stay open until then.
  2. CHG-020 — Follows the literal wording: its errors are recorded as a missed target now, and the other three values stay without a result.
- **Sources:** C021-ADR-003, `docs/nfr-results.md`
- **Answer:** Next lite change to start (Recommended)
- **Extracted instructions:** none

## Instruction of P-01 outside a round — 2026-12-30

- **Conductor's proposal in the conversation:** "Shall I add the CHG-013 entry to the 0.2.0 changelog as part of the 0.2.1 plan?" The 0.2.0 entry of
  `CHANGELOG.md` does not name CHG-013, although its commits are in the tag `v0.2.0`.
- **P-01's words, typed in the conversation:** "Yes"
- **Instruction:** the task of the release texts adds a short entry on CHG-013 to the 0.2.0 entry: the command filter was tightened. It gives no
  details of the hole. The spec does not change: C021-REQ-401 asks for three parts and excludes no further one.

## Round 2 — 2026-12-30

### Q-testrunner-01 — How shall 0.2.1 stay below the Windows limit on the length of the test command?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (critic report, CR-1)
- **Why it matters:** The 43 new test files make the command about 1,770 characters too long, so the full check could not run from the second
  task on. The file to change, `scripts/test.mjs`, is outside the scope list of ideation §5.
- **Options:**
  1. Run in batches (Recommended) — The script runs the test files in groups, as it already does when measuring coverage; this removes the limit for good, also for CHG-010, and adds one development script to the scope.
  2. Fewer test files — The new scenarios share about eight files; no script changes, but it gives up one file per scenario and leaves almost no room for later changes.
- **Rejected:** A shorter output folder for the built tests — the limit comes back with later changes; A shorter path of the repository — the test paths are relative already
- **Sources:** CR-1, `scripts/test.mjs:282`, C007-ADR-004, C007-T-021
- **Answer:** Run in batches (Recommended)
- **Extracted instructions:** none
