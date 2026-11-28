---
id: "C008-T-018"
title: "Node path and file-system rules in Rust"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-06"
status: todo
depends_on: [C008-T-016]
implements: [C008-REQ-101, C008-REQ-102]
satisfies_ac: [C008-AC-101.1]
verified_by: [C008-TC-103, C008-TC-104]
components: [C008-COMP-001]
risk_refs: [C008-RISK-001, C008-RISK-016]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-018 — Node path and file-system rules in Rust

## Intent

Port the path layer under both guards, the main fidelity risk of the port (C008-COMP-001; ideation survey E-15): the
functions of Node's `lib/path.js` that the modules call, in their `win32` and `posix` variants, `realpathSync.native` and
the hard-link count of `statSync` as libuv gives them, and the modules `src/io/paths.ts`, `src/io/repo-root.ts` and
`src/workspace/find.ts` on top (C008-ADR-004 items 5 and 6). The rules select `win32` or `posix` by the operating system
the guard runs on.

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rust_guard`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/rust/rust-guard/src/node_path.rs` | `resolve`, `isAbsolute`, `parse` (root), `dirname` in both variants, from Node's `lib/path.js` (MIT notice kept in the file); `win32.resolve` reads the `=<drive>:` variables for a drive-relative path |
| add | `spikes/c008/rust/rust-guard/src/node_fs.rs` | `realpath` by `std::fs::canonicalize` with the `\\?\` and `\\?\UNC\` prefixes removed as libuv removes them; errors mapped as `uv_translate_sys_error` maps them (MIT); hard-link count from `GetFileInformationByHandle` on Windows (handle opened as libuv's `stat` opens it), `MetadataExt::nlink` elsewhere |
| add | `spikes/c008/rust/rust-guard/src/paths.rs`, `repo_root.rs`, `find.rs` | ports of `src/io/paths.ts`, `src/io/repo-root.ts`, `src/workspace/find.ts`; the look-around of `src/io/paths.ts:156` written as code; patterns with ASCII classes (C008-ADR-004 item 4) |
| modify | `spikes/c008/rust/rust-guard/Cargo.toml` | `regex` with default features off and `std` only; `windows-sys` on the `*-pc-windows-msvc` targets only, with the features of the file-information call |
| modify | `spikes/c008/tools/effort/ported.ts` | the items of the three modules ported |

## Preconditions

- C008-T-016 done.

## Step outline (no production code)

1. Port the `node:path` functions first, with `#[cfg(test)]` cases taken from Node's own behaviour on REF-WIN (a small
   Node script in `spikes/c008/out/dev/` prints the reference values; it is not committed).
2. Port the file-system calls and the error mapping; check them on the hostile shapes of C008-TS-103 (links, junctions,
   NUL in a path) on REF-WIN.
3. Port the three modules from the HEAD of a dev worktree. `src/io/paths.ts` carries an uncommitted CHG-004 addition in
   the main working tree (`transcriptFolder`, `30-impact/hotspots.md`), which is not a guard function.
4. Spec observation, no workaround needed: C008-IF-001 Inputs names `CLAUDE_PLUGIN_DATA` as the only environment input,
   while `win32.resolve` also reads the `=<drive>:` variables; the port keeps Node's behaviour (C008-ADR-004,
   Consequences). Note it in the task report for the conductor; `10-strategy.md` §1 (Spec defects) already names the
   observation.
5. Add the ported items; log the hours; commit by path.

## Verification

- `cargo test --release --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard`
- `cargo tree -e normal --locked --manifest-path spikes/c008/rust/Cargo.toml -p c008-rust-guard` lists `regex`, its two crates and the `windows-sys` family only
- After an early end of the port (`10-strategy.md` §1 rule 1): the task report marks each command above that failed or was not run

## Done when

- [ ] The unit tests of the path and file-system ports pass on REF-WIN
- [ ] The library links only `regex` (and its two crates) and, on Windows, the `windows-sys` family
- [ ] Or, when the port ended by the 90-hour stop or by P-01 while this task was open: the closing session of `10-strategy.md` §1 rule 1 (Early end of the port) listed in the task report each item above that does not hold, as a finding or as not run, and set the task `done` with the reason
- [ ] Progress reported; the rows of C008-TS-103 and C008-TS-104 run in C008-T-019
