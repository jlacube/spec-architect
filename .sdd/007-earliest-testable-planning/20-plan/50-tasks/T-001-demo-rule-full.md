---
id: C007-T-001
title: "LINT-DEMO-001 for full plans, with its fixtures and the rebuilt bundle"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-01
status: done
depends_on: [C007-T-021]
implements: [C007-REQ-122]
satisfies_ac: [C007-AC-122.1]
verified_by: [C007-TS-144]
components: [C007-COMP-06, C007-COMP-09]
risk_refs: [C007-RISK-001, C007-RISK-002, C007-RISK-003, C007-RISK-012, C007-RISK-015, C007-RISK-018, C007-RISK-021, C007-RISK-022, C007-RISK-024]
estimate: M
report: { commit: 0f5ce0c, completed_at: 2026-11-25, notes: "LINT-DEMO-001 full, reader, fixture pair; demo run as expected; both eval fixtures build, unscoped lint: TS-609 0 and C005-TS-120 0 LINT-DEMO-001; fault bench pass; npm run check: 9 steps PASS, coverage failed once on timing test C001-TS-705 under load and PASS on a rerun of the step on the same tree; bundle unchanged after one more build" }
---

# C007-T-001 — LINT-DEMO-001 for full plans, with its fixtures and the rebuilt bundle

## Intent

Build the thinnest path from a full plan to a finding of the built CLI: one reader, one rule, its fixture pair. The plans of the tests
and the eval fixtures that the rule then reports get their demo row in the same commit. The reader takes plain tables; comments,
fences and the rarer cell forms follow in C007-T-002, the lite profile in C007-T-003.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/lint/demo-table.ts` | reader of C007-ADR-001 items 1 to 3 for the full profile: tables, demo tables, rows, milestone of a row, kind, absent parts, complete row, listed reasons |
| add | `src/lint/rules/demo-001.ts` | rule of C007-IF-01 §8 for the full profile, scope `file`, phase `20-plan`, fix text of `errors.md` |
| modify | `src/lint/rules/index.ts` | one import, one entry |
| add | `tests/lint-fixtures/LINT-DEMO-001/bad`, `tests/lint-fixtures/LINT-DEMO-001/good` | one full change `004-x` each |
| add | `tests/unit/lint/demo-table.test.ts` | supporting tests of the reader |
| add | `tests/integration/chg007/C007-TS-144.test.ts` | the scenario |
| modify | `tests/integration/cap06/plan-fixture.ts` › `STRATEGY` | section Demos with one complete row |
| modify | `tests/fixtures/gen-large.mjs` › `generateLarge()` | section Demos with one complete row in the strategy of each change |
| modify | `evals/cap06/TS-609.eval.mjs`, `evals/chg005/C005-TS-120.eval.mjs` | one complete row per milestone in the strategy that the fixture writes |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt bundle |
| add | `docs/chg007-evidence.md` | the DOD-G-03 baseline only |

## Preconditions

- C007-T-021 done.
- G3 of CHG-007 approved; note the approval commit in `docs/chg007-evidence.md` (C007-DOD-013 compares with it).
- At least 2 GB free on the drive of the temporary folder.

## Step outline (no production code)

1. Before the first edit of this task, run `node plugins/architect/scripts/sdd.mjs lint --json` and record the error-severity findings (code, path, ID) as
   the DOD-G-03 baseline in `docs/chg007-evidence.md`. C007-T-021 changed neither `.sdd/` nor the CLI.
2. Write the fixture pair first. `bad`: a lint-clean full change `004-x` with `20-plan` `draft` and the four milestones of C007-TS-144
   (`C004-M-01` with a complete demo row, `C004-M-02` without a row, `C004-M-03` with a complete exception row, `C004-M-04` without a row).
   `good`: the same plan with a complete row for each. The other rules of the pair stay quiet as far as the pattern of
   `tests/lint-fixtures/LINT-HAND-001` allows. Run the fixture suite: it fails, because the rule does not exist.
3. Write the reader: demo tables by the header names of C007-IF-01 §2.4 rules 3 and 4, cells by rule 5, task, TS, DoD and milestone IDs by
   the model's ID functions, the empty dashes, the listed reasons of §3. Keep the signatures wide enough for the profile and the change
   number (C007-ADR-001 item 1) and write no lite code yet. Cells come from the existing helpers; `src/lint/spec.ts` and `src/model/` do not change.
4. Write the rule: plan folder not under `_archive`, change status neither `stopped` nor `archived` (frontmatter of `change.md` in the
   graph), plan status `draft`, `in-review`, `in-revision` or `stale` (spec facts), plan file present. Milestones as `LINT-PLAN-001` finds
   them, one finding per milestone ID. Path, line, IDs, message and the two details of the full profile by C007-IF-01 §8.
5. Register the rule. Give `STRATEGY`, `generateLarge()` and the strategies of the two eval fixtures their complete rows. Each row
   names a task, a milestone and a scenario that the fixture defines, so that TR-12 stays silent (hotspots.md §2, rows on both fixtures). No
   waiver, rule filter or other plan status.
6. Run the tests that the rule reaches and the other users of both fixtures: `tests/integration/cap06`, `cap08`, `cap09`, `faults`, `determinism`,
   `unit/fixtures`. A failing test that §3.2 of `../30-impact/regression-set.md` lists is a regression.
7. Build. Build the two eval fixtures without a session (`makeWorkspace()` of `evals/harness/fixtures.mjs` with the `fixture` of the case row) and
   lint their workspaces with the rebuilt bundle, without `--phase`: no `LINT-DEMO-001` finding. Remove the workspaces and record both outputs in
   the report note in one line.
8. Run the fault bench on the built bundle, make the demo run, and commit source, tests, fixtures, bundle, the evidence file and the demo evidence
   in one commit. The check after the commit follows (`../handoff.md`, Rules, "Order").

## Verification

- `npm run build`
- `npm test -- unit/lint`
- `npm test -- chg007`
- `npm test -- cap06`
- `npm test -- cap08`
- `npm test -- cap09`
- `npm test -- faults`
- `node bench/faults.mjs`
- `npm run check`
- `git status --porcelain plugins/architect/scripts` prints nothing after the commit and one more `npm run build`
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-001/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] C007-TS-144 and the fixture pair pass
- [ ] `TS-603`, `TS-604`, `TS-614`, `TS-618`, `TS-907`, `TS-814` and `faults.test.ts` pass with a complete row in their plan and no waiver, filter or other status
- [ ] Both eval fixtures build, and an unscoped lint of their workspaces gives no `LINT-DEMO-001` finding
- [ ] The bundle of the commit reports the `bad` fixture and not the `good` one
- [ ] The DOD-G-03 baseline and the G3 commit stand in `docs/chg007-evidence.md`
- [ ] `npm run check` passes
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-001/`
