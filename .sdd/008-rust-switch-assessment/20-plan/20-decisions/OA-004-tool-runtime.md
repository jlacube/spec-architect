---
id: "C008-OA-004"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "Language and runtime of the spike tools"
---

# C008-OA-004 — Language and runtime of the spike tools

## Problem

Decide in which language and on which runtime the spike's tools run, and how they are run and tested: the parity
driver (C008-COMP-006), the Rust guard test suite (C008-COMP-015), the spike bench (C008-COMP-007), the REF-WIN build
step (C008-COMP-008), the effort recorder (C008-COMP-010), the report generator (C008-COMP-011) and the record helpers
of the probe kit (C008-COMP-009). Architecture §10 item 3 asks how the TypeScript imports run.

Binding: the driver, the suite and the bench are Node code that import `tests/guards/fixture.ts` unchanged (C008-COMP-006,
spec evidence E-22) and the bench times as spec evidence E-33 does; nothing is added to `package.json` (C008-CON-08);
REF-WIN runs Node v22.13.0 (spec evidence E-35). Facts read by the architect on 2026-11-28: `tests/guards/fixture.ts`
imports `../../src/hooks/guard-path.ts`, `../../src/hooks/input.ts` and `../helpers.ts` with `.ts` specifiers (lines
24-26); that import closure (`guard-path.ts`, `paths.ts`, `find.ts`, `input.ts`, `helpers.ts`) imports only `node:`
modules and other `.ts` files and holds no `enum`, `namespace`, parameter property or `__SDD_VERSION__`; `package.json`
already lists `ajv`, `esbuild` and `typescript` as development dependencies (lines 24-32).

Out of scope: how the guard tests sit in a test runner (C008-OA-005); the Rust crate (C008-OA-006).

## Criteria

| Criterion | Weight |
|---|---|
| Imports `tests/guards/fixture.ts` and its `src/` closure unchanged on Node v22.13.0 and on the runners | 30% |
| Fit with the spec: Node code for driver, suite and bench; bench timing as spec evidence E-33 | 25% |
| Nothing added to `package.json`, no new dependency | 20% |
| Low friction per run: one command, no build step to forget | 15% |
| Stable mechanism, not experimental | 10% |

## Candidates

- **A — Node type stripping:** the tools are TypeScript with erasable syntax only, run with
  `node --experimental-strip-types`, typechecked by a spike `tsconfig.json` with the repository's TypeScript.
- **B — esbuild bundle step:** the tools are TypeScript bundled by a spike build script with the repository's esbuild
  into the ignored `out/` folder, then run with plain `node`, as `scripts/test.mjs` does for the tests.
- **C — tsx from a spike package:** a `package.json` and lockfile in the spike folder with `tsx`; tools run with `tsx`.
- **D — Bun runs the tools:** Bun, already needed for the Bun arm, runs the TypeScript tools directly.
- **E — Plain JavaScript with a copy:** `.mjs` tools that copy the fixture code they need instead of importing it.

## Scores

| Candidate | Imports unchanged | Spec fit | Nothing added | Low friction | Stable | Weighted |
|---|---|---|---|---|---|---|
| A — Node type stripping | 5 | 5 | 5 | 5 | 3 | 4.80 |
| B — esbuild bundle step | 5 | 5 | 5 | 3 | 5 | 4.70 |
| C — tsx from a spike package | 5 | 5 | 2 | 4 | 4 | 4.15 |
| D — Bun runs the tools | 4 | 1 | 5 | 5 | 4 | 3.60 |
| E — Plain JavaScript with a copy | 1 | 4 | 5 | 5 | 5 | 3.55 |

- **A.** The closure uses `.ts` specifiers and erasable syntax only, so Node loads it as written; no file is added
  outside the spike. Stable 3: on v22.13.0 type stripping is behind an experimental flag and prints a warning.
- **B.** The method the repository's tests already use; plain JavaScript at run time. Friction 3: a bundle must be
  rebuilt after each edit, and a stale bundle can run old code into a record.
- **C.** Works, but adds `tsx` and its esbuild as a new dependency tree with its own install step.
- **D.** Spec fit 1: the components are specified as Node code, and timing spawns from a Bun process changes the
  method of spec evidence E-33. Imports 4: the fixture's `cmd.exe` child and link creation under Bun are not verified.
- **E.** Imports 1: a copy of the fixture code is a second reference beside C008-CON-03, the drift the corpora rule
  avoids, and C008-COMP-006 names the import unchanged.

## Sensitivity

A leads B by 0.10, a near tie. B passes A if the stability weight rises above about 20% at the expense of friction
(stability 20%, friction 5%: A 4.60, B 4.90); that is plausible only if a non-experimental runtime is valued above a
build-free run. A one-point lower imports score for A (a module of the closure turning out not to load) would also tie
them; the closure was read for this analysis and loads as written.

## Presented

1. A — Node type stripping (Recommended)
2. B — esbuild bundle step
3. C — tsx from a spike package

## Recommendation

**A**, because the tools run their committed source with one command and add nothing outside the spike. Near-tie
tie-breaker against B: with no build step, a record always comes from the source of the commit it names, and B stays a
small fallback (the same code plus a bundling step) if type stripping fails on a runner.

## Rejected

- D — Bun runs the tools: the components are Node code, and timing from a Bun process changes the method of spec
  evidence E-33.
- E — Plain JavaScript with a copy: a copy of the fixture code is a second reference against C008-CON-03 and
  C008-COMP-006.
