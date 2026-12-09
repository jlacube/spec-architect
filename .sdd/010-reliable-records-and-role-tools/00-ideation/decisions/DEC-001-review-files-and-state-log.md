---
id: "C010-DEC-001"
artifact: ideation/decision
change: "CHG-010"
phase: 00-ideation
status: draft
---
# DEC-001 — Findings, waivers and decisions: review files plus a state log

## Context
The CLI guesses the state of critic findings from free-form markdown, waivers exist only at a gate approval, and decisions taken outside a question round have no author or source (C010-OA-001, Problem). P-01 wants gates that can be trusted and a record of who decided what (Q-outcome-01).

## Decision
The critic writes each review once, as a file that nobody edits afterwards. The CLI logs every state change of a finding, every waiver and every decision as one line with author, date and source; the current state is computed from that log, and the CLI writes an overview page for P-01. The state rules of C010-OA-001 (section "Rules that hold for every candidate except A") apply: only the critic sets `resolved`; the conductor sets `fixed` (not re-checked) or rejects a minor; only P-01 waives, or rejects a major or blocker, with a link to the logged answer.

## Options considered
C010-OA-001 analysed five candidates. Presented: review files plus a state log (recommended, 4.30), one structured file per phase (3.80), strict report edited in place (3.60). Rejected: one file per record (3.50), better parser only (2.50).

## Consequences
- Closing a finding no longer edits a file inside a phase folder, so it cannot make an approved phase stale.
- The state log needs protection by the CLI and the path guard; the trust score of the option rests on it (C010-OA-001, Scores).
- C010-DEC-004 replaces the rule of C010-OA-001 that a fixed major is only listed at the gate.
- An entry for P-01 keeps the words of the answer beside the link to it, because C010-DEC-003 takes the questions log out of the approval hash: a later edit of the log cannot change what the entry says.
- The quality bar of the constitution knows blockers "resolved or waived" only; the amendment of Q-constitution-01 also names rejected ones, or a blocker can only be waived (P-01 decides at G0).
- The CLI cannot prove who calls it: the author is a recorded claim, and the source shows that an answer was logged, not that the words are P-01's.
- The input pack of CHG-004 needs a small delta, so that it also carries `fixed` findings.
- Archived changes stay untouched; changes with an old report finish with the old reader; nothing is converted without a command.
- An eval must show that the critic keeps to the strict form.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-09 | Jerome LACUBE (P-01) | "Review files + state log (Recommended)" (Q-records-01) |
