---
id: "C010-DEC-003"
artifact: ideation/decision
change: "CHG-010"
phase: 00-ideation
status: draft
---
# DEC-003 — An approval covers the text and the links, not the process logs

## Context
The approval hash drops all frontmatter, so the links between tasks, requirements and tests can change after G3 unseen, while a logged answer or review makes an approved phase stale (C010-OA-003, Problem).

## Decision
The hash covers the text of every file of the phase plus every frontmatter key that holds IDs, as the trace model reads them, without `report`. Questions logs and critic reports are left out by exact file name. The hash rule gets a number: an approval recorded with today's rule is checked with today's rule until its phase is next approved.

## Options considered
C010-OA-003 analysed five candidates. Presented: text and links, not logs (recommended, 4.00), all but task status and reports (3.90), today's check plus links (3.35). The near tie was disclosed. Rejected: only when a numbered item changes (3.50), keep today's check (2.90).

## Consequences
- A changed task title or estimate does not cancel an approval.
- An old approval stays valid but does not protect its links until the phase is next approved; the stale check says so.
- An sdd CLI older than this change marks phases approved with the new rule as stale; the release notes must say so.
- The hash of an ID follows the same rule as the hash of its phase, so CHG-004's lists of changed IDs name a task whose links changed.
- A research note added after G1 still makes the ideation stale; this decision does not change that.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-09 | Jerome LACUBE (P-01) | "Text and links, not logs (Recommended)" (Q-approval-01) |
