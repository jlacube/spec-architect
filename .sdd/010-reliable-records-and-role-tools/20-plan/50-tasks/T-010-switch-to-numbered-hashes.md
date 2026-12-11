---
id: C010-T-010
title: "Switch S1: approvals and comparisons by the numbered rule"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-03
status: todo
depends_on: [C010-T-009]
implements: [C010-REQ-201, C010-REQ-202, C010-REQ-203, C010-REQ-204, C010-REQ-218]
satisfies_ac: [C010-AC-201.1, C010-AC-202.1, C010-AC-203.1, C010-AC-204.1, C010-AC-218.1]
verified_by: [C010-TS-201, C010-TS-202, C010-TS-203, C010-TS-204, C010-TS-205, C010-TS-206, C010-TS-207, C010-TS-208, C010-TS-209, C010-TS-210, C010-TS-211, C010-TS-212, C010-TS-213, C010-TS-214, C010-TS-256, C010-TS-308]
components: [C010-COMP-001, C010-COMP-007, C010-COMP-008]
risk_refs: [C010-RISK-001, C010-RISK-002, C010-RISK-004, C010-RISK-007, C010-RISK-010, C010-RISK-015, C010-RISK-028]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-010 — Switch S1: approvals and comparisons by the numbered rule

## Intent

Store rule 2 with every new approval and review baseline, and send every comparison with a stored hash through `hash-rules.ts`, in one commit (C010-ADR-004, S1).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/gate/hash.ts` › `recordApproval()` | `rule` and `file_hashes` (C010-IF-005 §4); the records of other phases stay byte for byte |
| modify | `src/gate/review-baseline.ts`, `src/gate/revise.ts`, `src/gate/pack.ts` | rule with the baseline; comparison by the rule of the record; rule 2 on both sides for `--since <commit>` |
| modify | `src/gate/stale.ts`, `src/cli/check.ts`, `src/gate/gate.ts` › `gateSummary()`, `src/cli/commands.ts` › `hashCmd()`, `staleCmd()` | the other comparison sites; links not protected; an unknown number ends the command before its first write |
| modify | `src/archive/` | its stale precondition, where it compares itself |
| modify | `tests/integration/cap08/TS-805.test.ts`, `TS-816.test.ts`, `tests/integration/chg006/plan-approval.ts` | the stored hash is one of rule 2 |
| add | `tests/integration/chg010/` | the scenarios above; rows 1 and 3 of C010-TS-308 |

## Preconditions

- C010-T-009 done.

## Step outline (no production code)

1. Write the scenario tests on the approved and the unnumbered fixture and on the copies of CHG-004 and CHG-008. Two rows need a registered review: C010-T-014 adds the one of C010-TS-202,
   C010-T-017 the settled fixture of C010-TS-206.
2. Find every comparison with `git grep` over `phaseHash`, `idHashes`, `approved_hash` and `ids` of `approvals.json`; the known sites stand in `30-impact/blast-radius.md` §4 item 3.
3. Switch them all, change the three tests, and remove the old calls.
4. `sdd check` looks at the numbers of the change before it writes the trace.
5. Build and commit.

## Verification

- `node scripts/test.mjs chg010 cap08 chg004 chg005 chg006 integration/gate unit/gate cap10`
- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-010/`

## Done when

- [ ] The scenarios above pass
- [ ] No module but `hash-rules.ts` decides which rule holds
- [ ] `TS-806` and `C005-TS-169` pass unedited, and the six phases of C010-TS-209 stay approved
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
