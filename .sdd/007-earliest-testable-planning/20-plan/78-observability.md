---
id: "C007-PLAN-OBS"
artifact: plan/observability
change: "CHG-007"
phase: 20-plan
status: draft
---
# CHG-007 — Observability

The change runs no service and adds no log, trace event or metric to the sdd CLI (architecture §6). Its signals are result files and records
on REF-WIN. The thresholds stand in `../10-spec/30-nfr/nfr.md` and are not repeated here.

## 1. NFRs of the change

| NFR | Signal (log, metric, trace or alert) | Implemented by | Read at |
|---|---|---|---|
| C007-NFR-101 | Metric: `caps.usd`, `auth` and `cost_usd` of each session in `evals/results/` (without a result record: the cost booked in `evals/results/spend-chg002.json`), and the session table of `docs/chg007-evidence.md` with the sums per case and per plan task. Alert: the stop rule, read from that table after each call, the last one included (`10-strategy.md` §1, Paid runs, rule 2) | cap rows and case files: C007-T-011; table and stop: C007-T-012, C007-T-013, C007-T-014; final sums: C007-T-019 | after each runner call; C007-DOD-009 |
| C007-NFR-601 | Metric: entries of the Ordered task list, first entry-point demo, its carrier task, entries before it, percentage and kind of the first milestone's row, written per run of case F into `evals/results/C007-run-F-<time>-plan.json`; printed again from that file, with the demo table of the plan, by `evals/chg007/regrade.mjs`; table in `docs/chg007-evidence.md` | measure and its proof by C007-TS-152: C007-T-010; saved plan and regrade command: C007-T-011; runs and table: C007-T-012; collected: C007-T-019 | after each run of F; C007-DOD-008 |

## 2. Inherited limits that the change can touch

| Limit | Signal | Task |
|---|---|---|
| Full and quick lint time (C001-NFR-101, C001-NFR-102) | `p95_ms` and `pass` in the result files of `bench/lint.mjs` and `bench/lint-quick.mjs` under `bench/results/` | C007-T-018 |
| Skill and agent size (C001-NFR-105; C007-DOD-010) | findings of `node scripts/check/run.mjs` and `node scripts/check/targets/run.mjs`; character count of the conductor's preloaded skills in the report note of C007-T-009 | C007-T-008, C007-T-009, C007-T-015 |
| Detection and false positives of the rule, one module and fixture (C001-NFR-303, C001-NFR-503) | result of the lint fixture suite for `LINT-DEMO-001` | C007-T-001 |
| Finding that says what to do (C001-NFR-601) | message and fix text in the tests of C007-TS-144 to C007-TS-148 | C007-T-001, C007-T-002, C007-T-003 |
| Coverage of the CLI source (C001-NFR-502) | figures of the coverage step of `npm run check` on Node.js 22.22.3; a lost batch fails the step | C007-T-021, C007-T-019 |
| Session cap of every other eval (C002-NFR-105) | none runs: the session table names the three cases only. The reviewer processes of C007-T-017 are no eval session; their record is `docs/chg007-review/` | C007-T-017, C007-T-019 |
