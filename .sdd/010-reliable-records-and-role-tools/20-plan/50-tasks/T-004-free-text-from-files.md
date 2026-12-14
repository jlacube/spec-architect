---
id: C010-T-004
title: "Free text from a file for every option that takes it"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-02
status: todo
depends_on: [C010-T-002, C010-T-003]
implements: [C010-REQ-117, C010-REQ-401, C010-REQ-402, C010-REQ-403, C010-NFR-301]
satisfies_ac: [C010-AC-117.1, C010-AC-401.1, C010-AC-401.2, C010-AC-402.1, C010-AC-403.1]
verified_by: [C010-TS-401, C010-TS-402, C010-TS-403, C010-TS-404, C010-TS-407, C010-TS-408, C010-TS-410, C010-TS-411, C010-TS-614]
components: [C010-COMP-001, C010-COMP-002, C010-COMP-011]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-003, C010-RISK-009, C010-RISK-014]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-004 — Free text from a file for every option that takes it

## Intent

Build C010-IF-009: the table of free-text options as data with its column "Mark", the reader of a text file, the `-file` form for every option
that exists today, and the folder `.sdd/_texts/`. The text check of CHG-020 (C020-IF-005) then reads the rows that the table marks, in the text
that either form gives, in the place of the refusals that C010-IF-009 §4, "Text check", sets.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/cli/text-options.ts` | the rows of C010-IF-009 §4 with the column "Mark" as data without an import, because the bash guard and the text check read them too |
| add | `src/cli/text-input.ts` | the reader of §2, in its order |
| modify | `src/cli/run.ts` › `execute()` | takes the `-file` form before the required options and the text check are judged |
| modify | `src/cli/commands.ts` › `ROWS`, `checkOptions()` | the `-file` options and `--title-file`, made from the table; the text check that CHG-020 put into `checkOptions()` reads the rows marked `yes`, each value of a repeated option, in place of its own list of the four commands' options (C010-CON-10) |
| modify | `src/workspace/layout.ts` › `ROOT_DIRS`, `src/workspace/init.ts` | the folder and its `.gitignore` (§3) |
| modify | `src/cli/errors.ts` › `CATALOGUE` | ERR-CLI-034 |
| modify | `src/tracking/`, `src/workspace/change-md.ts` | a text in a one-line record stands as a JSON string (§2, "Place in a record") |
| add | `tests/unit/cli/text-input.test.ts`, `tests/integration/chg010/` | the reader by table; the scenarios above |
| modify | `tests/integration/chg020/C020-TS-126.test.ts` | rows 3 and 4 only, a row of `40-work-breakdown.md`, "Tests that fail by design": `text.txt` stands in `.sdd/_texts/` of the CLI fixture, beside the `.gitignore` of C010-IF-009 §3, both written before the snapshot, in place of a temporary folder outside the workspace, which C010-IF-009 §2 refuses with ERR-CLI-034 before the text check. The rows still expect exit 2, ERR-CLI-037 with the marker in its first line and an unchanged fixture; the header comment says where the file lies |

## Preconditions

- C010-T-002 and C010-T-003 done; no open defect on C010-AS-04.
- The text check of CHG-020 is committed in `checkOptions()` (C020-COMP-009), with its tests of C020-TS-122 to C020-TS-126.

## Step outline (no production code)

1. Write the table and the test that compares it with C010-IF-009 §4 both ways, the column "Mark" included. Rows of commands or options that do
   not exist yet stand in its pending list, each with its task (C010-T-015, C010-T-016, C010-T-021 for the marked ones).
2. Write the reader with unit tests for every row of C010-TS-407 and C010-TS-402, and for the files that C010-T-002 found.
3. Connect it in `execute()`: every file is read once, before the first write. The order is that of C010-IF-009 §4, "Order": usage errors of the
   parser, the text files of the call (ERR-CLI-034), the required options, the text check (ERR-CLI-037), then the command; a refused call reads no
   file of the workspace but its text files. `--help` shows both forms.
4. Let the text check read the marked rows of the table. The four commands of CHG-020 keep their refusals; their texts given by file are now read
   too, so rows 3 and 4 of C020-TS-126 run from this commit on (its test reads the state from the option table). In the same commit their
   `text.txt` moves below `.sdd/_texts/` of the fixture (Targets), so that the text check, not the place of the file, refuses it. Write C010-TS-614: the note of
   `task set` is no marked row and is recorded with a mark in both forms.
5. Write C010-TS-403 over the table. It covers what exists now and grows with each verb; C010-T-024 checks that it is complete.
6. Write C010-TS-404 with the three shells, started by the test. Build and commit.

## Verification

- `node scripts/test.mjs unit/cli chg010 chg020 integration/cli unit/workspace cap01 faults`
- `npm run check`

## Done when

- [ ] The scenarios above pass, C010-TS-403 for every option that exists
- [ ] The tests of C020-TS-122 to C020-TS-126 pass, edited only in the rows of `40-work-breakdown.md`, "Tests that fail by design": rows 3 and 4 of
  C020-TS-126 run with the file form, their `text.txt` below `.sdd/_texts/`, and still end with ERR-CLI-037
- [ ] The text check reads no list of its own: only the column "Mark" of `text-options.ts`
- [ ] The text survives in every record form, a lite `plan.md` included
- [ ] The CLI never writes, moves or deletes a text file
- [ ] `text-options.ts` has no import
