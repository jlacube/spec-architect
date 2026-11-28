---
id: "C008-T-004"
title: "Rust guard test suite engine and guard test record"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-02"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-419]
satisfies_ac: [C008-AC-419.1]
verified_by: [C008-TC-436, C008-TC-912]
components: [C008-COMP-015]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-004 — Rust guard test suite engine and guard test record

## Intent

Write the record-first script of C008-ADR-003 that runs the rows of the Rust guard's scenarios against the Rust guard
and, for a comparing row, the Node reference, through the library of C008-T-002 (C008-CON-09), and writes the guard test
record of C008-IF-011 with the outcomes pass, fail or reference miss (C008-INV-42). A failing row is a finding: the script
ends with exit 0 and writes its record; it ends non-zero with no record only on C008-ERR-005 or C008-ERR-006
(C008-COMP-015). The rows themselves come in C008-T-005.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`. The engine is tooling, like the
parity driver: it runs any arm in either slot through the shared library, and its own test C008-TS-436 runs on stub
arms; no part of it would be ported in a migration. The rows it runs are the Rust guard's tests and are booked in
`rust_guard`, part `tests` (C008-T-005; `10-strategy.md` §1 rule 1).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/guard-tests/run.ts` | options of `10-strategy.md` §1 rule 12; checks both arm descriptors; builds the path and shell fixtures; runs each row (the Rust guard, then the Node reference with the same input, working folder, environment and fixture where the row compares); concurrent starts for rows that ask for them; outcome per row; prints `<TS ID> row <n>: <outcome>` and a summary line; writes the record; `--only` writes none (C008-ADR-003 items 2, 3) |
| add | `spikes/c008/tools/guard-tests/rows.ts` | the row type (TS ID, row number, fixture, form, arguments, input or raw stdin, environment, working folder, expectation, comparing or not) and an empty table |
| add | `spikes/c008/tools/test/guard-suite.test.ts` | suite test C008-TS-436 with two stub arms named by descriptors, one per slot (C008-CAP-04 acceptance, Suite test) |
| add | `spikes/c008/tools/test/guard-rows-coverage.test.ts` | row-coverage test of C008-ADR-003 item 4: reads the Examples tables of the listed scenarios from `10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md` of the change folder that `tools/lib/roots.ts` finds (live or archived, C008-T-002) and checks one table entry per row |

## Preconditions

- C008-T-002 done.

## Step outline (no production code)

1. Write the engine. `SDD_DEBUG` and `SDD_TEST_FAULT` are removed from every start; `SDD_TEST_FAULT` is set only for the
   Rust slot and only in the rows of C008-TS-119, C008-TS-154 and C008-TS-155 (C008-COMP-015).
2. Give a comparing row the outcome reference miss when the Node reference misses the value that the row fixes, fail when
   only the Rust guard misses it, pass otherwise (C008-CAP-01 acceptance, Untagged; C008-INV-42).
3. Remove every fixture folder at the end of the run in every outcome, with the removal of C008-T-003 once it exists.
4. Write the suite test C008-TS-436 with stub arms, and the coverage test; the coverage test fails until C008-T-005 fills
   the table, so it is marked as expected to fail in this task only.
5. Log the hours; commit by path.

## Verification

- `node node_modules/typescript/bin/tsc -p spikes/c008/tools/tsconfig.json`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-436" "spikes/c008/tools/test/**/*.test.ts"`

## Done when

- [ ] C008-TS-436 passes on REF-WIN, each Examples row a case
- [ ] The record of the suite test is valid against C008-IF-011
- [ ] Progress reported
