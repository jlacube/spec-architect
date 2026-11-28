---
id: "C008-OA-008"
artifact: plan/option-analysis
change: "CHG-008"
phase: 20-plan
status: draft
title: "Runner build matrix for the six platform targets"
---

# C008-OA-008 — Runner build matrix for the six platform targets

## Problem

Decide how the spike's GitHub Actions workflow builds both native arms for the six platform targets and runs the
parity driver and the warm runs on the five targets other than Windows x64 (C008-COMP-008; C008-REQ-209 to
C008-REQ-212, C008-REQ-114). Architecture §10 items 1 and 5 leave the workflow file and the tool versions to this
phase.

Binding: GitHub-hosted runners, free on the public repository (Q-repo-01; C008-CON-04), with native labels for all six
targets (C008-R-002: `ubuntu-24.04`, `ubuntu-24.04-arm`, `windows-2025`, `windows-11-arm`, `macos-15-intel`,
`macos-15`); the workflow is started by hand, like the dormant `check.yml` (ideation survey E-27); builds run in a
clean checkout of the comparison commit with the `src/` status recorded (C008-IF-005); a build not built and the
differing cases of a parity run are findings, so the job writes their records and goes on to its other arm, its warm
runs and its uploads (C008-REQ-202; Q-parity-01); a target not built fails the arm's parity gate (Q-gates-01); no
secret is needed. Rust Tier 1 covers five of the six targets, `x86_64-apple-darwin` is Tier 2 (C008-R-002).
`cargo-zigbuild` covers Linux and macOS only, `cross` covers neither Windows MSVC nor Apple targets with its shipped
images (C008-R-002).

Out of scope: the licence check inside each job (C008-OA-007); the REF-WIN build step, which runs by hand
(C008-ADR-001).

## Criteria

| Criterion | Weight |
|---|---|
| Meets the spec: each target built on its runner, parity and warm runs on five targets, findings never stop a job | 30% |
| Measures what a migration would ship: a native build per target, its size and its behaviour there | 20% |
| Simplicity: few tools and third-party actions | 20% |
| Robustness: one target's failure leaves the other targets and the uploads intact | 15% |
| No cost and no secrets (public repository, read-only token) | 15% |

## Candidates

- **A — Native matrix:** one job per platform target on its own runner label; each job builds both arms natively,
  runs the licence check, runs parity and warm runs (five targets) and uploads its records and executables.
- **B — Cross-build then test:** one Linux job cross-compiles every Rust target (`cargo-zigbuild` for Linux and macOS,
  `cargo-xwin` for Windows MSVC) and every Bun target (`--target`), then native jobs download the executables for
  parity and warm runs.
- **C — Native Rust, cross-built Bun:** native jobs for the Rust guard; one job builds all Bun executables with
  `--target`, which the native jobs download.
- **D — Release tooling:** a `cargo-dist` generated pipeline for the Rust guard plus a hand-written job for the Bun arm
  and the measures.
- **E — Do less:** REF-WIN and one Linux x64 runner only; the other four targets left unbuilt.

## Scores

| Candidate | Meets the spec | Measures what ships | Simplicity | Robustness | No cost, no secrets | Weighted |
|---|---|---|---|---|---|---|
| A — Native matrix | 5 | 5 | 4 | 5 | 5 | 4.80 |
| B — Cross-build then test | 3 | 3 | 2 | 3 | 5 | 3.10 |
| C — Native Rust, cross-built Bun | 4 | 4 | 3 | 4 | 5 | 3.95 |
| D — Release tooling | 3 | 4 | 2 | 4 | 5 | 3.45 |
| E — Do less | 1 | 1 | 5 | 4 | 5 | 2.85 |

- **A.** Matches C008-COMP-008 as written; each executable is built and measured where it runs; a matrix with
  `fail-fast: false` isolates targets. Simplicity 4: six toolchain installs, one workflow file.
- **B.** Builds are not on the target's runner (3); cross-linking for macOS needs an Apple SDK and for Windows the MSVC
  libraries fetched by `cargo-xwin`, each with its own terms; the single build job is a single point of failure (3).
- **C.** Bun's cross-compilation keeps one Bun install, but the Bun arm is then not built on its runner (4), and the
  native jobs depend on the Bun job (4).
- **D.** A release pipeline (plan, build, host, publish) built around tags and installers, most of it unused here; its
  generated file adds maintenance (2) and does not cover the Bun arm or the measures.
- **E.** C008-REQ-209 asks for six targets, and with Q-gates-01 every unbuilt target fails both arms' parity gates, so
  the report would be forced to no-go by the method, not by a measure.

## Sensitivity

A leads C by 0.85 and scores at least as high as B, C and D on every criterion, so no weight change flips
them; E passes A only if simplicity carried nearly all the weight. The score of A that the facts could lower is
simplicity on `windows-11-arm`, should that image lack a tool the job needs (rustup, Bun); a drop to 3 leaves A at
4.60, still first.

## Presented

1. A — Native matrix (Recommended)
2. C — Native Rust, cross-built Bun
3. D — Release tooling

## Recommendation

**A**, because a native job per target is the spec's own model, measures each executable where it runs, and isolates
one target's failure from the others at no cost.

## Rejected

- B — Cross-build then test: builds leave the target's runner, need an Apple SDK and the MSVC libraries, and one job
  failure stops all targets.
- E — Do less: four unbuilt targets fail both arms' parity gates by method (Q-gates-01) and miss C008-REQ-209.
