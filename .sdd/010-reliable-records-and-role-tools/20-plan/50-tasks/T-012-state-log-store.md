---
id: C010-T-012
title: "State log: entries, chain, log check and the one writer"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-04
status: todo
depends_on: [C010-T-008]
implements: [C010-REQ-111, C010-REQ-112]
satisfies_ac: [C010-AC-111.1, C010-AC-112.1]
verified_by: [C010-TS-136, C010-TS-138, C010-TS-139, C010-TS-140]
components: [C010-COMP-003]
risk_refs: [C010-RISK-001, C010-RISK-016]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-012 — State log: entries, chain, log check and the one writer

## Intent

Build the store of C010-ADR-002 on the files, the chain, the check and the order of C010-IF-003 §1 to §4. It is a module with tests; no command calls it yet.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/records/entry.ts` | the check of an entry by hand against C010-IF-002 |
| add | `src/records/log.ts` | lines as bytes, chain, steps L1 to L4 with the place of a failure |
| add | `src/records/store.ts` › `withStateLog()`, `readStateLog()` | C010-ADR-002 items 1 to 5 |
| modify | `src/io/` (the place of `SDD_TEST_FAULT`) | the value `state-log-hold=<path>` |
| modify | `src/cli/errors.ts` | ERR-CLI-028, ERR-CLI-029, WARN-CLI-005 |
| add | `tests/unit/records/` | one table of valid and invalid lines for `entry.ts` and `ajv`; the edits of C010-TS-136 and C010-TS-138 as tables; two writers at once |

## Preconditions

- C010-T-008 done; the base check of C010-T-001 found the gate event steps as C010-ADR-002 takes them.

## Step outline (no production code)

1. Write the tests. The table of lines runs through the schema with `ajv` and through `entry.ts`, and both give the same answer.
2. Build `entry.ts` and `log.ts`, then the store: lock, read, check, work, log, head, page, release. The page is a function that C010-T-013 fills.
3. Test the readers against a writer that a fault holds between its two writes, and the lock against `EPERM`, `EACCES` and `EBUSY`.
4. Test 50 pairs of processes that add at the same time; the CLI form of C010-TS-139 follows in C010-T-015.
5. A call of `withStateLog()` inside `work` throws at once. Add the debug events of the architecture, §6. Build and commit.

## Verification

- `node scripts/test.mjs unit/records faults`
- `npm run check`

## Done when

- [ ] Each edit of C010-TS-136 gives its place, each state of C010-TS-138 passes the check
- [ ] No pair of writers loses an entry that was reported as written
- [ ] `ajv` is not in the bundle, and no other module writes the files of the log
