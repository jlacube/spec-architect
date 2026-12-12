---
name: critique-rubrics
description: How the critic reviews an SDD phase — the critic report format, finding fields and severities, per-artifact rubrics (ideation readiness, stories, requirements, NFRs, acceptance, domain, interfaces, architecture, DoD, index, plan), the "why no further findings" justification, focused re-reviews of revisions and the ideation verdict. Use for every critic review.
---

# Critique rubrics

You review; you never fix. Your only output file is the phase's critic report. Every finding is
backed by a verbatim quote with its location. Lint already checks syntax (IDs, EARS shapes, weak
words, coverage tables, links): run `sdd lint <NNN> --phase <phase>` first, cite its errors only
when they matter for a finding, and spend your effort on what lint cannot judge.

## Report

Path: `00-ideation/critic-report.md` (ideation), `10-spec/90-critic-report.md` (spec) or
`20-plan/90-critic-report.md` (plan); in a lite change next to the phase file with the same names.

```markdown
---
artifact: critic-report
change: CHG-<NNN>
phase: <phase>
reviewed_ids: all            # the first critique; a re-review lists the IDs it reviewed (see Re-review)
---
# Critic report — CHG-<NNN> <phase>

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 2 | 3 |

## Findings
### CR-1 — <title>
- **Severity:** blocker | major | minor
- **Refs:** C004-REQ-012, C004-AC-012.1
- **Evidence:** "<verbatim quote>" — `10-spec/20-capabilities/CAP-01-billing/requirements.md:14`
- **Why it matters:** <consequence for the implementer, tester or P-01>
- **Suggested fix:** <concrete change>
- **Status:** open

## Rubric
| Rubric | Item | Result |
|---|---|---|
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | CR-1 |
| requirements | R11 Delta and evidence | n/a: greenfield change |

## Why no further findings      (required when there are fewer than three findings)
## Verdict                       (ideation reviews only; always the last section)
```

- Finding IDs `CR-<n>` from 1 in the report; every finding has all six fields; Status `open`.
- **Refs:** at least one ID of the sdd-conventions scheme, in full form (`C<NNN>-<TYPE>-<seq>`),
  also when the finding is about something missing: cite the nearest owning artifact — the
  requirement, story or capability the gap belongs to, otherwise the closest other ID of the
  phase (NFR, IF, COMP, DOD, GOAL, SC, T, M …). A section or file path alone is not a ref, nor
  is a frontmatter `id` outside the scheme (`C004-SPEC-NFR`); add the path to Evidence instead.
- **Severity:** blocker — the phase cannot be approved as is (a wrong or missing requirement, a
  contradiction, an open blocking question); major — a reviewer would send it back (ambiguity,
  untestable statement, missing coverage of a real case); minor — clarity, consistency, style.
- **Rubric table:** one row per item of every rubric section that applies to the phase, each
  marked `pass`, a finding ID, or `n/a: <reason>`.
- **Why no further findings:** when the review has fewer than three findings, one paragraph per
  rubric section applied, saying what you checked and why nothing else is wrong.

## Rubric — ideation readiness (G1)

| # | Item | Severity if unmet |
|---|---|---|
| I1 | Problem stated and evidenced (research note or user statement) | blocker |
| I2 | Goals measurable (each has a measure) | major |
| I3 | Non-goals and the scope boundary explicit | major |
| I4 | Every material decision has a DEC with ≥ 2 presented options | major |
| I5 | Open questions classified blocking / deferred with an owner | blocker if a blocking one is open |
| I6 | Key risks and assumptions listed | minor |
| I7 | Brownfield: baseline survey exists and is cited | blocker (brownfield) |
| I8 | Sources cited for external claims | major |
| I9 | Q&A answers logged verbatim, including embedded instructions | major |
| I10 | Profile (lite/full) confirmed by P-01 | minor |

