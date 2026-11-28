---
id: "C008-T-019"
title: "Path guard decision"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-06"
status: todo
depends_on: [C008-T-017, C008-T-018]
implements: [C008-REQ-101, C008-REQ-103, C008-REQ-104, C008-REQ-119]
satisfies_ac: [C008-AC-101.1, C008-AC-101.2, C008-AC-101.3, C008-AC-103.1, C008-AC-104.1, C008-AC-119.1, C008-AC-120.2]
verified_by: [C008-TC-101, C008-TC-103, C008-TC-104, C008-TC-105, C008-TC-106, C008-TC-113, C008-TC-114, C008-TC-115, C008-TC-116, C008-TC-117, C008-TC-118, C008-TC-153, C008-TC-155]
components: [C008-COMP-001]
risk_refs: [C008-RISK-001, C008-RISK-016]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-019 — Path guard decision

## Intent

Port `src/hooks/guard-path.ts`: the `guard-path` form decides allow or deny as `sdd guard-path` does for the same hook
input, working folder, environment and file system, with the memory folder of the Architect agents, and answers by exit
code and at most one escaped standard-error line (C008-REQ-101, C008-REQ-103, C008-REQ-104, C008-REQ-119). A dev parity
run over the path corpus shows where the port still differs.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/rust/rust-guard/src/guard_path.rs` | port of `decidePath` and its helpers, with the deny message of the Node arm and the target path written as given, line feeds and carriage returns escaped (C008-IF-001 Output) |
| modify | `spikes/c008/rust/rust-guard/src/main.rs` | the `guard-path` form wired to the decision |
| modify | `spikes/c008/tools/effort/ported.ts` | the items of `hooks/guard-path.ts` ported |

## Preconditions

- C008-T-017 and C008-T-018 done.

## Step outline (no production code)

1. Port the decision from the HEAD of a dev worktree, branch by branch in the order of C008-TS-101's rows.
2. Run the suite with `--only` per TS ID of `verified_by` other than C008-TS-105; fix until each row passes or is a
   listed finding.
3. Run the parity driver with the Rust guard over the corpora of the dev worktree into `spikes/c008/out/dev/`; the path
   cases are C008-TS-105's dev reading. List the differing path cases in the task report.
4. Add the ported items; log the hours; commit by path.

## Verification

- `cargo build --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/guard-tests/run.ts --rust <Rust guard descriptor> --node <Node arm descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev --only C008-TS-101` (and each other TS ID of `verified_by` but C008-TS-105)
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/parity/run.ts --arm <Rust guard descriptor> --commit <dev worktree HEAD> --out spikes/c008/out/dev`
- After an early end of the port (`10-strategy.md` §1 rule 1): the task report marks each command above that failed or was not run

## Done when

- [ ] Every row of C008-TS-101, C008-TS-103, C008-TS-104, C008-TS-106, C008-TS-113 to C008-TS-118, C008-TS-153 and C008-TS-155 that uses the `guard-path` form passes, or is listed in the task report as a finding
- [ ] The dev parity result's differing path cases are listed in the task report
- [ ] Or, when the port ended by the 90-hour stop or by P-01 while this task was open: the closing session of `10-strategy.md` §1 rule 1 (Early end of the port) listed in the task report each item above that does not hold, as a finding or as not run, and set the task `done` with the reason
- [ ] Progress reported
