---
id: C007-ADR-001
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-001 — One TypeScript reader of the demo table, bundled for the eval cases when they load

## Context and problem

C007-IF-01 §2.4 fixes how a demo table is read, and C007-CON-06 allows one reading function. Three readers need it: the rule
module of `LINT-DEMO-001`, which is TypeScript in the bundle, the checks of runs F, L and R (C007-COMP-09), which Node loads
as plain `.mjs`, and C007-TS-152, which tests one of these checks without a session. C007-DOD-013 keeps `src/model/`,
`src/gate/` and the other rule modules as they are. Without a decision the evals get a second reader, as the archive-task
marker has one in `evals/chg005/archive-marker.mjs`, and the proof of C007-NFR-601 could read other rows than the lint.

## Considered options

`OA-004-demo-table-reader.md` (C007-OA-004) scores five candidates and presents two:

- **A — TypeScript module, bundled when a case file is loaded** (recommended, 4.80).
- **B — Build artefact** written by `scripts/build.mjs` (3.70).

## Decision outcome

**A.** It is the one candidate with one reading rule that fails before a paid session and adds nothing to the shipped packages.

1. **Reader.** `src/lint/demo-table.ts`, pure (C001-CON-13). From a parsed plan file, the profile and the change number it gives
   the demo tables with their header lines, the rows with their line, cells and milestone, the kind of a row, its absent
   parts, whether it is complete, and the listed reasons. The rule, the checks and the tests read rows through it only.
2. **How it reads.** The section Strategy of a lite plan is taken by the headings of the workspace parse, the one that the
   upgrade uses. Over the chosen lines one forward pass takes comments out; a fence and a comment do not open inside each
   other, the one that opens first holds until it ends, and a line left without text is dropped with its number kept. What
   remains goes through `parseBlocks()` and `tables()`, so cells, escaped pipes and separators are those of the existing
   helpers. IDs come from `findIds()`.
3. **Two small repetitions.** The bounds of a global item and the wrapper removal of `Reason` are written in the reader: the
   pattern `SCAN` and the loop of `liteMarked()` are not exported, and `src/model/` does not change (C007-CON-07).
4. **Rule.** `src/lint/rules/demo-001.ts`, one entry in `rules/index.ts`. It finds the milestones as LINT-PLAN-001 does, and
   "open" from the change folder, the frontmatter of `change.md` in the graph and the plan status of the spec facts. So
   `types.ts`, `engine.ts`, `spec-facts.ts` and `spec.ts` keep their text.
5. **Eval side.** The checks are `evals/chg007/plan-checks.ts` (C007-ADR-002) and import the reader. A case file gets them from
   a loader, `evals/harness/ts-module.mjs`, which bundles a TypeScript entry with the esbuild options of
   `scripts/generate.mjs` into `build/evals/`, one file per process, imports it and removes it. The case file awaits the
   loader when it is imported. Tests import `plan-checks.ts` and the reader directly.
6. **Entries of the Ordered task list** (C007-IF-01 §4). `hand-002.ts` exports no reader of them and may not change, so
   `plan-checks.ts` holds one, for the checks only. A supporting test holds it equal to LINT-HAND-002: on a hand-off whose
   entries have no path, that rule reports each entry with its line and task ID, and the test compares both lists.

## Consequences

- Good: one reading in C007-COMP-06 and C007-COMP-09 (C007-CON-06); the reader is typechecked and counts in C007-DOD-007; a
  missing esbuild, a syntax error or an import that does not resolve stops the runner call before any session.
- Good: no contract, no build output and no shipped file changes besides the bundle `sdd.mjs` (C007-CON-10).
- Bad: a type error stops no runner call, because esbuild checks no types; only `npm run typecheck`, a step of `npm run check`,
  does. Its `include` (`tsconfig.json:20`) holds `src/` and `tests/` and not `evals/`: the reader is always checked,
  `plan-checks.ts` only through the tests that import it statically (item 5).
- Bad: the three cases need the root `npm install`, which the other cases do not; `evals/README.md` gets one line on it.
- Bad: a fourth place holds esbuild options; a later change of the Node target must touch it too.
- Implementer trap: `tables()` gives a header in lower case and starts a table at the first row after a line that is no table
  line, so the pass of item 2 must keep fence lines in place.
- Affects C007-COMP-06, C007-COMP-09; constraints C007-CON-06, C007-CON-07, C007-CON-10, C007-CON-11.
