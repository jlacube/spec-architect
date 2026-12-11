---
id: C004-T-013
title: "Input packs: `sdd pack`"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-03
status: done
depends_on: [C004-T-012]
implements: [C004-REQ-405, C004-REQ-406, C004-REQ-404]
satisfies_ac: [C004-AC-405.1, C004-AC-406.1, C004-AC-404.1]
verified_by: [C004-TS-415, C004-TS-416, C004-TS-417, C004-TS-418, C004-TS-419, C004-TS-420, C004-TS-421, C004-TS-413]
components: [C004-COMP-001, C004-COMP-003]
risk_refs: []
estimate: M
report: { commit: 7fd9cee, completed_at: 2026-12-12, notes: "sdd pack writes packs/<label>.md with sections 1 to 4 and packs/.gitignore; TS-413 and TS-415 to TS-421 pass; no hash, lint finding or trace node from a pack; writing mirror has no pending row; corpus BG-791 to BG-793; demo C004-T-013 as expected; npm run check green" }
---

# C004-T-013 — Input packs: `sdd pack`

## Intent

Add the pack writer and its verb: one generated input pack per dispatch with the text, file and line of every added or
modified ID and of every ID linked to them, the removed IDs, the `--ids` of the dispatch and the open findings of the phase's
critic report (C004-REQ-405; C004-IF-004 §4). Packs are generated files outside every hash, stale check, lint and trace
(C004-REQ-406).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/gate/pack.ts` | sections 1 to 4 of C004-IF-004 §4 from `changedIds()`, `linkedIds()`, `src/gate/critic-parse.ts` and the node ranges; atomic write; `packs/.gitignore` with the first pack; `SDD_DEBUG` event `pack.write` with bytes and ID counts |
| modify | `src/cli/commands.ts` › `ROWS` | row `pack`; removed from `PENDING_COMMANDS` |
| modify | `src/cli/writing-commands.ts`, `tests/guards/bash-corpus.json` | writing row `pack` with three corpus cases; the pending rows are now empty |
| add | `tests/integration/chg004/` | test files of C004-TS-415 to C004-TS-421; the pack rows of C004-TS-413 |
| modify | `tests/integration/faults.test.ts` | `pack` and `review-baseline` in `COMMANDS` and their files in `STATE` |

## Preconditions

- C004-T-012 done.

## Step outline (no production code)

1. Build the four sections; IDs in the pack stay in backticks and the file has `generated: true`, so the model reads no
   definition from it (C004-IF-004 §4).
2. Check that the phase hash, the stale check, the lint and the trace ignore `packs/` (C004-TS-418 to C004-TS-421).
3. Add the verb with the label rule and default name of C004-IF-001; ERR-CLI-003 for an unknown `--ids` entry or label.
4. Write the scenario tests and extend the fault test.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- chg004`, `npm test -- guards`, `npm test -- faults`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected
  result and record the output in `docs/demos/004-cost-and-token-efficiency/C004-T-013/`

## Done when

- [ ] C004-TS-413 and C004-TS-415 to C004-TS-421 pass
- [ ] A pack changes no approval hash and adds no lint finding and no trace node
- [ ] The writing-commands mirror has no pending row
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/004-cost-and-token-efficiency/C004-T-013/`
