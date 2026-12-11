---
id: C010-T-006
title: "Defects with a role, evidence and a cause"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-02
status: todo
depends_on: [C010-T-005]
implements: [C010-REQ-302, C010-REQ-304, C010-REQ-305, C010-REQ-310]
satisfies_ac: [C010-AC-302.1, C010-AC-304.1, C010-AC-305.1, C010-AC-310.1]
verified_by: [C010-TS-305, C010-TS-306, C010-TS-307, C010-TS-311, C010-TS-312, C010-TS-313, C010-TS-314, C010-TS-315, C010-TS-329]
components: [C010-COMP-001, C010-COMP-010, C010-COMP-011]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-003, C010-RISK-015]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-006 — Defects with a role, evidence and a cause

## Intent

Build C010-IF-008 §3 and C010-IF-007: `defect add` requires the role, and the new verb `defect update` adds evidence and a cause to an open defect, in `change.md` and in the registry.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/tracking/defect.ts` | evidence with its number, cause with its state; every other defect stays byte for byte |
| modify | `src/workspace/status.ts` › `DEFECT_FIELDS` | the keys of C010-IF-007 |
| modify | `src/cli/commands.ts`, `src/cli/errors.ts`, `src/cli/writing-commands.ts` | `--by` required, verb `defect update`, ERR-CLI-033, its writing row |
| modify | `tests/integration/cap01/TS-101.test.ts` to `TS-105.test.ts` | read `registry-defect.schema.json` of CHG-010 beside the archived schema |
| modify | `tests/integration/chg005/C005-TS-150.test.ts`, `C005-TS-114.test.ts` and each test that adds a defect without a role | `--by` in the call |
| add | `tests/integration/chg010/` | the scenarios above |
| modify | `tests/integration/faults.test.ts` | the writes of `defect update` (C010-TC-269) |

## Preconditions

- C010-T-005 done.

## Step outline (no production code)

1. Write the scenario tests and change the old ones named above; find further callers over `tests/` and `evals/` by the words `"defect", "add"` as well as `defect add`.
2. Change the engine, then the registry projection, then the rows. The writing row joins the list of C010-T-003 for its corpus cases.
3. A defect recorded before CHG-010 stays valid without the new keys.
4. Build and commit.

## Verification

- `node scripts/test.mjs chg010 cap09 chg005 cap01/TS-10 integration/cli guards/writing-commands`
- `npm run check`

## Done when

- [ ] The scenarios above pass
- [ ] `registry.json` holds the same record as `change.md`, and the schema tests pass with both schemas
- [ ] No defect gets the git user as reporter
