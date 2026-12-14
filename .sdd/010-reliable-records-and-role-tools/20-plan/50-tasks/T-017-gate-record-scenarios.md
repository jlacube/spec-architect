---
id: C010-T-017
title: "Gate scenarios on waivers, texts, ways back and recording after G3"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-05
status: todo
depends_on: [C010-T-010, C010-T-011, C010-T-016]
implements: [C010-REQ-107, C010-REQ-108, C010-REQ-111, C010-REQ-205, C010-REQ-206, C010-REQ-213, C010-REQ-214, C010-REQ-401]
satisfies_ac: [C010-AC-108.2, C010-AC-205.1, C010-AC-206.1, C010-AC-213.1, C010-AC-214.1, C010-AC-401.2]
verified_by: [C010-TS-128, C010-TS-162, C010-TS-164, C010-TS-165, C010-TS-206, C010-TS-217, C010-TS-218, C010-TS-219, C010-TS-243, C010-TS-244, C010-TS-245, C010-TS-246, C010-TS-264, C010-TS-265, C010-TS-269, C010-TS-405, C010-TS-406, C010-TS-409, C010-TS-617]
components: [C010-COMP-003, C010-COMP-006]
risk_refs: [C010-RISK-004, C010-RISK-016]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-017 — Gate scenarios on waivers, texts, ways back and recording after G3

## Intent

Write the scenario tests of the gate that S2 does not change by design, and correct what they find. They need S1, S2 and the lint by phase together, which is why they stand after all three.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/chg010/` | the scenarios above, each Examples row a case; the gate fixture without its open git edits, which C010-T-024 adds |
| modify | `src/gate/`, `src/records/`, `src/workspace/change-md.ts` | only where a scenario fails |

## Preconditions

- C010-T-010, C010-T-011 and C010-T-016 done.

## Step outline (no production code)

1. Waivers by rule, ID and path, markers and secrets beside the phase folders: C010-TS-206, C010-TS-217 to C010-TS-219, C010-TS-264, C010-TS-265.
2. Both texts in row and entry: C010-TS-243 to C010-TS-246, C010-TS-269, C010-TS-405, C010-TS-406, C010-TS-409, and C010-TS-617, the record of a
   revision that P-01 confirmed through the question tool on a scheduling host: his answer as `--note` with its question as `--source`, and
   as `--reason` the conductor's own wording of the reason that its question showed, never the text of the request, which stays in the
   logged question that `--source` names (C010-REQ-214, Rationale; C010-IF-009 §4, "One meaning per name").
3. Ways back of C010-IF-003 §6, typed as the messages give them: C010-TS-164, C010-TS-165. The first rests on fact 1 of C010-T-001.
4. Recording while three phases are approved, on the unnumbered fixture: C010-TS-162.
5. The full test change from its creation to G3 by script: C010-TS-128.
6. Build when `src/` changed, and commit.

## Verification

- `node scripts/test.mjs chg010 cap08 integration/gate`
- `npm run check`

## Done when

- [ ] The scenarios above pass, each row a case
- [ ] Every correction of `src/` has a failing case before it, named in the note of the report
