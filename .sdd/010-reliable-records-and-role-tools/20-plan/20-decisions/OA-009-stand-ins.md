---
id: C010-OA-009
artifact: plan/option-analysis
change: CHG-010
phase: 20-plan
status: draft
title: "Stand-ins for gh, sdd and a specialist in eval sessions and tests"
---

# C010-OA-009 — Stand-ins for gh, sdd and a specialist in eval sessions and tests

## Problem

Five scenarios need a program or an agent that behaves in a set way: `gh` in C010-TS-510, C010-TS-512 and C010-TS-513, `sdd` in one row of C010-TS-607 and the critic in C010-TS-261. The stand-in
for git in the commit tests is part of C010-ADR-003. What the repository has already:

| Stand-in | Exists | Enough? |
|---|---|---|
| `gh` for an agent | a folder put first on PATH, also in the shell file that Claude Code reads before each Bash command (`evals/harness/machines.mjs:97` › `machine()`, option `prepend`) | yes |
| `gh` for the CLI and the sdd MCP server | a native program that records its starts (`tests/integration/stub-exe.ts:58` › `plantExe()`) | yes |
| `sdd` for an agent | nothing: on Claude Code the texts and the hooks start `scripts/sdd.mjs` of the plugin by its path, not from PATH (`plugins/architect/agents/sdd-conductor.md:19`, `hooks/hooks.json:7`) | no |
| a specialist | only for an agent file that is missing; today all nine exist (`evals/harness/overlay.mjs:119`) | no |

So the question is only how `sdd` and a specialist are replaced.

## Criteria

| Criterion | Weight |
|---|---|
| Real texts and the real CLI stay under test | 35% |
| Covers both stand-ins that are missing | 25% |
| No test code in the shipped CLI | 20% |
| Low effort | 20% |

## Candidates

- **A — Replaced files in the plugin copy of the session:** `overlay.mjs` copies the plugin already; a case names files of the copy and their new content.
- **B — Switch in the CLI:** a value of `SDD_TEST_FAULT` makes `sdd now` fail; the critic is handled apart.
- **C — PATH only:** as the doctor cases do.
- **D — Answers from the harness:** the permission callback of the session rewrites the call of the tool.
- **E — Leave the rows out:** check the texts only.

## Scores

| Candidate | Real under test | Covers both | No test code shipped | Low effort | Weighted |
|---|---|---|---|---|---|
| A — Replaced files in the plugin copy | 5 | 5 | 5 | 4 | 4.80 |
| B — Switch in the CLI | 4 | 2 | 2 | 4 | 3.10 |
| C — PATH only | 4 | 2 | 5 | 5 | 3.90 |
| D — Answers from the harness | 2 | 3 | 5 | 2 | 2.85 |
| E — Leave the rows out | 1 | 1 | 5 | 5 | 2.60 |

- **Covers both.** C reaches neither `sdd` nor the critic. B reaches `sdd` only.
- **Real under test.** D changes what the model sees of its own call.
- **No test code shipped.** B has precedents (`src/io/atomic.ts:30`), but those simulate faults of the disk, not a command that fails.

## Sensitivity

A has the best score on every criterion but the effort, where C is one point better. C passes A only when the effort weighs more than about 58%, and it still cannot run two of the scenarios.

## Presented

1. A — Replaced files in the plugin copy of the session (Recommended)
2. B — Switch in the CLI

## Recommendation

**A**, because one small addition to the harness serves both, and the shipped CLI stays free of it. No near tie: A leads B by 1.70.

## Rejected

- C — PATH only: the call by path never looks at PATH; it stays the way for `gh`.
- D — Answers from the harness: the transcript would no longer show what the agent ran.
- E — Leave the rows out: C010-DOD-006 asks for every scenario of C010-CAP-06.
