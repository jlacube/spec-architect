---
id: "C008-T-011"
title: "Runner dry run (push approval 1)"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-04"
status: todo
depends_on: [C008-T-010, C008-T-016]
implements: [C008-REQ-209, C008-REQ-211]
satisfies_ac: [C008-AC-209.1, C008-AC-211.1]
verified_by: [C008-TC-220, C008-TC-222, C008-TC-905, C008-TC-906]
components: [C008-COMP-008]
risk_refs: [C008-RISK-011, C008-RISK-013, C008-RISK-014]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-011 — Runner dry run (push approval 1)

## Intent

Dispatch `c008-spike.yml` once at a C008 commit that holds the tools and the guard binary shell, so that the matrix, the
toolchain installs, the parity and warm-run steps and the uploads are proven before the freeze, and the outcome of Bun's
`bun-windows-arm64` target is known early (C008-ADR-006, Risk). The dry run's artifacts are not measured records: they
stay out of `spikes/c008/records/`.

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `.github/workflows/c008-spike.yml` | fixes that the dry run shows, if any |
| modify | `spikes/c008/README.md` | dry-run section: date, commit, run URL, outcome per job, Bun windows-arm64 outcome |

## Preconditions

- C008-T-010 and C008-T-016 done; the crate builds on REF-WIN, or, after an early end of the port that left a guard
  that does not build (`10-strategy.md` §1 rule 1, Early end of the port), the dry run proceeds and the runners' Rust
  build records say not built, a finding (rule 5).
- **P-01's approval to push `main` to the public repository** (`10-strategy.md` §1 rule 8). The request names the commits
  that the push publishes, CHG-004's included. No push without the answer.

## Step outline (no production code)

1. Ask P-01 for the push approval through the conductor; wait for the answer.
2. Before the push, run `node spikes/c008/probes/eicar.mjs check` when the probe kit of C008-T-015 is committed; a hit
   stops the push and goes to the conductor (C008-RISK-014). Push `main`; dispatch `c008-spike.yml` with the 40-hex
   commit of the latest C008 task commit on `main`.
3. When the six jobs end, download the six artifacts into `spikes/c008/out/dry-run/` (ignored). Check per job: build
   records of both arms present and valid against C008-IF-005; on the five other targets, a parity result per built arm
   and warm timing records; licence output present.
4. A job that failed for a workflow reason (not a finding) is fixed in the workflow file and committed by path; a fix
   that changes the file needs a new push and therefore a new approval of step 1. Before that approval is requested,
   rerun the checks of C008-T-010 step 4 on the fix commit, in a dev worktree of that commit, not in the main working
   tree (`10-strategy.md` §1 rule 6): `node scripts/check/run.mjs` reports no PLG-CI-001 finding, `npm test -- cap11`
   passes, and `git show --name-only --format= <fix commit>` lists no `check.yml` (C008-TC-905, C008-TC-906). A check
   that fails is fixed first; the request goes to P-01 only when all three pass on the commit to be pushed. A Bun build
   that fails on a target is a finding to note, not to fix (C008-REQ-202).
5. Write the dry-run section of the README; log the hours; commit by path.

## Verification

- The run page of the dispatch shows six finished jobs and six artifacts
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test --test-name-pattern "build" "spikes/c008/tools/test/**/*.test.ts"` passes after any workflow fix
- After any workflow fix, before each new push request, in a dev worktree of the fix commit: `node scripts/check/run.mjs` reports no PLG-CI-001 finding (C008-TC-906)
- In the same worktree: `npm test -- cap11` passes (C008-TC-905)
- `git show --name-only --format= <fix commit>` lists `.github/workflows/c008-spike.yml` and paths under `spikes/c008/` only, not `check.yml`

## Done when

- [ ] Each of the six artifacts holds a build record per native arm, built or not built with its error (C008-TS-220, C008-TS-222 read the measured run later)
- [ ] The README states the outcome of the Bun arm on windows-arm64
- [ ] No push happened without P-01's approval, and every pushed workflow fix passed the checks of step 4 first
- [ ] Progress reported
