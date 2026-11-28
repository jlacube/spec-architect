---
id: "C008-ADR-002"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-002 — Spike tools in TypeScript, run by Node's type stripping

## Context and problem

The parity driver, the Rust guard test suite and the spike bench are Node code that import `tests/guards/fixture.ts`
unchanged (C008-COMP-006, C008-COMP-015, C008-COMP-007), and that file imports `.ts` modules of `src/`. The REF-WIN
build step, the effort recorder, the report generator and the probe-record helpers need a language as well
(C008-COMP-008, C008-COMP-010, C008-COMP-011, C008-COMP-009). Nothing may be added to `package.json` (C008-CON-08), so
the tools cannot be wired into `npm test` or `npm run check`, and REF-WIN runs Node v22.13.0 (spec evidence E-35).
Architecture §10 item 3 leaves open how the TypeScript imports run; the spec leaves open how the tools are run and
tested.

## Considered options

Analysis: [C008-OA-004](OA-004-tool-runtime.md).

- A — Node type stripping (4.80, recommended).
- B — esbuild bundle step into `out/` (4.70, near tie).
- C — tsx from a spike-local package (4.15).
- Rejected: D — Bun runs the tools (not Node code; changes the timing method); E — plain JavaScript with a copy of the
  fixture code (a second reference against C008-CON-03).

## Decision outcome

Chosen: **A — Node type stripping**, because the tools run their committed source with one command and add nothing
outside the spike; near-tie tie-breaker against B: no build step means no stale bundle between an edit and a record,
and B remains a small fallback.

1. **Language.** Every tool under `spikes/c008/tools/` (C008-ADR-001) is TypeScript with erasable syntax only. The
   spike's `tools/tsconfig.json` sets `strict`, `noEmit`, `allowImportingTsExtensions` and `erasableSyntaxOnly`, and
   includes the spike tools and the files they import; it is checked with the repository's TypeScript
   (`node_modules/.bin/tsc -p spikes/c008/tools/tsconfig.json`), not by the root `npm run typecheck`.
2. **Running.** Each tool is one entry file started as
   `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/<tool>/run.ts <arguments>`,
   from the repository root of the measurement worktree on REF-WIN (C008-ADR-001) or of the runner checkout
   (C008-ADR-006). The flags go on the command line, never through `NODE_OPTIONS`, so the Node processes a tool starts
   (the Node arm, the Node reference) start exactly as a host starts them. The README lists every command and its
   arguments.
3. **Testing.** The tools' own tests (the driver tests of C008-DOD-002, the bench tests of C008-DOD-006, the generator
   tests and the suite test C008-TS-436 of C008-DOD-010) are `node:test` files under `spikes/c008/tools/test/`, run on
   REF-WIN with `node --experimental-strip-types --test "spikes/c008/tools/test/**/*.test.ts"`. Each test name starts
   with its TS ID and, for a scenario outline, its Examples row. This is the spike's test command that DOD-G-02 refers
   to; it never includes a run against the Rust guard whose outcome depends on the port (C008-ADR-003).
4. **Libraries.** Node built-ins; the report generator validates records with the repository's `ajv` (its 2020-12
   build) against the schemas of `10-spec/50-interfaces/`, read in place. No other package. The runner jobs need no
   `npm ci` for the tools, since the driver and the bench import only `node:` modules and the fixture closure.

## Consequences

- Good: no build step and no new dependency; C008-CON-08 holds; the fixture closure loads as written (C008-OA-004,
  Problem), so C008-CON-03 and C008-CON-09 rest on the corpora's own code.
- Good: one runtime for every tool, so the shared `tools/lib/` serves the driver and the suite by one code path
  (C008-CON-09).
- Bad: type stripping is experimental on v22.13.0 and prints a warning (suppressed by the flag above); a module added
  to the fixture closure with non-erasable syntax would stop the tools. Fallback: bundle with the repository's esbuild
  (C008-OA-004, candidate B), a change confined to the spike.
- Risk: a `NODE_OPTIONS` value set in the implementer's shell would reach the Node arm through the parent environment
  (C008-REQ-108 and C008-REQ-214 remove only `SDD_DEBUG`, `SDD_TEST_FAULT` and, outside the compile-cache
  configuration, `NODE_COMPILE_CACHE`) and change its start-up. The README requires a shell without `NODE_OPTIONS`
  for every measured run; whether the spec should remove it too is reported to the conductor.
- Affected: C008-CON-08, C008-CON-09; C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010,
  C008-COMP-011, C008-COMP-015.
