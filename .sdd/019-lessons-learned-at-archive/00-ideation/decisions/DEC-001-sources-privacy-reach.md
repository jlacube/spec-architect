---
id: "C019-DEC-001"
artifact: ideation/decision
change: "CHG-019"
phase: 00-ideation
status: accepted
---
# DEC-001 — Sources, privacy, hosts and reach of the lessons

## Context

Q-sources-01, Q-reach-01 (round 1), Q-scope-01 (round 2) and Q-privacy-01 (round 4) of `questions-log.md`. The manual review of 2026-12-12
(`.sdd/_notes/2026-12-12-conductor-tool-gaps.md`) drew most of its items from the session transcript. Only a Claude Code transcript reader exists,
opt-in, and C004-CON-09 and C004-NFR-201 forbid transcript text in files the CLI writes (`evidence/baseline-survey.md`). Transcript formats are
internal (Claude Code) or undocumented (OpenCode, Copilot) (C019-R-001).

## Decision

Lessons come from the `.sdd` records (critic reports, defects, questions logs, task reports, estimates against commit times, the Gate log) on
every host, and from Claude Code session transcripts. From transcripts the collector keeps only codes and counts: refusal codes, error codes, tool
and command names from a fixed word list; no transcript text is written anywhere (Q-privacy-01 narrows the "short quotes" of Q-sources-01). Lessons
stay in this repository. OpenCode and Copilot transcript reading is left to a later change, logged as such.

## Options considered

Sources: records + transcripts (chosen) or records only. Reach: this repository (chosen) or also user-level. Hosts: Claude Code only (chosen),
Claude Code + OpenCode, all three; rejected an interface without any adapter. Privacy: codes and counts only (chosen), short refusal quotes, quotes
shown but not stored; rejected any short quote. Details in the log and C019-R-001.

## Consequences

- Keeps C004-CON-09 and C004-NFR-201 intact; the collector can be tested to write no transcript text.
- Depends on CHG-004's reader code and on CHG-004 shipping first (CHG-004 is paused at C004-T-020); transcript reading has its own opt-in row
  (C019-DEC-005).
- A later change adds OpenCode and Copilot readers to the host-neutral record (`.sdd/_notes/2026-12-12-conductor-tool-gaps.md`).
- Claude Code deletes transcripts after 30 days by default, so the on-demand command (DEC-002) matters for long changes.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-13 | P-01 (Jerome LACUBE) | Q-sources-01: ".sdd records + transcripts (Recommended)"; Q-reach-01: "This repository only (Recommended)"; Q-scope-01: "1 + log that we will need to address the other 2 in a later change"; Q-privacy-01: "Codes and counts only (Recommended)" |
