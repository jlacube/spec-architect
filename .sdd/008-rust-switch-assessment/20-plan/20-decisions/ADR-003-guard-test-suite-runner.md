---
id: "C008-ADR-003"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-003 — Rust guard test suite as a record-first script

## Context and problem

The Rust guard test suite (C008-COMP-015) runs every Examples row of the Rust guard's scenarios on REF-WIN against the
release build and, where a row compares, the Node reference, and writes the guard test record (C008-IF-011). Under
Q-parity-01 a failing row is a finding: the suite writes its record and ends with exit 0; it ends non-zero, with no
record, only with C008-ERR-005 or C008-ERR-006; a reference miss is recorded as such (C008-INV-42) and refused later by
the report generator (C008-ERR-014). Test runners end non-zero on a failing test, so a runner-based suite would either
fail the spike's test command on a finding or need its exit code reinterpreted. Architecture §10 item 7 leaves the
shape to this phase.

## Considered options

Analysis: [C008-OA-005](OA-005-guard-test-runner.md).

- A — Record-first script (4.50, recommended).
- E — Script plus a strict `node:test` adapter (4.30).
- D — `node:test` with tests that never fail (4.20).
- Rejected: B — `node:test` with a reporter (exit code reinterpreted); C — cargo integration tests (cannot share the
  Node fixture code, C008-CON-09).

## Decision outcome

Chosen: **A — record-first script**, because a script that owns its exit code meets Q-parity-01 and C008-IF-011 with
no reinterpretation and keeps a finding out of every pass-or-fail command.

1. **Rows as data.** `spikes/c008/tools/guard-tests/rows.ts` holds one entry per Examples row: TS ID, row number
   (1-based, in the order of the Examples table), the fixture it needs, the guard form and hook input, the environment
   (with `SDD_TEST_FAULT` only in the rows of C008-TS-119, C008-TS-154 and C008-TS-155, for the Rust guard only), the
   expectation, and whether the row compares with the Node reference.
2. **Engine.** `run.ts` checks both arm descriptors (C008-ERR-005), builds the fixtures (C008-ERR-006), runs each row
   through `tools/lib/` (the fixture, hook-input, environment, spawn and reading code of the parity driver;
   C008-CON-09), gives each row the outcome pass, fail or reference miss, removes the fixtures, writes the record into
   the given output folder and ends with exit 0. It prints one line per row (`<TS ID> row <n>: <outcome>`) and a
   summary line (Architecture §6, Observability).
3. **Porting loop.** `--only <TS ID>[:<row>]` runs a subset and writes no record, so the implementer can iterate on one
   row; only a full run writes the guard test record that C008-DOD-001 reads.
4. **Row coverage.** A tool test (in `tools/test/`) reads the Examples tables of the listed scenarios from
   `10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md` and checks that `rows.ts` has exactly one entry
   per row, so that a row cannot go missing from the record.
5. **Suite test.** C008-TS-436 runs the engine against stub arms (small Node scripts that answer with chosen exit
   codes and lines) under `node --test` (C008-ADR-002); this file belongs to the spike's test command, the run against
   the real Rust guard never does.
6. **Rust-internal tests.** `#[cfg(test)]` unit tests inside the crate (for the JSON reader and the ported path
   functions of C008-ADR-004) are allowed as development aids; their lines count as Rust test lines of the effort
   record (C008-IF-007) and they are no DoD evidence.

## Consequences

- Good: the finding semantics of Q-parity-01 hold by construction; the spike's test command passes or fails on the
  tools only, never on the port's progress (C008-DOD-010).
- Good: one code path with the parity driver (C008-CON-09); each case carries its TS ID and row in the output and the
  record (C008-DOD-001).
- Bad: no test-runner integration while porting; the `--only` option and the per-row lines are the feedback.
- Risk: a row table written by hand can drift from the scenarios; the row-coverage test catches missing or extra rows,
  not a wrong expectation, which the reference-miss outcome and C008-ERR-014 catch for comparing rows.
- Affected: C008-CON-06, C008-CON-09; C008-COMP-015, C008-COMP-006 (shared `tools/lib/`), C008-COMP-011 (reads the
  record).
