---
id: "C008-T-021"
title: "Parity loop, CHG-004 writing rows and end of the port"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-06"
status: todo
depends_on: [C008-T-003, C008-T-019, C008-T-020]
implements: [C008-REQ-101, C008-REQ-102, C008-REQ-115, C008-REQ-116]
satisfies_ac: [C008-AC-101.2, C008-AC-102.3, C008-AC-115.1, C008-AC-116.1]
verified_by: [C008-TC-105, C008-TC-112, C008-TC-144, C008-TC-145, C008-TC-901]
components: [C008-COMP-001, C008-COMP-010]
risk_refs: [C008-RISK-001, C008-RISK-006, C008-RISK-007, C008-RISK-008, C008-RISK-016]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-021 — Parity loop, CHG-004 writing rows and end of the port

## Intent

Bring the Rust guard to dev parity on the final corpora, or to the stop limit, and end the port by the rule of
`10-strategy.md` §1 rule 1: fix the differing cases and failing rows that C008-T-019 and C008-T-020 listed, port the
writing rows that CHG-004's corpus tasks add once C004-T-013 is done (27 rows, shell corpus at 465 cases by the CHG-004
task texts; `30-impact/hotspots.md` §3 item 4), and write the end of the port with its reason, the box count, the
`rust_guard` total and the stretch decision into the hours log (C008-REQ-115; C008-CON-07). The list of ported TypeScript items is completed for
the line counts (C008-REQ-116). When the port ends by the 90-hour stop or by P-01 before this task starts, the closing
session of `10-strategy.md` §1 rule 1 (Early end of the port) closes the open port tasks, and this task runs only its
step 5.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard`, part `parity-fixes` for the fixes and
`code` for the writing rows of C004-T-013; `rest_of_spike` for the closing session that writes the end-of-port line and
completes `ported.ts` (`10-strategy.md` §1 rule 1, Taking a limit)

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `spikes/c008/rust/rust-guard/src/` | parity fixes; `writing_commands.rs` at the rows of the commit that holds C004-T-013 |
| modify | `spikes/c008/tools/effort/ported.ts` | the final list of ported items per module, with what each module ported in part does not reproduce |
| modify | `spikes/c008/records/hours-log.md` | the end-of-port line: date, reason (dev parity, 90-hour stop, or P-01's stop with P-01's words), box count, the limit it is checked against (45 or 90 hours), the last port session's planned length, hours, review line and overrun, `rust_guard` total, stretch step reached or not; for an end by the 90-hour stop or by P-01, the outcome of the release build at the stop (built, or its error) |

## Preconditions

- C008-T-003, C008-T-019 and C008-T-020 done; after an early end, C008-T-019 and C008-T-020 (and any other open port
  task) are set `done` by the closing session of `10-strategy.md` §1 rule 1 (Early end of the port), which then starts
  this task at step 5.
- For step 3 and the end by dev parity: C004-T-013 done and committed (cross-change; `10-strategy.md` §1 rule 3).

## Step outline (no production code)

1. Iterate in a dev worktree of the latest C008 commit: fix a differing case or a failing row, rerun its `--only` row or
   the parity driver, commit. Each fix is a `rust_guard` hour, part `parity-fixes`.
2. Before each `rust_guard` session (the closing session is exempt), apply the start rule of `10-strategy.md` §1
   rule 1 (Taking a limit): P-01's review lines of the earlier sessions are logged; the session states its planned length in the note of its line and is planned to end at
   or before 45 hours of box count while the box count is below 45, then at or before 90. Dev parity shown at the
   hand-back of a session that started below 45 hours meets the 45-hour test; later, the stretch step can no longer be
   reached. When no session can start under 90 hours, the port stops where it is (Q-timebox-01). P-01 may stop it
   earlier (`10-strategy.md` §5). While C004-T-013 is not committed and nothing else is left to fix, hand back and set
   the task `blocked` with that reason (`10-strategy.md` §1 rule 2, Waits).
3. When C004-T-013 is committed, update the Rust copy of the writing table to that commit's rows, and run the
   repository's `tests/guards/writing-commands.test.ts` there to confirm the TypeScript side is consistent
   (`npm test -- guards` in the dev worktree).
4. Dev parity is reached when, in a dev worktree of a C008 commit that holds C004-T-013, the parity driver shows 0
   differing decisions and 0 false allows for the Rust guard on both corpora and a full suite run has 0 failing rows.
5. Once the review line of the last port session is logged, a closing session booked `rest_of_spike` writes the
   end-of-port line with the box count that the log then gives, checks it against the limit plus the stated overrun of
   the last port session, completes `ported.ts`, logs its own hours and commits by path. The box count of that line is
   final; lines logged later do not change the end or the stretch decision. For an end by the 90-hour stop or by P-01,
   the closing session also runs the release build once and writes its outcome into the end-of-port line; a Rust guard
   that does not build at the stop is committed as it stands, and its build records will say "not-built" (C008-DOD-001,
   C008-DOD-003). After an early end, steps 1 to 4 are not run, and the task report says so.

## Verification

- Steps 1 to 4 run (no early end): `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <Rust guard descriptor> --node <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev` (full run, writes a dev record)
- Steps 1 to 4 run: `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/parity/run.ts --arm <Rust guard descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev`
- Step 3 run: `npm test -- guards` in the dev worktree passes
- End by the 90-hour stop or by P-01: `cargo build --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard` once in the closing session, its outcome in the end-of-port line; after an early end, each task of C008-T-016 to C008-T-020 that was open is `done` and its task report lists its open items
- The box count of the end-of-port line equals the sum of the `rust_guard` lines of C008-T-016 to C008-T-021 in the hours log and is at most its limit (45 hours for an end by dev parity with the stretch step reached, else 90) plus the stated overrun of the last port session; every port session line notes its planned length

## Done when

- [ ] The hours log holds the end-of-port line with its reason, the box count, the limit and the last session's overrun, the `rust_guard` total and the stretch decision, and for an end by the 90-hour stop or by P-01 the release build's outcome
- [ ] The Rust writing table equals the rows of `src/cli/writing-commands.ts` at the commit that holds C004-T-013, unless the port stopped before
- [ ] `ported.ts` lists the ported items of each of the seven modules, 0 included
- [ ] Progress reported
