---
id: C021-T-005
title: "Overlap check, its warning at the archive and the archive command text"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-04
status: done
depends_on: [C021-T-003]
implements: [C021-REQ-201, C021-REQ-202]
satisfies_ac: [C021-AC-201.1, C021-AC-202.1]
verified_by: [C021-TS-201, C021-TS-202, C021-TS-203, C021-TS-204, C021-TS-205, C021-TS-206, C021-TS-207, C021-TC-059, C021-TC-079]
components: [C021-COMP-001, C021-COMP-004, C021-COMP-006]
risk_refs: [C021-RISK-001, C021-RISK-002, C021-RISK-003, C021-RISK-004, C021-RISK-009]
estimate: M
report: { commit: 8a4ab974, completed_at: 2027-01-01, notes: "overlap module for both sides; sdd archive prints WARN-CLI-007 per overlap before operations and ERR-CLI-009; archive.md step 2; TS-201..207 and TC-079 pass; full check green" }
---

# C021-T-005 — Overlap check, its warning at the archive and the archive command text

## Intent

Archiving a change can remove or replace a living requirement that another active change still cites. This task adds the one overlap rule as
a module of its own (C021-CON-08), has `sdd archive` print one WARN-CLI-007 per overlap, and has the archive command show them to P-01 before
the confirmation. The archive itself does the same as before. Contract: C021-IF-002 §1; C021 `errors.md` §1; C021-IF-001, row `archive` and
"Text of the archive command".

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/workspace/overlap.ts` | read-only function for both sides, archive and gate, that returns ordered records; it imports from `src/model/` only and words no line |
| modify | `src/cli/errors.ts` › `CATALOGUE` | WARN-CLI-007, word for word as in C021 `errors.md` §1 |
| modify | `src/cli/commands.ts` › `archiveCmd()` | calls the check after `resolveChange()` and before `planArchive()`, and prints the warnings |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt |
| modify | `plugins/architect/commands/archive.md` | lines 13 and 14 only, with the text that C021-IF-001 gives |
| modify | `tests/integration/cli/frontend.test.ts` › `ERRORS_MD` | adds `10-spec/50-interfaces/errors.md` of CHG-021 |
| add | `tests/integration/chg021/overlap-fixture.ts` | the overlap fixture and the control fixture of C021-CAP-02 |
| add | `tests/integration/chg021/` | `C021-TS-201.test.ts` to `C021-TS-207.test.ts`, and `C021-TC-079.test.ts` |

## Preconditions

- C021-T-003 done: the bundle and `src/cli/commands.ts` hold the earlier fixes.

## Step outline (no production code)

1. Write the fixture and C021-TS-201.
2. Write the module. For each other folder directly under `.sdd/` it reads `status` in `change.md` first and builds the requirements only of
   an active change, one change at a time; it does not load the whole workspace. A folder whose status cannot be read is no other change.
3. Archive side: the own change is `active`, or `archived` with its folder still directly under `.sdd/`, which is an interrupted archive
   (C021-TS-207). Any other status gives no overlap (C021-IF-002 §1): for a stopped change, and for `--dry-run` on a change under `_archive/`,
   `sdd archive` prints ERR-CLI-014 and no warning before it. Gate side: an own change that is not active gives no overlap (C021-TS-130, tested
   in C021-T-006). Order: living requirement, other change, its citing requirement, the one here.
4. Add the code to the catalogue and, in the same commit, the file to `ERRORS_MD`. `sdd-cli-delta.md` is not needed in the command list,
   since no command is added.
5. Print the warnings before the operations, also when the archive is then refused with ERR-CLI-009 (C021-TS-205).
6. Change step 2 of `archive.md`. The file keeps its 18 lines, and line 15 stays the `AskUserQuestion` line. Then
   `npm run generate -- --target copilot --target opencode`.
7. Write the other tests, with C021-TC-079 for step 3: a stopped change, and a dry run on a change under `_archive/`. Rebuild, check, commit.

## Verification

- `npm run typecheck`
- `npm test -- chg021`
- `npm test -- integration/cli cap01/wiring cap01/constructs cap09 cap04/TS-41 cap06/structure-checks chg005/C005-TS-147 chg018`: green, with the edit of `ERRORS_MD` only
- `npm run check`: exit 0

## Done when

- [ ] C021-TS-201 to C021-TS-207 pass, each Examples row a case of its own
- [ ] `sdd archive` on a stopped change, and with `--dry-run` on a change under `_archive/`, prints ERR-CLI-014 and no WARN-CLI-007 (C021-TC-079)
- [ ] The module imports nothing from the archive planner or the lint engine and writes no file
- [ ] Both generated packages carry the new step 2 (C021-TS-206)
