---
id: C004-T-012
title: "Change-set engine: changed and linked IDs, review baselines and `sdd changes`"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-03
status: done
depends_on: [C004-T-011]
implements: [C004-REQ-402, C004-REQ-403, C004-REQ-404]
satisfies_ac: [C004-AC-402.1, C004-AC-403.1, C004-AC-404.1]
verified_by: [C004-TS-405, C004-TS-406, C004-TS-407, C004-TS-408, C004-TS-409, C004-TS-410, C004-TS-411, C004-TS-412, C004-TS-413, C004-TS-414]
components: [C004-COMP-001, C004-COMP-003, C004-COMP-008]
risk_refs: []
estimate: L
report: { commit: efa261e, completed_at: 2026-12-11, notes: "changes and review-baseline with ERR-CLI-023; TS-405 to TS-412, TS-414 and rows 1-3 of TS-413 pass per the D-001 revision; approval hashes unchanged; corpus BG-788 to BG-790; replays 0 differing (Copilot hooks, sdd MCP server), native rules 339 incl. BG-790 like BG-459; npm run check green" }
---

# C004-T-012 — Change-set engine: changed and linked IDs, review baselines and `sdd changes`

## Intent

Generalise the impact function into the change-set engine of C004-ADR-004: the workspace model gets a text entry point and
the block range on each node, the engine compares a phase with its last approval, its review baseline or a commit, and follows
text edges both ways for linked IDs. Add `sdd review-baseline` and the read-only `sdd changes`, and ERR-CLI-023 for a missing
baseline.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/model/graph.ts` › `parseFile()`, `parseText()`, `GraphNode.endLine` | C004-ADR-004 items 1 and 2; `parseArtifact()` and `buildChangeGraph()` keep signatures and results |
| modify | `src/gate/revise.ts` › `changedIds()`, `linkedIds()`, `baselineAt()`; `impact()` and `impactLines()` as callers | C004-ADR-004 items 3 and 4; files of a commit parsed in `listMarkdown()` order |
| add | `src/gate/review-baseline.ts` | stores per-ID hashes of a phase in `<change>/review-baseline.json` (C004-IF-004 §1) |
| modify | `src/cli/commands.ts` › `ROWS` | rows `changes` and `review-baseline`; `--since` values starting with `-` refused before git (C004-CON-10); removed from `PENDING_COMMANDS` |
| modify | `src/cli/errors.ts` › `CATALOGUE` | ERR-CLI-023; removed from `PENDING_CODES` |
| modify | `src/cli/writing-commands.ts`, `tests/guards/bash-corpus.json` | writing row `review-baseline` with three corpus cases |
| add | `tests/unit/gate/revise.test.ts`, `tests/unit/model/graph-text.test.ts` | direct tests of `changedIds()`, `linkedIds()`, `baselineAt()` (no direct test exists, E-138); one packed-range case per definition form |
| add | `tests/integration/chg004/` | test files of C004-TS-405 to C004-TS-412 and C004-TS-414; the test file of C004-TS-413 with its rows 1 to 3 (`changes`) |
| modify | `tests/integration/chg006/C006-TS-112.test.ts`, `C006-TS-113.test.ts`, `tests/integration/chg005/C005-TS-146.test.ts` | the new verbs in their lists |

## Preconditions

- C004-T-011 done.

## Step outline (no production code)

1. Split `parseFile()` into the file read and `parseText()`; add `endLine`; the model tests and this repository's approval
   hashes (`src/gate/hash.ts:2-3`) must stay equal.
2. Build `baselineAt()` with `git rev-parse --verify`, `git ls-tree` and one `git show` per Markdown file, through the
   executable lookup, parsing in `listMarkdown()` order (C004-ADR-004, Trap).
3. Build `changedIds()` for the three baselines and `linkedIds()` over `text` edges both ways; keep `gate show`'s impact lines
   for a phase in revision (`TS-814` of CHG-001 unchanged).
4. Add `sdd review-baseline` and `sdd changes` with their output of C004-IF-001 and C004-IF-004 §2 and §3; ERR-CLI-023 names
   the missing baseline.
5. Write the unit tests and the ten scenario tests; C004-TS-413 gets its rows 1 to 3 here, and C004-T-013 adds rows 4 to 6.
6. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/gate`, `npm test -- unit/model`, `npm test -- chg004`, `npm test -- cap08`, `npm test -- guards`
- `node plugins/architect/scripts/sdd.mjs hash 004 10-spec` equals the hash in `approvals.json` before and after the refactor

## Done when

- [ ] C004-TS-405 to C004-TS-412 and C004-TS-414 pass, and rows 1 to 3 of C004-TS-413 (the `changes` rows; its `pack` rows
      pass in C004-T-013)
- [ ] Approval hashes of this repository are unchanged by the model refactor
- [ ] `changes` writes nothing; `review-baseline` writes only `review-baseline.json`
- [ ] No `--since` value reaches git as an option
