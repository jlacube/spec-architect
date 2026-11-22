---
id: C007-OA-001
artifact: ideation/option-analysis
change: CHG-007
phase: 00-ideation
status: draft
title: "Enforcement level of earliest-tangible planning"
---

# C007-OA-001 — Enforcement level of earliest-tangible planning

## Problem

P-01 reports that about 80% of a plan's work packages must be built before anything can be
tested or seen from a user's perspective. P-01 wants demoable, tangible increments early and
throughout, "whenever and wherever possible": a strong preference, not an absolute rule, and the
plan says why when an increment cannot be demoable (`questions-log.md`, Q-meaning-01 and
Q-testable-01). Today nothing in the plan pipeline asks for this. The planning skill
(`plugins/architect/skills/planning/SKILL.md` §Strategy) asks each milestone for a goal, a
checkable exit criterion and its task IDs, and LINT-PLAN-001 (`src/lint/rules/plan-001.ts`)
checks only that these three cells are filled. The plan rubric (P1–P7,
`plugins/architect/skills/critique-rubrics/SKILL.md` §Rubric — plan) checks coverage, the graph
and milestone coherence, but not the order of value. This decision sets how strongly Architect
pushes plans toward earliest-tangible order: in the planner's guidance, the critic's rubric, the
plan templates, the deterministic lint, and the gate summary. It must be made now because it
sets which components CHG-007 touches. Binding constraints: constitution principle 2
(deterministic where possible), principle 5 (evidence over assertion), the skill-size default
(≤ 24,000 characters per SKILL.md body), DOD-G-01 (agent behaviour is verified by evals at the
C001-ADR-003 tiers, which costs eval spend), and P-01's cost sensitivity for eval spend and for
P-01's own time per milestone. Out of scope: the form of the check (C007-OA-002) and the
exception mechanism and non-UI definitions (C007-OA-003).

## Criteria

| Criterion | Weight |
|---|---|
| Tangible-early plans in practice | 30% |
| Honours "whenever possible" | 20% |
| Low build and eval cost | 20% |
| Deterministic verifiability | 15% |
| Low P-01 review time | 15% |

- **Tangible-early plans in practice:** how reliably a plan produced under this level puts a
  visible increment at the end of the first milestone and keeps one in every later milestone.
- **Honours "whenever possible":** legitimate foundation-heavy or non-visible work passes
  without false findings, waivers or artificial demos (Q-meaning-01, extracted instructions).
- **Low build and eval cost:** little new CLI code, skill text and fixtures, and few new eval
  runs; prompt changes need eval runs under DOD-G-01, lint changes need only `node:test`.
- **Deterministic verifiability:** the CLI, not a model, decides whether the rule is met
  (principle 2).
- **Low P-01 review time:** P-01 can see at G3, at a glance, where the first tangible increment
  is and what each milestone shows.

## Candidates

- **A — Planner guidance only:** a section in the planning skill: order milestones by visible
  value, end the first milestone with a thin end-to-end slice, name what each milestone shows.
  No check.
