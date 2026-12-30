---
id: "C021-SPEC-NFR"
artifact: spec/nfr
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Non-functional requirements

The constitution's NFR defaults and the NFRs of the archived changes apply unchanged. Those that this change touches without a
threshold of its own:

| What CHG-021 adds | Bound by |
|---|---|
| older transcripts read for a suspended window (C021-REQ-101) | no transcript content in any file, no connection (C004-NFR-201) |
| the overlap check in the sdd CLI | no network from the CLI (constitution) |

The NFR below is `Delta: ADDED`. Neither the constitution nor an archived change sets a time limit for `sdd estimate` or
`sdd gate show`, and `bench/` holds no time benchmark of them. So its threshold is a baseline that the same benchmark run
measures, and no figure is stated here.

## 1. Performance efficiency

### C021-NFR-001 — Time to show the figures of a suspended window
- **Category:** Performance efficiency / time behaviour
- **Statement:** WHERE usage reading is on, WHEN `sdd estimate` or `sdd gate show` runs for a phase whose window is suspended, THE sdd CLI SHALL complete within the threshold.
- **Metric:** wall-clock time from process start to exit, in ms; for each of the two commands the median over 10 runs after one warm-up run
- **Threshold:** ≤ the baseline: the p95 over 10 runs, in ms, of the same command of the sdd CLI 0.2.0 on the same workspace and transcripts without the Revise of the earlier phase, so that the window, opened at the same time, is the active one
- **Method:** benchmark script in `bench/` on a fixture whose transcripts reach back to before the opening of the window; the Revise that suspends the window has the kind `revision`, which suspends it in the same way as a correction and leaves the correction check (C004-REQ-303) out of the run; both CLI versions in one session; both series of times stand in the result file
- **Environment:** REF-WIN, warm file cache
- **Rationale:** ideation §9 (older transcripts make `sdd gate show` slower; the limit is a default or a measured baseline). For a window opened at the same time, 0.2.0 already reads the same period when that window is active (survey E-18), so the suspended case has no reason to take longer. The median is compared with the p95 so that the spread between runs does not decide the result
- **DoD:** the item of `../70-dod.md` that names this NFR