---
id: C007-ADR-002
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-002 — Three planner cases on shared checks, with saved plans and one session per call

## Context and problem

Runs F, L and R carry 25 pairs of `@eval` scenario and run. The spec fixes their workspaces, briefs, caps and stop rule
(C007-NFR-101, C007-NFR-601, C007-DOD-002, C007-DOD-008, C007-DOD-009). It leaves open the rows and files, the form of the
checks, how C007-TS-152 tests one without a paid run, and how the runs are called. A wrong check costs a paid session and a
question to P-01, because it looks like a result below 3 of 3, and the runner deletes the plan after each session.

## Considered options

`OA-005-planner-eval-cases.md` (C007-OA-005) scores five candidates and presents three:

- **A — Shared typed checks, three case files, saved plans** (recommended, 4.80).
- **C — One case file with three rows** (4.50).
- **E — Cases that only save, graded later** (3.95).

## Decision outcome

**A.** It is the one candidate that gives each scenario a result in the runner's record and lets a paid plan be graded again.

1. **Rows and files.** Row IDs `C007-run-F`, `C007-run-L`, `C007-run-R`; case files `evals/chg007/C007-run-F.eval.mjs` and so on,
   one row each. `CAP_EXCEPTIONS` gets the three rows at its end, in this order, in the form of the CHG-005 rows (0.50 USD, 30
   turns, session cap 1.00 USD, no rerun cap). The case files set no spend cap, and at most 30 turns. Rows, the list in
   `tests/integration/cap06/cap-exceptions.test.ts` (97 rows) and the three case files come in one commit (E-236).
2. **Fixtures.** `evals/chg007/fixtures.mjs` builds the three workspaces with the CLI, on the helpers of
   `evals/harness/workspaces.mjs`, `evals/cap02/drafting.mjs` and `evals/chg005/plan-fixtures.mjs`. The command of the spec and
   the When of each scenario stand there once, as data: the spec text is rendered from them and the check gets them. The spec
   of F names the command as a program on the path (`orders`), so that a step needs no file path. F has four scenarios, the
   smaller of the two allowed sizes, for the cap. R writes the plan of C007-TS-123, marks it approved with its real hash (the
   helper of `plan-fixtures.mjs`, which gets an export) and reopens it with `sdd change revise`.
3. **Session.** The relay `architect:eval-dispatcher` and the plugin `architectReal`, as in `C005-TS-141`; no early stop, because
   the scenarios read the finished files.
4. **Checks.** `evals/chg007/plan-checks.ts` (C007-ADR-001) has one function per scenario. Each takes the texts of the plan
   files, the lint findings, the spec data and, in R, the plan before the session, and returns failure texts that start with
   its TS ID. The case file runs `sdd lint --json` in the workspace and calls the functions of its run: F C007-TS-102, 104,
   107, 108, 110, 113, 116, 118, 120, 124, 132; L C007-TS-107, 110, 116, 118, 121, 124, 132, 134, 138; R C007-TS-113, 116,
   118, 123, 132. A run passes when no function returns a text.
5. **Call of the entry point** (CAP-01 head). A call runs from the command's words to the next `&&`, `||`, `;` or `|` or to the
   end of the code span; words are split at blanks outside quotes, quotes are dropped, and `--name=value` counts as
   `--name value`. Each argument of the When must be among the words of the call.
6. **Proof before payment.** C007-TS-152 calls the check of C007-TS-108 with two file texts. Supporting tests give each run a
   hand-written good plan that passes all its functions, and each function one altered plan that fails that function. Both are
   in `npm run check` and pass before the first paid run.
7. **Saved plan.** After each session the case writes `evals/results/C007-run-<X>-<time>-plan.json`: the plan files, the lint
   findings, the result per scenario and, for F, the data of C007-DOD-008 (entries, first entry-point demo, carrier task,
   entries before it, percentage, kind of the row of the first milestone). `evals/chg007/regrade.mjs` runs the functions on
   such a file without a session and prints, in this order, for F, L and R alike (CR-3 and CR-10, `../90-critic-report.md`):
   - one line per scenario of the run;
   - the demo table of the saved plan, for L the checkpoint table: its header line and each of its row lines with the characters of
     the plan file, not as escaped JSON. The reader of C007-ADR-001 finds the lines (C007-CON-06); a plan without a table is named as such;
   - for F the data of C007-DOD-008.

   A plan that fails is printed in the same way, table included. A result found that way replaces no recorded one by itself; it is
   material for P-01's answer.
8. **Calls.** Each session is one runner call (`--tier dev --runs 1 --auth subscription`), so the table of C007-DOD-009 is
   extended and the stop rule is read between two sessions. After a failed run no further session of that case starts before
   P-01's answer to the stop: 3 of 3 is out of reach then. C007-NFR-101 names a failed first run for case F only; that any
   failed run stops its case, in F, L and R, is P-01's decision "Stop at once" (Q-evalstop-01, 2026-11-24,
   `../questions-log.md`), against L and R finishing their three runs.

## Consequences

- Good: C007-DOD-002 and C007-DOD-008 are read from committed files; a fault of a check costs no session.
- Good: one command shows the planner's rows as they stand in the plan, so the demos of C007-M-04 and C007-M-05 open no JSON file (CR-3).
- Good: no change to `evals/harness/run.mjs`, so C002-IF-010 gets the three rows and nothing else.
- Bad: result files with the plan texts, about nine, enter the repository.
- The rebuilt bundle and the final texts must be in the working tree before the first run: the overlay copies the plugin, and the
  planner lints with its bundle. A later correction of a text that the run reads starts new counted runs (C007-NFR-101).
- One task builds the cases without running any; three tasks run one case each (C007-DOD-009).
- Affects C007-COMP-09; constraints C007-CON-04, C007-CON-06.
