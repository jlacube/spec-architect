---
id: C004-T-010
title: "`sdd id next --count` and the `--block` fix"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-03
status: done
depends_on: [C004-T-008]
implements: [C004-REQ-401]
satisfies_ac: [C004-AC-401.1]
verified_by: [C004-TS-401, C004-TS-402, C004-TS-403, C004-TS-404]
components: [C004-COMP-001, C004-COMP-004]
risk_refs: []
estimate: M
report: { commit: 8a3f215, completed_at: 2026-12-10, notes: "nextId() allocates 1 to 100 IDs in one write; --block without a listed block takes CAP-nn = nn01 to nn99 for US, REQ and TS, counted per block under allocated as REQ CAP-nn, blocks stays empty; C004-TC-161 failed before the fix; full check green on the second run, the first failed on an MCP shell test that timed out under parallel load" }
---

# C004-T-010 — `sdd id next --count` and the `--block` fix

## Intent

Let `sdd id next` allocate a count of IDs in one read-modify-write, persisted before any is printed (C004-REQ-401; C004-IF-001
`id next`). Inside the same rework, make `--block <capability>` allocate inside the requested block, which the installed CLI
ignores (Q-idblock-01: the allocations `C004-TS-507` and `C004-TS-508` of 10-spec fell outside their block), with one
regression test.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/workspace/ledger.ts` › `nextId()` | count 1 to 100, the n lowest free numbers above the counter with tombstoned and defined numbers skipped; a block without room for all n refuses the whole batch; `--block` honoured; no lock (E-99) |
| modify | `src/cli/commands.ts` › `idNext`, `ROWS` | option `--count`, ERR-CLI-003 naming option and value for an invalid count; removed from `PENDING_COMMANDS` |
| modify | `tests/unit/workspace/ledger.test.ts` | batch cases beside the single-ID cases; the `--block` regression case |
| add | `tests/integration/chg004/` | test files of C004-TS-401 to C004-TS-404 |

## Preconditions

- C004-T-008 done (sequenced for `src/cli/commands.ts` and the mirror tests).

## Step outline (no production code)

1. Rework `nextId()` for a count in one write of `ids.json`, before printing; keep one ID without `--count`.
2. Find why `--block` is ignored (the 10-spec allocations `C004-TS-507` and `C004-TS-508` are the reproduction) and fix it in
   the same function; add the regression case that allocates in a block and asserts the block's range.
3. Refuse a batch that a block cannot hold with the message of C004-IF-001, allocating none.
4. Write the four scenario tests; keep `TS-114`, `TS-115`, `TS-118` of CHG-001 and `C005-TS-149` unchanged.
5. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/workspace`, `npm test -- chg004`, `npm test -- cap01`, `npm test -- chg005`, `npm test -- integration/cli`

## Done when

- [ ] C004-TS-401 to C004-TS-404 pass, each Examples row a case
- [ ] The `--block` regression test passes and failed before the fix
- [ ] `id next` without `--count` prints one ID as before
