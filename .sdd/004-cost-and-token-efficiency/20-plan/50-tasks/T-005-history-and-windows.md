---
id: C004-T-005
title: "Gate history and phase windows"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: todo
depends_on: [C004-T-003]
implements: [C004-REQ-109, C004-REQ-111]
satisfies_ac: [C004-AC-109.1, C004-AC-111.1]
verified_by: [C004-TS-120, C004-TS-121, C004-TS-122, C004-TS-160, C004-TS-127, C004-TS-153, C004-TS-164]
components: [C004-COMP-006]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C004-T-005 — Gate history and phase windows

## Intent

Build the two stages that turn a change's record entries, or its timed Gate log rows when it has none, into phase windows:
`history.ts` times the gate events of a change (gate commits by one `git log` call, Revise and Stop events from the facts of
main sessions, in the order of the Gate log, all or nothing), and `windows.ts` derives the windows with their revision kind,
the active one and the suspended ones at any time (C004-IF-003 §5.1, §5.2, §7, §9).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/history.ts` › gate event times | C004-ADR-003 `history.ts` row; executable lookup for git (C004-CON-10); WARN-CLI-004 reason when a row gets no time |
| add | `src/usage/windows.ts` › windows of a change, active and suspended windows at a time | pure; C004-ADR-003 `windows.ts` row |
| add | `tests/unit/usage/history.test.ts`, `tests/unit/usage/windows.test.ts` | tables from the Given steps of C004-TS-120 to C004-TS-122, C004-TS-160, C004-TS-127, C004-TS-153 and C004-TS-164 |

## Preconditions

- C004-T-003 done (record store).

## Step outline (no production code)

1. Read gate commit times with one `git log` call per command, by the message form of C001-REQ-816.
2. Time Revise and Stop rows from main-session revise prompts and `sdd` shell calls (`gate record … --decision revise`,
   `change revise`, `change stop`) naming the change, checked against the order of the Gate log; a row without a time, or a
   time out of order, gives no time for the whole change and the reason for WARN-CLI-004.
3. Derive windows: a Revise opens one and closes an open one of its phase, an approval or Stop closes one, a window of an
   earlier phase suspends a later one, which resumes at the re-approval of the earlier phase (glossary delta, Phase window;
   C004-TS-160). Kinds from the Revise rows, `revision` for rows written before this change.
4. Test each rule with its table; one fixture repository with gate commits serves the history tests.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/usage`

## Done when

- [ ] The window tables of C004-TS-120 to C004-TS-122 and C004-TS-160 pass
- [ ] The history tables of C004-TS-127, C004-TS-153 and C004-TS-164 pass, all or nothing
- [ ] `git log` runs at most once per command and only through the executable lookup
