---
id: "C008-T-010"
title: "Runner workflow c008-spike.yml"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-04"
status: todo
depends_on: [C008-T-003, C008-T-006, C008-T-008, C008-T-009]
implements: [C008-REQ-114, C008-REQ-209, C008-REQ-210, C008-REQ-211, C008-REQ-212, C008-NFR-801]
satisfies_ac: [C008-AC-114.1, C008-AC-209.1, C008-AC-212.1]
verified_by: [C008-TC-142, C008-TC-143, C008-TC-220, C008-TC-223, C008-TC-905, C008-TC-906]
components: [C008-COMP-008]
risk_refs: [C008-RISK-017]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-010 — Runner workflow c008-spike.yml

## Intent

Write the native runner matrix of C008-ADR-006: one job per platform target on its runner, started by hand with the
comparison commit as its one input, that builds both native arms, writes their build records, runs the licence check, and
on the five targets other than Windows x64 runs the parity driver for each built native arm and the bench's warm runs,
then uploads one artifact with the records and the executables, whatever the findings (C008-REQ-209 to C008-REQ-212,
C008-REQ-114, C008-NFR-801). The file must pass the repository's workflow checks (`30-impact/blast-radius.md` M4).

**Authoring:** agent sessions under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `.github/workflows/c008-spike.yml` | `on: workflow_dispatch` alone with the required input `commit`; `permissions: contents: read`; matrix of C008-ADR-006 item 2, `fail-fast: false`, `timeout-minutes: 60`; the steps of item 3; actions pinned by full commit SHA (item 5); Node v22.13.0 by `actions/setup-node`; Bun at the version of the README; Rust by `rust-toolchain.toml` |
| modify | `spikes/c008/README.md` | how to dispatch the workflow, and how to copy its artifacts into `spikes/c008/records/` |

## Preconditions

- C008-T-003, C008-T-006, C008-T-008 and C008-T-009 done. `.github/workflows/check.yml` stays unchanged.

## Step outline (no production code)

1. Write the jobs: check out `inputs.commit`; record `git status --porcelain -- src`; install the toolchains;
   `npm ci --ignore-scripts`; build the Rust guard with `-p c008-rust-guard` only, so that the stand-in and, later, the
   stretch server do not decide the guard's outcome; build the Bun arm; write the build records with the writer of
   C008-T-008; run the licence check for `c008-rust-guard` and the job's triple.
2. On the five targets other than windows-x64, for each native arm whose build record says built: run the parity driver
   with that arm's descriptor and the commit, then the bench's warm runs of every configuration that runs there
   (C008-REQ-212); every such step continues on error, so that a finding never skips the upload (Architecture §6, Error
   handling). Before the parity and warm-run steps, a step prints `process.env.NODE_OPTIONS` with `node -e` into a
   file of the artifact, as rule 9 of `10-strategy.md` §1 asks on REF-WIN, so that both measuring environments carry
   the same check of the gap of C008-REQ-108 and C008-REQ-214.
3. Upload `c008-<platform target>` with the records and the executables, on success and on failure, kept 90 days.
4. Check the file with the repository's own checks in a dev worktree of this task's commit, not in the main working
   tree, which holds CHG-004's uncommitted edits (`10-strategy.md` §1 rule 6); the file is dispatched for the first time
   by C008-T-011.
5. Log the hours; commit by path.

## Verification

- In a dev worktree of this task's commit: `node scripts/check/run.mjs` reports no PLG-CI-001 finding
- In the same worktree: `npm test -- cap11` passes (the workflow-trigger test of the repository reads every workflow file)
- `git show --name-only --format= HEAD` after the commit lists `.github/workflows/c008-spike.yml` and paths under `spikes/c008/` only, not `check.yml`

## Done when

- [ ] `c008-spike.yml` has `workflow_dispatch` as its only trigger, the six matrix entries of C008-ADR-006 and pinned actions
- [ ] Each job prints `NODE_OPTIONS` before its parity and warm-run steps and keeps the output in its artifact
- [ ] The repository's workflow checks pass with the new file
- [ ] Progress reported
