---
id: "C007-SPEC-CTX-02"
artifact: spec/context/personas
change: "CHG-007"
phase: 10-spec
status: draft
---
# Stakeholders and personas

Persona numbers keep the meaning they have in CHG-001
(`.sdd/_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`); the base description stays
there. Each section below records only what CHG-007 adds.

## P-01 — Spec owner (primary)

| Attribute | Value |
|---|---|
| Base | CHG-001 P-01: spec owner, sole approver of gates, waivers, profile and scope |
| In CHG-007 | Reads the demos and the exceptions of a plan at gate G3; looks at or replays a milestone demo when P-01 chooses, never as a required step (DEC-002, C007-NG-05); chose the closed list of reasons (Q-reasons-01); confirms at G2 the catalogue of C007-REQ-111 (OQ-2) and the assumption on global DoD items of C007-REQ-102 |
| Goals | A result to see, call or run early and along the milestones (Q-meaning-01, Q-testable-01, `../../00-ideation/questions-log.md`) |
| Frustrations | Waiting for most of the work packages before anything can be tried (Q-meaning-01) |
| Constraints | Limited time per milestone (OA-002 criteria); limits on eval spend (C007-CON-04) |

## P-02 — Implementer

| Attribute | Value |
|---|---|
| Base | CHG-001 P-02: any executor of `20-plan/handoff.md` (an agent session on any host, or a human) |
| In CHG-007 | Runs each milestone demo when that milestone's tasks are done and records the evidence, directed by plan content alone: the last covered task of the milestone (DEC-002, C007-CON-01, Q-demorun-01, Q-archive-01) |
| Frustrations | Integration problems found late (ideation §2) |
| Constraints | Follows the hand-off list and never reads milestones today (E-15, E-16, `../../00-ideation/evidence/baseline-survey.md`); may not have `sdd-implement`, which no target package ships (E-27) |

## P-03 — Adopter

| Attribute | Value |
|---|---|
| Base | CHG-001 P-03, on one of the hosts of CHG-002 (`.sdd/_archive/002-multi-platform-targets/10-spec/10-context/stakeholders-and-personas.md`) |
| In CHG-007 | Plans projects of any type, also without a UI; gets the same planner, templates, rubric and lint on every host (E-28) |
| Goals | Plans whose demos fit the project type (C007-US-104); a known result on existing plans after an update (C007-US-110) |
| Constraints | May hold plans that an earlier Architect version approved or archived |

## P-04 — Validator and P-05 — Workspace agent

Unchanged (CHG-001 file). No CHG-007 story is written for them.

## Stakeholder map

| Stakeholder | Interest | Influence | Engagement |
|---|---|---|---|
| P-01 | Sees and tries results early; every exception visible at G3 | Decides | Gates G1 to G3, interviews |
| P-02 | A demo that the hand-off reaches at the right point, with a stated place for its evidence | Indirect (runs the demos) | `20-plan/handoff.md` of future plans |
| P-03 | Demos that fit the project type; no surprise on existing plans | Medium (future users) | Next release that carries CHG-007 (C007-NG-03) |
