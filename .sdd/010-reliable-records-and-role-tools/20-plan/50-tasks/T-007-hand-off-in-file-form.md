---
id: C010-T-007
title: "Hand-off templates and planning skill in the file form"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-02
status: todo
depends_on: [C010-T-006]
implements: [C010-REQ-404]
satisfies_ac: [C010-AC-404.1]
verified_by: [C010-TS-413, C010-TS-414]
components: [C010-COMP-018]
risk_refs: [C010-RISK-005]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-007 — Hand-off templates and planning skill in the file form

## Intent

Give every new hand-off the reporting block of C010-IF-008 §5, so that an implementer without a guard never types a text that the shell could change.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/templates/full/20-plan/handoff.md`, `plugins/architect/templates/lite/20-plan/handoff.md` | the block and its sentence |
| modify | `plugins/architect/skills/planning/SKILL.md` › section `Hand-off` | the same commands |
| modify | `tests/integration/npm-build/npm-staging.test.ts` | lines 23 to 26 of both templates |
| add | `tests/integration/chg010/` | C010-TS-413, C010-TS-414 |

## Preconditions

- C010-T-006 done: the `-file` options and `--by` exist.

## Step outline (no production code)

1. Write both scenario tests; C010-TS-414 runs each command from Git Bash in a fresh copy of the fixture.
2. Change the two templates and the skill. `sdd task set` and `sdd defect add` stay in the text (`src/lint/rules/hand-001.ts`), and LINT-HAND-003 still finds the install line.
3. Change the staging test in the same commit; generate both packages and commit.

## Verification

- `node scripts/test.mjs chg010 npm-build cli/template unit/lint chg006 chg007`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`
- `npm run check`
- Demo run: perform the Steps of the row whose After names this task in `20-plan/10-strategy.md` §4, compare with its Expected result and record the output in
  `docs/demos/010-reliable-records-and-role-tools/C010-T-007/`

## Done when

- [ ] C010-TS-413 and C010-TS-414 pass for both profiles
- [ ] The hand-off of an approved plan is not changed
- [ ] Demo run gave its Expected result, and its evidence is in the folder above
