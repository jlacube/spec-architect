---
id: "C007-SPEC-CTX-03"
artifact: spec/context/scope
change: "CHG-007"
phase: 10-spec
status: draft
traces_to: [ideation §5, ideation §8, ideation §10, ideation §11]
---
# Scope, assumptions, constraints and dependencies

## 1. In scope

Source: [ideation §5](../../00-ideation/ideation.md); full and lite profiles, plan side only (DEC-004).

| Item | Capability |
|---|---|
| Planner guidance: the planning skill with the catalogue of tangible checks, the phase-plan skill, the planner agent | C007-CAP-01 |
| Plan templates: full `20-plan/10-strategy.md` and task template, lite `20-plan/plan.md` | C007-CAP-01 |
| Plan lint rule and its fixtures | C007-CAP-01 |
| Plan rubric of the critique-rubrics skill, self-contained (glossary delta) | C007-CAP-02 |
| Lite-to-full upgrade of a lite checkpoint, `src/workspace/upgrade.ts` (DEC-004): a behaviour that tests verify; its code changes only if a test shows that it must, and C007-IF-01 §9 expects no change | C007-CAP-03 |
| Tests pinned to templates (E-38 … E-40), tests and fixtures that the new rule reaches (`../60-architecture/architecture.md` §9.3), the cap exceptions of the eval runner for the three planner eval cases and the test that pins their list (`tests/integration/cap06/cap-exceptions.test.ts`; C007-NFR-101), the rebuilt bundle, the regenerated target packages | all three; plan tasks, not capabilities |
| A few dev-tier planner evals on a toy change (DEC-005): three cases (C007-NFR-101) | proof of C007-GOAL-02 and C007-GOAL-04, not a capability |

## 2. Out of scope

- C007-NG-01 … C007-NG-05 (`problem-and-goals.md` §4).
- Changes to the Copilot and OpenCode mappings: their packages are regenerated only (ideation §5; E-28).
- Project types beyond the five of DEC-003.
- The two hand-off templates: ideation §5 has them in scope as far as OQ-5 needs, and Q-demorun-01 needs no change of them.
- `/architect:archive` and the close-out procedure of `sdd-implement`: they stay as they are, so every demo but an archive
  demo is kept out of the archive task (Q-archive-01, with the rejected candidate).
- The critic's agent file, which ideation §5 does not name, and a step that has the critic load the planning skill: the plan
  rubric is self-contained instead (C007-REQ-203).
- The lint's check of the link between a demo and its task (C007-CON-02); the critic checks it (C007-REQ-205).
- A lint finding for a full plan without a milestone (accepted in C007-REQ-122); the critic reports it (C007-REQ-201).
- The archive-task marker of a lite task, which the upgrade to full does not turn into the key of the full task file
  (E-120): a nearby gap, not part of ideation §5.
- Ideation §5, Later: numeric limits and a gate metric; the release that carries the change.

## 3. Assumptions

Carried from [ideation §10](../../00-ideation/ideation.md), in its row order.

| ID | Assumption | If wrong |
|---|---|---|
| C007-AS-01 | [ASSUMPTION: tier classification] ideation §10, row 1 | ideation §10, row 1; the threshold of C007-NFR-601 is set against corrected numbers |
| C007-AS-02 | [ASSUMPTION: Q-scope-01] ideation §10, row 2 | ideation §10, row 2; C007-CON-01 cannot be met by plan content alone |
| C007-AS-03 | [ASSUMPTION: toy change fit] ideation §10, row 3 | ideation §10, row 3; the fixture change of planner run F changes |

The assumption of this phase, on global DoD items (Q-reldemo-01), stands in the Rationale of C007-REQ-102.

## 4. Constraints

| ID | Constraint | Source |
|---|---|---|
| C007-CON-01 | Each milestone demo reaches the implementer through the content of the plan alone, for any implementer who follows `20-plan/handoff.md` from top to bottom; an archive demo, which only a milestone or checkpoint row that covers nothing but the archive task may state (C007-REQ-127), reaches the implementer who runs that task, and is not required otherwise | DEC-002, DEC-004; Q-archive-01 |
| C007-CON-02 | The plan lint checks presence only (a demo, or an exception whose reason is on the closed list, with its sentence); the sdd CLI decides it without a model | DEC-001, DEC-003; constitution, principle 2 |
| C007-CON-03 | Every skill and agent that CHG-007 changes stays within the constitution's NFR default "Skill size" | DEC-003 (Consequences); constitution, NFR defaults |
| C007-CON-04 | CHG-007's own agent-behaviour proof runs at the dev tier, within the spend limits of DEC-005, with the exception of Q-early-02 for the three planner eval cases and of P-01's recorded answers under the stop rule (C007-NFR-101) | DEC-005; Q-early-02; C001-ADR-003 |
| C007-CON-05 | The changed skill and template text stays portable: one text for every host, with no new mapping entry or wiring variant | C001-REQ-1118; E-28 |

## 5. External dependencies

No new external dependency. The dev-tier planner evals use the existing eval harness (E-42).

## 6. Change dependencies

- Deltas cite the living specs in `.sdd/_living/`; CHG-001, CHG-002, CHG-005 and CHG-006 are archived.
- CHG-003 and CHG-004 are lite changes whose `20-plan` is `not-started` (their `change.md`; E-95); their scaffolded
  `20-plan/plan.md` and `20-plan/handoff.md` come from the templates of 0.1.1 or earlier. Their plans are open when
  they start, so C007-REQ-123 applies to them from the CLI that carries CHG-007 on.
- The change ships with the next planned release (DEC-005).

## 7. Open questions of the ideation

Questions and owners: [ideation §11](../../00-ideation/ideation.md). All six are settled.

| Question | Settled in this spec by |
|---|---|
| OQ-1 | Q-legacy-01, amended by Q-stale-01: C007-REQ-124 |
| OQ-2 | Q-reasons-01: C007-REQ-109; the catalogue: C007-REQ-111, which P-01 confirms with G2 |
| OQ-3 | C007-IF-01 §6 (architect), within C007-REQ-115 and C007-REQ-116 |
| OQ-4 | Q-early-01: the threshold in C007-NFR-601; Q-early-02, its limits changed by P-01's answers of 2026-11-25: runs and spend in C007-NFR-101; Q-runf-01: what run F writes; the fixture: planner run F of `../20-capabilities/CAP-01-planning/acceptance.md` |
| OQ-5 | Q-demorun-01, amended by Q-archive-01: C007-REQ-112, C007-REQ-113, C007-REQ-114, C007-REQ-125, C007-REQ-127; the form in C007-IF-01 §5 |
| OQ-6 | Q-lite-01: C007-REQ-119 to C007-REQ-121, C007-REQ-123, C007-REQ-301; the form in C007-IF-01 §2, §9 |
