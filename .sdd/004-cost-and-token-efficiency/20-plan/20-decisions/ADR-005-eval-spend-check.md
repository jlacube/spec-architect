---
id: C004-ADR-005
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-005 — A read-only task-spend script and one runner call per session for the planted-defect pair

## Context and problem

C004-NFR-104 and C004-IF-007 §2 rule 2 limit the eval spend of a plan task to 8 USD for the task of the planted-defect pair
and to 5 USD for every other task, failed and repeated sessions included. The runner does not enforce the limit; the
task's done-check sums the result files after each call and starts no session that could pass it. C004-DOD-010 asks for a
table of all eval sessions with the sum per plan task. The runner starts the sessions of one call without a check
between them for subscription sessions (`evals/harness/run.mjs:71-75`, `:144`), and two rows of three runs at the 1.50 USD
session cap can reach 9.00 USD. A session whose spend check fails has no result record and is booked only in the ledger
`evals/results/spend-chg002.json` (`:994-1000`). CHG-007 did all this by hand (`docs/chg007-evidence.md`).

## Considered options

`OA-010-eval-spend-check.md` (C004-OA-010) scores five candidates and presents three:

- **B — Read-only task script, one session per call** (recommended, 4.80).
- **C — Wrapper driver** (3.85).
- **A — By hand** (3.80).

## Decision outcome

**B.** The stop is computed before every session from the recorded files, and the runner stays as it is.

1. **Script.** `evals/harness/task-spend.mjs` (C004-COMP-017), Node built-ins only, read-only, no network:
   `node evals/harness/task-spend.mjs --label <label> --limit <usd> --next-cap <usd> [--task <task ID>]`. It reads the
   result documents of `evals/results/` whose `label` equals `<label>` through `loadResults()`
   (`evals/harness/report.mjs:24`), takes every record (result file, scenario, run, auth, `caps.usd`, `metrics.cost_usd`),
   and adds the ledger entries whose `task` equals `<label>` or the task ID and whose `cost_source` is
   `claude-code spend check failed`. It prints the rows of the C004-DOD-010 table in Markdown, the sum, and
   `next session: start` or `next session: stop (<sum> + <cap> > <limit>)`. Exit code 0 for start, 1 for stop, 2 for a
   usage error.
2. **Labels.** Every runner call of a CHG-004 plan task gives `--label c004-t<nnn>` and `--task C004-T-<nnn>` with the
   task's number, so its result files and ledger entries name the task.
3. **One session per call for the pair.** The plan task of the pair calls the runner with `--runs 1 --only <row ID>` and
   runs the script before each call with `--next-cap 1.50 --limit 8`; a seventh session, for one failed run, starts only
   when the script says `start`, that is while the sum is at most 6.50 USD (C004-IF-007 §2). Other plan tasks use
   `--next-cap 0.50 --limit 5` and may run N sessions in one call while the sum plus N × 0.50 stays at or under 5.
4. **Grading across files.** C004-TS-208 (3 of 3 scoped runs) and C004-TS-209 (sums of planted defects) are graded over the
   three result files of each row, as `evals/cap07/calibration.eval.mjs` grades; the plan task's grading step reads the
   files by label.
5. **Record.** After each call the implementer copies the script's table into the eval record of C004-DOD-010.

## Consequences

- Good: the stop holds per session, ledger-only sessions included; the C004-DOD-010 rows come from the recorded files;
  `evals/harness/run.mjs`, its tests and C002-IF-010 do not change (C004-IF-007 §2 rule 2); every plan task with evals
  uses the same script for its 5 USD limit.
- Good: a failed spend check ends only its own call, so with one session per call no other session of the pair is lost.
- Bad: six or seven runner calls for the pair instead of two, and the tier's pass rule of one call does not grade the row;
  item 4 grades across files.
- Bad: a call without the task's label escapes the sum. The task's done-check compares the script's file list with the
  result files that the task adds under `evals/results/`.
- Components: C004-COMP-017 (the script and the exception rows of `evals/harness/caps.mjs`); C004-NFR-104, C004-DOD-010.
- Follow-up: the plan task that adds the pair's case file and exception rows also adds the script and a test of it on
  fixture result files and a fixture ledger; the task that runs the pair follows items 2 to 5.
