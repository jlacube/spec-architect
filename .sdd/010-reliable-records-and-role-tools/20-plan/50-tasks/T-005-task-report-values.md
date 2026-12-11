---
id: C010-T-005
title: "`sdd task set` replaces single values and keeps the failing run"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-02
status: todo
depends_on: [C010-T-004]
implements: [C010-REQ-301, C010-REQ-303, C010-REQ-309]
satisfies_ac: [C010-AC-301.1, C010-AC-303.1, C010-AC-309.1]
verified_by: [C010-TS-301, C010-TS-302, C010-TS-303, C010-TS-304, C010-TS-308, C010-TS-309, C010-TS-310, C010-TS-328, C010-TS-331]
components: [C010-COMP-001, C010-COMP-007, C010-COMP-010]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-007]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-005 — `sdd task set` replaces single values and keeps the failing run

## Intent

Build C010-IF-008 §1 and §2 for full and lite plans: a call without a status, the blocked reason and the failing run in fields of their own, and both fields outside the approval hash.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/tracking/task.ts` › `setTask()`, `TaskSetOptions`, `setLiteField()` | optional status; `blocked_reason` and `failing_run`; lite values by §1 |
| modify | `src/cli/commands.ts` › `ROWS`, `taskSet()` | `--status` optional, `--failing-run`; the output line of C010-IF-001 |
| modify | `src/gate/hash.ts` | the two lite fields join the report fields of step 2a (C010-IF-005 §1) |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-004 done.

## Step outline (no production code)

1. Write the scenario tests. Rows 1 and 3 of C010-TS-308 need a plan approved under rule 2; C010-T-010 adds them.
2. Change the engine: a call without a status touches only the report, every other byte of the file stays.
3. Leaving `blocked` removes the reason and keeps the note (`40-domain/state-machines.md` §4).
4. Check that the golden hash of rule 1 is unchanged, then build and commit.

## Verification

- `node scripts/test.mjs chg010 cap09 chg005 cap08/TS-806`
- `npm run check`

## Done when

- [ ] The scenarios above pass, C010-TS-308 with rows 2 and 4
- [ ] `TS-806` and `C005-TS-169` pass unedited
- [ ] A report written before CHG-010 is read and changed without an error
