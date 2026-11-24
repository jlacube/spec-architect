---
id: C007-OA-004
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "Place and sharing of the demo-table reader"
---

# C007-OA-004 — Place and sharing of the demo-table reader

## Problem

C007-IF-01 §2.4 gives the reading rule of the demo table. C007-COMP-06 puts the reader into `src/lint/`, and C007-COMP-09
reads the generated plans by the same rule. Open: the module, and how the eval checks of runs F, L and R get it.

What binds the choice:

- C007-CON-06: one function reads the row form, and no second reading rule exists.
- C007-DOD-013: no file of `src/model/` or `src/gate/` and no other rule module changes. C001-NFR-503: one module per rule.
- C007-CON-10: no subcommand and no option of the sdd CLI is added. C007-CON-11: the rule opens one plan file.
- Constitution: TypeScript strict in `src/`; Node 20 is the minimum.

Facts (read at commit `6ae804b`):

- Eval cases are `.mjs` modules that Node runs unbundled. A search of `evals/` for `src/` finds fixture texts only: no
  case imports the CLI source today.
- Node on REF-WIN is 22.13.0 (`node -v`); the harness asks for 20.11 or later (`evals/README.md:9`). Node runs TypeScript
  without a flag from 22.18 on (C002-OA-007, candidate D).
- The parts that the rule needs exist in TypeScript: `findIds()` (`src/model/ids.ts:62`), `splitCells()`
  (`src/model/blocks.ts:46`), `tables()` (`src/lint/spec.ts:56`).
- Three entries bundle TypeScript with esbuild when they start: `scripts/generate.mjs:16-32`,
  `scripts/check/targets/run.mjs:16-33` and `scripts/release-check.mjs` (C002-ADR-003).
- CHG-005 copied a reading rule into its evals (`evals/chg005/archive-marker.mjs:5-7`, the archive-task marker).

Out of scope: what the checks check (C007-OA-005).

## Criteria

| Criterion | Weight |
|---|---|
| One reading rule | 35% |
| Small change surface | 20% |
| Early failure | 15% |
| Testable without a session | 15% |
| House pattern | 15% |

- **One reading rule:** the lint, the eval checks and the tests read a row by the same code.
- **Small change surface:** little change to the shipped bundle, to the build and to contracts.
- **Early failure:** a missing or outdated reader stops a run before its paid session.
- **Testable without a session:** C007-TS-152 runs the check in `npm run check`.
- **House pattern:** the form that the repository already uses.

## Candidates

- **A — TypeScript module, bundled when a case file is loaded:** a pure reader module in `src/lint/`, imported by the rule
  module; the eval checks are TypeScript too and import it; a small loader of the harness bundles them with esbuild.
- **B — Build artefact:** the same module; `scripts/build.mjs` writes it as a third bundle into `build/`, which the cases
  import.
- **C — Plain JavaScript module:** the reader as `.mjs` with JSDoc types, imported by the rule and by the cases.
- **D — Second reader in the evals:** an `.mjs` copy of the reading rule, held equal by a test that compares both.
- **E — Rows from the CLI:** `sdd lint --json` gives the rows that it read, and the cases use that output.

## Scores

| Candidate | One reading rule | Small change surface | Early failure | Testable without a session | House pattern | Weighted |
|---|---|---|---|---|---|---|
| A — TypeScript module, bundled when loaded | 5 | 4 | 5 | 5 | 5 | 4.80 |
| B — Build artefact | 5 | 3 | 2 | 4 | 3 | 3.70 |
| C — Plain JavaScript module | 3 | 2 | 5 | 5 | 1 | 3.10 |
| D — Second reader in the evals | 1 | 5 | 3 | 5 | 4 | 3.15 |
| E — Rows from the CLI | 5 | 1 | 4 | 3 | 1 | 3.15 |

- **A:** *Surface 4* — one new harness file. *Early failure 5* — the case file awaits the bundle when it is imported, before
  any session. *Testable 5* — tests import the same modules as they import `src/` today.
- **B:** *Surface 3* — the build script and its copy in coverage mode (`scripts/test.mjs:151-195`) get an output that no
  package ships. *Early failure 2* — an old bundle in `build/` is read without a word.
- **C:** *One rule 3* — it cannot import `findIds()` unbundled, so the ID form is written twice. *Surface 2* and *house 1* —
  source of the CLI outside the typecheck and outside the coverage of C001-NFR-502.
- **D:** *One rule 1* — two readings that a test compares on its own cases only.
- **E:** *Surface 1* — changes the report schema C001-IF-11 for a test purpose. *Testable 3* — the check needs a workspace
  where C007-TS-152 gives two files.

## Sensitivity

A scores at least as high as B on every criterion, so no weight puts B first. B overtakes A only if bundling when a case is
loaded does not work on the machine that runs the evals (A's testability and early failure at 1): then the three entries
named above would not work there either.

## Presented

1. A — TypeScript module, bundled when a case file is loaded (Recommended)
2. B — Build artefact

## Recommendation

**A.** One module, typed and covered like the rest of the CLI source, reaches the lint, the tests and the cases without a copy,
in a form that three scripts of the repository already use. No near tie: A leads B by 1.10.

## Rejected

- C — Plain JavaScript module: the ID form would be written twice, and the source would leave typecheck and coverage.
- D — Second reader in the evals: breaks C007-CON-06.
- E — Rows from the CLI: breaks C007-CON-10 in spirit and changes C001-IF-11, which the spec leaves as it is.
