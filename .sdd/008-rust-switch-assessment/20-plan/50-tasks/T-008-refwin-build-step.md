---
id: "C008-T-008"
title: "REF-WIN build step, Bun pin and build records"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-04"
status: todo
depends_on: [C008-T-002]
implements: [C008-REQ-201, C008-REQ-202, C008-REQ-210, C008-REQ-211]
satisfies_ac: [C008-AC-201.1, C008-AC-202.1, C008-AC-210.1, C008-AC-211.1]
verified_by: [C008-TC-201, C008-TC-202, C008-TC-221, C008-TC-222]
components: [C008-COMP-008, C008-COMP-003]
risk_refs: [C008-RISK-004]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-008 — REF-WIN build step, Bun pin and build records

## Intent

Write the build step of C008-COMP-008 for REF-WIN: in a clean worktree of a given commit it records
`git status --porcelain -- src`, builds the Rust guard in its release profile and the Bun arm with
`bun build --compile` from `src/cli.ts` with no file under `src/` changed (C008-REQ-201), writes one build record per
native arm, built with size and SHA-256 or not built with the error (C008-REQ-210, C008-REQ-211; C008-IF-005), the record
of the Node arm's `sdd.mjs` from the same checkout, and an arm descriptor per built arm (C008-IF-010). A build that fails
is a finding: the step writes its record and goes on to the other arm (C008-REQ-202). The same record writer serves the
runner jobs (C008-T-010). This task also pins Bun and gives the first signal on Bun's `bun-windows-arm64` target
(C008-ADR-006 item 4 and Risk).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/tools/build/run.ts` | options of `10-strategy.md` §1 rule 12; the checkout check, `cargo build --release --locked -p c008-rust-guard --manifest-path spikes/c008/rust/Cargo.toml` with the executable copied to `spikes/c008/out/`, `bun build --compile` of `src/cli.ts` with the `__SDD_VERSION__` define that `scripts/build.mjs` gives the bundle and the output in `spikes/c008/out/`, each allowed to fail |
| add | `spikes/c008/tools/build/record.ts` | build record of C008-IF-005 (arm, platform target, runner label or "REF-WIN", toolchain version, build settings: the release profile or the `bun build` options, command, `checkout`, outcome, size, SHA-256 or error message) and arm descriptor writer; shared with the workflow |
| add | `spikes/c008/tools/test/build-record.test.ts` | tool tests: a built and a not-built record valid against C008-IF-005; a checkout whose `src/` status is not empty is recorded as such |
| modify | `spikes/c008/README.md` | the pinned Bun version and how it is installed on REF-WIN; the build step's command |

## Preconditions

- C008-T-002 done. The Rust crate may not exist yet: its build then fails, which exercises the not-built record.

## Step outline (no production code)

1. Install Bun on REF-WIN at the latest 1.x release of the day and write that exact version in the README; the workflow
   uses the same (C008-ADR-006 item 4).
2. Write the record writer and the build step; the step never runs `npm run build` and never writes under `plugins/`
   (C008-CON-08; `30-impact/blast-radius.md` M7, M8).
3. Run the step in a dev worktree of the latest C008 commit, after `npm ci --ignore-scripts` there (which `bun build`
   needs to resolve the packages of `src/cli.ts`); expect a built Bun record and, before C008-T-016, a not-built Rust
   record with cargo's error.
4. Cross-compile the Bun arm once more with `--target=bun-windows-arm64` into `spikes/c008/out/` and note in the task
   report whether Bun produced an executable; that file is not run and no record of it is kept (the runner job of
   C008-T-011 is the evidence).
5. Write the tool tests; log the hours; commit by path.

## Verification

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "build" "spikes/c008/tools/test/**/*.test.ts"`
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/build/run.ts --commit <dev worktree HEAD> --out spikes/c008/out/dev` in the dev worktree ends with exit 0 and writes three records
- `git -C <dev worktree> status --porcelain` prints nothing after the run

## Done when

- [ ] The build records of the dev run are valid against C008-IF-005; the Bun record holds the size and SHA-256 of the executable on disk
- [ ] The README names the pinned Bun version; the task report states the outcome of the `bun-windows-arm64` cross-compile
- [ ] Progress reported
