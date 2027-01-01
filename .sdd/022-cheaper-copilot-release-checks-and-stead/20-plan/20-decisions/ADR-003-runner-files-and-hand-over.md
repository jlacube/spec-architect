---
id: C022-ADR-003
artifact: plan/adr
change: CHG-022
phase: 20-plan
status: proposed
---
# C022-ADR-003 — The test runner gets modules beside it and leaves a result file

## Context and problem

The specification leaves open whether the test runner stays a single file, where the code of C022-COMP-003 stands, and how running times, ended files
and outputs held open get to the project check (C022-REQ-101, C022-REQ-110). Several scenarios give planted values to single functions, and
`scripts/test.mjs` starts a run as soon as it is loaded.

## Considered options

Analysis: [C022-OA-004](OA-004-runner-files-and-hand-over.md).

1. Modules beside the runner, and a result file. **Chosen.**
2. Modules beside the runner, and messages through Node's channel. **Fallback** for the hand-over.

A single file, one process for both scripts and TypeScript modules were rejected there.

## Decision outcome

**Modules and a result file.** `scripts/check/` already holds modules that both scripts use, and the runner already keeps a file beside its output folder.

| File | Holds | Component |
|---|---|---|
| `scripts/test.mjs` | the command: build, batches, start of `node --test`, output | C022-COMP-002 |
| `scripts/check/test-watch.mjs` | rules without side effects: settings, interval, limits, standby gaps, arrived results, texts of the lines | C022-COMP-002 |
| `scripts/check/test-notes.mjs` | the second reporter that runs inside `node --test` (C022-ADR-002) | C022-COMP-002 |
| `scripts/check/processes.mjs` | list, choice and ending of processes; the only code for one platform | C022-COMP-003 |
| `scripts/check/time-report.mjs` | arguments, time report and notice of the project check | C022-COMP-001 |
| `scripts/stability.mjs` | the stability command | C022-COMP-004 |

- **Result file:** `<output folder>-result.json` beside the output folder, such as `build/tests-result.json` and `build/tests-coverage-result.json`. It
  holds the running time of each file, the ended files, the outputs held open and the limits that applied.
- **Written** whenever the runner ends after test files have run, also when the run has failed. The runner removes an old one before it reads its settings,
  so a refused run leaves none.
- **Read** by the project check after each step that uses the test runner. It removes an old file before the step. Without a file the step has no block and
  no lines on limits, and its exit code decides as today.

**Confirmed by** Trial 4 of [C022-ADR-002](ADR-002-running-files-and-results.md). **Overturned** when the project check cannot read the figures after a
step. Then option 2 takes its place, without a new gate and without a revision, because the specification calls this way internal.

## Consequences

- Good: limits, texts and the choice of processes are tested with planted values and without a run.
- Good: the unsteady tests and the stability command load the same process list as the runner.
- Good: nothing new in `package.json` but the two scripts of the specification, and no build step.
- Bad: `tests/unit/check/test-runner.test.ts` copies the runner alone. Its two lists of copied files (`:40`, `:129`) get the three modules of the runner; no
  expectation changes (C022-DOD-008). `claude-behaviour.test.ts` copies all of `scripts/` and stays.
- Bad: when the runner itself is killed, its figures are missing. The step fails in that case anyway.
- For C022-TS-124 the copy gets a changed `processes.mjs`, in which the command that lists the processes fails. No switch for tests is needed in the real
  file.
- Runs side by side do not mix their files while they have different output folders, as today (`scripts/check.mjs:42-43`).
- Components: C022-COMP-001 to C022-COMP-005.