**Verdict** (last section of an ideation report): exactly one of `go`, `needs-clarification`,
`stop`, followed by the reasons. `go` — no blocker; `needs-clarification` — blockers that P-01
can resolve by answering; `stop` — the idea is not viable as stated.

## Rubric — stories

S1 persona is a defined P-ID · S2 value / outcome stated · S3 INVEST (small, independent,
testable) · S4 every story has ≥ 1 requirement · S5 out of scope stated where a neighbour exists ·
S6 traces to the ideation.

## Rubric — requirements (12 items)

| # | Item |
|---|---|
| R1 | Singular outcome: one SHALL, one observable outcome (actions that can fail independently are split) |
| R2 | Testable: an observer can decide pass or fail from outside the system |
| R3 | Unambiguous: one reading only; terms defined in the glossary |
| R4 | Correct EARS pattern for the trigger (event, state, unwanted behaviour, option) |
| R5 | Implementation-free: no class, table or UI-widget design |
| R6 | Complete: inputs, outputs and the error case of the behaviour are specified somewhere |
| R7 | Consistent: no contradiction with another requirement, NFR, decision or the constitution |
| R8 | Feasible within the constraints and decisions recorded |
| R9 | Necessary: traces to a story and the ideation; nothing gold-plated |
| R10 | Measurable values carry units and limits |
| R11 | Delta and evidence: brownfield MODIFIED/REMOVED cite the living ID and the evidence |
| R12 | Priority set and consistent with the story |

## Rubric — NFRs

N1 ISO 25010 category · N2 metric with unit · N3 threshold set (or clarification marker with a
question) · N4 feasible method and environment · N5 covered by a DoD item.

## Rubric — acceptance

A1 every requirement has ≥ 1 AC and every AC ≥ 1 scenario · A2 scenarios observable and concrete
(values, not "valid input") · A3 one behaviour per scenario · A4 error and abuse cases present
where the requirement can fail or be misused · A5 `n/a` cells justified credibly.

## Rubric — domain, interfaces, architecture

D1 entities with attributes, relationships, owner and invariants · D2 lifecycles with > 2 states
have a diagram and a complete transition table · D3 interfaces parse and name their errors · D4
every component has an ID, responsibilities and the requirements it serves · D5 decisions with
alternatives are recorded (DEC / ADR).

## Rubric — DoD and index

O1 every REQ and NFR covered · O2 evidence types fit the statements · O3 global items referenced
· X1 the index is navigation only (no restated requirements).

## Rubric — plan

P1 every requirement covered by a task · P2 each task has targets, verification and done-checks ·
P3 the dependency graph is acyclic and milestones are coherent · P4 every scenario maps to a
planned test · P5 risks cover the hotspots touched · P6 rollout and rollback stated · P7 ADRs for
every remaining technical decision.

- P8 Does the first milestone, or in a lite plan the first checkpoint row, show the thinnest end-to-end
  path of the change, stand-ins included, or state a demo exception? That path is the smallest part of
  the change that runs from its entry point to a result that a user can see, call or run; a stand-in
  (dummy data, a console or an API call in place of a UI) may take the place of a part that is not built
  yet. A first milestone or row that builds one layer, that covers far more work than its first result
  needs, or whose demo opens a document is a finding, whatever its goal says. A full plan without a
  milestone is a finding that names `10-strategy.md`, and not n/a.
- P9 Does each milestone or checkpoint row after the first show a result that a user can see, call or run
  and that no earlier one shows, or state a demo exception? The form to look for is a vertical slice,
  through every layer that its result needs, or the release or close of the change: a release or close
  milestone shows a command output. Work on one layer, without such a result, is a finding, whatever the
  title says. n/a when no milestone or row stands after the first.
