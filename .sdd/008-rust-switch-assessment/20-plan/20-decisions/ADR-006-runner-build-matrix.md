---
id: "C008-ADR-006"
artifact: plan/adr
change: "CHG-008"
phase: 20-plan
status: proposed
---
# C008-ADR-006 — Native runner matrix and pinned toolchains

## Context and problem

C008-COMP-008 needs one workflow, started by hand, that builds the Rust guard and the Bun arm for six platform targets
on GitHub-hosted runners, writes a build record per arm and target, runs the licence check, and on the five targets
other than Windows x64 runs the parity driver and the warm runs; findings never stop a job (C008-REQ-202, C008-REQ-209
to C008-REQ-212, C008-REQ-114; Q-parity-01). The repository is public (Q-repo-01) and its only workflow, `check.yml`,
is dormant and started by hand (ideation survey E-27). Architecture §10 items 1 and 5 leave the workflow file and the
versions of the Rust toolchain, Bun, `rmcp` and the licence-check tool to this phase; every record names the versions
it ran with (Architecture §6, Reproducibility).

## Considered options

Analysis: [C008-OA-008](OA-008-runner-build-matrix.md).

- A — Native matrix (4.80, recommended).
- C — Native Rust, cross-built Bun (3.95).
- D — Release tooling (`cargo-dist`) plus a Bun job (3.45).
- Rejected: B — cross-build then test (builds off the target's runner, Apple SDK and MSVC libraries, single point of
  failure); E — two targets only (fails both arms' parity gates by method, misses C008-REQ-209).

## Decision outcome

Chosen: **A — native matrix**, because one native job per target is the spec's model, measures each executable where
it runs, and isolates one target's failure at no cost.

1. **File and trigger.** `.github/workflows/c008-spike.yml`, `on: workflow_dispatch` only, with one required input
   `commit` (the 40-hex comparison commit, C008-ADR-001); `permissions: contents: read`; no secret; `check.yml`
   unchanged.
2. **Matrix.** One job per platform target, `fail-fast: false`, `timeout-minutes: 60`:

   | Platform target | Runner label | Rust target | Bun target |
   |---|---|---|---|
   | windows-x64 | `windows-2025` | `x86_64-pc-windows-msvc` | `bun-windows-x64` |
   | windows-arm64 | `windows-11-arm` | `aarch64-pc-windows-msvc` | `bun-windows-arm64` |
   | macos-x64 | `macos-15-intel` | `x86_64-apple-darwin` | `bun-darwin-x64` |
   | macos-arm64 | `macos-15` | `aarch64-apple-darwin` | `bun-darwin-arm64` |
   | linux-x64 | `ubuntu-24.04` | `x86_64-unknown-linux-gnu` | `bun-linux-x64` |
   | linux-arm64 | `ubuntu-24.04-arm` | `aarch64-unknown-linux-gnu` | `bun-linux-arm64` |

   Labels as of C008-R-002 (2026-11-27); a label that GitHub retires before the run is replaced by its successor, and
   the build record names the runner used.
3. **Steps of a job.** Check out `inputs.commit` once (it holds the crate, the tools, the corpora and `src/`) and record
   `git status --porcelain -- src` (C008-IF-005); install the pinned toolchains (item 4), installing rustup first where
   the image lacks it; `npm ci --ignore-scripts`, which `bun build` needs to resolve the packages that `src/cli.ts`
   imports; build the Rust guard (`cargo build --release --locked --target <Rust target>`) and the Bun arm
   (`bun build --compile --target=<Bun target>` of `src/cli.ts`, with the `__SDD_VERSION__` define that
   `scripts/build.mjs` gives the bundle), each step allowed to fail; write a build record per arm, built with size and
   SHA-256 or not built with the error; run the licence check (C008-ADR-005); on the five targets other than
   windows-x64, run the parity driver for each built native arm and the spike bench's warm runs; upload one artifact
   `c008-<platform target>` with the records and the executables, on success and on failure, kept 90 days.
4. **Pinned versions.** Rust: the latest stable release on the day the crate is created, written exactly in
   `spikes/c008/rust/rust-toolchain.toml`, with edition 2024 and a committed `Cargo.lock`. Bun: the latest 1.x release
   on that day, the same version on REF-WIN and in the workflow. Node: v22.13.0, REF-WIN's installed version (spec
   evidence E-35), set with `actions/setup-node` on the runners. `rmcp`: the latest 3.x release on the day the stretch
   step starts (3.12.0 on 2026-11-27, C008-R-002), as an exact (`=`) requirement. Licence check: the spike's module of
   C008-ADR-005 with the cargo of the pinned toolchain. A version changes only by a commit that changes the pin.
5. **Actions.** `actions/checkout`, `actions/setup-node` and `actions/upload-artifact`, and any third-party action, are
   pinned by full commit SHA; Bun is installed at its pinned version by its official installer or a pinned action.

## Consequences

- Good: each executable is built and measured on its own target; a failed build, a failed licence check or differing
  cases leave the other steps and the upload intact, so every target has its build records (C008-ERR-011) and a
  missing target shows as not built (Q-gates-01).
- Good: no cost and no secret; the versions are the same on REF-WIN and the runners, so their records compare.
- Bad: six toolchain installs per run (several minutes each); the Bun executables (about 75 to 110 MB each,
  C008-OA-001) make the artifacts large, which the public repository's free storage absorbs.
- Risk: whether Bun can build for `bun-windows-arm64` is not verified; if not, the windows-arm64 build record of the
  Bun arm says not built, which fails the Bun arm's parity gate (Q-gates-01) and rules out a single-executable go. The
  first runner run should be an early dry run to show this before the measured run.
- Risk: GitHub starts a `workflow_dispatch` workflow only from a file on the default branch, and the job checks out
  the comparison commit from GitHub; the runner runs therefore need main pushed to the public repository, which needs
  P-01's approval when the runs are due (constitution, Language & conventions: never pushed without P-01).
- Affected: C008-CON-04, C008-CON-05, C008-CON-08; C008-COMP-008, C008-COMP-001, C008-COMP-003, C008-COMP-006,
  C008-COMP-007, C008-COMP-013.
