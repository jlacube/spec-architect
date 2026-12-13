---
id: "C019-DEC-003"
artifact: ideation/decision
change: "CHG-019"
phase: 00-ideation
status: accepted
---
# DEC-003 — Transcript handling: a stable extract

## Context

Q-transcripts-01 (round 3) of `questions-log.md`; analysis `options/OA-002-transcript-handling.md` (5 candidates, near tie 4.35 against 4.30).
CHG-004's reader (`src/usage/reader.ts`, C004-ADR-002) reads Claude Code transcripts when the constitution row `Read session usage` allows it; it
ignores tool-result errors today (`evidence/baseline-survey.md`).

## Decision

A host reader builds a stable extract from Claude Code transcripts: for each failed or refused tool call, the tool name if it is a built-in tool
or one of the plugin's own MCP tools (else `mcp-other`), the command and option words that are on a fixed word list (the CLI's commands and
options), and the guard or error code from the catalogues (else `uncoded`); no free text. It reuses
CHG-004's reader code. Its consent is a separate opt-in row (C019-DEC-005), not CHG-004's.

## Options considered

Presented: stable extract (recommended, 4.35) — chosen; error records only (4.30, near tie: loses which command or option failed); P-01 points to
an export (3.00). Rejected: host-provided summaries (2.35); no transcript in the CLI, an agent reads them (2.25). Details in OA-002.

## Consequences

- Fits DEC-001's "codes and counts only": the word list is the filter, and a test shows no word outside it is written.
- The transcript format is internal and changes between versions (C019-R-001): the reader needs version-tolerant parsing and tests on samples.
- Needs CHG-004's reader to ship, extended to tool-result errors and hook denials; how those appear in the transcript is to be verified on a sample.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-13 | P-01 (Jerome LACUBE) | "Stable extract (Recommended)" |
