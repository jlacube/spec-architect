---
id: "C008-T-005"
title: "Row table of the Rust guard tests, checked on the Node reference"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-02"
status: todo
depends_on: [C008-T-004]
implements: []
satisfies_ac: [C008-AC-101.1, C008-AC-101.3, C008-AC-102.1, C008-AC-102.2, C008-AC-103.1, C008-AC-104.1, C008-AC-105.1, C008-AC-119.1, C008-AC-120.1, C008-AC-120.2, C008-AC-420.1]
verified_by: [C008-TC-101, C008-TC-102, C008-TC-103, C008-TC-104, C008-TC-106, C008-TC-107, C008-TC-108, C008-TC-109, C008-TC-110, C008-TC-111, C008-TC-113, C008-TC-114, C008-TC-115, C008-TC-116, C008-TC-117, C008-TC-118, C008-TC-119, C008-TC-120, C008-TC-149, C008-TC-153, C008-TC-154, C008-TC-155, C008-TC-912, C008-TC-913]
components: [C008-COMP-015]
risk_refs: [C008-RISK-019]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-005 — Row table of the Rust guard tests, checked on the Node reference

## Intent

Fill `rows.ts` with one entry per Examples row of C008-TS-101 to C008-TS-120 (without the parity runs C008-TS-105 and
C008-TS-112), C008-TS-149 and C008-TS-153 to C008-TS-155: 101 rows by the current tables (C008-DOD-001;
C008-ADR-003 item 1). Then run the full suite with a stub in the Rust slot, so that every comparing row whose fixed value
the Node reference misses shows now, before any Rust code exists, as a defect of the row (C008-DOD-019; C008-ERR-014).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard`, part `tests`: the rows are the Rust
guard's tests (C008-REQ-115, C008-INV-28; C008-COMP-015). These hours count in the bucket and in the extrapolated effort
but not in the box count of the port's time box, which starts with C008-T-016 (`10-strategy.md` §1 rule 1).

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `spikes/c008/tools/guard-tests/rows.ts` | the 101 rows: TS ID, row number in table order, fixture (path, shell or both), form and arguments, hook input built from the Architect input of the Shared terms or raw stdin, environment (with `SDD_TEST_FAULT` values of C008-TS-119, C008-TS-154, C008-TS-155 for the Rust slot), working folder, expectation (exit code, rule code, stream checks, escaped text, file-list equality for C008-TS-106) and the comparing flag of the rows that C008-CAP-01 acceptance names |
| modify | `spikes/c008/tools/test/guard-rows-coverage.test.ts` | the expected-failure mark of C008-T-004 removed |

## Preconditions

- C008-T-004 done.

## Step outline (no production code)

1. Write the rows table by table, in the order of `10-spec/20-capabilities/CAP-01-rust-guard-parity/acceptance.md`.
   Placeholders `{repo}`, `{repo2}`, `{repolink}`, `{outside}` resolve on the fixture of the run; `{REPO}` of
   C008-TS-104 row 3 is `{repo}` in upper case; long values (1 MiB content, 240-character names, 9,997 characters "a")
   are built by code, not written out.
2. Run the coverage test until it passes: one entry per row, no extra entry.
3. Run the full suite in a dev worktree with the allow-all stub arm of C008-T-004 in the Rust slot and the Node
   reference of that worktree, into `spikes/c008/out/dev/`.
4. Read the record: `reference_misses` must be 0. For each reference miss, check the row against the table first; when
   the row matches the scenario as written, the scenario's fixed value is wrong for the Node arm: open a defect with
   `sdd defect add --ref <TS ID> --summary "<row, fixed value, Node reading>"` and set this task `blocked` until the
   spec is revised (`10-strategy.md` §1, Spec defects).
5. Log the hours in `rust_guard`, part `tests`; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "coverage" "spikes/c008/tools/test/**/*.test.ts"`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <stub descriptor> --node <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev` ends with exit 0 and prints 101 row lines

## Done when

- [ ] The coverage test passes: one entry per Examples row of the listed scenarios
- [ ] The dev guard test record has `reference_misses` 0, or each reference miss has an open defect and the task is `blocked`
- [ ] Progress reported
