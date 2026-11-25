---
id: "C004-IDE-DISPATCHES"
artifact: ideation/evidence
change: "CHG-004"
phase: 00-ideation
status: draft
---
# CHG-004 — Specialist dispatches of CHG-007, as the conductor's session reported them

Written by the conductor on 2026-11-25 from the completion notices of its own session (spec and plan of CHG-007, 2026-11-23 and
2026-11-24; revision of 2026-11-25). Each notice gives `subagent_tokens`, `tool_uses` and `duration_ms` of one dispatch.

**Limits of these figures.** What `subagent_tokens` counts (cache reads, output) is not stated by the notice, so the figures compare
dispatches with each other and are no price. The conductor's own main session is not in them, nor are the cost per model, the waits for
P-01 and the pauses for plan limits. Durations are per agent; agents of one turn ran in parallel, so their sum is no elapsed time. The
split into "first draft" and "later" is the conductor's reading.

## Totals

| Part | Dispatches | `subagent_tokens` (thousand) | Agent time (hours) | First drafts (thousand) | Later: alignment, critique, fixes (thousand) |
|---|---|---|---|---|---|
| Specification (full profile, 34 REQ, 91 TS) | 33 | 8,690 | 5.2 | 2,131 (25 %) | 6,560 (75 %) |
| Plan (21 tasks, 141 TC) | 20 | 4,921 | 3.6 | 2,093 (43 %) | 2,828 (57 %) |
| Revision of one value in three places (2026-11-25) | 5 | 541 | 0.3 | — | 541 |

First drafts of the specification: steps 2 to 5 (cartographer, spec-writer twice, test-designer twice, architect). First drafts of the plan:
architect (decisions), cartographer (impact), planner twice, test-designer.

## Specification, by specialist

| Specialist | Dispatches | Tokens (thousand), one value per dispatch | Sum | Seconds (sum) |
|---|---|---|---|---|
| spec-writer | 7 | 344, 413, 368, 337, 256, 270, 241 | 2,228 | 4,920 |
| test-designer | 8 | 200, 328, 351, 105, 336, 230, 222, 180 | 1,951 | 3,847 |
| architect | 6 | 501, 182, 450, 268, 258, 267 | 1,925 | 3,776 |
| critic | 4 | 531, 514, 406, 308 | 1,759 | 4,267 |
| cartographer | 4 | 345, 264, 66, 84 | 760 | 1,768 |
| auditor | 4 | 18, 17, 16, 17 | 67 | 216 |

## Plan, by specialist

| Specialist | Dispatches | Tokens (thousand), one value per dispatch | Sum | Seconds (sum) |
|---|---|---|---|---|
| planner | 5 | 383, 359, 200, 338, 103 | 1,384 | 3,624 |
| critic | 3 | 615, 388, 213 | 1,215 | 2,241 |
| architect | 4 | 614, 146, 240, 96 | 1,096 | 2,247 |
| test-designer | 4 | 290, 110, 278, 52 | 730 | 3,276 |
| cartographer | 1 | 447 | 447 | 1,488 |
| auditor | 3 | 17, 17, 16 | 50 | 155 |

## What stands out (the conductor's observations, to be tested)

- Review findings per round: specification 19, 10, 4, 4 (0, 1, 0, 0 blockers); plan 12, 4, 0 (1, 0, 0 blockers). Each round re-read most of the phase.
- Small edits stayed expensive: a fix round of a few lines per author cost 50,000 to 340,000 tokens per dispatch, because a fresh agent reads
  its inputs again (sequence of the specification: three further fix rounds after the first critique).
- A correction of one value in three places (revision of 2026-11-25) took five dispatches and two gates.
- Cross-author alignment caused dispatches of its own: the parallel authors of steps 4 and 5 needed two alignment rounds before the first audit.
- The auditor runs three commands and costs about 17,000 tokens and 50 seconds per dispatch.