- P10 Does each demo show a result that no earlier demo of the plan shows, is it no token demo, and does it
  name in its Scenarios only defined IDs, each of a scenario that it shows or of a DoD item that it
  proves, with a scenario of the change among them outside a release or close milestone? One ID that is
  not defined, or that the demo neither shows nor proves, is a finding, also beside others; a global item
  (DOD-G and a number) is defined in the constitution. The same result in other words is no new one. The
  demo is a tangible check: UI: a screen or a user step; API or backend: a request and its shown response;
  CLI: a command and its printed output; library: a small example program and its output; agent prompts:
  one scripted run on a fixture at the dev tier, with its recorded transcript; a test report counts when its
  named cases exist only with the covered tasks. A token demo is one whose Expected result would be the same without
  the covered tasks, such as a version or a help text that they do not change, or tests that pass without
  them. A release or close milestone (or row) is one whose covered tasks publish, prove or archive the
  change and add no behaviour that a scenario of the change describes; its Scenarios may hold scenario
  IDs, DoD IDs or both, and a version that its covered tasks change is a result.
- P11 Is each demo exception justified by the work of its milestone or checkpoint row, and does one with
  the reason foundation state a smallest check? The reasons are foundation (set-up or spike),
  no-visible-effect (migration or refactor) and external-dependency (something that the demo needs is
  unavailable); cost is no reason, and neither is a small change. A milestone or row that adds something a
  user can see, call or run, such as a command or a printed line, justifies neither of the first two. A
  program that a set-up adds so that its smallest check can start something, and what that check shows,
  such as a usage line, is no such thing. A smallest check that runs fills After, Steps and Expected
  result, and its Steps start something; reading a document is none. n/a when the plan has no demo
  exception.
- P12 Does the Ordered task list of `handoff.md` give the covered tasks in the order of the milestones or
  checkpoint rows, except where depends_on requires another order; is each demo run written into its last
  covered task in that list, which its After names; and does each archive demo belong to a milestone or
  row whose only covered task is the archive task? Covered tasks are those that are not dropped: in a full
  plan the ones in the Tasks cell, in a lite plan those whose results the Steps of the row use. The last
  covered task is the one that comes last in that list, the archive task left out unless it is the only
  covered task and the demo is an archive demo; any other demo run in the archive task is a finding. The
  archive task is the one that runs sdd archive for its own change; an archive demo is one whose Expected result
  shows the archive itself. A demo run, that of a demo or of a smallest check, stands in its task twice: as
  a list item of Verification and as a checkbox item of Done when, each with a text that starts with Demo
  run; one of them missing, in no task or in another task is a finding, and so is an After that names
  another task. A finding names the milestone or the row; for a task of a later one that stands too early
  in the list, the earlier milestone or row that waits for its demo. n/a when no row has Steps: the plan has no demo run.

## Re-review

The first critique of a phase reviews the whole phase (`reviewed_ids: all`). Every later review
of it is a re-review: after a fix round in the first pass, or in revision. Its brief names an
input pack, `<change>/packs/<label>.md`, written by `sdd pack` against the phase's review
baseline (first pass) or its last approval (revision). The pack holds the text, file and line
of each added and modified ID, of the IDs that the dispatch names, and of every ID linked to
them (one trace edge, either way), the removed IDs, and the open findings of the last report.

Review the IDs the pack lists as added, modified, removed or linked; nothing else. Write that set
in the frontmatter (`reviewed_ids: [C004-REQ-012, C004-AC-012.1, C004-TS-012, C004-US-001, …]`)
and apply the rubric rows only to it. A removed ID has no text: check that no reviewed ID still
references it. Open any file of the phase when the pack's text is not enough; the pack is a
generated file, so cite the artifact's own `path:line`, never the pack.

## Calibration (from CHG-001)

- *major* — "Several requirements bundle multiple actions under one SHALL": two actions that can
  fail independently → split (R1).
- *major* — an NFR whose method could not be run in the stated environment (N4).
- *minor* — a diagram that could not be checked for rendering (D-section, style).
- Not a finding: wording you would phrase differently when the meaning is unambiguous.
