---
id: C010-T-021
title: "`sdd gate constitution`"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-05
status: todo
depends_on: [C010-T-016]
implements: [C010-REQ-215, C010-REQ-401]
satisfies_ac: [C010-AC-215.1, C010-AC-401.1]
verified_by: [C010-TS-249, C010-TS-250, C010-TS-251, C010-TS-252, C010-TS-253, C010-TS-257, C010-TS-403]
components: [C010-COMP-001, C010-COMP-006]
risk_refs: [C010-RISK-002, C010-RISK-020]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-021 — `sdd gate constitution`

## Intent

Record the four decisions at G0 as C010-IF-006 §7 says, with P-01's words and, for an approval, the hash of the text.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/constitution.ts` | the row, the status, the hash of the text, and "the present text is the approved one", which the commit verb reads |
| modify | `src/cli/commands.ts`, `src/cli/writing-commands.ts` | the verb with its writing row |
| add | `tests/integration/chg010/` | the scenarios above |
| modify | `tests/integration/faults.test.ts` | the write of the constitution (C010-TC-269) |

## Preconditions

- C010-T-016 done.

## Step outline (no production code)

1. Write the scenario tests; add a constitution with more columns and one with a hand-typed row.
2. Build the module on the row parts of C010-T-016. Every line but the status and the new row stays byte for byte.
3. Add its options to C010-TS-403. With this task and C010-T-018 the pending list of that table is empty; `sdd commit` takes no free text.
4. Build and commit.

## Verification

- `node scripts/test.mjs chg010 integration/gate integration/cli guards/writing-commands`
- `npm run check`

## Done when

- [ ] The scenarios above pass; C010-TS-403 covers every option that exists
- [ ] A row without a hash approves no text
- [ ] No change becomes stale by a decision at G0
