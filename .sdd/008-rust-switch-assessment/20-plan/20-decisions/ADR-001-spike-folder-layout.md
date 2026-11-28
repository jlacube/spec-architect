---
id: "C008-ADR-001"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-001 — Spike folder, crate layout and measurement worktree

## Context and problem

The spike adds a Rust crate, a set of tools, a probe kit, a runner workflow and about a hundred record files beside a
shipped runtime that must not change (C008-CON-01, C008-CON-08, C008-NFR-401, C008-DOD-017). Architecture §10 items 1
and 6 leave to this phase the spike folder, the records folder, the workflow file name and how the runs relate to the
comparison commit; C008-IF-009 §1 asks for one committed folder for the records, the summary and the report, and a
path for the go/no-go record inside the change folder. Without a decision each tool would pick its own place, and a
spike test under `tests/` would enter `npm test` (C008-OA-003, Problem).

Two facts shape the runs. The working tree holds uncommitted edits of another change, three of them in
`tests/guards/bash-corpus.json` (spec evidence E-19), which the parity driver refuses (C008-ERR-004). And the
comparison commit fixes the corpora, the source of both TypeScript arms and the Rust lines that the effort record
counts (glossary delta, Comparison commit; C008-ERR-013), so it is a commit that already holds the Rust guard as
measured.

## Considered options

Analysis: [C008-OA-003](OA-003-spike-folder-layout.md).

- A — One spike folder `spikes/c008/` (4.70, recommended).
- C — Everything under `docs/spikes/c008/` (4.30).
- B — Split by kind, Cargo workspace at the repository root (3.85).
- Rejected: D — beside the corpora in `tests/` (enters `npm test`); E — a branch or repository apart from main.

## Decision outcome

Chosen: **A — one spike folder**, because it keeps every guarded path untouched by construction, keeps the spike out
of `npm run check`, and gives one place and one README.

| Path | Holds | Component |
|---|---|---|
| `spikes/c008/README.md` | how to build and run each tool, with the exact commands (no `package.json` script, C008-CON-08) | all |
| `spikes/c008/.gitignore` | `out/` and `rust/target/` | — |
| `spikes/c008/rust/` | Cargo workspace: `Cargo.toml` (members, release profile), `Cargo.lock` (committed), `rust-toolchain.toml` (exact version, C008-ADR-006), `.cargo/config.toml` (static C runtime on the `*-pc-windows-msvc` targets) | C008-COMP-001 |
| `spikes/c008/rust/rust-guard/` | package `c008-rust-guard`: library `sdd_guard` (the two decisions, path rules, tokeniser, rule data) and binary `sdd-guard` (argument check, standard input, fault seam, panic hook, exit codes); crates by C008-ADR-004 | C008-COMP-001 |
| `spikes/c008/rust/stand-in/` | package `c008-stand-in`: the fail-safe stand-in of C008-ADR-008 | C008-COMP-009 |
| `spikes/c008/rust/rust-sdd-mcp/` | created only when the stretch step starts (C008-CON-07) | C008-COMP-013 |
| `spikes/c008/tools/` | TypeScript tools (C008-ADR-002): `lib/` (arm descriptor, fixture and hook-input preparation, spawn and reading, named roots, record writing: the one code path of C008-CON-09), `parity/`, `guard-tests/`, `bench/`, `build/` (REF-WIN build step), `licence/`, `effort/`, `report/`, `probes/` (record helpers), `test/` (the tools' own tests), `tsconfig.json` | C008-COMP-006, -007, -008, -010, -011, -015 |
| `spikes/c008/probes/` | probe kit: hand-wired hook configurations per host and launch form, probe steps, Node stand-in scripts, scratch-project template | C008-COMP-009 |
| `spikes/c008/records/` | the one folder of C008-IF-009 §1: a sub-folder per record kind (`parity/`, `guard-tests/`, `timing/`, `build/`, `probes/` with `probes/evidence/`, `effort/`), `hours-log.md`, `assessment-summary.json`, `assessment-report.md`; one file per run, never edited, named `<kind>-<arm or configuration>-<platform target>-<UTC timestamp>.json` | C008-COMP-006 to -011, -015 |
| `spikes/c008/out/` (ignored) | built executables and other run output, outside `plugins/` (C008-CON-08) | C008-COMP-008 |
| `.github/workflows/c008-spike.yml` | the runner build matrix (C008-ADR-006); `check.yml` unchanged | C008-COMP-008 |
| `.sdd/008-rust-switch-assessment/go-no-go.md` | the go/no-go record, written by the conductor (C008-IF-009 §4), outside the phase folders so that writing it edits no approved phase | C008-COMP-012 |

Release profile of the workspace: `opt-level = 3`, `lto = true`, `codegen-units = 1`, `strip = true`,
`panic = "unwind"`, so that the measured size (C008-REQ-210) is that of a binary a migration could ship; the panic
hook ends the process with 3 itself (C008-IF-001 Exit codes) under this profile.

**Measurement worktree.** The comparison commit is the C008 commit at which the Rust guard is frozen for the measured
runs. On REF-WIN the build step and every measured run (parity results, guard test record, bench session, the
executables the probes use) happen in a clean git worktree of that commit, created beside the repository folder
(`<repository folder>-c008-<first 8 hex digits of the commit>`), never in the main working tree. Each tool takes the
commit as an argument; the records written in the worktree are copied into `spikes/c008/records/` of the main working
tree and committed by a C008 task, as the runner records are (C008-IF-009 §1). The worktree is removed after the last
run, to free its space (a Cargo target folder, `node_modules` and the Bun executable take about 1 GB).

## Consequences

- Good: C008-CON-08, C008-NFR-401 and C008-DOD-017 hold by construction; the root `tsconfig.json`, `scripts/test.mjs`
  and `npm run check` never see the spike; removing the spike is removing `spikes/c008/` and the workflow file.
- Good: uncommitted edits of other changes never reach a record, so C008-ERR-004 cannot stop a measured run on
  REF-WIN, and no change has to commit or stash its work for the spike.
- Bad: the three uncommitted shell cases of the other change (spec evidence E-19) are part of the measured corpora
  only if that change commits them before the freeze; if it commits guard changes (corpora, `src/cli/writing-commands.ts`)
  during the port, the Rust guard follows them before the freeze, or the parity runs show them as differing cases.
- Bad: a new top-level folder without precedent; the README is the only map.
- Risk: whether `sdd lint` accepts a file at the root of the change folder (`go-no-go.md`) is to be confirmed by the
  planner with `sdd lint 008`; a phase folder is no alternative, since 20-plan is approved before the record exists.
- Affected: C008-CON-02, C008-CON-08, C008-CON-09 (the shared `tools/lib/`), C008-CON-10 (records folder);
  C008-COMP-001, C008-COMP-006 to C008-COMP-013, C008-COMP-015.
- Follow-up: the planner adds a task that creates the folder, the README and the `.gitignore` first, and states the
  freeze of the comparison commit as a milestone before the measured runs.
