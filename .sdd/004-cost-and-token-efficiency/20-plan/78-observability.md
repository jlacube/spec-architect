---
id: "C004-PLAN-OBS"
artifact: plan/observability
change: "CHG-004"
phase: 20-plan
status: draft
---
# CHG-004 — Observability

The change runs no service and adds no log, trace event or alert to the sdd CLI. Its signals are the usage record
`.sdd/usage.jsonl`, the lines of the gate summary, test results, eval result files and the records in `docs/`, all on REF-WIN.
Thresholds stand in `../10-spec/30-nfr/nfr.md` and are not repeated here. C004-NFR-101 to C004-NFR-103 and C004-NFR-301 are measured
on the next full and the next lite change after the archive of CHG-004; CHG-004 proves their measuring path (C004-DOD-008,
C004-DOD-009).

## 1. NFRs of the change

| NFR | Signal (log, metric, trace or alert) | Implemented by | Where and when it is read |
|---|---|---|---|
| C004-NFR-101 | Metric: the total (input + cache creation + output) of each usage entry in `.sdd/usage.jsonl`, per phase window, main sessions and dispatches, with cache reads and output beside it; the profile baseline from the baseline entries of CHG-007 (full) and of CHG-005 and CHG-006 (lite). Shown by the Target line of the G3 gate summary (C004-REQ-117) and by `sdd usage <NNN>`. Row in `docs/nfr-results.md`, result `pending` | entries: C004-T-007, C004-T-008; at gate events: C004-T-015; baseline entries: C004-T-009; Target line: C004-T-018; `docs/nfr-results.md` row: C004-T-040; path evidence (C004-DOD-008): C004-T-043 | `gate show <NNN> 20-plan` at the last G3 approval of the next full and the next lite change; `.sdd/usage.jsonl` in this repository |
| C004-NFR-102 | Metric: working time of each usage entry (elapsed time less waiting for P-01), summed over the windows of C004-NFR-101; same Target line and `sdd usage` output; row in `docs/nfr-results.md` | windows and Gate log times: C004-T-005; measures: C004-T-007; baseline entries: C004-T-009; Target line: C004-T-018; row: C004-T-040 | as C004-NFR-101 |
| C004-NFR-103 | Metric: count of the specialists' `sdd` calls in each usage entry, summed over the windows of C004-NFR-101; same Target line and `sdd usage` output; row in `docs/nfr-results.md` | measures: C004-T-007; baseline entries: C004-T-009; Target line: C004-T-018; row: C004-T-040 | as C004-NFR-101 |
| C004-NFR-104 | Metric: `caps.usd` and `cost_usd` of each result file under `evals/results/`, labelled `c004-t<nnn>`; the table that `evals/harness/task-spend.mjs` prints, copied into the session table of `docs/chg004-evidence.md` after each runner call, with the sum per task; for the routing suite, `--max-cost-usd 0.50` per one-case call and, where the script does not read the suite's files, the hand sum of C004-T-045 step 2. Alert: the script's `next session: stop` line, and the conductor's question to P-01 before the change total passes 75 USD (`10-strategy.md` §1, rules 2 to 5) | cap rows and script: C004-T-021; pair: C004-T-022; every other eval task: C004-T-030 to C004-T-039, C004-T-044 to C004-T-047; sums per task (C004-DOD-010): C004-T-043 | before and after each runner call; in the done-check of each eval task; C004-DOD-010 |
| C004-NFR-201 | Metric: the number of planted marker strings found in every file written and every output of the C004-TS-113 run (threshold 0), and the connections reported by the no-network preload of C001-NFR-202 over `sdd usage`, `sdd estimate` and `sdd gate show` with usage reading on (threshold 0) | marker fixtures and reader part: C004-T-004; CLI test over every written file: C004-T-015; record of C004-DOD-011: C004-T-043 | each `npm test` run; the `npm run check` run of C004-DOD-001 on the final implementation commit |
| C004-NFR-301 | Metric: post-gate error count by the counting rule of Q-quality-02, read from the Gate log and the defects of `change.md`; shown by the Quality line of the G3 gate summary (C004-REQ-118) against the pass line of the profile; row in `docs/nfr-results.md`, result `pending` | Quality line and counting rule: C004-T-018; estimator data: C004-T-017; row: C004-T-040; path evidence: C004-T-043 | `gate show <NNN> 20-plan` at each G3; the count at the archive of the next full and the next lite change |
| C004-NFR-302 | Metric: planted defects that each critic report cites in a finding, graded as in `evals/cap07/calibration.eval.mjs`, summed over the three runs of the scoped brief and the three of the whole-phase brief; C004-TS-208 per scoped run. Recorded in the pair record of `docs/chg004-evidence.md` with the result files per brief. Alert: a failed comparison or a C004-TS-208 result below 3 of 3 sets the condition of C004-T-029 to failed (`10-strategy.md` §1, "Single author under its condition") | case file and grading: C004-T-021; runs and record: C004-T-022; condition read: C004-T-029; record of C004-DOD-012: C004-T-043 | after each run of C004-T-022; at the start of C004-T-029; C004-DOD-012 |

## 2. Inherited limits that the change can touch

| Limit | Signal | Task |
|---|---|---|
| Full and quick lint time, hook time (C001-NFR-101 to C001-NFR-103) | `pass` and the result files of `bench/lint.mjs`, `bench/lint-quick.mjs` and the guard bench under `bench/results/` (C004-DOD-016) | C004-T-042 |
| Skill and agent size (C001-NFR-105; C004-CON-04) | findings of `node scripts/check/run.mjs` and `node scripts/check/targets/run.mjs` (`PLG-SIZE-001`, `PLG-DUP-001`, `TGT-SIZE-001`; C004-DOD-015) | each text task, C004-T-019 to C004-T-029; collected by C004-T-042 |
| No network from the CLI (C001-NFR-202) | the no-network preload of `npm test` over the new verbs | C004-T-015, C004-T-043 |
| Usage cell of the Gate log (C001-NFR-701) | the Usage cell written at gate events, tested by the scenarios of C004-T-015 | C004-T-015 |
| Session cap of every other eval (C002-NFR-105) | `caps.usd` 0.50 in every result file of CHG-004 outside the pair, in the session table | C004-T-021, C004-T-043 |
| Copilot AI Credits of the injection suite and the VS Code checklist (spending rule of C004-T-050) | credits after each batch, footer credits per checklist step and P-01's billing readings, in `docs/release-0.2.0-evidence.md` | C004-T-050 |
| Plan usage of the measured pair (Q-pair-01) | token totals of each side at each step end against 8.9 M and 3 M tokens, in `docs/chg004-pair.md` | C004-T-048 |
