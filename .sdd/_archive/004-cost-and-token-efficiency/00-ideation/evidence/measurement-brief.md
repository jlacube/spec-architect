---
id: "C004-IDE-MEASURE"
artifact: ideation/evidence
change: "CHG-004"
phase: 00-ideation
status: draft
---
# CHG-004 — Measurement brief for the implementation session

P-01's decisions: Q-data-01 "Records + transcripts (Recommended)" (totals only, no conversation text) and Q-measure-01 "Implementation session
(Recommended)", `../questions-log.md`. No model session, no eval run and no network access is needed.

## 1. Task

Write one Node script and run it once. It reads the Claude Code session transcripts of this repository on this PC and writes totals.

- **Input (read only):** `%USERPROFILE%\.claude\projects\C--Sandbox-ClaudeCode-Architect\**\*.jsonl`: the main sessions and the files under their
  `subagents\`. No other project folder.
- **Script:** `scripts/measure/session-usage.mjs` (Node built-ins only; a small test is welcome, none is required).
- **Output:** `docs/chg004-usage/baseline.json` and `docs/chg004-usage/baseline.md` (the tables below). The line counts that were not readable, and every rule that
  needed a guess, stand in the `.md`.
- **Privacy:** no conversation text, no tool input or output text, no prompt, no answer, no account data, no path outside the repository, no session or agent ID
  (use S1, S2, … and D1, D2, …). Of a dispatch only: agent type, its short description, the numbers. Paths of the repository are allowed as folder groups (§3).

## 2. Counting rules

- One API request = one assistant message ID (+ request ID when present); take its final `usage` once. Types: `input`, `cache_creation` (5 min and 1 h apart when
  given), `cache_read`, `output`, and thinking tokens when given. `total` = input + cache_creation + output, as in `docs/dogfood.md:126-138`, and `cache_read` apart.
- Model and effort as recorded. Cost: none, unless a transcript records it; do not multiply by a price list.
- A dispatch = one subagent transcript; its type from the call that started it or from its own records. Time = first to last record.
- A window ends at a gate commit: `git log --grep="^CHG-00[5-7]: G"`. Windows: CHG-005 G1, G2, G3; CHG-006 ideation, spec, plan, and the revision of 2026-11-23 (three
  gates); CHG-007 ideation, spec (to `6ae804b`), plan (to `52d68a9`), revision (to `83571ee`). Start of a window: the first user command of that phase. Assign by the
  session that ran the Architect conductor; implementation sessions are counted apart, as one total per change.

## 3. Tables wanted

1. **Per window:** main session and subagents: requests, tokens by type, by model; number of dispatches; elapsed time; agent time.
2. **Per dispatch:** window, order, agent type, description, model, requests, tool calls by tool, tokens by type, size of the context of its first request and of its
   largest request, duration. Mark the first dispatch of an agent type for a file, and later ones, when the description or the written paths allow it.
3. **What fills the contexts of subagents:** characters of tool results by tool (Read, Grep, Glob, Bash, web, MCP) and, for Read, by folder group: own change `.sdd/<NNN>` by
   phase, other changes and archive, `_living` and `_constitution`, `src`, `tests`, `evals`, `plugins/architect`, `docs`, other. Files read by three or more dispatches of one
   window: count, times read, characters.
4. **Main session:** per window: requests; context size at start and end; requests caused by a background-agent notification or a hand-back, with the tokens they
   used; compactions, and tokens right after each; `cache_creation` after a gap above 5 minutes and above 1 hour (a cache that had expired).
5. **Time:** per window, elapsed time split into: main model working; only subagents working (longest agent of each parallel group); waiting for an answer of P-01
   (question tool open until answered, and user prompts after a finished turn); gaps that a limit message explains; unexplained. Where the records do not allow a split,
   say so and leave the cell empty.
6. **CLI and hooks:** count and duration of `sdd` calls and hook runs, when recorded.
7. **Thinking and output:** output tokens by agent type and, when recorded, the thinking part.

## 4. Done when

- The two output files exist, the totals of table 1 equal the sums of table 2 plus the main session, and one window (CHG-007 plan) was checked by hand on three dispatches.
- `docs/chg004-usage/baseline.md` starts with ten lines: the largest shares, in numbers, without recommendations.
- Report to P-01 that it is ready; the conductor of CHG-004 reads it. Commit only on P-01's word.
