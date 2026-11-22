---
id: C007-OA-003
artifact: ideation/option-analysis
change: CHG-007
phase: 00-ideation
status: draft
title: "Exceptions and tangible checks for non-UI work"
---

# C007-OA-003 — Exceptions and tangible checks for non-UI work

## Problem

P-01 asks for tangible increments "whenever and wherever possible": a strong preference, not an
absolute rule, and the plan states why when an increment cannot be demoable (`questions-log.md`,
Q-meaning-01, extracted instructions). P-01's examples are UI, API connections and small test
programs (Q-testable-01). Two things must be decided. First, how an exception is expressed: where
it is recorded (milestone or task), whether reasons are free text or a closed list, and whether a
foundational first milestone is allowed. Second, what counts as tangible for projects without a
UI: CLI tools, libraries, backends, and agent prompts. This repository itself is a CLI plus agent
prompts, so its own plans fall under the non-UI case. Constraints: principle 2 (deterministic
where possible); the skill-size default (≤ 24,000 characters per SKILL.md body) limits how much
catalogue text the planning skill can hold; agent-prompt checks cost model calls under the
C001-ADR-003 tiers, and P-01 is cost-conscious about eval spend. This decision builds on
C007-OA-001 (enforcement level) and C007-OA-002 (form of the check); out of scope here are the
check's form and the enforcement level themselves.

## Criteria

| Criterion | Weight |
|---|---|
| Fidelity to "whenever and wherever possible" | 30% |
| Covers every project type | 25% |
| Low P-01 review time | 15% |
| Deterministically checkable | 15% |
| Low build and eval cost | 15% |

- **Fidelity to "whenever and wherever possible":** tangible checks stay the default;
  exceptions are possible, rare, visible and justified; nothing opts out silently.
- **Covers every project type:** the rule gives a usable definition of tangible for UI, API or
  backend, CLI, library and agent-prompt work, so planners do not invent fake demos or skip the
  check.
- **Low P-01 review time:** P-01 can judge the exceptions of a plan quickly at G3.
- **Deterministically checkable:** the CLI can check that each milestone has a check or a valid
  exception (principle 2).
- **Low build and eval cost:** little new schema, lint and skill text, and few eval runs.

## Candidates

- **A — Free-form exception:** when a milestone has no tangible check, the planner writes a
  sentence why in the strategy; "tangible" is left to the planner's judgement.
