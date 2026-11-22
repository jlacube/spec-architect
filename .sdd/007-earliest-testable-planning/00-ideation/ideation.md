---
id: "CHG-007"
artifact: ideation
change: "CHG-007"
phase: 00-ideation
status: draft
version: 0.2.0
created: "2026-11-22"
---
# Earliest-testable planning — ideation

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-11-22 | conductor, with sdd-researcher, sdd-cartographer, sdd-options-analyst | First draft after interview rounds 1–4 |
| 0.2.0 | 2026-11-22 | conductor | Critic CR-1 … CR-6 addressed (G-2 hedged to DEC-003; OQ-5 and OQ-6 added; measurement ranges per tier; demo cost risk); after the re-review, CR-5, CR-7, CR-8, CR-9 (minor) addressed |

Change CHG-007 · profile full (confirmed by P-01 in the new-change round, "full (Recommended)") · kind brownfield
(given by P-01 as `--kind brownfield`) · status draft · approver P-01 (Jerome LACUBE). "The survey" means
`evidence/baseline-survey.md`, and E-nn its evidence entries.

## 2. Problem statement
P-01, in round 1: "the work packages are made in a way that we need to implement like 80% of them to be really able to
test something or see (UI) something from a user perspective". Architect's plans are cut and ordered by dependency
only. Nothing in the planning skill, phase-plan, the planner agent, the plan templates, the plan rubric, the lint rules
or `sdd task set` mentions a demo, a tangible result or testability as an ordering criterion (survey, planning side).
The survey's measurement on the archived plans confirms the symptom. A first output of the change's own feature came
early (CHG-001 15%, CHG-002 17%, CHG-005 4% of tasks in hand-off order). The point where P-01 could try the headline
result in the real host (the survey's tier C) came late. CHG-001: 54% (toy change to G2), 69% (installable plugin),
95% (proven on real changes). CHG-002: 60% (first real-host run) to 95% (manual VS Code run). CHG-005: 48% (all five
fixes tryable by hand). Source: survey, measurement; the tier classification is inference. CHG-001's own C001-ADR-001
rejected "Agent vertical slice first" and recorded no end-to-end agent demonstration before M-3. Research names this the horizontal-layer, infrastructure-first anti-pattern (R-001).
Affected: P-01, who waits most of a plan before seeing or feeling the result, and every implementer who finds
integration problems late.

## 3. Q&A decision record
Full entries, options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| new-change round | Profile of CHG-007 | full (Recommended) |
| Q-meaning-01 | What does "earliest-testable planning" mean? | "it means that I usually noticed the work packages are made in a way that we need to implement like 80% of them …" (free text, round 1) |
| Q-testable-01 | What does "testable" mean for checkpoints? | "Could be automated tests report but mostly about having visible/tangible tests (see the UI, connects to the APIs, run small testing programs etc) …" (free text, round 1) |
| Q-enforcement-01 | Enforcement level | Required Demo field (Recommended) (round 2) |
| Q-checkform-01 | Form, frequency and runner of the check | Milestone demo block (Recommended) (round 2) |
| Q-exceptions-01 | Exceptions and non-UI work | Closed reasons + catalogue (Recommended) (round 2) |
| Q-scope-01 | Implementer side in scope? | Plan side only (Recommended) (round 3) |
| Q-scope-02 | Lite plans in scope? | Full and lite (Recommended) (round 3) |
| Q-release-01 | Release vehicle | With next release (Recommended) (round 4) |
| Q-proof-01 | Proof of the change | Static tests + small eval (Recommended) (round 4) |

## 4. Goals and non-goals
### 4.1 Goals
Each goal names how it is checked; the spec turns these into acceptance scenarios.

1. **G-1 Demo per milestone:** every milestone of a full plan carries a demo block (steps, expected visible result,
   linked TS IDs) or an exception from the closed list with one sentence (DEC-001, DEC-002, DEC-003). Lite plans
   carry the lighter checkpoint of G-5. Check: a lint rule flags a full-plan milestone with neither, and lint fixtures
   cover good and bad cases.
2. **G-2 Early and spread tangible results:** the planner prefers vertical slices. By default, the first milestone is
   the thinnest end-to-end path that runs (a walking skeleton where the project allows it), and each later milestone
   adds a result a user can see or run. A milestone may instead state an exception from the closed list of DEC-003.
   A foundation milestone still ends with the smallest check that runs. This is a strong preference, not a mandatory
   skeleton (OA-003 rejected that candidate, and P-01 chose the closed-list form in Q-exceptions-01). Check: planner guidance and critic plan-rubric items. In
   the dev-tier eval on a toy change, the first demo comes clearly earlier than the survey's tier-C baseline (48% to
   95% of tasks) (DEC-005). The spec sets the threshold.
