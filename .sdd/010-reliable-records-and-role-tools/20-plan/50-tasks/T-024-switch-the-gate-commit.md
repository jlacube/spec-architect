---
id: C010-T-024
title: "Switch S3: the gate commit holds what was approved"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-06
status: todo
depends_on: [C010-T-018, C010-T-023]
implements: [C010-REQ-403, C010-REQ-407, C010-REQ-408, C010-REQ-410, C010-REQ-411, C010-NFR-202]
satisfies_ac: [C010-AC-403.1, C010-AC-407.1, C010-AC-408.1, C010-AC-410.1, C010-AC-411.1]
verified_by: [C010-TS-230, C010-TS-403, C010-TS-412, C010-TS-432, C010-TS-437, C010-TS-438, C010-TS-439, C010-TS-440, C010-TS-441, C010-TS-445, C010-TS-446, C010-TS-447, C010-TS-448, C010-TS-450, C010-TS-451]
components: [C010-COMP-001, C010-COMP-006, C010-COMP-009]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-003, C010-RISK-004, C010-RISK-010, C010-RISK-015, C010-RISK-016, C010-RISK-018]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-024 — Switch S3: the gate commit holds what was approved

## Intent

Put `gate approve --commit` on the builder (C010-ADR-004, S3): the files of C010-IF-010 §5, the causes that stop it named before the approval, and the missing gate commit made later by `sdd commit`.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/commit.ts` › `commitPreconditions()`, `commitApproval()` | files, causes and the check of the same content over the new tree; the old `git add` way goes |
| modify | `src/gate/checks.ts`, `src/gate/gate.ts` | check 3 in `gate approve` and `gate show`, with the mark of a cause that stops only the commit |
| modify | `src/cli/commands.ts` › `gateApprove()`, `src/cli/errors.ts` | the lines `removed`, `left out`, `not committed`; the reasons of ERR-CLI-018 in §3 of `errors.md`, `git: <detail>` before and after the approval among them; WARN-CLI-006 of C010-T-023 for the gate commit too |
| modify | `tests/integration/cap08/TS-818.test.ts`, `TS-819.test.ts`, `tests/integration/cli/exec-lookup.test.ts` | a staged file of others refuses no more; the codes stay |
| add | `tests/integration/chg010/` | the scenarios above with the gate fixture |

## Preconditions

- C010-T-018 and C010-T-023 done.

## Step outline (no production code)

1. Write the scenario tests. C010-TS-441 runs every case with both commands and counts the three figures of C010-NFR-202.
2. Build the list of files, then the causes, then the check over the tree that `ls-tree` gives.
3. Switch, change the three old tests and remove the old calls in the same commit. The gate commit runs after the lock of the log is released.
4. The subject of a gate commit stays, and `src/usage/history.ts` still reads it.
5. Check that the pending lists of the mirror tests and of C010-TS-403 are empty, the corpus cases of C010-T-031 apart. Build and commit.

## Verification

- `node scripts/test.mjs chg010 cap08 integration/gate integration/cli chg004 unit/usage`
- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-024/`

## Done when

- [ ] The scenarios above pass; the three counts of C010-NFR-202 are 0
- [ ] A fresh checkout of every gate commit in the tests has no stale phase
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
