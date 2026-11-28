---
id: "C008-T-024"
title: "REF-WIN builds and spike test report at commit C"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-08"
status: todo
depends_on: [C008-T-023]
implements: [C008-REQ-201, C008-REQ-202, C008-REQ-210, C008-REQ-211]
satisfies_ac: [C008-AC-201.1, C008-AC-202.1, C008-AC-210.1, C008-AC-211.1]
verified_by: [C008-TC-201, C008-TC-202, C008-TC-221, C008-TC-222, C008-TC-908, C008-TC-911]
components: [C008-COMP-008, C008-COMP-003, C008-COMP-001]
risk_refs: []
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-024 — REF-WIN builds and spike test report at commit C

## Intent

In the measurement worktree, run the build step of C008-T-008 at commit C: the REF-WIN build records of the Rust guard
and the Bun arm, the record of the Node arm's `sdd.mjs`, and the arm descriptors that every later REF-WIN run uses
(C008-REQ-201, C008-REQ-210, C008-REQ-211). A build that fails is recorded "not-built" and the spike goes on
(C008-REQ-202). Then run the spike's test command at commit C once, so that one test report is the evidence of the
automated scenarios of C008-DOD-002, C008-DOD-006, C008-DOD-010 and, when the stretch step was completed, C008-DOD-009.

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/build/` | the three REF-WIN build records of commit C, copied from the worktree |
| add | `spikes/c008/records/test-reports/` | the output of the spike's test command at commit C (TAP or spec reporter), LF only, with the Node version and the date |
| add | `spikes/c008/records/licence/` | when the stretch step was reached and the server built: `licence-c008-rust-sdd-mcp-windows-x64.json` from the licence check at commit C |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-002, C008-DOD-006, C008-DOD-010 (and C008-DOD-009 when the stretch step was completed): the test report path and commit C |

## Preconditions

- C008-T-023 done. A shell without `NODE_OPTIONS` (`10-strategy.md` §1 rule 9).

## Step outline (no production code)

1. Run the build step in the worktree with `--commit <C>` and `--out` a folder of the worktree's `spikes/c008/out/`;
   the executables stay in the ignored `out/` folder, identified by their SHA-256 in the records (Architecture §4).
   When the stretch step was reached (completed or not), also build the server in the worktree with
   `cargo build --release --locked -p c008-rust-sdd-mcp --manifest-path spikes/c008/rust/Cargo.toml`, since the build
   step builds the guard only (C008-T-008) and the stretch tests need the server's release build (fixture F13). When
   `stretch-step.md` states "reached, not completed", a failed server build, or a missing package when the record
   states "no server code", is no tool defect: its error is noted in the test report beside the stretch tests, and it
   goes to P-01 with the stretch items of rule 1 at the close (C008-T-036).
2. Run the spike's test command in the worktree with a reporter that writes to a file; every test must pass. A failing
   tool test is a defect of the tool: fix it on `main`, and the conductor decides whether commit C is cut again. When
   `stretch-step.md` states "reached, not completed", the stretch tests C008-TS-314 to C008-TS-316 are reported as they
   stand (absent when there is no server code) and are no tool defect; their outcome goes to P-01 with the stretch items
   of rule 1 (C008-DOD-009, C008-DOD-011, DOD-G-01) at the close (C008-T-036).
3. When the stretch step was reached and the server built, run the licence check for `c008-rust-sdd-mcp` on
   `x86_64-pc-windows-msvc`. Only a server that built gets this file, and the effort recorder reads its presence as
   "built" (C008-T-014).
4. Copy the records and the report into the main working tree with LF endings; fill the evidence rows; log the hours;
   commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/build/run.ts --commit <C> --out spikes/c008/out/measured` in the worktree ends with exit 0
- Stretch step reached: `cargo build --release --locked -p c008-rust-sdd-mcp --manifest-path spikes/c008/rust/Cargo.toml` in the worktree builds the server; with "reached, not completed", it builds or its build failure is noted in the committed test report
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test "spikes/c008/tools/test/**/*.test.ts"` in the worktree ends with exit 0; with "reached, not completed", its only failing tests are stretch tests

## Done when

- [ ] Three REF-WIN build records of commit C are committed; each is valid against C008-IF-005 and names a clean `src/` checkout
- [ ] The test report of commit C is committed and shows every test passing, the stretch tests excepted only when `stretch-step.md` states "reached, not completed"; in that outcome it also notes the server build's failure, if any
- [ ] Progress reported
