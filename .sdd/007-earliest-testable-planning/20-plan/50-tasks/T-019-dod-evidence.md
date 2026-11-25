---
id: C007-T-019
title: "Check run and DoD evidence on the final implementation commit"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-07
status: done
depends_on: [C007-T-018]
implements: [C007-NFR-101, C007-NFR-601, C007-REQ-122, C007-REQ-123, C007-REQ-124]
satisfies_ac: [C007-AC-122.1, C007-AC-123.1, C007-AC-124.1]
verified_by: [C007-TS-102, C007-TS-108, C007-TS-123, C007-TS-134, C007-TS-144, C007-TS-152, C007-TS-159, C007-TS-210, C007-TS-301]
components: [C007-COMP-06, C007-COMP-09]
risk_refs: [C007-RISK-001, C007-RISK-012, C007-RISK-018, C007-RISK-019, C007-RISK-021, C007-RISK-025]
estimate: M
report: { commit: e7c03c9, completed_at: 2026-11-25, notes: "X is 143d8856577de8bb3a7b4f74a62edf69e2e61ff9: clean checkout, npm run check 10 of 10 on the first run, coverage 95.90 % lines and 84.08 % branches, bundle byte-identical, sweep equal to that of C007-T-018 with the one accepted gap, benches pass; every DoD item but DOD-G-03 and DOD-G-06 has its evidence; open for the conductor: the cap table of 50-interfaces/README.md (1.00 USD, the rows have 1.50 USD by P-01); the leftover sdd-* temp folders were not removed, P-01 declined the deletion on 2026-11-25; demo run gave its Expected result" }
---

# C007-T-019 — Check run and DoD evidence on the final implementation commit

## Intent

Run everything that the DoD asks for on the final implementation commit and complete `docs/chg007-evidence.md`. The evidence commit changes
files under `docs/` only, so the checked code is unchanged by it.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `docs/chg007-evidence.md` | one entry per item C007-DOD-001 to C007-DOD-013 and DOD-G-01 to DOD-G-07; DOD-G-03 and DOD-G-06 are completed by C007-T-020 |

## Preconditions

- C007-T-001 to C007-T-018 and C007-T-021 done; no open defect of CHG-007; at least 2 GB free on the drive of the temporary folder.
- REF-WIN with Node.js 22.22.3, the version that C001-NFR-502 is measured on (on v22.13.0 the coverage step failed, on Node 20 it is skipped), and the set-up
  that passed in CHG-006 (`docs/chg006-evidence.md`, R8): a short checkout path outside the repository folder, such as
  `C:\Sandbox\runs\c7`, and the installs of step 2 in that checkout.

## Step outline (no production code)

1. Note X, the last commit of a CHG-007 task that changes a file outside `.sdd/` and `docs/`. Check that `git status --porcelain -- src tests plugins
   scripts evals bench` shows no uncommitted file of CHG-007.
2. In a clean checkout of X at that path, with `node --version` printing `v22.22.3`: `npm ci`, then `npm ci --prefix evals --omit=optional` (a test of the suite asks
   for the Agent SDK under `evals/node_modules`), `npm run build`, `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`, `npm run check`, the sweep
   script, the fixture pair, the three benches, the generation of both packages. This sweep is the record of C007-DOD-011 (C007-ADR-005 item 8), read by the
   done-check of C007-T-018; a row that differs from the table there is explained, and a further place of role (c) is a failed step. Keep the outputs;
   result files of this run stay untracked in that checkout.
3. If a step fails: set this task `blocked`, find the task whose commit last changed the failing file, reopen it, fix it there, and start
   again at step 1 with the new X. A fault of another change or of no file is a defect for the conductor.
4. Compare the texts that the counted runs read (planner agent, its skills, plan templates, the three fixtures and briefs) between the
   commits of the runs and X: a difference is named with the runs that it affects, and goes to P-01 unless the record of P-01's answer covers it.
5. Run the `git diff --stat` of C007-DOD-013 from the G3 commit to X and read `version` of `plugin.json`.
6. Write the entries: test report with the 71 scenarios and their rows, coverage figures with the Node version, the size checks, the two
   metric tables, the review record, the sweep, the packages, the contract review of DOD-G-04 (contracts as the DoD names them), and the
   status of defects for DOD-G-07.
7. Remove the checkout and the leftover `sdd-*` folders of the runs. Make the demo run; commit `docs/` with its evidence in one commit that names X, and
   report `done` with X.

## Verification

- in the clean checkout of X: `node --version` prints `v22.22.3`; `npm ci`, `npm ci --prefix evals --omit=optional`, `npm run build`,
  `git diff --exit-code -- plugins/architect/scripts/sdd.mjs`, `npm run check`, `node evals/harness/lint-fixtures.mjs`
- `node plugins/architect/scripts/sdd.mjs status`
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/007-earliest-testable-planning/C007-T-019/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] `npm run check` on X ends with `PASS` for every step, the coverage step with figures and not `SKIP`, and the byte comparison exits 0
- [ ] Every DoD item other than DOD-G-03 and DOD-G-06 has its evidence in `docs/chg007-evidence.md`
- [ ] The evidence commit changes no file outside `docs/`
- [ ] No open defect of CHG-007
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/007-earliest-testable-planning/C007-T-019/`
