---
id: C004-T-003
title: "Usage setting, transcript folder, usage record and `sdd usage` with reading off"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: done
depends_on: [C004-T-001]
implements: [C004-REQ-101, C004-REQ-102]
satisfies_ac: [C004-AC-101.1, C004-AC-102.1]
verified_by: [C004-TS-101, C004-TS-102, C004-TS-103, C004-TS-104]
components: [C004-COMP-001, C004-COMP-006, C004-COMP-009, C004-COMP-015]
risk_refs: []
estimate: M
report: { commit: 7b55213, completed_at: 2026-12-10, notes: "Usage setting, transcript folder, usage record and sdd usage with reading off; npm run check green; the four 0.0.1 replay reports regenerated for the three new corpus cases, with P-01's approval" }
---

# C004-T-003 — Usage setting, transcript folder, usage record and `sdd usage` with reading off

## Intent

Lay the edges of the usage engine: the setting reader that every usage path calls first, the transcript folder resolver,
the record store of `.sdd/usage.jsonl`, the template row, and the `sdd usage` verb in its reading-off form. With these, the
CLI provably opens no transcript unless the constitution says `yes` (C004-REQ-102). This first CLI task also points the
mirror tests at the CHG-004 contracts.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/setting.ts` › reading of the `## Usage` row | C004-IF-003 §1; a missing constitution or section reads as off |
| add | `src/usage/record.ts` › read and append | C004-IF-002; lines that do not parse are skipped and counted; append by atomic rewrite with the new line last (C004-INV-02) |
| add | `src/usage/index.ts` › `usageReport()` (reading-off path) | prints the change's entries and `open window: not measured (usage reading off)` |
| modify | `src/io/paths.ts` › `transcriptFolder()` | C004-ADR-002 item 1; called only after the setting reads `yes` (C004-CON-07, C004-CON-08) |
| modify | `src/workspace/layout.ts` › `ROOT_FILES` | adds `usage.jsonl` (C004-IF-004 §5) |
| modify | `src/cli/commands.ts` › `ROWS` | row `usage` with `sampleArgs` that run with reading off |
| modify | `src/cli/writing-commands.ts` › `WRITING_COMMANDS` | row `usage` (C004-IF-006; C004-CON-05) |
| modify | `tests/guards/bash-corpus.json` | three cases for `usage` (E-169) |
| modify | `tests/integration/cli/frontend.test.ts` › `ERRORS_MD`, `PENDING_COMMANDS`, `PENDING_CODES` | read the CHG-004 `errors.md` and `sdd-cli-delta.md`; pending: `check`, `changes`, `pack`, `review-baseline`, `estimate`, `--count`, `--kind`, ERR-CLI-023, WARN-CLI-002 to WARN-CLI-004 |
| modify | `tests/guards/writing-commands.test.ts` › `specRows` | read the CHG-004 table of `hooks-contract-delta.md`; pending rows `check`, `pack`, `review-baseline` |
| modify | `plugins/architect/templates/constitution/constitution.md` | section `## Usage` after Version control with the row `Read session usage` set to `no` and its comment (C004-REQ-101) |
| modify | `plugins/architect/commands/init.md` | names the new section in the list of drafted sections (E-156) |
| add | `tests/integration/chg004/` | test files of C004-TS-101 to C004-TS-104 and a transcript-folder fixture helper set through `CLAUDE_CONFIG_DIR` |
| modify | `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts`, `tests/integration/chg005/C005-TS-146.test.ts` | `usage` in their command lists (`30-impact/regression-set.md` §5) |

## Preconditions

- C004-T-001 done.

## Step outline (no production code)

1. Write the setting reader by C004-IF-003 §1: only the first level-2 heading that starts with `Usage`, only its Setting |
   Value table, comments and other tables ignored.
2. Add `transcriptFolder()` as C004-ADR-002 item 1 states, with a unit test per platform branch and for a relative
   `CLAUDE_CONFIG_DIR`.
3. Write the record store with a unit test for skipped lines, the atomic append and byte-identical earlier lines.
4. Add the `usage` row, its writing row and corpus cases, and the reading-off report through the shared change resolver
   (`resolveChange`, E-166).
5. Point both mirror tests at the CHG-004 contracts with the pending lists of the Targets table.
6. Add the template section and its comment with the eight terms of C004-TS-101; name it in `commands/init.md`.
7. Write the four scenario tests; C004-TS-102 runs every Examples row and asserts by a file-access log that nothing below the
   transcript folder is opened (the gate rows pass today and stay as regression for C004-T-015).
8. Build and commit the bundle with the source.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- guards`, `npm test -- integration/cli`, `npm test -- chg006`, `npm test -- chg005`
- `npm run build`, then `git status --porcelain plugins/architect/scripts` after the commit prints nothing

## Done when

- [ ] C004-TS-101 to C004-TS-104 pass, each Examples row a case
- [ ] No transcript path is resolved while the setting is off (asserted in C004-TS-102 to C004-TS-104)
- [ ] The mirror tests read the CHG-004 contracts with the pending lists named above
- [ ] `sdd template show constitution/constitution.md` shows the new section (`tests/integration/cli/template.test.ts`)
