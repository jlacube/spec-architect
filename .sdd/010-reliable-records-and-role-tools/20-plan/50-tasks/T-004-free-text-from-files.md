---
id: C010-T-004
title: "Free text from a file for every option that takes it"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-02
status: todo
depends_on: [C010-T-002, C010-T-003]
implements: [C010-REQ-401, C010-REQ-402, C010-REQ-403, C010-NFR-301]
satisfies_ac: [C010-AC-401.1, C010-AC-401.2, C010-AC-402.1, C010-AC-403.1]
verified_by: [C010-TS-401, C010-TS-402, C010-TS-403, C010-TS-404, C010-TS-407, C010-TS-408, C010-TS-410, C010-TS-411]
components: [C010-COMP-001, C010-COMP-002, C010-COMP-011]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-003, C010-RISK-014]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-004 — Free text from a file for every option that takes it

## Intent

Build C010-IF-009: the table of free-text options as data, the reader of a text file, the `-file` form for every option that exists today, and the folder `.sdd/_texts/`.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/cli/text-options.ts` | the rows of C010-IF-009 §4 as data without an import, because the bash guard reads them too |
| add | `src/cli/text-input.ts` | the reader of §2, in its order |
| modify | `src/cli/run.ts` › `execute()` | takes the `-file` form before the required and the checked options are judged |
| modify | `src/cli/commands.ts` › `ROWS` | the `-file` options and `--title-file`, made from the table |
| modify | `src/workspace/layout.ts` › `ROOT_DIRS`, `src/workspace/init.ts` | the folder and its `.gitignore` (§3) |
| modify | `src/cli/errors.ts` › `CATALOGUE` | ERR-CLI-034 |
| modify | `src/tracking/`, `src/workspace/change-md.ts` | a text in a one-line record stands as a JSON string (§2, "Place in a record") |
| add | `tests/unit/cli/text-input.test.ts`, `tests/integration/chg010/` | the reader by table; the scenarios above |

## Preconditions

- C010-T-002 and C010-T-003 done; no open defect on C010-AS-04.

## Step outline (no production code)

1. Write the table and the test that compares it with C010-IF-009 §4 both ways. Rows of commands that do not exist yet stand in its pending list, each with its task.
2. Write the reader with unit tests for every row of C010-TS-407 and C010-TS-402, and for the files that C010-T-002 found.
3. Connect it in `execute()`: every file is read once, before the first write. `--help` shows both forms.
4. Write C010-TS-403 over the table. It covers what exists now and grows with each verb; C010-T-024 checks that it is complete.
5. Write C010-TS-404 with the three shells, started by the test. Build and commit.

## Verification

- `node scripts/test.mjs unit/cli chg010 integration/cli unit/workspace cap01 faults`
- `npm run check`

## Done when

- [ ] The scenarios above pass, C010-TS-403 for every option that exists
- [ ] The text survives in every record form, a lite `plan.md` included
- [ ] The CLI never writes, moves or deletes a text file
- [ ] `text-options.ts` has no import
