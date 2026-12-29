---
id: C004-T-053
title: "CLI scenario tests of the assignment rule through gate events"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-04
status: done
depends_on: [C004-T-015]
implements: [C004-REQ-105, C004-REQ-107, C004-REQ-108, C004-REQ-109, C004-REQ-110]
satisfies_ac: [C004-AC-105.1, C004-AC-107.1, C004-AC-108.1, C004-AC-109.1, C004-AC-110.1]
verified_by: [C004-TS-109, C004-TS-110, C004-TS-111, C004-TS-112, C004-TS-150, C004-TS-117, C004-TS-156, C004-TS-161, C004-TS-162, C004-TS-163, C004-TS-165, C004-TS-166, C004-TS-167, C004-TS-118, C004-TS-119, C004-TS-120, C004-TS-121, C004-TS-122, C004-TS-160, C004-TS-123, C004-TS-124, C004-TS-125]
components: [C004-COMP-002, C004-COMP-006]
risk_refs: []
estimate: L
report: { commit: 0302f4e, completed_at: 2026-12-12, notes: "22 scenarios as CLI tests (39 cases) pass; no stage needed a fix; naming and turn rules unchanged; added a tests-only SDD_TEST_NOW clock for gate commands (out of targets, small); coverage 96.47 % lines, 84.97 % branches; npm run check green" }
---

# C004-T-053 — CLI scenario tests of the assignment rule through gate events

## Intent

Turn the assignment and measure scenarios of C004-CAP-01, tested so far as stage tables (C004-T-005 to C004-T-007), into CLI
tests that run the gate command each scenario names on the fixture of C004-T-015, so that C004-DOD-001 holds for them as
written. No production code is expected; a failing scenario is a defect of the stage it reaches.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/chg004/` | one test file per scenario in `verified_by`, each Examples row a case, on `tests/integration/chg004/fixtures.ts` |
| modify | `tests/integration/chg004/fixtures.ts` | builders for turns, dispatches, revise calls and gate times as the scenarios phrase them |

## Preconditions

- C004-T-015 done.

## Step outline (no production code)

1. Add builders for the transcript shapes of the scenarios (turn prompts, dispatches started in a turn, revise shell calls,
   question intervals) to the fixture helper.
2. Write one test file per scenario; each runs the gate command of its When step and reads the appended entry.
3. A scenario that fails although its stage table passes points at a gap between table and CLI: fix the stage in its module
   with a new table row, or open a defect when the scenario cannot pass as stated.
4. Commit with the rebuilt bundle when a stage changed.

## Verification

- `npm test -- chg004`
- `npm run check` coverage step stays at or above 85 % lines and 75 % branches (`scripts/check/coverage.mjs`)

## Done when

- [ ] Every scenario in `verified_by` has a CLI test named by its TS ID and passes, each Examples row a case
- [ ] The naming and turn rules are still only in `naming.ts` and `changeOfTurn()`
