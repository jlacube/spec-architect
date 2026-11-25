---
id: C007-T-011
title: "Planner eval cases F, L and R with their cap rows, and the fixture sweep"
change: "CHG-007"
phase: 20-plan
artifact: plan/task
milestone: C007-M-04
status: in-progress
depends_on: [C007-T-010]
implements: [C007-NFR-101, C007-NFR-601, C007-REQ-122, C007-REQ-123]
satisfies_ac: [C007-AC-101.1, C007-AC-104.1, C007-AC-105.1, C007-AC-114.1, C007-AC-119.1, C007-AC-122.1, C007-AC-123.1]
verified_by: [C007-TS-102, C007-TS-104, C007-TS-107, C007-TS-108, C007-TS-110, C007-TS-113, C007-TS-116, C007-TS-118, C007-TS-120, C007-TS-121, C007-TS-123, C007-TS-124, C007-TS-132, C007-TS-134, C007-TS-138, C007-TS-142, C007-TS-143, C007-TS-147]
components: [C007-COMP-09, C007-COMP-06]
risk_refs: [C007-RISK-004, C007-RISK-006, C007-RISK-007, C007-RISK-008, C007-RISK-009, C007-RISK-012, C007-RISK-018]
estimate: L
report: { commit: c6a6684, completed_at: null, notes: "First sweep: 227 rows, 150 case files, 214 built, 12 without a workspace, 0 refused approvals, 0 findings in a file that its prompt does not name, 1 gap (evals/cap02/TS-202.eval.mjs) accepted by P-01 on 2026-11-25 (docs/chg007-evidence.md); 97 cap rows; no session ran; run.mjs unchanged; npm run check 10 of 10. Outside the targets: evals/chg007/run-case.mjs, the shared body of the three cases" }
---

# C007-T-011 — Planner eval cases F, L and R with their cap rows, and the fixture sweep

## Intent

Build the three cases and their workspaces, the saved plan and its regrade command, and the three cap rows, without running a session
(C007-ADR-002). Build the sweep of all eval fixtures (C007-ADR-005) and run it a first time, so that a fixture that the rule reaches is repaired
before a session is paid for. The `@eval` scenarios are verified by the runs of C007-T-012 to C007-T-014; this task proves the cases without
a model. The record of the sweep (C007-DOD-011) is taken by C007-T-019, its confirmation by C007-T-018.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/chg007/fixtures.mjs` | the workspaces of F, L and R, with the command and the When of each scenario as data |
| add | `evals/chg007/C007-run-F.eval.mjs`, `evals/chg007/C007-run-L.eval.mjs`, `evals/chg007/C007-run-R.eval.mjs` | one row each, at most 30 turns, no spend cap of their own |
| add | `evals/chg007/regrade.mjs` | runs the functions on a saved plan, without a session, and prints its demo table |
| modify | `evals/chg005/plan-fixtures.mjs` › `approve()` | export |
| modify | `evals/harness/caps.mjs` | the three rows of the delta to C002-IF-010 §2.2 at the end of the list |
| modify | `tests/integration/cap06/cap-exceptions.test.ts` | literal, length (97) and both lists |
| add | `tests/unit/evals/chg007-cases.test.ts` | fixtures build and lint as stated; briefs hold what the spec gives them and nothing that it leaves to the skills; regrade on a hand-written saved plan |
| add | `evals/harness/lint-fixtures.mjs` | the sweep script |
| add | `tests/unit/evals/lint-fixtures.test.ts` | its functions on stub cases and on the four known fixtures |
| modify | `docs/chg007-evidence.md` | only for a gap of the machine in the first sweep: the rows and the conductor's answer (step 8) |

## Preconditions

- C007-T-010 done.
- At least 2 GB free on the drive of the temporary folder.

## Step outline (no production code)

1. Write the fixtures by the table "Planner runs" of C007-CAP-01: F with four scenarios and the command `orders`, L from `sdd change new`, R
   with the complete plan of C007-TS-123 approved with its real hash and reopened with `sdd change revise`.
2. Write the briefs from that table. No brief names the content or place of a demo, an order of milestones, an order of tasks beyond the two
   dependencies of run R, or an evidence place.
3. Write the case files: relay `architect:eval-dispatcher`, plugin `architectReal`, `sdd lint --json` in the workspace, the functions of the run, no
   early stop. After a session the case writes `evals/results/C007-run-<X>-<time>-plan.json` (C007-ADR-002 item 7).
4. Write the regrade command (C007-ADR-002 item 7). For each of F, L and R it prints one line per scenario of the run, then the demo table of the saved plan
   as the planner wrote it (header line and row lines, not the escaped text of the JSON); for F then the data of C007-DOD-008.
5. Add the cap rows and follow in the pinned test, in one commit with the case files.
6. Build each fixture without a session and lint it with the rebuilt bundle: F has no strategy yet, L has one finding in `plan.md`, which
   its brief has the planner write, R has none.
7. Write the test of the sweep and the script by C007-ADR-005 items 1 to 7. The script calls neither the runner nor a session.
8. Run `npm run build`; `git status --porcelain plugins/architect/scripts` prints nothing. Run the first sweep, the three new cases included. A
   build that a refused approval stops, or a finding in a file that the brief of its case does not have the planner write, is a further
   place of role (c): repair that fixture with complete rows in this task, without a waiver or another plan status, and run the sweep again.
   Read the two conditions of role (c) in the counts that the script prints last and not in its exit code, which a gap of the machine makes 1 too. A build
   that fails for such a gap goes to the conductor; the answer that accepts it has the form of C007-ADR-005 item 7, stands with its date in
   `docs/chg007-evidence.md`, and the row then does not hold this task. The four known fixtures have to build.
9. Record the result of the last sweep in the report note in one line. Its output is not committed.

Imports in the tests of this task: the case files, `fixtures.mjs`, `regrade.mjs` and `lint-fixtures.mjs` locate files by their own place, so the tests
import them at run time by file URL, as `tests/unit/evals/toy-g3.test.ts` does; the test build bundles static imports into `build/tests/`.

## Verification

- `npm run build`
- `npm test -- unit/evals`
- `npm test -- cap06`
- `node evals/harness/lint-fixtures.mjs` prints 0 for both conditions of role (c); each gap of the machine that it prints is accepted by the conductor's recorded answer
- `npm run check`
- `git status --porcelain evals/results` shows no result file

## Done when

- [ ] The three cases load, their fixtures build, and the hand-written saved plans of C007-T-010 pass the regrade command, which prints their demo tables
- [ ] `cap-exceptions.test.ts` holds the 97 rows and passes
- [ ] The first sweep meets no refused approval, and no `LINT-DEMO-001` finding in a file that the planner of its case is not briefed to write; each other failed build is a named gap that the conductor's recorded answer accepts
- [ ] No session ran; `evals/harness/run.mjs` is unchanged
- [ ] Progress reported
