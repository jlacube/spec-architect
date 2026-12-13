---
id: "C019-DEC-002"
artifact: ideation/decision
change: "CHG-019"
phase: 00-ideation
status: accepted
---
# DEC-002 — Collector, trigger and output

## Context

Q-trigger-01, Q-output-01 (round 1) and Q-collector-01 (round 3) of `questions-log.md`; analysis `options/OA-001-who-collects.md`
(5 candidates). `sdd archive` is a pure planner plus a writer; a read-only step fits between the dry-run preview and the confirm round of
`plugins/architect/commands/archive.md` (`evidence/baseline-survey.md`).

## Decision

A deterministic `sdd` command collects the lessons. It runs at each archive and on demand, and prints its lessons and a list of proposed change
seeds; it writes no file. At archive, `sdd archive` writes the lessons and P-01's answers into a living lessons file in `.sdd/_living/` (named so
the capability merge ignores it). P-01 approves each seed, which then goes through the normal gates as a new change or a revision. No skill, guard or constitution file is edited directly.

## Options considered

Presented: sdd command (recommended, 3.95) — chosen; command + critic review (3.70); critic rubric at archive (3.00). Rejected: new specialist
agent (2.75); the conductor itself (2.50). Trigger: archive + on demand (chosen), archive only, every gate. Output: lessons file + change seeds
(chosen), direct small edits. Details in OA-001 and the log.

## Consequences

- Private by design, free to run and unit-testable; lessons are template sentences. A critic review can be added later on top (OA-001: A is the
  first stage of C).
- A new command touches the pinned command lists (`tests/integration/cli/frontend.test.ts`) and the bash-guard corpus that CHG-018 edits now.
- The lessons file must keep ID-bearing rows unique for the workspace lint.

## Decided
| Date | Decider | Words (verbatim) |
|---|---|---|
| 2026-12-13 | P-01 (Jerome LACUBE) | Q-trigger-01: "At archive + on demand (Recommended)"; Q-output-01: "Lessons file + change seeds (Recommended)"; Q-collector-01: "sdd command (Recommended)" |
