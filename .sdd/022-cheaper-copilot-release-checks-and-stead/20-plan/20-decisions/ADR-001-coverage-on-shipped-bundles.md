---
id: C022-ADR-001
artifact: plan/adr
change: CHG-022
phase: 20-plan
status: proposed
---
# C022-ADR-001 — Coverage is measured on the untouched shipped bundles

## Context and problem

Coverage mode writes two bundles with a source map over the shipped ones, and the step `coverage` restores them afterwards (`scripts/test.mjs:157-201`,
`scripts/check.mjs:64-69`). C022-REQ-107 allows no such change at any moment. What is measured stays (C001-NFR-502), also in processes that run a copy
of a bundle (`tests/integration/mcp/client.ts:33-36`).

## Considered options

Analysis: [C022-OA-002](OA-002-coverage-without-tracked-changes.md).

1. Map kept beside: the tests run the shipped bundles, and the map is added when the raw coverage is read. **Chosen.**
2. Copy of the repository under `build/`. **Fallback.**

An override of the two paths, a redirect at load and coverage of the tests alone were rejected there. Option 1 is neither of the two ways that the
ideation and the specification name. It keeps every requirement and scenario, and C022-IF-002, "Files of a coverage run", covers bundles built for
measuring.

## Decision outcome

**Map kept beside.** V8 notes positions in the text of a script, so the process itself needs no map. Nothing writes to a shipped bundle, so nothing has to
be protected or restored.

- **Fixed place:** `build/coverage-bundles/`. A coverage run empties it at its start and builds both mapped bundles into it, with the code of today's
  `buildMappedBundles()`.
- **Same text:** before any test file starts, the runner compares each mapped bundle with the shipped one, without the line with the map
  and without the line break that `scripts/test.mjs:198` puts before it. If a shipped bundle is missing or differs, the run ends with exit code 1 and names the bundle and `node scripts/build.mjs`.
- **Map added afterwards:** `scripts/check/coverage-raw.mjs` gets the folder as an option. When a script in a raw file has no map and its length is that of a
  shipped bundle, the map and the line lengths of the mapped bundle are added before the file is summarised. The length is the end of the script's
  first function range. It also finds copies under another name or in a folder that is gone.
- **Changed meanwhile:** after the last batch the runner compares the shipped bundles with those of the start. If one differs, because another session has
  built, the coverage counts as lost and the run fails.
- **No restore:** the `finally` part of the step `coverage` goes.

**Confirmed by** Trials 6 and 7 of [C022-ADR-002](ADR-002-running-files-and-results.md). **Overturned** when the two ways of Trial 6 give different lines for
the same call. Then option 2 takes its place without a new gate and without a revision, because the specification names it:

- The copy stands in `build/coverage-tree/`, without `.git`, `build/`, `dist/` and `coverage/`, and with links to `node_modules` and `evals/node_modules`.
- These links are removed one by one before the folder is emptied, as in `tests/integration/contracts/claude-behaviour.test.ts:46`. A removal that
  followed a link would delete the real packages.
- The paths in `coverage/lcov.info` need no change; they are relative already (`scripts/check/coverage.mjs:100`).
- Its own trial is one coverage run in the copy.

## Consequences

- Good: a kill at any moment leaves the working tree as it was, also when coverage mode is started by hand.
- Good: no test file changes, no process is added, and the build that restored the bundles goes. The raw files no longer carry the map of a bundle, so they
  need less disk space. Whether the run gets shorter was not measured.
- Bad: one refusal is new, and C022-IF-002 does not name it: coverage mode no longer runs on bundles that are out of date. The full check builds
  first and is not affected. Whoever starts the step `coverage` alone builds first, also for C022-TS-118. The text of `docs/nfr-results.md` §4 says so
  (C022-DOD-013).
- Bad: a test that builds the same source in another folder is counted too, such as the control run of `claude-behaviour.test.ts`. The figure can rise
  slightly; it cannot fall because of this.
- `C001-TS-705` runs against the shipped bundle in the step `coverage` too. Its stability record says so, because the larger bundle was one of the
  suspected causes (survey §5).
- The trial of `C001-TS-705` against the mapped bundle stays possible: a variable, `SDD_TEST_TIMED_BUNDLE`, names the bundle that the test starts, and the
  test prints its path. With it the stability command always calls its result a trial.
- Components: C022-COMP-001 (step `coverage`), C022-COMP-002, C022-COMP-004 and C022-COMP-005 (the variable), C022-COMP-006 (text).
