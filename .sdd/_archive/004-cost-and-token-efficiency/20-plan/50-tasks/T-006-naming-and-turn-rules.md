---
id: C004-T-006
title: "Naming rule and turn rule, each behind one function with its own scenario table"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: done
depends_on: [C004-T-004, C004-T-005]
implements: [C004-REQ-107, C004-REQ-108]
satisfies_ac: [C004-AC-107.1, C004-AC-108.1]
verified_by: [C004-TS-117, C004-TS-156, C004-TS-161, C004-TS-162, C004-TS-163, C004-TS-165, C004-TS-166, C004-TS-167, C004-TS-118, C004-TS-119]
components: [C004-COMP-006]
risk_refs: []
estimate: L
report: { commit: 2cd1fb2, completed_at: 2026-12-10, notes: "Naming rule only in namedChange(), turn rule only in changeOfTurn(), each with its own scenario table; npm run check green" }
---

# C004-T-006 — Naming rule and turn rule, each behind one function with its own scenario table

## Intent

Implement the two rules that decide which change a turn belongs to: the naming rule of C004-IF-003 §4 in `naming.ts` and the
turn rule of §5.3 in `changeOfTurn()` of `assign.ts`, plus the rule that every request of a dispatch belongs to the turn that
started it (C004-REQ-108). Each rule sits behind one function with its own scenario table, so that a later revision replaces
a function and its table (C004-ADR-003, Consequences).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/naming.ts` › the change a prompt names | pure; C004-IF-003 §4 items 1 to 4 as corrected by CR-15 and CR-16: number or full ID; more than one change names none; a bare phase command names the single change that qualifies at the prompt's time by the table of item 2, from the state at that time of §4 item 3 (Gate logs, gate commits, creation time) that `stateAt()` of C004-T-005 gives; `/architect:revise` the single active change; none when zero or several qualify; `/architect:new` names a change only by number |
| add | `src/usage/assign.ts` › `changeOfTurn()`, dispatch-to-turn | pure; §5.3 and §5.4: the named change where a window of it is open at the prompt's time or the turn opens one by its prompt or its own revise call, else the previous turn's change; from the turn's own revise call on, the change of that call |
| add | `tests/unit/usage/naming.test.ts`, `tests/unit/usage/turns.test.ts` | one table per function from the Given steps of the scenarios in `verified_by` |

## Preconditions

- C004-T-004 (prompt facts with command word and named change) and C004-T-005 (windows, and `stateAt()` with timed rows and
  creation times) done.

## Step outline (no production code)

1. Write `naming.ts` from C004-REQ-107 and C004-IF-003 §4; the state at the prompt's time of §4 items 2 and 3 (Gate logs, gate
   commits, creation time) comes from `stateAt()` of C004-T-005, not from the windows. Do not build the session pass that gives a `/architect:new` prompt the
   change of the next `/architect:ideate` prompt: it was CR-15's rejected option (C004-REQ-107 rationale; C004-TS-163,
   C004-TS-165).
2. Write `changeOfTurn()` with the conditions of §5.3; a window opened by another session during the turn does not count
   (C004-TS-162); a revise call of the turn moves the turn from that call on (C004-TS-161, C004-TS-167).
3. Assign each dispatch to the turn in which it started, also when it ends after the next prompt (C004-TS-118) and for
   parallel dispatches (C004-TS-119).
4. Build the naming table (each Examples row of C004-TS-117 and C004-TS-166 a case) and the turn table; keep them in separate
   files so that each rule's table is replaced with its function.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/usage`

## Done when

- [ ] The naming rule lives only in `naming.ts` and the turn rule only in `changeOfTurn()`, each with its own table
- [ ] Every Examples row of C004-TS-117 and C004-TS-166 is a case of the naming table
- [ ] The cases of C004-TS-156, C004-TS-161 to C004-TS-163, C004-TS-165 and C004-TS-167 pass in the turn table
- [ ] The dispatch cases of C004-TS-118 and C004-TS-119 pass
