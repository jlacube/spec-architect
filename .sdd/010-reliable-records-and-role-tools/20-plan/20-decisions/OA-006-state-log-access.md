---
id: C010-OA-006
artifact: plan/option-analysis
change: CHG-010
phase: 20-plan
status: draft
title: "How commands read and add to the state log"
---

# C010-OA-006 — How commands read and add to the state log

## Problem

C010-IF-003 fixes the files, the chain, the log check, the order of the writes, the waiting time of 10 s and that a lock left behind is not removed. It leaves
open how the code gives this to its callers. Six commands add entries: three only do that, and the four gate events (C010-IF-003 §4) also write `approvals.json` and `change.md` under the same lock.
Many more read: the gate summary, the pack, the committer. Open points on which two implementers would differ:

- who takes and releases the lock, and what a gate event does inside it;
- how a command that takes no lock reads two files that another call is writing;
- how C010-TS-140 stops a call between its reading and its writing.

Binding: C010-REQ-111, C010-REQ-112, C010-REQ-113, C010-CON-09, C001-NFR-301. The usage record of CHG-004 (`src/usage/record.ts:141` › `appendEntries()`) has the atomic
rewrite, but no lock and no check, and it skips bad lines.

## Criteria

| Criterion | Weight |
|---|---|
| No entry lost, torn or wrongly refused | 35% |
| Hard to use in a wrong way | 25% |
| Short time under the lock | 15% |
| Testable without luck in timing | 15% |
| Little code | 10% |

## Candidates

- **A — Transaction function:** `withStateLog(changeDir, work)` takes the lock, reads, checks, calls `work` with the checked log, and releases in every case. Readers call `readStateLog()`.
- **B — Lock handle:** `openStateLog()`, `append()` and `close()`, called by each command in its own order.
- **C — Optimistic append:** a command reads without a lock and decides; `append()` locks for a moment, compares the end of the log and refuses when it moved; the caller starts again.
- **D — Append by the operating system:** each entry is added with an append call, a lock only around the head.
- **E — Queue folder:** each call writes a file of its own; a reader joins them.

## Scores

| Candidate | No entry lost | Hard to misuse | Short lock | Testable | Little code | Weighted |
|---|---|---|---|---|---|---|
| A — Transaction function | 5 | 5 | 3 | 5 | 4 | 4.60 |
| B — Lock handle | 4 | 2 | 3 | 4 | 4 | 3.35 |
| C — Optimistic append | 4 | 3 | 5 | 3 | 2 | 3.55 |
| D — Append by the operating system | 2 | 3 | 5 | 2 | 5 | 3.00 |
| E — Queue folder | 4 | 3 | 5 | 3 | 1 | 3.45 |

- **No entry lost.** A and B decide on a reading that nobody can change. In B one forgotten `close()` on an error path leaves a lock that the CLI may not remove. D can tear a line.
- **Hard to misuse.** In A no caller sees the lock or the order log, head, page. In C every caller needs a loop of its own.
- **Short lock.** A and B hold the lock through the whole gate event. The contract asks for that.

## Sensitivity

A is at least as good as B on every criterion, so no weight puts B first. C passes A only when the short lock weighs more than about 44%, and it would still break the contract for gate events.

## Presented

1. A — Transaction function (Recommended)
2. B — Lock handle

## Recommendation

**A**, because the lock, the check, the order of the writes and the release then stand once, and a command can only say what it adds. No near tie: A leads B by 1.25.

## Rejected

- C — Optimistic append: C010-IF-003 §4 has a gate event hold the lock from its first reading to the write of `change.md`; C would need a second way for those four commands.
- D — Append by the operating system: breaks C010-CON-09 (one atomic rewrite per call), and several entries of one call could be half written.
- E — Queue folder: adds files that C010-IF-003 §1 does not list.
