---
id: "C008-T-027"
title: "Measured runner run and runner records (push approval 2)"
change: "CHG-008"
phase: 20-plan
artifact: plan/task
milestone: "C008-M-08"
status: todo
depends_on: [C008-T-023]
implements: [C008-REQ-114, C008-REQ-209, C008-REQ-210, C008-REQ-211, C008-REQ-212, C008-NFR-801]
satisfies_ac: [C008-AC-114.1, C008-AC-209.1, C008-AC-210.1, C008-AC-211.1, C008-AC-212.1]
verified_by: [C008-TC-142, C008-TC-143, C008-TC-204, C008-TC-220, C008-TC-221, C008-TC-222, C008-TC-223, C008-TC-908]
components: [C008-COMP-008]
risk_refs: [C008-RISK-011, C008-RISK-013, C008-RISK-014, C008-RISK-017, C008-RISK-020, C008-RISK-022]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C008-T-027 — Measured runner run and runner records (push approval 2)

## Intent

Dispatch `c008-spike.yml` with commit C and copy the six artifacts' records into `spikes/c008/records/`: build records
with sizes per platform target, licence checks of the Rust guard per target, parity results and warm timing records of
the five targets other than Windows x64 (C008-REQ-209 to C008-REQ-212, C008-REQ-114, C008-NFR-801). The Windows x64
artifact is kept for the downloaded security probes of C008-T-030 within its 90-day retention.

**Authoring:** agent session under P-01's review · **Hours bucket:** `rest_of_spike`

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `spikes/c008/records/build/`, `licence/`, `parity/`, `timing/` | the runner records of commit C, copied from the six artifacts with LF endings and named roots |
| modify | `spikes/c008/README.md` | the measured run's URL, date and runner labels |
| modify | `spikes/c008/dod-evidence.md` | rows of C008-DOD-004, C008-DOD-007 and C008-DOD-015 (paths of the runner records) |

## Preconditions

- C008-T-023 done; commit C is on `main`.
- **P-01's approval to push `main`, with commit C, to the public repository** (`10-strategy.md` §1 rule 8). The request
  names the commits the push publishes. No push without the answer.

## Step outline (no production code)

1. Ask P-01 for the push approval through the conductor; wait for the answer. Before the push, run
   `node spikes/c008/probes/eicar.mjs check`; a hit stops the push and goes to the conductor (C008-RISK-014). Push
   `main`.
2. Dispatch the workflow with the 40-hex commit C; wait for the six jobs.
3. Download the six artifacts into `spikes/c008/out/runner/`; check that every record names commit C and its runner
   label; a job that ended without uploading is a workflow failure, not a finding: rerun that job. Check the
   `NODE_OPTIONS` output of each job (C008-T-010; `10-strategy.md` §1 rule 9): a value set in a job is reported to the
   conductor, and the job's parity and timing records are not copied until the conductor decides.
4. Copy the records into the kind folders; rewrite line endings to LF if an artifact holds CRLF, before computing any
   SHA-256 (`30-impact/blast-radius.md` M6); the executables stay in `out/`.
5. A licence count above 0 on a target is reported to the conductor at once: C008-DOD-015 needs 0, so such a crate comes
   back to P-01 as a crate change or a waiver (C008-ADR-005, Note).
6. Fill the evidence rows; log the hours; commit by path.

## Verification

- The run page shows six finished jobs and six artifacts for commit C
- `node --experimental-strip-types --disable-warning=ExperimentalWarning spikes/c008/tools/report/run.ts --records spikes/c008/records --out spikes/c008/out/check` prints no `C008-ERR-010` line (it may stop with `C008-ERR-011` while probe records are missing)

## Done when

- [ ] Twelve runner build records (two arms, six targets), six licence checks of the Rust guard, a parity result and warm timing records per native arm built on each of the five other targets are committed, all naming commit C
- [ ] No push happened without P-01's approval
- [ ] Progress reported
