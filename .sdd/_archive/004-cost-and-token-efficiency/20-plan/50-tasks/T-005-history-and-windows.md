---
id: C004-T-005
title: "Gate history, state of a change at a time, and phase windows"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: done
depends_on: [C004-T-003]
implements: [C004-REQ-109, C004-REQ-111, C004-REQ-107]
satisfies_ac: [C004-AC-109.1, C004-AC-111.1, C004-AC-107.1]
verified_by: [C004-TS-120, C004-TS-121, C004-TS-122, C004-TS-160, C004-TS-127, C004-TS-153, C004-TS-164, C004-TS-166]
components: [C004-COMP-006]
risk_refs: []
estimate: L
report: { commit: 4954ba1, completed_at: 2026-12-10, notes: "One git log call per command; all 17 approvals of CHG-005 to CHG-007 get their commit time; an ideate prompt after the first approval of 00-ideation opens no first-pass window; npm run check green" }
---

# C004-T-005 — Gate history, state of a change at a time, and phase windows

## Intent

Build the stages that turn a change's record entries, or its timed Gate log rows when it has none, into phase windows, and
that give the state of a change at a time: `history.ts` times the gate events of a change (gate commits by one `git log` call,
Revise and Stop events from the facts of main sessions, in the order of the Gate log, all or nothing), reads the creation time
of each change, and gives `stateAt()`, the state of a change at a time t (C004-IF-003 §4 item 3); `windows.ts` derives the
windows with their revision kind, the active one and the suspended ones at any time (C004-IF-003 §5.1, §5.2, §7, §9).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/history.ts` › gate event times | C004-ADR-003 `history.ts` row; executable lookup for git (C004-CON-10); WARN-CLI-004 reason when a row gets no time |
| add | `src/usage/history.ts` › creation time of a change | C004-IF-003 §4 item 3: the earlier of the committer time of the earliest commit that adds a `change.md` to the change's folder (`.sdd/NNN-*/` or `.sdd/_archive/NNN-*/`) and the folder's birth time (a time of 0 counts as none); neither time: created before every t; `registry.json` is not read |
| add | `src/usage/history.ts` › `stateAt()` | pure; C004-IF-003 §4 item 3: the Gate log rows of a change placed by their Date and, on the day of t, by their §9 times (a row of that day without a time at the earlier of the next timed row and the end of the day), to whether each phase is approved at t and whether the change is active at t (created at or before t, no Stop at or before t, folder in `.sdd/` or a Gate log row after t) |
| add | `src/usage/windows.ts` › windows of a change, active and suspended windows at a time | pure; C004-ADR-003 `windows.ts` row |
| add | `tests/unit/usage/history.test.ts`, `tests/unit/usage/state-at.test.ts`, `tests/unit/usage/windows.test.ts` | tables from the Given steps of C004-TS-120 to C004-TS-122, C004-TS-160, C004-TS-127, C004-TS-153 and C004-TS-164; the `stateAt()` table from rows 1 to 3 of C004-TS-166 |

## Preconditions

- C004-T-003 done (record store).

## Step outline (no production code)

1. Read with one `git log` call per command, through the executable lookup, the subjects, committer times and added paths of
   the commits under `.sdd/`: the gate commits by the message form of C001-REQ-816, and the commits that add a `change.md`.
2. Time Revise and Stop rows from main-session revise prompts and `sdd` shell calls (`gate record … --decision revise`,
   `change revise`, `change stop`) naming the change, checked against the order of the Gate log; a row without a time, or a
   time out of order, gives no time for the whole change and the reason for WARN-CLI-004.
3. Take the creation time of each change from step 1 and from the birth time of its folder; a change with neither time
   counts as created before every t (C004-IF-003 §4 item 3).
4. Write `stateAt()` from the Gate log rows, the §9 times of the rows dated the day of t and the creation time. Its table holds
   rows 1 to 3 of C004-TS-166 as the state of changes 001 to 004 at 09:30: row 1 gives change 003 active (created 09:22, folder
   time only) with `00-ideation` not approved and change 002 with `00-ideation` approved; row 2 adds change 001, active with
   `00-ideation` not approved; row 3 adds change 004, created at 10:00 and so not active at 09:30. Add one case each for a
   change with neither time, an archived change after its last Gate log row, a Stop at or before t, and a Revise of an earlier
   phase after an approval.
5. Derive windows: a Revise opens one and closes an open one of its phase, an approval or Stop closes one, a window of an
   earlier phase suspends a later one, which resumes at the re-approval of the earlier phase (glossary delta, Phase window;
   C004-TS-160). Kinds from the Revise rows, `revision` for rows written before this change.
6. Test each rule with its table; one fixture repository with gate commits, a commit that adds a `change.md` and a folder
   that no commit holds serves the history tests.
7. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/usage`

## Done when

- [ ] The window tables of C004-TS-120 to C004-TS-122 and C004-TS-160 pass
- [ ] The history tables of C004-TS-127, C004-TS-153 and C004-TS-164 pass, all or nothing
- [ ] The `stateAt()` table passes rows 1 to 3 of C004-TS-166 and the four added cases; row 3 fails when the creation time is
      left out, and row 1 does not depend on any window of change 003
- [ ] `git log` runs at most once per command, for the gate commits and the commits that add a `change.md` together, and only
      through the executable lookup
