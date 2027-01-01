---
id: C022-OA-003
artifact: plan/option-analysis
change: CHG-022
phase: 20-plan
status: draft
title: "How the test runner learns of running files and arrived results"
---
# C022-OA-003 — How the test runner learns of running files and arrived results

## Problem

The test runner has to know which test files run and in which process, when a file has ended, and when its results are in the output (C022-REQ-108 to
C022-REQ-110; C022-IF-002, "Output held open"). `node --test` starts the files, and the runner only waits for it (`scripts/test.mjs:336`). The form of
the output stays, Node 20 and 22 behave alike, and existing tests expect one `node --test` with its totals per batch
(`tests/unit/check/test-runner.test.ts:176`).

Statements about `node --test` are general knowledge unless a file is cited. None was tried.

## Criteria

| Criterion | Weight |
|---|---|
| Exact on process IDs, ends and arrived results | 35% |
| Form of the output stays | 25% |
| No extra process, little work per start | 20% |
| Small, and alike on Node 20 and 22 | 20% |

## Candidates

- **A — Notes and a second reporter:** the process of each test file notes its start and end in a file. A second reporter in `node --test` notes each
  result. Standard output goes through the runner unchanged.
- **B — Notes and marks in the output:** as A, but one reporter of our own wraps Node's reporter and writes a mark after each result into the output. The
  runner takes the marks out.
- **C — Events only:** no notes; the events of `node --test` name the files, and the process list gives the process when a file is to be ended.
- **D — Own pool:** the runner starts each test file itself and prints the results itself.
- **E — Regular process list:** the runner lists the processes of the machine once per interval and reads the files from it.

## Scores

| Candidate | Exact | Form stays | No extra process | Small and alike | Weighted |
|---|---|---|---|---|---|
| A — Notes and a second reporter | 5 | 4 | 5 | 4 | 4.55 |
| B — Notes and marks in the output | 5 | 3 | 5 | 2 | 3.90 |
| C — Events only | 2 | 4 | 3 | 3 | 2.90 |
| D — Own pool | 5 | 1 | 5 | 2 | 3.40 |
| E — Regular process list | 3 | 5 | 1 | 3 | 3.10 |

- **A.** The type definitions for Node 20 have all events used here, with the path of the test file
  (`node_modules/@types/node/test.d.ts:397`, `:559`, `:622`, `:662`). Node's own reporter prints the results, so their form can change only through
  the pipe.
- **B.** A mark in the output proves that the line before it has arrived, without any reasoning about time. But our code then drives Node's two
  reporters, and a fault in it spoils the output of every run.
- **C.** An event tells that a file is complete, not that its process has ended. A file that hangs and a file whose output is held open look the same, and
  the two have different limits.
- **D.** Knows everything at first hand, but loses what `node --test` prints, the totals per batch and the message `ENAMETOOLONG`.
- **E.** One PowerShell start per interval, about 16 per run and 1 to 2 seconds each. The specification allows the list only when a file is ended or the
  EBUSY failure comes up ("Reading the processes").

## Sensitivity

A is at least as good as B on every criterion, so no weight changes the order. B leads when A is exact only to 3, that is when a noted result can be missing
in the output. Trial 3 of C022-ADR-002 shows that.

## Presented

1. A — Notes and a second reporter (Recommended)
2. B — Notes and marks in the output

## Recommendation

**A**, because it uses two documented means of Node, starts no process and leaves the printing to Node's own reporter. B takes its place if Trial 3 finds
a noted result that is not in the output.

## Rejected

- C — Events only: cannot tell a hanging file from one whose output is held open.
- D — Own pool: changes the form of the output, which the specification keeps.
- E — Regular process list: a process per interval, which the specification excludes.
