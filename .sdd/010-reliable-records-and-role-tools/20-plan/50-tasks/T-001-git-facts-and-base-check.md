---
id: C010-T-001
title: "The eight git facts as a test, and the check of the base"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-01
status: todo
depends_on: []
implements: [C010-REQ-406, C010-NFR-202]
satisfies_ac: [C010-AC-406.1]
verified_by: [C010-TS-420, C010-TS-447]
components: [C010-COMP-009]
risk_refs: [C010-RISK-006, C010-RISK-009, C010-RISK-013, C010-RISK-033]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-001 — The eight git facts as a test, and the check of the base

## Intent

Prove the facts of C010-ADR-003 on the installed git before any code relies on them, and compare the names that the ADRs took from the plan of CHG-004 with its finished code. Record the state
that later evidence compares with.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `tests/integration/gate/git-facts.test.ts` | one test per fact, in temporary repositories with a configuration of their own; the test title holds the number of the fact |
| add | `docs/spikes/S-10-git-facts.md` | per fact the git version, the commands, what was seen and what follows |
| add | `docs/chg010-evidence.md` | lint baseline (DOD-G-03), result of the base check, sizes of the agent and skill texts |

## Preconditions

- 0.2.0 is published and CHG-004 and CHG-013 are archived (`10-strategy.md` §1, "Start"); CHG-018 is archived and the code of CHG-020 is in 0.2.0.

## Step outline (no production code)

1. Write the errors of `sdd lint --json` (code, path, ID) with commit and date into the evidence file.
2. Write the eight tests. Facts 4, 7 and 8 also run with staged work of a second session in the index; fact 8 reads `git status` and `git fsck` after the rename.
3. Test beside them, for the notes of the ADR: `git hook run` is missing (a git too old, as a stub), `commit-tree` with a failing signature, and the time of one builder attempt with 100 files.
4. Look up each name under "Base" in C010-ADR-004 and the gate event steps of C010-ADR-002 in the code. Record what differs and tell the conductor; a difference that changes an ADR stops the tasks that read it.
   Look up as well the parts of CHG-018 and CHG-020 that tasks of CHG-010 name as their base (`10-strategy.md` §1, "Rules of CHG-018 and CHG-020 stand"): `walkChange()` and its call in `commitPreconditions()`,
   `ALLOWED` and the refusal texts in `src/hooks/guard-bash.ts`, the text check in `checkOptions()`, `sdd now`, the delta reader of row A0, and the wiring sections of the hosts.
   Then list the tests that CHG-004, CHG-013, CHG-018 and CHG-020 added after commit `c5159ac` and that hold a form of the table "Changed forms" (`40-work-breakdown.md`), each with the task that changes it, under "Further tests changed".
5. Measure the conductor, the critic and `sdd-conventions` with `node scripts/check/run.mjs` and record the room that is left.
6. Open a defect for each fact that contradicts the spec. When fact 8 fails, tell the conductor: a new ADR comes before C010-T-022.

## Verification

- `node scripts/test.mjs integration/gate/git-facts`
- `npm run check`

## Done when

- [ ] Each of the eight facts has a passing test, or a defect and a test that shows what git does
- [ ] The record names the git version and the result per fact
- [ ] The base check lists every name with its place in the code, and "Further tests changed" holds a row per new test with a changed form
