---
id: C007-T-003
title: "LINT-DEMO-001 for lite plans, with the repaired lite fixtures"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-02
status: done
depends_on: [C007-T-002]
implements: [C007-REQ-104, C007-REQ-123]
satisfies_ac: [C007-AC-104.1, C007-AC-123.1]
verified_by: [C007-TS-109, C007-TS-147, C007-TS-148, C007-TS-161]
components: [C007-COMP-06, C007-COMP-09]
risk_refs: [C007-RISK-001, C007-RISK-002, C007-RISK-003, C007-RISK-012]
estimate: M
report: { commit: 5019e7c, completed_at: 2026-11-25, notes: "Rule for lite plans: 29 Examples rows pass, C005-TS-171 passes without a waiver. npm run check 10 of 10 steps on the tree of the commit, the test step on its rerun after timing test C002-TS-701 row 2 (201 ms, limit 200 ms); bundle of one more build equal. Eval fixtures: TS-132 0 and TS-815 0 LINT-DEMO-001 in unscoped lint. Outside the targets: fxGate() in evals/harness/fixtures.mjs lists its task in the hand-off, because its approval was refused with LINT-HAND-002 already at 7bae733" }
---

# C007-T-003 — LINT-DEMO-001 for lite plans, with the repaired lite fixtures

## Intent

Let the same reader and rule serve the lite profile: the checkpoint table in the section Strategy of `plan.md`, one finding per plan
without a complete row. The test and the two eval fixtures that approve or hold such a plan get their row in the same commit.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/lint/demo-table.ts` | the lines of the Strategy section of a lite plan (C007-IF-01 §2.4 rule 1) |
| modify | `src/lint/rules/demo-001.ts` | the lite subject, line and details (§8) |
| add | `tests/integration/chg007/lite-plan.ts` | the lite plan fixture with named edits |
| add | `tests/integration/chg007/C007-TS-109.test.ts`, `C007-TS-147.test.ts`, `C007-TS-148.test.ts`, `C007-TS-161.test.ts` | one test per Examples row (29 rows) |
| modify | `tests/unit/lint/demo-table.test.ts` | supporting tests of the Strategy section |
| modify | `tests/integration/chg005/lite-fixture.ts` › `litePlan()` | one complete checkpoint row |
| modify | `evals/harness/fixtures.mjs` › `FX_GATE_PLAN` | one complete checkpoint row for the variant `ready-to-archive` |
| modify | `evals/cap08/revise.mjs` › `revised()` | one complete checkpoint row in the lite plan that it writes |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt bundle |

## Preconditions

- C007-T-002 done.

## Step outline (no production code)

1. Write the lite plan fixture and the four test files; run them: every row that expects a finding fails.
2. Take the Strategy section by the headings of the workspace parse, the one that the upgrade uses: the level-2 heading whose text is
   exactly `Strategy`, to the line before the next heading of level 1 or 2. Further demo tables of the section are read together.
3. Add the lite branch of the rule: one finding per plan, at the header of the first demo table, else at the Strategy heading, else at
   line 1; no IDs; the four details in the order of §8. No `plan.md`, no finding.
4. Give the three fixtures their row under `### Checkpoints`. Each names a task and a scenario that the fixture defines. No waiver, rule
   filter or other plan status.
5. Run the users of `lite-fixture.ts` (`chg005`, `chg006`) and the lite plans of `cap06`; those that filter by code stay green
   (`../30-impact/regression-set.md` §3.2).
6. Build the two eval fixtures without a session and lint their workspaces with the rebuilt bundle; the `ready-to-archive` build meets no
   refused `gate approve`. Record both outputs in the report note in one line.
7. Build, commit with the bundle.

## Verification

- `npm test -- chg007`
- `npm test -- chg005`
- `npm test -- chg006`
- `npm test -- cap06`
- `npm run check`
- `git status --porcelain plugins/architect/scripts` prints nothing after the commit and one more `npm run build`

## Done when

- [ ] The four scenarios pass, one case per Examples row
- [ ] `C005-TS-171` passes with one complete row in its plan and no waiver, filter or other status
- [ ] Both eval fixtures build, and an unscoped lint of their workspaces gives no `LINT-DEMO-001` finding
- [ ] The bundle is rebuilt and committed
- [ ] Progress reported
