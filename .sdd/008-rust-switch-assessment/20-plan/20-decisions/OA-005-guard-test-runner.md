---
id: "C008-OA-005"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "How the Rust guard test suite sits in a test runner"
---

# C008-OA-005 — How the Rust guard test suite sits in a test runner

## Problem

Decide how the Rust guard test suite (C008-COMP-015) runs its rows: every Examples row of C008-TS-101 to C008-TS-120
(other than the parity runs C008-TS-105 and C008-TS-112), C008-TS-149 and C008-TS-153 to C008-TS-155, each a case of
its own that carries its TS ID (C008-DOD-001). Architecture §10 item 7 names the two shapes in view: a script of its
own beside the parity driver, or a test-runner reporter that writes the guard test record.

Binding: a failing row is a finding (Q-parity-01): the suite writes the guard test record (C008-IF-011) and ends with
exit 0 whatever the outcomes, and ends non-zero, with no record, only with C008-ERR-005 or C008-ERR-006; a comparing
row whose fixed value the Node reference misses is a reference miss (C008-INV-42); the suite builds fixtures and
starts and reads processes with the parity driver's code (C008-CON-09); it is Node code (C008-COMP-015) run as
C008-ADR-002 sets; its own behaviour is checked by the suite test C008-TS-436 with stub arms (C008-DOD-010). The
spike's test command must pass on REF-WIN (C008-DOD-002, C008-DOD-006, C008-DOD-010), so it must not fail because the
Rust guard fails a row.

Out of scope: the content of the rows (the scenarios of C008-CAP-01); the parity runs (C008-COMP-006).

## Criteria

| Criterion | Weight |
|---|---|
| Finding semantics: record always written, exit 0 on failing rows, non-zero only on C008-ERR-005 or C008-ERR-006 | 30% |
| One code path with the parity driver (C008-CON-09) | 20% |
| Traceability: TS ID and Examples row visible per case in the output and the record | 15% |
| Low build and maintenance effort | 20% |
| Feedback while porting: run one row, read why it fails | 15% |

## Candidates

- **A — Record-first script:** `tools/guard-tests/run.ts` walks a row table (TS ID, row number, setup, starts,
  expectation), prints one line per row with its outcome, writes the guard test record and ends with exit 0; an
  `--only <TS ID>[:<row>]` option runs a subset during the port and writes no record.
- **B — node:test with a reporter:** each row is a `test()`; a custom reporter writes the record from the test events;
  a wrapper turns node's exit 1 on failing rows into exit 0 when the record exists.
- **C — Cargo integration tests:** `cargo test` files in the crate spawn the release build and the Node reference.
- **D — node:test, never failing:** each row is a `test()` that records its outcome in a collector and passes; an
  `after()` hook writes the record.
- **E — Script plus a strict adapter:** A, plus a `node:test` file that runs the same rows through the same engine and
  fails on any outcome other than pass, run by hand during the port.

## Scores

| Candidate | Finding semantics | One code path | Traceability | Low effort | Feedback while porting | Weighted |
|---|---|---|---|---|---|---|
| A — Record-first script | 5 | 5 | 5 | 4 | 3 | 4.50 |
| B — node:test with a reporter | 3 | 4 | 5 | 2 | 5 | 3.60 |
| C — Cargo integration tests | 2 | 1 | 4 | 3 | 5 | 2.75 |
| D — node:test, never failing | 4 | 5 | 5 | 4 | 3 | 4.20 |
| E — Script plus a strict adapter | 4 | 5 | 5 | 3 | 5 | 4.30 |

- **A.** The record and the exit code follow C008-IF-011 and Q-parity-01 directly; the engine is the driver's
  `tools/lib/`. Feedback 3: a filter and one line per row, but no runner integration.
- **B.** The runner decides pass and fail, so a run error and failing rows both end with exit 1 before the wrapper
  reinterprets them; the reporter rebuilds the record from events. Strong feedback (filters, diffs).
- **C.** `cargo test` cannot call the Node fixture builder, so fixtures, spawn and reading would be written twice
  (against C008-CON-09), and the components are Node code; `cargo test` exits non-zero on a failing test.
- **D.** Exit 0 comes naturally, but every row shows as passed in the runner's output while the record may say fail:
  misleading feedback (3) and a run error inside a hook must still be kept from writing a record (4).
- **E.** The same engine twice; the strict adapter must stay out of the spike's test command, or a failing row would
  fail C008-DOD-010's command and turn a finding into a failed DoD item (finding semantics 4); more code (3).

## Sensitivity

A leads E by 0.20, D by 0.30. E passes A if the weight of feedback while porting rises to about 30% at the expense of
effort (feedback 30%, effort 5%: A 4.35, E 4.60); that holds only if porting time dominates and runner integration is
preferred to a filter option. Raising E's finding-semantics score to 5 (a naming rule that keeps the adapter out of
the test command) would make E 4.60 against A 4.50, a near tie that A's smaller code would decide.

## Presented

1. A — Record-first script (Recommended)
2. E — Script plus a strict adapter
3. D — node:test, never failing

## Recommendation

**A**, because a script that owns its exit code meets Q-parity-01 and C008-IF-011 with no reinterpretation, shares the
driver's code path, and keeps a failing row out of every pass-or-fail command.

## Rejected

- B — node:test with a reporter: the runner's exit code must be reinterpreted, and run errors and failing rows look
  alike until the record is checked.
- C — Cargo integration tests: they cannot share the Node fixture and spawn code (C008-CON-09), and the component is
  specified as Node code.
