---
id: C004-ADR-001
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-001 — One author per phase for later fix rounds, alignments and corrections

## Context and problem

C004-REQ-209 and C004-COMP-010 say that an ADR of the plan records who is the one author of a later fix round or an
alignment. P-01 has already chosen the design: DEC-001 (Q-rework-01, "Bounded + one author (Recommended)",
2026-11-25) on the analysis `../../00-ideation/options/OA-001-rework-and-review.md` (C004-OA-001), Q-small-01 ("Every round after the first
(Recommended)", `10-spec/questions-log.md`), and the approved spec names the author per phase (C004-REQ-209; for a
correction C004-REQ-305). The spec settles the decision, so no new options analysis is written; this ADR records it and
what the plan must respect.

## Considered options

C004-OA-001 presented, with the totals of the ideation: bounded rounds with one author for later rounds (3.75, chosen),
bounded rounds with the authors as today (3.65, near tie), cap and severity only (3.10); it rejected keeping today's
rounds (3.00) and one review only (3.60). Q-small-01 then chose "every round after the first" over "later rounds up to 10
findings" and "only leftovers", and rejected one author for all rounds.

## Decision outcome

**One author per phase, as C004-REQ-209 states:** the conductor itself in `00-ideation`, `sdd-spec-writer` in `10-spec`,
`sdd-planner` in `20-plan`, with leave to edit every file of the phase; the first fix round keeps the file owners in
parallel (C001-REQ-216). The brief names the input pack and carries each finding's fix (C004-REQ-501). The same authors
replace an old value in a correction (C004-REQ-305). No agent, skill or tool is added (C001-REQ-217): both agents already
have Write, Edit and Bash (`plugins/architect/agents/sdd-spec-writer.md:7`, `sdd-planner.md:7`), and the path guard lets an
Architect agent write anywhere below `.sdd/` without a per-file owner rule (`src/hooks/guard-path.ts:1-4`), so no hook
changes.

## Consequences

- Good: fewer tokens in later rounds; on CHG-007, C004-OA-001 counts the five later groups at 1,906,489 tokens and the
  saving of candidate D at 17 to 23 % against 12.3 % without the single author.
- Bad: one author is slower than parallel owners; the same replay gives about 26 minutes more working time than bounded
  rounds alone (C004-OA-001, candidate D). C004-NFR-101 to C004-NFR-103 measure the net effect on the next changes.
- Bad: the author edits files of roles whose skills it does not preload. `sdd-spec-writer` preloads `sdd-conventions`,
  `ears-requirements`, `user-stories`, `nfr-catalogue` and `options-analysis`, not `acceptance-scenarios` or `diagramming`;
  `sdd-planner` preloads `planning` and `sdd-conventions`, not `architecture-decisions` or `acceptance-scenarios`. The
  conductor's brief must therefore state the rule of the file kind with each fix in another role's file; the risk "one
  author breaks another role's conventions" (C004-US-203) is caught by the re-review on the input pack (C004-REQ-206) and
  `sdd check` (C004-REQ-211).
- Condition kept from the spec: the texts for the single author are built last and stay only when the replay of
  CHG-005 to CHG-007 (C004-DOD-019) and the planted-defect eval pair (C004-DOD-012) pass; when either fails, the spec goes
  into revision before the release (C004-REQ-209, rationale). The plan orders the task that writes these texts after the
  tasks of both checks.
- The texts go into the existing steps of the phase skills and the conductor (C004-CON-03) within the size budget
  (C004-CON-04).
- Components: C004-COMP-010, C004-COMP-013; constraints C004-CON-03, C004-CON-04.
