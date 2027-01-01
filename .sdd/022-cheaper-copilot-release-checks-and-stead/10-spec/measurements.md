---
id: "C022-MEASUREMENTS"
artifact: spec/measurements
change: "CHG-022"
phase: 10-spec
status: draft
---
# CHG-022 — Measurements of the full check before the change

Measured on REF-WIN on 2027-01-01 at commit `e344b6c4` (C021-T-013), Node v22.22.3, in a clone of its own, by the implementer of CHG-021.
Raw files and the complete report are outside the repository: `C:\Sandbox\runs\c022-counting\report.md`, with its dated section "Corrections".
No standby of the laptop fell into either run.

## 1. Time per step

| Step | Timing run, 00:57:41 to 01:40:25 | Counting run, 02:12:47 to 02:52:21 |
|---|---|---|
| typecheck | 2.5 s | 1.6 s |
| validate | 2.2 s | 2.1 s |
| build | 0.5 s | 0.5 s |
| tests | 946.0 s | 796.5 s |
| fixtures | 7.8 s | 7.7 s |
| encoding | 5.2 s | 5.6 s |
| structure | 0.9 s | 1.1 s |
| targets | 1.5 s | 1.7 s |
| tarball | 2.1 s | 2.4 s |
| coverage | 1595.0 s | 1555.3 s |
| **Whole check** | **42 min 44 s** | **39 min 34 s** |

The counting run carried a logger in every Node process and still was faster. The time of the `tests` step differs by about 16 % between the two
runs, so one run before and one after the change prove no small gain.

## 2. Tests and coverage (timing run)

- 4232 tests in 653 files: 4226 passed, 1 failed, 5 skipped. The failure comes from the clone, which has no `evals/node_modules`; it is no
  unsteady test. Neither EBUSY nor ETIMEDOUT occurred, and `C001-TS-705` passed in every run and step.
- Coverage: lines 96.80 % (threshold 85 %), branches 84.85 % (threshold 75 %).

## 3. Slowest test files (timing run)

Sum of the durations of the top-level tests of a file. Files run side by side, so this is no waiting time. 678 of 5355 s could not be matched to a file.

| Seconds | File |
|---|---|
| 265.5 | `tests/integration/cap06/injection-summary.test.ts` |
| 165.5 | `tests/integration/cap06/release-check.test.ts` |
| 150.9 | `tests/integration/cap03/install.test.ts` |
| 145.3 | `tests/integration/cap01/serena-launch.test.ts` |
| 99.3 | `tests/integration/cap06/copilot-runner.test.ts` |
| 99.1 | `tests/integration/cli/frontend.test.ts` |
| 91.4 | `tests/integration/cap10/TS-1007.test.ts` |
| 90.5 | `tests/integration/mcp/shell.test.ts` |
| 84.4 | `tests/unit/check/test-runner.test.ts` |
| 81.9 | `tests/integration/chg006/C006-TS-121.test.ts` |

## 4. Processes and temporary folders (counting run)

- 14,983 process starts: 7,305 in `tests`, 7,643 in `coverage`, 35 in the other steps. The counter lost at least 221 more.
- 6,793 calls that create a temporary folder. Two folders were left behind, both with the prefix `sdd-eval-oc-run-`, and two files with the
  prefix `sdd-eval-cfg-no-ripwire-`.
- Microsoft Defender used 1605.9 s of processor time during the timing run. This includes what other programs on the laptop caused.

## 5. What follows for the specification

- `tests` and `coverage` take 99 % of the time. A daily check without `coverage` and `fixtures` would have taken about 16 minutes in the timing run.
- P-01 sets the time limit of the daily check in the specification, with these figures in view.