3. **G-3 Tangible for every project type:** the planning skill lists what counts as tangible for UI, API or backend,
   CLI, library and agent-prompt work (DEC-003). Check: the catalogue exists, within the skill-size limit.
4. **G-4 Evidence of the demo:** the implementer runs each milestone demo when the milestone's tasks are done and
   records a transcript or screenshot that P-01 can replay; tasks may carry an optional "Try it" line (DEC-002). The
   implementer skill is not changed (DEC-004), so the plan itself must make the demo a step the implementer reaches in
   hand-off order (OQ-5). Check: in the dev-tier eval, an implementer following the generated hand-off top to bottom is
   directed to run each milestone's demo once that milestone's tasks are done, whichever mechanism OQ-5 picks. The spec states where evidence
   lives (OQ-3).
5. **G-5 Lite parity:** the lite plan template gets a lighter checkpoint, whose form the spec sets (OQ-6), and the
   lite-to-full upgrade carries it into the full demo block (DEC-004). Check: template tests and an upgrade test.

### 4.2 Non-goals
1. No change to the implementer skill `sdd-implement` (DEC-004).
2. No numeric lint limit ("first demo after at most N% of tasks") and no gate-summary metric (DEC-001); possible later,
   once data exists.
3. No release of its own (DEC-005).
4. No re-cut of plans already approved or archived; how the new rule treats them is a spec decision (OQ-1).
5. No per-task tangible flag and no required P-01 step per milestone or task (DEC-002, DEC-003).

## 5. Scope boundary
- **In scope:** `plugins/architect/skills/planning/SKILL.md`, `plugins/architect/skills/phase-plan/SKILL.md`,
  `plugins/architect/agents/sdd-planner.md`, the plan templates (full `20-plan/*` including the task template, lite
  `20-plan/plan.md`), both hand-off templates (full and lite `20-plan/handoff.md`, as far as OQ-5 needs), the plan rubric in `plugins/architect/skills/critique-rubrics/SKILL.md`, a new plan lint rule in
  `src/lint/rules/` with its fixtures, the lite-to-full mapping in `src/workspace/upgrade.ts`, tests pinned to
  templates (survey, blast radius), the rebuilt bundle, and a few dev-tier planner evals.
- **Out of scope:** everything in §4.2; the generated Copilot and OpenCode packages beyond regeneration (they copy the
  skills without mapping changes, survey).
- **Later:** numeric limits and a gate metric (DEC-001); a release carrying the change (DEC-005).
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| [R-001](research/R-001-demoable-increments.md) | Prior art for demoable increments: walking skeleton, tracer bullets, vertical slicing, hamburger method; Spec Kit, BMAD, Kiro, Tessl; tangible checks without a UI; limits | medium-high: remedy = skeleton first, then vertical slices each visibly different, with a demo after each; no source sets a front-loading threshold or requires a written reason for a non-demoable step |
| [Baseline survey](evidence/baseline-survey.md) | What shapes a plan today; when past plans became tangible; blast radius | high for code reads; the tier classification is inference |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| [OA-001](options/OA-001-enforcement-level.md) → [DEC-001](decisions/DEC-001-enforcement-level.md) | Enforcement level | Guidance + rubric + required Demo field, lint checks presence only |
| [OA-002](options/OA-002-check-form.md) → [DEC-002](decisions/DEC-002-check-form.md) | Check form | Demo block per milestone, run and recorded by the implementer; optional "Try it" per task |
| [OA-003](options/OA-003-exceptions-non-ui.md) → [DEC-003](decisions/DEC-003-exceptions-non-ui.md) | Exceptions, non-UI | Closed reason list + one sentence; tangible-check catalogue per project type |
| [DEC-004](decisions/DEC-004-scope.md) | Scope | Plan side only; full and lite |
| [DEC-005](decisions/DEC-005-release-and-proof.md) | Release, proof | With the next release; static tests + small dev-tier eval |

## 8. Design direction
- **Planner guidance:** the planning skill teaches slicing for the earliest tangible result, drawing on R-001: the
  walking skeleton first, then vertical slices; the hamburger method's thinnest first bite; stand-ins (dummy data, a
  console or API call instead of a UI) to reach a runnable path early; foundations kept thin. It adds the tangible-check
  catalogue per project type. Phase-plan sequences the steps so the demo checkpoints are known when tasks are cut. The
  test plan is written after the work breakdown today (survey).
