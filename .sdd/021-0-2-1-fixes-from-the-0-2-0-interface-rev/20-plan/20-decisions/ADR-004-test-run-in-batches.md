---
id: C021-ADR-004
artifact: plan/adr
change: CHG-021
phase: 20-plan
status: accepted
---
# C021-ADR-004 — The parallel test run goes in batches, cut by command length

## Context and problem

`scripts/test.mjs` gives all parallel test files to one `node --test` command (`:282`). Windows allows 32,767 characters for a command line.
By the count of CR-1 (`../90-critic-report.md`) the 652 files of today take about 32,310, and the 43 new test files of this plan, one per
scenario, about 2,230 more. From C021-T-002 on, no test but the timing file would run, and the run would end with exit code 1 without
naming the cause. C021-DOD-001 and DOD-G-02 could not be met.

[C007-ADR-004](../../../_archive/007-earliest-testable-planning/20-plan/20-decisions/ADR-004-outline-rows.md) made the paths relative and named
batches as the next step for a change that needs more room.

## Considered options

P-01 decided among the four candidates of Q-testrunner-01 (`../questions-log.md`, round 2), so there is no options file.

1. Run the test files in batches (recommended). **Chosen.**
2. Fewer test files: about eight files share the new scenarios. It gives up one file per scenario and leaves little room.
3. A shorter output folder for the built tests: the limit comes back with later changes. Not presented.
4. A shorter path of the repository: no effect, the test paths are relative already. Not presented.

## Decision outcome

**Batches**, chosen by P-01 on 2026-12-30. It is the only candidate that removes the limit for later changes too, and coverage mode
already runs in batches (`scripts/test.mjs:247-281`).

- **Cut.** By the length of the whole command line, separators and quotation marks included, not by a number of files: at most 30,000
  characters, in as few batches as that allows. The rest up to 32,767 is a reserve.
- **Failure.** A failed batch does not stop the later ones. The run fails when any batch fails; a batch that does not start has failed.
- **Unchanged.** Coverage mode with its own batches of 16 files, the timing files, which run alone after all batches, the filters, the
  options, and the paths relative to the root.
- **When.** Before the first new test file, and so before the release commit: a later edit under `scripts/` would force a new one.

Read in the code on 2026-12-30, without a run:

| Reader | With batches |
|---|---|
| `scripts/check.mjs` | uses the exit status only (`:39`, `:84`) |
| `tests/unit/check/test-runner.test.ts` | the one reader of the printed totals; it adds up every `pass` line (`:66`), so it holds. Its list fits into one batch, so it does not show the cut: new cases are needed |
| Tests that start the script (`tests/integration/contracts/claude-behaviour.test.ts:67`, `tests/unit/replay/expect.test.ts:239`) | filter to a few files or to none, and match test names or the message of an empty selection |
| The network check (`scripts/test.mjs:284`) | one log for the whole run, to which each process appends; it is read after the last batch |

## Consequences

- Good: the number of test files is no longer limited, for CHG-010 too, and one file per scenario stays.
- Good: the list of today is above 30,000 characters already, so the first full run after the edit uses two batches.
- Bad: node prints its totals and its list of failed tests once per batch. Evidence that quotes totals adds them up, the timing run included,
  and a failure in the first batch stands above the output of the second. The exit code is the result, not the last lines.
- Bad: an option that writes a report file writes it again in each batch, and the last one stays. The timing run does this already.
- Bad: a fault in the script stops every test of the repository. One full `npm run check`, coverage step included, proves the edit.
- One file more is in scope than ideation §5 lists; P-01's answer adds it. No package contains it, so the five-file condition of
  C021-ADR-002 is not affected.
- Components: none changes. C021-COMP-001 to C021-COMP-007 are all tested through this runner.