- **B — Guidance + critic rubric items:** A, plus plan rubric items (for example "the first
  milestone ends with a tangible increment", "every milestone names a tangible check or a
  justified exception"), judged by the critic.
- **C — Guidance + rubric + template field with a presence lint:** B, plus a required "Demo"
  field per milestone in the strategy template (full and lite), holding either a demo or an
  exception reason; one lint rule in the LINT-PLAN-001 style checks that the field is filled for
  every milestone.
- **D — C + quantitative lint thresholds + gate-summary metric:** C, plus lint rules with
  numeric limits (for example "the first milestone holds ≤ N% of the tasks", "≤ N% of the tasks
  precede the first demo") and a "tasks before first demo: x of y" line in `sdd gate show`.
- **E — Do nothing in Architect:** P-01 checks the order by hand at G3 and asks for a revision
  when a plan is back-loaded.

## Scores

| Candidate | Tangible-early plans in practice | Honours "whenever possible" | Low build and eval cost | Deterministic verifiability | Low P-01 review time | Weighted |
|---|---|---|---|---|---|---|
| A — Planner guidance only | 2 | 5 | 4 | 1 | 2 | 2.85 |
| B — Guidance + critic rubric | 3 | 5 | 4 | 2 | 3 | 3.45 |
| C — + template field and presence lint | 4 | 4 | 3 | 4 | 4 | 3.80 |
| D — + thresholds and gate metric | 5 | 2 | 2 | 5 | 5 | 3.80 |
| E — Do nothing | 1 | 5 | 5 | 1 | 1 | 2.60 |

Justification:

- **A:** *Practice 2* — the problem P-01 describes arises under today's planner, which has no
  order guidance at all; guidance helps, but nothing catches a plan that ignores it. *Flex 5* —
  no rule can misfire. *Cost 4* — skill text only, but the changed planner behaviour still needs
  eval runs (DOD-G-01). *Determinism 1* — none. *Review 2* — P-01 must read the whole strategy
  to find the first demo.
- **B:** *Practice 3* — the critic catches back-loaded plans in most runs, but critic judgement
  varies between runs and a finding can be argued away. *Flex 5* — the critic can accept a good
  reason. *Cost 4* — rubric rows are text; one more critic eval case. *Determinism 2* — the
  result is recorded in the critic report, but a model decides it. *Review 3* — the rubric row
  tells P-01 whether the check passed.
- **C:** *Practice 4* — a required field makes the planner name a demo per milestone, and the
  critic judges its quality; a planner can still name a weak demo. *Flex 4* — the field accepts
  an exception reason (C007-OA-003), so nothing is forced; writing the reason is small friction.
  *Cost 3* — template change (full and lite), one lint rule with fixtures, skill and rubric text,
  planner and critic eval cases. *Determinism 4* — presence is decided by the CLI; quality is
  not. *Review 4* — the Demo column in the milestone table shows each increment in one place.
- **D:** *Practice 5* — numeric limits force early value. *Flex 2* — any fixed N misfires on
  legitimate foundation-heavy changes (a schema migration, a new platform target) and turns them
  into waivers at G3; no data exists yet to calibrate N. *Cost 2* — several rules, a threshold
  setting, a `gate show` change and their fixtures on top of C. *Determinism 5* — order and share
  are computed. *Review 5* — one number in the gate summary.
- **E:** *Practice 1* — the status quo that produced the problem. *Flex 5, cost 5* — nothing
  changes. *Determinism 1* — none. *Review 1* — P-01 does the whole check by hand at every G3.

## Sensitivity

C and D tie at 3.80. The tie breaks on the first two weights:

- **Toward D:** if "tangible-early plans in practice" rises to 35% and "honours whenever
  possible" drops to 15%, D scores 3.95 and C 3.80. This is plausible if P-01 values a hard
  guarantee over the flexibility stated in Q-meaning-01.
- **Toward C:** if "low build and eval cost" rises to 25% and "deterministic verifiability"
  drops to 10%, C scores 3.75 and D 3.65. This is plausible given P-01's cost sensitivity.
- **Score change:** if a calibrated threshold existed (for example from a review of past
  plans), D's flexibility would rise to 3 and D would score 4.00, ahead of C.
- C's review-time gap to D closes if C also prints the "tasks before first demo" figure in
  `sdd gate show` as information only, with no failing threshold. That is a cheap add-on to C,
  not a different candidate.
- B overtakes C only if determinism and practice lose most of their weight; C leads B by 0.35,
  which no plausible weight change reverses.

## Presented

1. C — Guidance + rubric + template field with a presence lint (Recommended)
2. D — C + quantitative lint thresholds + gate-summary metric
3. B — Guidance + critic rubric items

## Recommendation

**C — guidance, rubric items and a required per-milestone Demo field with a presence lint.**
It makes every plan name a tangible increment per milestone, checked by the CLI, while legitimate
exceptions pass with a stated reason.

Near-tie: C and D both total 3.80. The tie-breaker is P-01's own wording, "whenever and wherever
possible" as a strong preference and not an absolute (Q-meaning-01), together with
reversibility: thresholds without calibration data would turn legitimate foundation work into
G3 waivers, and C can add D's thresholds later, once real plans give a value for N, without
undoing anything.

## Rejected

- A — Planner guidance only: no check of any kind, so a plan that ignores the guidance reaches
  G3 unnoticed; it is the weakest response to the problem P-01 described.
- E — Do nothing in Architect: it is the status quo that produced the problem, and it puts the
  whole check on P-01's time at every G3.