- **B — Structured milestone exception + tangibility catalogue:** each milestone has a demo or
  an exception with a reason from a closed list (for example foundation or spike, no visible
  effect such as a migration or refactor, external dependency not available) plus one sentence.
  A foundation milestone still ends with the smallest check that runs (for example "the build
  runs and prints its version"). The planning skill holds a short catalogue of tangible checks per
  project type: UI — a screen or step; API or backend — a request and its shown response; CLI — a
  command and its printed output; library — a small example program; agent prompts — one scripted
  run on a fixture with its recorded transcript at the dev tier, not an eval suite.
- **C — Foundation-first allowance only:** the first milestone may be foundational with no
  demo, bounded by a share of the tasks; every later milestone must have a demo; no other
  exception; the same catalogue as B.
- **D — Per-task tangibility flag:** every task declares in its frontmatter whether it is
  tangible, with a reason when it is not; the plan derives milestone tangibility from its tasks;
  the same catalogue as B.
- **E — No exceptions, walking skeleton mandatory:** every milestone, including the first, has a
  demo; the first milestone is always a thin end-to-end slice; a plan that cannot comply asks for
  a waiver at G3; the same catalogue as B.

## Scores

| Candidate | Fidelity to "whenever and wherever possible" | Covers every project type | Low P-01 review time | Deterministically checkable | Low build and eval cost | Weighted |
|---|---|---|---|---|---|---|
| A — Free-form exception | 2 | 2 | 3 | 2 | 5 | 2.60 |
| B — Structured exception + catalogue | 5 | 5 | 4 | 5 | 3 | 4.55 |
| C — Foundation-first allowance only | 3 | 4 | 5 | 4 | 3 | 3.70 |
| D — Per-task tangibility flag | 4 | 5 | 2 | 4 | 2 | 3.65 |
| E — No exceptions, skeleton mandatory | 3 | 3 | 2 | 5 | 4 | 3.30 |

Justification:

- **A:** *Fidelity 2* — free text makes the exception the easy path; nothing distinguishes a
  real reason from convenience. *Coverage 2* — no definition of tangible for non-UI work, which
  is where back-loaded plans are most likely. *Review 3* — P-01 reads prose per milestone.
  *Determinism 2* — lint can check only that some text is there. *Cost 5* — one sentence of
  guidance.
- **B:** *Fidelity 5* — the default is a demo; the exception needs a listed reason and a
  sentence, and even a foundation milestone shows the smallest running result. *Coverage 5* — the
  catalogue covers all five project types, including this repository's CLI and agent prompts.
  *Review 4* — exceptions stand out in the milestone table with a known reason category.
  *Determinism 5* — "demo or exception with a listed reason" is a presence and enum check.
  *Cost 3* — catalogue text (well within the skill-size limit), one reason list, one lint rule,
  planner eval cases; agent-prompt demos are bounded to one dev-tier run.
- **C:** *Fidelity 3* — it allows the most common exception but forces a fake demo for a
  legitimate later case (a migration milestone in the middle of a plan). *Coverage 4* — the
  catalogue helps, but the rigid rule fits backend and infrastructure plans poorly. *Review 5* —
  only the first milestone can be an exception. *Determinism 4* — position and share are
  checkable, but the share threshold has no calibration yet (C007-OA-001, candidate D). *Cost 3* —
  one rule with a threshold.
- **D:** *Fidelity 4* — very visible, but the per-task view does not answer P-01's question of
  what a milestone shows. *Coverage 5* — the catalogue applies per task. *Review 2* — P-01 reviews
  a flag on every task. *Determinism 4* — a frontmatter field is checkable. *Cost 2* — a task
  schema change touches task lint, trace, both templates and the lite plan's field list.
- **E:** *Fidelity 3* — it turns P-01's strong preference into an absolute rule with an escape
  through waivers, which is stricter than Q-meaning-01. *Coverage 3* — for non-visible work the
  planner must invent a demo or ask for a waiver. *Review 2* — each waiver is a decision for P-01
  at the gate. *Determinism 5* — "every milestone has a demo" is a presence check. *Cost 4* — a
  simple rule; waivers use the existing gate flow.

## Sensitivity

B leads C by 0.85 and D by 0.90.

- **Weights:** C beats B only on P-01 review time (one point) and loses on fidelity (two
  points), coverage and determinism (one point each). C overtakes B only if the review-time
  weight exceeds twice the fidelity weight plus the coverage and determinism weights; no
  plausible weighting does that.
- **Scores:** if the catalogue proves hard to keep short and generic (B's coverage falls to 3,
  its cost to 2), B scores 3.90 and still leads.
- **Dependency on C007-OA-001:** if P-01 chooses an enforcement level without a lint rule
  (C007-OA-001, candidate B), determinism stops mattering for every candidate here; B still leads
  on fidelity and coverage.

## Presented

1. B — Structured milestone exception + tangibility catalogue (Recommended)
2. C — Foundation-first allowance only
3. D — Per-task tangibility flag

## Recommendation

**B — a per-milestone exception with a reason from a closed list and one sentence, plus a short
per-project-type catalogue of tangible checks in the planning skill.** It keeps demos the
default, makes every exception visible and checkable, and defines tangible for CLI, library,
backend and agent-prompt work, including this repository's own plans.

No near tie: B leads the next presented candidate, C, by 0.85.

## Rejected

- A — Free-form exception: free text makes the exception the easy path and gives no definition
  of tangible for non-UI work, so it does not address P-01's problem.
- E — No exceptions, walking skeleton mandatory: it turns P-01's strong preference into an
  absolute rule, contrary to Q-meaning-01, and pushes legitimate exceptions to P-01 as gate
  waivers.
