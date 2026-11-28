---
id: "C008-T-022"
title: "Stretch step: Rust sdd-mcp server, or the not-reached record"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-07"
status: todo
depends_on: [C008-T-021]
implements: [C008-REQ-308, C008-REQ-309]
satisfies_ac: [C008-AC-308.1, C008-AC-309.1]
verified_by: [C008-TC-314, C008-TC-315, C008-TC-316]
components: [C008-COMP-013, C008-COMP-014]
risk_refs: [C008-RISK-005, C008-RISK-016]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-022 — Stretch step: Rust sdd-mcp server, or the not-reached record

## Intent

Take the branch that the end-of-port line of C008-T-021 sets (C008-CON-07). **Reached:** build the Rust sdd-mcp server of
C008-COMP-013, an MCP stdio server on `rmcp` that completes the initialisation handshake and serves `write_file` with the
result of the TypeScript sdd MCP server for the same call, calling the path decision of the Rust guard's library with the
memory folder off (C008-REQ-308, C008-REQ-309; C002-IF-002), with its comparison tests, under the limit of 16 hours of
`mcp_server` (Q-stretch-01; `10-strategy.md` §1 rule 1, Stretch limit and Taking a limit). It lands before the freeze,
so that its lines are counted at the comparison commit (C008-IF-007 `lines.commit`). **Reached, not completed:** when no
session can start under the 16-hour limit, or at P-01's earlier stop, the server's code is committed as it stands and
the record states "reached, not completed"; the freeze then proceeds. **Not reached:** write the record that states it,
with the box count against the 45-hour time box (C008-DOD-009); the task is then an S.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `mcp_server` for the sessions of the reached step;
`rest_of_spike` for the closing session that writes `stretch-step.md`, and for the whole task when not reached

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/stretch-step.md` | every branch: the outcome (completed, reached not completed, or not reached), the box count and the `rust_guard` total against the 45-hour time box, the date; when reached, the `rmcp` version, the stretch figure (the sum of the `mcp_server` lines), the 16-hour limit, and the last session's planned length, hours, review line and overrun (`10-strategy.md` §1 rule 1, Taking a limit), or P-01's words for an earlier stop; when reached but not completed, whether the server builds, which of C008-TS-314 to C008-TS-316 pass and which do not, and the note that the stretch items (C008-DOD-009, C008-DOD-011, and DOD-G-01 for C008-TS-314 to C008-TS-318 and C008-TS-417) go to P-01 at the close as a waiver or a spec revision (C008-T-036) |
| add | `spikes/c008/rust/rust-sdd-mcp/` | reached only: package `c008-rust-sdd-mcp` with `rmcp` at the latest 3.x release of the day as an exact requirement (C008-ADR-006 item 4); one tool, `write_file` |
| modify | `spikes/c008/rust/Cargo.toml`, `spikes/c008/rust/Cargo.lock` | reached only: the new member |
| add | `spikes/c008/tools/test/stretch-mcp.test.ts` | reached only: C008-TS-314 to C008-TS-316; the TypeScript server bundled with the repository's esbuild from `src/mcp/server.ts`, with the options that `scripts/build.mjs` uses for `sdd-mcp.mjs`, into `spikes/c008/out/ts-mcp/`, never by `npm run build` |

## Preconditions

- C008-T-021 done; its end-of-port line says whether the stretch step is reached.

## Step outline (no production code)

1. Not reached: write `stretch-step.md`, log the hours, commit by path; the task is done.
2. Reached: create the package; write the handshake, the tool list and `write_file`, which writes the file or returns the
   error result with the code of C002-IF-002.
3. Write the tests: each call runs on both servers, each in its own copy of the path fixture, and the results are
   compared (C008-TS-315, C008-TS-316); the TypeScript bundle is built into `spikes/c008/out/` so that `sdd.mjs` and
   `build/` of the worktree stay as committed.
4. Run the licence check of C008-T-009 for `c008-rust-sdd-mcp` on `x86_64-pc-windows-msvc`, the target it is built for,
   into `spikes/c008/out/dev/`; C008-T-024 runs it again at commit C into the records.
5. Before each `mcp_server` session (the closing session is exempt), apply the start rule of `10-strategy.md` §1
   rule 1 (Taking a limit): P-01's review lines of the earlier sessions are logged, and the session states its planned length, at most the time left to 16 hours of
   stretch figure, in the note of its line. The step is completed when C008-TS-314 to C008-TS-316 pass at a hand-back.
   When no session can start under the limit, or when P-01 stops the step earlier, stop where the work stands: the last
   session commits the server's code and its tests as they are (Q-stretch-01). Inform P-01 through the conductor; no
   decision is needed before the freeze. Note in the task report that the stretch items of rule 1 (C008-DOD-009,
   C008-DOD-011, DOD-G-01) go to P-01 at the close.
6. Once the review line of the last `mcp_server` session is logged, a closing session booked `rest_of_spike` builds the
   server once, runs the stretch tests once, and writes `stretch-step.md` with the outcome, the stretch figure that the
   log then gives, the build outcome and which stretch tests pass; it logs its own hours and commits by path. When P-01
   stopped the step before its first `mcp_server` session, the record states the outcome "reached, not completed" with
   a stretch figure of 0 and "no server code" as the build outcome. The figure is final: no task logs `mcp_server` after
   it, so it equals the `mcp_server` figure of the effort record, which the recorder writes from this record's outcome
   (C008-T-014, C008-T-032).

## Verification

- Completed: `cargo build --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-sdd-mcp`; reached, not completed: the same command's outcome, built, failed or no server code, is stated in `stretch-step.md`
- Reached: `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "C008-TS-31[4-6]" "spikes/c008/tools/test/**/*.test.ts"` (completed: every test passes; reached, not completed: its outcome per test, or that no stretch test exists yet, is stated in `stretch-step.md`)
- Every branch: `spikes/c008/records/stretch-step.md` exists, states its outcome and names the box count; when reached, its stretch figure equals the sum of the `mcp_server` lines of the hours log and is at most 16 hours plus the stated overrun of the last session, or the record gives P-01's words for an earlier stop; every `mcp_server` session line notes its planned length

## Done when

- [ ] Completed: C008-TS-314 to C008-TS-316 pass on REF-WIN at a hand-back whose stretch figure is at most 16 hours plus the stated overrun of that session; or reached, not completed: the record states it with both hour figures, the limit and the overrun or P-01's stop, and the server's code is committed as it stands; or not reached: the record states it with the box count against the time box (C008-DOD-009)
- [ ] Progress reported
