---
id: "C021-PLAN-OBS"
artifact: plan/observability
change: "CHG-021"
phase: 20-plan
status: draft
---
# CHG-021 — Observability

The change runs no service and adds no log, trace event or alert to the sdd CLI. Its signals are test results, a benchmark result file and
records in `docs/`. Thresholds stand in `../10-spec/30-nfr/nfr.md` and are not repeated here.

## 1. NFR of the change

| NFR | Signal (log, metric, trace or alert) | Implemented by | Where and when it is read |
|---|---|---|---|
| C021-NFR-001 | Metric: wall-clock times of `sdd estimate` and `sdd gate show`, two series of 10 runs per command, with median, p95 and verdict in a result file under `bench/results/`. Alert: `bench/suspended-window.mjs` exits with an error when a verdict fails | C021-T-004 | first run in C021-T-004; the run that counts for C021-DOD-007 in C021-T-008, on the release commit |

## 2. Limits of earlier changes that this change touches

| Limit | Signal | Task |
|---|---|---|
| No transcript content in any file (C004-NFR-201) | number of planted marker strings found in the output and in every written file, C021-TS-109 | C021-T-003 |
| No network from the CLI (constitution) | the no-network preload of `npm test` over the new scenarios | C021-T-005, C021-T-006 |
| Length of a command line on Windows, 32,767 characters (C007-RISK-025) | the line that `scripts/test.mjs` prints per batch, with its number, the number of batches and its number of files; exit code other than 0 when a batch fails or cannot start | C021-T-013 |
| Cost and quality of a full change (C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301) | the lines `Target` and `Quality` of `sdd gate show 021 20-plan`, written into `docs/nfr-results.md` §9 (C021-ADR-003) | C021-T-012 |
| Spend per paid session and in total (C021-ADR-002) | cost per session and both billing readings in `docs/release-0.2.1-evidence.md` | C021-T-010 |

## 3. Duration of a gate approval

No NFR of this change covers it. The conductor measures the G3 approval once, as `10-strategy.md` §1 says; `30-impact/hotspots.md` §4.4 tells
how to read the result (C021-RISK-014).
