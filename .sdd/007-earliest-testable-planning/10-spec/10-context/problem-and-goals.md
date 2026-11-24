---
id: "C007-SPEC-CTX-01"
artifact: spec/context/problem-and-goals
change: "CHG-007"
phase: 10-spec
status: draft
traces_to: [ideation §2, ideation §4]
---
# Problem and goals

## 1. Problem statement

Source: [ideation §2](../../00-ideation/ideation.md) (approved at G1), with the measurements of the
[baseline survey](../../00-ideation/evidence/baseline-survey.md) §2 and the prior art of C007-R-001. Normative statement for
this spec:

> Architect's plans are cut and ordered by task dependency only. Nothing that shapes or checks a plan asks for a result
> that P-01 can see, call or run. P-01 therefore waits most of a plan before trying the result, and an implementer
> finds integration problems late.

## 2. Goals

The goals and the check of each goal are in [ideation §4.1](../../00-ideation/ideation.md) and are not repeated here. The
ideation labels G-1 … G-5 map in order to C007-GOAL-01 … 05.

| ID | Goal | Measured by | Ideation |
|---|---|---|---|
| C007-GOAL-01 | Demo per milestone | the check of G-1, on the lint of C007-US-109 and its fixtures; the treatment of earlier plans (C007-US-110) | G-1 |
| C007-GOAL-02 | Early and spread tangible results | the check of G-2: the planner guidance (C007-US-102), the plan rubric items (C007-US-201, C007-US-202) and the dev-tier eval of C007-NFR-601, whose threshold P-01 set in Q-early-01 | G-2 |
| C007-GOAL-03 | Tangible for every project type | the check of G-3, on the catalogue of C007-US-104 | G-3 |
| C007-GOAL-04 | Evidence of the demo | the check of G-4, on the generated hand-off of C007-US-105 (mechanism: Q-demorun-01, Q-archive-01) and on the carrier tasks that it lists: the task files that run F writes for a new full plan (Q-runf-01), the lite plan of run L and the revised full plan of run R; the place of the evidence (C007-US-106) is in C007-IF-01 §6 | G-4 |
| C007-GOAL-05 | Lite parity | the check of G-5, on the lite plan template (C007-US-108) and the upgrade (C007-US-301) | G-5 |

## 3. Success criteria

The check stated with each goal in ideation §4.1 is that goal's success criterion; this spec turns it into acceptance
criteria and DoD items. The ideation gives no separate success criteria, so no SC ID is defined.

## 4. Non-goals

Ideation §4.2 items 1 to 5 map in order to C007-NG-01 … 05.

- C007-NG-01: A change to the implementer skill `sdd-implement` (DEC-004).
- C007-NG-02: A numeric lint limit on when the first demo comes, or a gate-summary metric (DEC-001).
- C007-NG-03: A release of its own (DEC-005).
- C007-NG-04: A re-cut of plans already approved or archived; the new lint rule reports nothing on them while they are approved or archived (C007-US-110, Q-legacy-01, Q-stale-01).
- C007-NG-05: A per-task tangible flag, or a required P-01 step per milestone or per task (DEC-002, DEC-003). So no demo waits for P-01's go-ahead on the archive: the archive task carries an archive demo only, which is optional (Q-archive-01) and which only a milestone or checkpoint row that covers nothing but the archive task may state (C007-REQ-127).
