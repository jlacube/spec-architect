---
id: C004-T-011
title: "`sdd check`"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-03
status: done
depends_on: [C004-T-010]
implements: [C004-REQ-210]
satisfies_ac: [C004-AC-210.1]
verified_by: [C004-TS-215, C004-TS-216, C004-TS-217, C004-TS-218, C004-TS-219]
components: [C004-COMP-001, C004-COMP-005]
risk_refs: []
estimate: S
report: { commit: ff571ec, completed_at: 2026-12-10, notes: "four steps in order, each after findings too, exit 1 on a lint or trace error; a phase marked stale earlier is listed again; five scenario tests and four further cases; four replay reports regenerated, no decision changed, OpenCode permissions 156 known differences (BG-459 added); full check green" }
---

# C004-T-011 — `sdd check`

## Intent

Add the check command: lint, trace write, stale check and status write, in that order, each step even after findings, with
one output of counts, error lines, coverage and stale phases (C004-REQ-210; C004-IF-001 `check`). The conductor and the auditor
use it in place of the four commands (C004-T-025).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/cli/check.ts` | the handler over the existing engines; `SDD_DEBUG` event `check.step`; exit 1 on an error finding of lint or trace |
| modify | `src/cli/commands.ts` › `ROWS` | row `check`; removed from `PENDING_COMMANDS` |
| modify | `src/cli/writing-commands.ts` › `WRITING_COMMANDS`, `tests/guards/bash-corpus.json` | writing row and its three corpus cases; removed from the pending rows |
| add | `tests/integration/chg004/` | test files of C004-TS-215 to C004-TS-219 |
| modify | `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts` | `check` in their command lists |

## Preconditions

- C004-T-010 done.

## Step outline (no production code)

1. Call the four engines in order; an internal error stops at that step with ERR-CLI-016 naming it.
2. Print the output of C004-IF-001 §Output for `check`.
3. Add the rows and the corpus cases; write the five scenario tests.
4. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- guards`, `npm test -- chg006`
- `node plugins/architect/scripts/sdd.mjs check 004`

## Done when

- [ ] C004-TS-215 to C004-TS-219 pass
- [ ] The bash guard allows `sdd check <NNN>` without `--cwd` and denies it with a foreign `--cwd` (corpus)
