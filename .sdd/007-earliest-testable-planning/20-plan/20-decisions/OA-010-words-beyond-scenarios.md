---
id: C007-OA-010
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "Open review points CR-34 to CR-37: text beyond the scenario words, or a revision"
---

# C007-OA-010 — Open review points CR-34 to CR-37: text beyond the scenario words, or a revision

## Problem

The critic left four minor findings open when G2 was approved (`../../10-spec/90-critic-report.md`). CR-34: the planning skill need
not say what the covered tasks are. CR-35: three rows of C007-TS-210 need rules that the words of C007-TS-209 do not give. CR-36:
an archive demo replaced in a revision, and the opposite case, have no planner text. CR-37: leftovers. The author of the two
texts must know whether more than the scenario words is wanted, and which. The spec is approved; a change of it is a revision that
puts the plan on hold.

Checked against the spec for this analysis:

- Every scenario can be met without a change of the spec. No scenario forbids a text that the four findings ask for; the only
  negative steps are those of C007-TS-112 (letters "after" in step 4 of the phase-plan skill) and C007-TS-205 (no "planning
  skill" in the rubric).
- With the scenario words alone, three rows of C007-TS-210 fail, so C007-DOD-004 fails: an `After` that names another task than
  the one that holds the step, a plan without a demo run, and a demo in the archive task that is no archive demo.
- Each rule to add is stated in the approved spec: covered tasks in the glossary delta; `After` as one of the three places of the link
  in C007-IF-01 §5; the archive task in C007-REQ-112 and C007-IF-01 §5.4, rule 2; the empty `After` in C007-IF-01 §4.
- The guidance comments of both templates are literal (C007-IF-01 §10) and say "the archive task left out unless it is the only
  covered task" without "and the demo is an archive demo". The skill text is stricter and the rubric reports the difference, so
  the comment misleads nobody who has either.

## Criteria

| Criterion | Weight |
|---|---|
| Every scenario and row met | 30% |
| Planner and critic of an adopter agree | 25% |
| Approved spec kept | 20% |
| Kept against a later loss | 15% |
| Little text | 10% |

## Candidates

- **A — Add the rules, with supporting tests:** both texts say the missing rules in the words of the approved spec; supporting tests
  beside the scenario tests hold them.
- **B — Add the rules, without tests.**
- **C — Revise the spec first:** a third term in C007-REQ-126, new rows in C007-TS-122, C007-TS-127 and C007-TS-209, both directions
  in F5 and diagram 8.7, both comments of C007-IF-01 §10.
- **D — The scenario words only.**
- **E — The rubric rules only:** what CR-35 needs, nothing in the planning skill.

## Scores

| Candidate | Every scenario and row met | Planner and critic of an adopter agree | Approved spec kept | Kept against a later loss | Little text | Weighted |
|---|---|---|---|---|---|---|
| A — Add the rules, with supporting tests | 5 | 5 | 5 | 4 | 3 | 4.65 |
| B — Add the rules, without tests | 5 | 5 | 5 | 1 | 3 | 4.20 |
| C — Revise the spec first | 5 | 5 | 1 | 5 | 3 | 4.00 |
| D — The scenario words only | 1 | 1 | 5 | 1 | 5 | 2.20 |
| E — The rubric rules only | 5 | 2 | 5 | 3 | 4 | 3.85 |

- **A:** *Kept 4* — a supporting test holds the words without a TS ID, so a later change may drop it with a reason.
- **C:** *Spec kept 1* — stops the plan for findings that the critic calls minor and that block nobody.
- **D:** *Met 1* — C007-DOD-004 cannot be met.
- **E:** *Agree 2* — the planner sets `After` of a lite row by a term that no text explains to it (CR-34).

## Sensitivity

A leads B by 0.45 and C by 0.65. C overtakes A when "Approved spec kept" weighs less than 7 % and its weight goes to "Kept against
a later loss". B draws level with A only if a later loss counts for nothing.

## Presented

1. A — Add the rules, with supporting tests (Recommended)
2. B — Add the rules, without tests
3. C — Revise the spec first

## Recommendation

**A.** All scenarios and rows are met, an adopter's planner and critic read the same meaning, and the approved spec stays. No near tie.

## Rejected

- D — The scenario words only: three rows of C007-TS-210 fail.
- E — The rubric rules only: leaves the difference between planner and critic that CR-34 names.
