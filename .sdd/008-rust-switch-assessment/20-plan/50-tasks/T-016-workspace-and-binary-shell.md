---
id: "C008-T-016"
title: "Cargo workspace, guard binary shell and stand-in"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-06"
status: todo
depends_on: [C008-T-005]
implements: [C008-REQ-103, C008-REQ-104, C008-REQ-105, C008-REQ-119, C008-REQ-120, C008-REQ-420]
satisfies_ac: [C008-AC-105.1, C008-AC-120.1, C008-AC-420.1]
verified_by: [C008-TC-119, C008-TC-149, C008-TC-154, C008-TC-155]
components: [C008-COMP-001, C008-COMP-009]
risk_refs: [C008-RISK-016]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-016 — Cargo workspace, guard binary shell and stand-in

## Intent

Create the Cargo workspace of C008-ADR-001 with its pinned toolchain and release profile, and the parts of the Rust guard
that do not depend on the rules: the argument check with its usage deny (C008-REQ-420; C008-ERR-001), the reading and
UTF-8 decoding of standard input, the fault seam after the read and before the decision (C008-REQ-120), the panic hook
that writes the C008-ERR-002 line and exits with 3 (C008-REQ-105), and the output writer with exit codes 0 and 2 and the
`\r` and `\n` escapes (C008-REQ-103, C008-REQ-104, C008-REQ-119; C008-IF-001). The library starts as an empty decision
that the next tasks fill. The fail-safe stand-in `c008-stand-in` is built here too (C008-ADR-008). This task starts the
box count of the port's time box (`10-strategy.md` §1 rule 1).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard` for the guard crate; `rest_of_spike`
for the workspace files and the stand-in

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/rust/Cargo.toml`, `spikes/c008/rust/Cargo.lock` | workspace with the members `rust-guard` and `stand-in`; release profile `opt-level = 3`, `lto = true`, `codegen-units = 1`, `strip = true`, `panic = "unwind"` (C008-ADR-001) |
| add | `spikes/c008/rust/rust-toolchain.toml` | the latest stable Rust of the day, exact version, edition 2024 (C008-ADR-006 item 4) |
| add | `spikes/c008/rust/.cargo/config.toml` | static C runtime on the `*-pc-windows-msvc` targets |
| add | `spikes/c008/rust/rust-guard/` | package `c008-rust-guard`: library `sdd_guard` (decision entry points returning "not ported" for now) and binary `sdd-guard` (arguments, standard input, seam, panic hook, output); crates of C008-ADR-004 item 1 only |
| add | `spikes/c008/rust/stand-in/` | package `c008-stand-in` with `--sleep <s>` and `--exit <code>` |
| modify | `spikes/c008/README.md` | the pinned Rust version and the build commands |

## Preconditions

- C008-T-005 done: the rows of C008-TS-119, C008-TS-149, C008-TS-154 and C008-TS-155 exist for `--only` runs.
- The Rust toolchain installed on REF-WIN by rustup at the pinned version.

## Step outline (no production code)

1. Install the toolchain; write the workspace files and the two packages; this task's first `rust_guard` line in the
   hours log, with its date, starts the box count: the time box counts the `rust_guard` hours logged from here on;
   C008-T-005's `rust_guard` hours stay in the bucket but outside the box count (`10-strategy.md` §1 rule 1). From
   this task's first session on, every session of C008-T-016 to C008-T-021 follows the start rule of rule 1 (Taking a
   limit): earlier review lines logged first, planned length in the note of its line, planned to end at or before 45
   hours of box count. A session that logs only `rest_of_spike` lines (workspace files, stand-in) is outside the start
   rule. When P-01 stops the port while this task is open, rule 1 (Early end of the port) closes it.
2. Write the binary shell: the argument check comes before reading standard input; the seam reads `SDD_TEST_FAULT` as a
   comma-separated list with the exact item `hook-decision-throw` (C008-IF-001 Fault injection); an unported decision
   ends as an internal fault for now, so that no unported path allows a call.
3. Write `c008-stand-in`.
4. Build the release profile; run the suite with `--only` on the rows of C008-TS-119, C008-TS-149, C008-TS-154 and the
   last row of C008-TS-155 (the other rows of C008-TS-155 need the path decision of C008-T-019).
5. Log the hours per bucket; commit by path.

## Verification

- `cargo build --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard -p c008-stand-in`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <Rust guard descriptor> --node <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev --only C008-TS-149` (and the same with `C008-TS-119`, `C008-TS-154`, `C008-TS-155:7`)
- After an early end of the port (`10-strategy.md` §1 rule 1): `cargo build --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-stand-in` succeeds, and the task report marks each command above that failed or was not run

## Done when

- [ ] The rows of C008-TS-119, C008-TS-149, C008-TS-154 and row 7 of C008-TS-155 pass in `--only` runs on REF-WIN
- [ ] The release build of both packages succeeds on REF-WIN; `Cargo.lock` is committed
- [ ] The hours log holds the start of the box count
- [ ] Or, when the port ended by the 90-hour stop or by P-01 while this task was open: the workspace files and `c008-stand-in` are committed and the stand-in builds (sessions booked `rest_of_spike`, outside the start rule), and the closing session of `10-strategy.md` §1 rule 1 (Early end of the port) listed in the task report each guard item above that does not hold, as a finding or as not run, and set the task `done` with the reason
- [ ] Progress reported
