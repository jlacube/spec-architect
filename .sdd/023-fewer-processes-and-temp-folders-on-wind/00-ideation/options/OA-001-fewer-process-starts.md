---
id: C023-OA-001
artifact: ideation/option-analysis
change: CHG-023
phase: 00-ideation
status: draft
title: "Fewer process starts in the full check"
---

# C023-OA-001 — Fewer process starts in the full check

## Problem

Decide how `npm run check` reaches at least 70 % fewer process starts (P-01's request, TARGETS). The suite has 653 test files (656 files named
`*.test.ts`, less one fixture and the two replay scenarios that `scripts/test.mjs` leaves out). `node --test` starts one process for each, and the
full check runs the suite twice, in the steps `tests` and `coverage` (`scripts/check.mjs`). That alone is 1,306 starts. The tests start more: the
CLI, git, hooks, servers, scripts. How many is not measured yet, so this analysis works with formulas.

**What binds:** same tests and coverage, a check that is no slower, Node 20 and Node 22 (P-01's request; brief); no test and no check step is
removed, and the full check keeps both suite runs (CHG-022, `ideation.md` §4). **The same in every candidate:** R1 (CLI calls in-process, a named
list of end-to-end tests) and R4 (each git fixture built once per run, then copied), because P-01 requires them. The candidates differ in what they
do beyond that. **Out of scope:** the product (Q-product-01) and the daily check of CHG-022, which does not change the full check.

**Counts used below**

| Sign | Meaning | Value |
|---|---|---|
| F | test files per suite run | 653 |
| P | processes that hold test files, per suite run | 653 today |
| M | starts per suite run that R1 and R4 can avoid: the CLI, and git of the fixtures | to be measured |
| k | share of M that stays: end-to-end tests, building each git fixture once | [ASSUMPTION: 0.1] |
| X | other starts per suite run: git started by the CLI, hooks, MCP servers, `cmd.exe`, scripts | to be measured |
| O | the check itself: steps, coverage batches and summaries, esbuild | [ASSUMPTION: about 130, unchanged] |

Starts today: T = 2·(F + M + X) + O. Starts after the change: 2·(P + k·M + X) + O. The target holds when the second figure is at most 0.3·T.

## Criteria

| Criterion | Weight |
|---|---|
| Reaches 70 % fewer starts | 35 % |
| Keeps tests and coverage the same | 25 % |
| Check no slower | 15 % |
| Keeps tests apart | 15 % |
| Small change | 10 % |

- **Reaches 70 % fewer starts:** 5 = for most plausible counts, 3 = only when M is large, 2 = only when M is very large, 1 = never.
- **Keeps tests apart:** a test cannot disturb another, and a failure or crash stays with its file.

## Candidates

- **A — R1 and R4 only:** one process per test file, as today. P = F.
- **B — Groups of test files:** `scripts/test.mjs` writes group files that load about n test files each, and `node --test` starts one process per
  group. A named list of L files stays alone. P = L + (F − L)/n, rounded up. With n = 16 and [ASSUMPTION: L = 20], P = 60.
- **C — One process for all files:** all files in one process, the L files alone. P = 1 + L.
- **D — Worker threads:** one process runs each file in a thread of its own, the L files alone. P = 1 + L. Needs a test runner of our own.
- **E — One suite run in the full check:** A, and only the coverage run of the suite stays. The factor 2 becomes 1.

**When each candidate reaches the target** (F = 653, k = 0.1, L = 20, n = 16, O = 130)

| Candidate | Condition per suite run | M 500, X 100 | M 1,500, X 300 | M 1,500, X 800 | M 3,000, X 300 | M 4,000, X 300 |
|---|---|---|---|---|---|---|
| A | M ≥ 2,513 + 3.5·X | 34 % | 54 % | 45 % | 67 % | 72 % |
| B | X ≤ 129 + 0.29·M | 79 % | 77 % | 64 % | 82 % | 84 % |
| C, D | X ≤ 185 + 0.29·M | 82 % | 79 % | 66 % | 83 % | 84 % |
| E | M ≥ 704 + 0.8·X | 65 % | 76 % | 71 % | 83 % | 85 % |

The percentages are the share of starts removed; the pairs of M and X are examples, not estimates. Two things follow. A alone needs more than 2,500
avoidable starts in each suite run. And no candidate that keeps both suite runs reaches the target when X is large; X must then fall too, by
combining git calls (R4) and removing shells (R3).

## Scores

| Candidate | Reaches 70 % fewer starts | Keeps tests and coverage the same | Check no slower | Keeps tests apart | Small change | Weighted |
|---|---|---|---|---|---|---|
| A — R1 and R4 only | 2 | 5 | 4 | 5 | 5 | 3.80 |
| B — Groups of test files | 5 | 4 | 5 | 3 | 3 | 4.25 |
| C — One process for all files | 5 | 3 | 1 | 1 | 4 | 3.20 |
| D — Worker threads | 5 | 2 | 5 | 4 | 1 | 3.70 |
| E — One suite run in the full check | 3 | 1 | 5 | 5 | 4 | 3.20 |

- **A:** nothing changes in how files run. It is faster only by the CLI and git starts it avoids.
- **B, target and time:** it removes 1,186 of the 1,306 test-file starts. At P-01's 96 ms per start that is about 114 s of start time, shared among
  processes that run side by side. Groups run in parallel, the files of one group one after the other.
- **B, Node versions:** a test file runs "as if it was a regular script" on Node 20 and 22 ([test docs 20][t20], [22][t22]), so a group file that
  loads others needs no new option. [ASSUMPTION: a trial on both versions confirms it.]
- **B, tests apart:** every test file is a bundle with its own copy of `src/` (`scripts/test.mjs`), so module state stays separate. Shared are
  environment variables, mocked timers, exit code and exit hooks. A search in `tests/` found environment writes in seven test files and in
  `tests/guards/fixture.ts`, mocked timers in three files, and no `process.chdir()`, `beforeEach` or `afterEach`.
  [ASSUMPTION: the code survey confirms this and gives the list L.] A crash ends its whole group. The run must therefore compare the test names it
  got with the names it expects.
- **B, coverage:** two bundles in one process map to the same `src/` file. Node's code then joins their functions, and a later count of 0 replaces an
  earlier hit ([coverage.js 22.22.3][cov]). Unchanged, `scripts/check/coverage-raw.mjs` could report less coverage than today, the kind of fault its
  header describes. It has to sum per bundle instead of per process. [ASSUMPTION: this gives today's figures; the plan proves it per source file
  before groups are used.] C has the same need.
- **B, coverage batches:** a coverage batch must hold several groups, or its files run one after the other.
- **C:** in one process the tests run "with a concurrency of one", and tests can disturb each other ([test docs 22][t22]). Node 20 has no option for
  it ([command line 20][c20]); on Node 22 it is marked early development ([command line 22][c22]).
- **D:** threads have their own copy of the environment, but no `process.chdir()` and no signals, and `process.exit()` ends only the thread
  ([worker docs][wt]). Some tests would behave differently. The page on `NODE_V8_COVERAGE` says nothing on threads ([command line 22][c22]).
- **E:** the coverage run tests bundles built for measuring, not the shipped ones (head of `scripts/test.mjs`). Without the step `tests`, the full
  check no longer tests the shipped bundles; without `coverage`, it has no threshold.

## Sensitivity

- **The measurement can flip B and A.** A gets a 2 because it needs M ≥ 2,513 + 3.5·X. If the measurement shows that this holds, A's first score
  becomes 4 or 5 and its total 4.50 or 4.85, above B. With a 3 it stays below, at 4.15. This is possible, as M is unknown.
- **Weights:** B leads A as long as the target weighs more than about 24 %. The target is a requirement of P-01, so a lower weight is not plausible.
- **Group size changes little:** n = 8 gives P = 100, n = 32 gives P = 40. Small groups keep a crash small, so n can be chosen for that.
- **If X is too large for B,** B stays the best of the allowed candidates but misses the target. Then X must be cut, or P-01 decides on E or on the
  target.

## Presented

1. **B — Groups of test files** (4.25)
2. **A — R1 and R4 only** (3.80): start with these two and add groups only if the measurement shows that they are needed.

## Recommendation

**B — Groups of test files**, together with R1 and R4: it is the only allowed candidate that removes most of the 1,306 known starts and still runs
tests side by side. Conditions: the measurement of M and X comes first; the list of files that stay alone is named, each with its reason; test names
and coverage per source file equal those of a run before the change. If the measurement fulfils the condition of A, A is enough and B is not built.
No near tie.

## Rejected

- **C — One process for all files** — the files would run one after the other, so the check would very likely be slower, and one crash ends the run.
- **D — Worker threads** — needs a test runner of our own, changes what some tests see, and its coverage is not documented.
- **E — One suite run in the full check** — drops either the test of the shipped bundles or the coverage threshold, against "same tests and
  coverage" and against the scope P-01 approved for CHG-022. Only P-01 could open it again.

Sources, opened 2026-12-31:

[t20]: https://nodejs.org/docs/latest-v20.x/api/test.html
[t22]: https://nodejs.org/docs/latest-v22.x/api/test.html
[c20]: https://nodejs.org/docs/latest-v20.x/api/cli.html
[c22]: https://nodejs.org/docs/latest-v22.x/api/cli.html
[wt]: https://nodejs.org/docs/latest-v22.x/api/worker_threads.html
[cov]: https://raw.githubusercontent.com/nodejs/node/v22.22.3/lib/internal/test_runner/coverage.js

- Node.js 20 and 22, test runner and command line: the links t20, t22, c20 and c22 above
- Node.js 22, worker threads, and the test runner's coverage code of 22.22.3: the links wt and cov above
