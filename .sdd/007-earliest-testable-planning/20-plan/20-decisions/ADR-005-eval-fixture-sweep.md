---
id: C007-ADR-005
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-005 — A sweep script builds and lints the fixture of every eval case

## Context and problem

C007-DOD-011 asks for a record of every eval fixture under `evals/`, built without a model session and linted with the rebuilt bundle
without `--phase`. The places of role (c) that the new rule reaches are found by it, and one was missed when the builders were
only read (CR-12 of `../../10-spec/90-critic-report.md`). The runner builds a fixture only to start a session, and its options are a
contract that this change does not touch (C002-IF-010).

## Considered options

`OA-008-eval-fixture-sweep.md` (C007-OA-008) scores five candidates and presents two:

- **A — Sweep script** (recommended, 4.85).
- **B — Sweep in the test suite** (4.00).

## Decision outcome

**A.** `evals/harness/lint-fixtures.mjs`, run by hand. The script and its test belong to C007-T-011, which runs the first sweep.
C007-T-018 runs it again with the final bundle, and C007-T-019 on the final implementation commit, which is the record (item 8).

1. **Cases.** Every `*.eval.mjs` under `evals/` (not `node_modules`, not `results`), every row of each export, whatever its host. The
   routing cases of `plugins/architect/evals/` have no fixture of this kind and are not under `evals/`.
2. **Build.** Each distinct fixture once, by `makeWorkspace()`; rows with the same fixture share its result. Nothing of the row but
   `fixture` and `prompt` is used: no plugin overlay, no machine environment, no `assert`. The script calls neither `runSession()`
   nor the runner, so no session can start. The toy row gets an empty state folder through `SDD_EVAL_TOY_STATE`, so it builds its
   start workspace.
3. **Lint.** `sdd lint --json` with the bundle of the working tree in each workspace that holds `.sdd/`; a workspace without one is
   recorded as such.
4. **Record.** One line per row: case file, row ID, fixture, build (`built`, `no workspace`, or the first line of the error), the
   `LINT-DEMO-001` findings with their paths, and for each whether the prompt of the row names that path as an output. A
   person confirms the last column from the brief. The script writes JSON and a Markdown table for `docs/chg007-evidence.md`.
5. **Exit code and counts.** The code is 1 when a build stopped at a refused `gate approve`, when a finding stands in a file that the
   prompt does not name, or when a build failed for another reason (a gap of the machine, such as a tool that it lacks); else 0. The
   last lines of the output give these three counts, each with its rows. The first two are the conditions of role (c), and a task reads
   them there and not from the code (CR-8, `../90-critic-report.md`): with both at 0 and every gap accepted (item 7), code 1 stops
   no task.
6. **Test.** `tests/unit/evals/lint-fixtures.test.ts` runs its functions on a folder with stub cases (a refused approval, a build that
   fails for another reason, a finding in a named and in an unnamed file, no workspace, a shared fixture) and on the four known
   cases: C001-TS-609, C001-TS-815, C005-TS-120 and C002-TS-132.
7. **Machine gap.** The record names it by row, fixture and first line of the error. It is accepted by the conductor's recorded answer:
   date, row, gap, and why the fixture is no place of role (c), read from its builder, because no build shows it here. An answer holds
   for a later sweep with the same row and the same line; a gap without one leaves the task open. No option of the script accepts or
   hides a gap. The four known fixtures cannot be such a gap: the test of item 6 builds them in `npm run check`.
8. **Record** (CR-12 (3), `../90-critic-report.md`). The record of C007-DOD-011 is the run of C007-T-019 in the clean checkout of the final
   implementation commit, after `npm run build`, because the DoD takes the evidence of every item on that commit
   (`../../10-spec/70-dod.md`). The run of C007-T-018 is its confirmation: it is made before that commit exists and is the one after
   which a fixture can still be repaired. `docs/chg007-evidence.md` holds both tables with their commits and explains a row that differs.
   A further place of role (c) in the run of C007-T-019 is a failed step of that task: the fixture is repaired by the task that owns
   it, and the record is taken again on the new final implementation commit.

## Consequences

- Good: C007-DOD-011 gets its record from one command; a later change of a plan rule can use it again.
- Good: the four repaired fixtures stay under test in `npm run check`, for some seconds.
- Good: a place of role (c) that was missed shows in C007-T-011, before the first paid run, and not at the close.
- Bad: a fixture that some other case starts to write later is found by the next sweep only, not by the check run.
- Bad: an accepted gap leaves one fixture unbuilt; that it is no place of role (c) rests on reading there, as the answer says.
- Each sweep runs with the rebuilt bundle, and again after the last fixture is repaired. Three runs: the first sweep of C007-T-011, which
  is no record; the one of C007-T-018, the confirmation; the one of C007-T-019, the record.
- Affects C007-COMP-06, C007-COMP-09; constraints C007-CON-04, C007-CON-10.