- **Templates:** the full strategy or milestone section gains a per-milestone demo block (steps, expected visible
  result, TS IDs, evidence reference) or exception (closed reason + sentence); the lite plan gains the lighter
  checkpoint of G-5 (OQ-6); the task template gains
  an optional "Try it" line. The hand-off list is ordered by dependency and can mix milestones, and the implementer
  never reads milestones (E-15, E-16). So the spec picks how the demo run enters the ordered list (OQ-5): a Rules line
  in the hand-off, a step in each milestone's last task, or a demo task per milestone.
- **Rubric and lint:** new plan-rubric items judge slice quality: is the first milestone a thin end-to-end path, or
  does it state a valid exception? Is each demo visibly different from the last? Is each exception justified? A new lint rule checks only presence: demo or valid exception per milestone.
- **Proof:** lint fixtures, template and upgrade tests; a few dev-tier planner runs on a toy change (DEC-005).

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Planners fill the Demo field with token demos (a `--version` print) that satisfy lint but give P-01 nothing to feel | medium | high | rubric items judge demo substance; the catalogue gives concrete examples; the eval checks demo content |
| The exception list becomes the easy path | medium | medium | closed list; the rubric questions every exception; foundation milestones still end with the smallest runnable check (DEC-003) |
| A required field flags existing approved or archived plans, including the worked-example tests on the CHG-001 plan (survey, blast radius) | high | medium | OQ-1: the spec decides scope by plan creation or approval date, or an optional-key form |
| Template line moves break pinned tests (hand-off line pins, template file list) | medium | low | the plan lists the pinned tests (survey) and updates them in the same task |
| The planning skill grows past the constitution's skill-size limit | low | medium | catalogue kept short; the size is measured in the plan |
| Planner eval spend exceeds budget | low | low | dev tier, a few runs, $0.50 per run and $5 per task caps (DEC-005) |
| Every future plan pays one demo run per milestone, in implementer time, and for agent-prompt plans a paid dev-tier run (DEC-003 catalogue) | high | low to medium | demos sized to the smallest tangible check; the spec states the expected cost per demo type; cost alone is not an exception reason unless the spec puts it on the closed list (OQ-2) |
| The demo never reaches the implementer, because `sdd-implement` reads no milestones (E-15, E-16) | medium | high | OQ-5 puts the demo into the ordered hand-off content; the G-4 eval check observes it |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: tier classification] the survey's tangible tiers, inferred from task titles and texts, reflect when P-01 could actually try results | the measured baseline shifts; the eval threshold in the spec is set against corrected numbers |
| [ASSUMPTION: Q-scope-01] a milestone demo written as plan content is enough for the implementer to run it without a change to `sdd-implement` | demos are skipped in practice; a later change touches the implementer side |
| [ASSUMPTION: toy change fit] a toy change is rich enough to show slicing differences in a dev-tier planner run | the eval cannot discriminate; the spec picks a richer fixture |

## 11. Open questions
| Question | Owner | Needed by |
|---|---|---|
| OQ-1: How does the new lint rule treat plans approved or archived before CHG-007 (exempt by date, an optional-key form, or a warning)? | P-01, prepared by the spec-writer and architect | 10-spec |
| OQ-2: The closed list of exception reasons and the catalogue entries per project type | spec-writer (P-01 confirms at G2) | 10-spec |
| OQ-3: Where milestone demo evidence lives and how it is referenced from the plan | architect | 10-spec |
| OQ-4: The eval's pass criterion for "first demo early" (G-2) and the toy fixture | test-designer, P-01 confirms the threshold | 10-spec |
| OQ-5: How a milestone demo enters the ordered hand-off list so that the unchanged implementer reaches it (a hand-off Rules line, a step in the milestone's last task, or a demo task) | architect | 10-spec |
| OQ-6: The form of the lighter lite-plan checkpoint, given that lite plans have no milestone section that lint parses, and how lint checks it | spec-writer and architect | 10-spec |

## 12. Sources
External sources are listed with retrieval dates in R-001 § Findings; those this document relies on, all retrieved on
2026-11-22:
- Adzic, "Splitting user stories — the hamburger method": https://gojko.net/2012/01/23/splitting-user-stories-the-hamburger-method/
- GitHub Spec Kit spec template: https://raw.githubusercontent.com/github/spec-kit/main/templates/spec-template.md
- GitHub Spec Kit tasks template: https://raw.githubusercontent.com/github/spec-kit/main/templates/tasks-template.md
- Fowler, "Demo Front-End": https://www.martinfowler.com/articles/demo-front-end.html
- Tracer bullet: https://www.artima.com/intv/tracer.html
