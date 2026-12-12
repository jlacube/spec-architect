---
id: C004-T-016
title: "Gate summary: correction check and impact of stale phases"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-04
status: done
depends_on: [C004-T-015]
implements: [C004-REQ-303, C004-REQ-311, C004-REQ-309]
satisfies_ac: [C004-AC-303.1, C004-AC-311.1, C004-AC-309.1]
verified_by: [C004-TS-303, C004-TS-304, C004-TS-305, C004-TS-306, C004-TS-330, C004-TS-320, C004-TS-313, C004-TS-314, C004-TS-331]
components: [C004-COMP-002, C004-COMP-003]
risk_refs: []
estimate: M
report: { commit: 197c9f8, completed_at: 2026-12-12, notes: "correction check in every phase summary while a correction is open, impact lines for stale phases with linked IDs both ways; 9 scenario tests pass; gate show read-only and its existing lines unchanged (TS-801, TS-814, C005-TS-146); npm run check green" }
---

# C004-T-016 — Gate summary: correction check and impact of stale phases

## Intent

Add to `sdd gate show` the correction check while a correction is open, in the summary of every phase of the change
(C004-REQ-303), and the impact lines with the linked IDs as `Downstream` for a stale phase as for one in revision
(C004-REQ-311; C004-IF-005 §1). Pin by CLI tests the re-approval order that one correction gate relies on (C004-REQ-309).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/gate.ts` › `gateSummary()`, `revisionImpact()` | lines after `Proposed waivers`, under their conditions; open correction read from the last Revise row of an in-revision phase |
| modify | `src/gate/revise.ts` › `impactLines()` | linked IDs both ways from `linkedIds()` |
| add | `tests/integration/chg004/` | test files of C004-TS-303 to C004-TS-306, C004-TS-330, C004-TS-320, C004-TS-313, C004-TS-314 and C004-TS-331 |

## Preconditions

- C004-T-015 done (sequenced for `src/gate/gate.ts`); C004-T-012 provides `changedIds()` and `linkedIds()`.

## Step outline (no production code)

1. Compute the correction check from `changedIds()` against each phase's last approval: `pass`, or each added and removed ID;
   no check after the switch (C004-TS-306, C004-TS-332).
2. Print the impact lines for `stale` as for `in-revision`, none for `approved` (`TS-814` of CHG-001 unchanged).
3. Write the scenario tests; C004-TS-313, C004-TS-314 and C004-TS-331 run `gate approve` in phase order on a correction and
   check the refusal of the later phase first.
4. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- cap08`, `npm test -- chg005`

## Done when

- [ ] The scenario tests in `verified_by` pass, each Examples row a case
- [ ] `gate show` stays read-only (`C005-TS-146`) and its existing lines are unchanged (`TS-801` of CHG-001)
