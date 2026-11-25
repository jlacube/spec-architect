---
id: C007-OA-009
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "How the @review scenarios are prepared, reviewed and recorded"
---

# C007-OA-009 — How the @review scenarios are prepared, reviewed and recorded

## Problem

The five `@review` scenarios of C007-CAP-02 have 81 Examples rows: 10, 12, 25, 10 and 24. C007-DOD-004 asks for a record in which a
reviewer who did not write the rubric items gets the plan rubric, the plan of the row and the texts of the scenarios and DoD
items that it names, and nothing else, and in which every row is `passed`. Open: how the plan of a row is made, who reviews, and
how the reviewer stays away from the planning skill, the glossary, C007-IF-01 and the expected results.

What binds the choice:

- A row states what differs from the base plan of the head of `acceptance.md`; texts that it names by a place of C007-IF-01 are
  written out. The result column stands in the same table as the row.
- No paid model run is needed for these scenarios (C007-DEC-005); C007-DOD-013 keeps the critic's agent file.
- A correction of the rubric after a failed row makes every row of that item, and those whose text it touches, due again.
- P-01's time: no required step beyond the gates.

## Criteria

| Criterion | Weight |
|---|---|
| Reviewer has what an adopter's critic has | 35% |
| Blind to the expected result | 25% |
| Repeatable after a correction | 20% |
| Low effort and no P-01 time | 20% |

## Candidates

- **A — Packets rendered from data:** a script renders the plan of each row from the base plan and a small difference, without the
  expected result, into one packet per scenario with the rubric section; a fresh reviewer gets the packet only; a second
  script compares the answers with the spec.
- **B — Base plan and row texts:** the reviewer gets the base plan once and the row texts, the result column cut by hand.
- **C — The critic agent on prepared workspaces:** 81 eval cases with the shipped `sdd-critic`.
- **D — P-01 reviews:** P-01 goes through the rows with the rubric.
- **E — The author checks:** the session that wrote the items answers the rows.

## Scores

| Candidate | Reviewer has what an adopter's critic has | Blind to the expected result | Repeatable after a correction | Low effort and no P-01 time | Weighted |
|---|---|---|---|---|---|
| A — Packets rendered from data | 5 | 5 | 5 | 3 | 4.60 |
| B — Base plan and row texts | 4 | 4 | 3 | 4 | 3.80 |
| C — The critic agent on prepared workspaces | 5 | 5 | 4 | 1 | 4.00 |
| D — P-01 reviews | 4 | 4 | 2 | 1 | 3.00 |
| E — The author checks | 1 | 1 | 4 | 5 | 2.40 |

- **A:** *Effort 3* — 81 differences as data, most of them one to four lines.
- **B:** *Adopter 4* — the reviewer applies differences in the head, which an adopter's critic does not. *Blind 4* — the order of the
  rows (passes first, findings last) tells the result.
- **C:** *Effort 1* — 81 paid sessions.
- **D:** *Effort 1* — hours of P-01's time, again after each correction.
- **E:** *Adopter 1* and *blind 1* — the author knows the skill and the results.

## Sensitivity

A leads B by 0.80. B overtakes A when "Low effort" weighs more than about 56 %. C would come closer only with sessions at no cost,
and is excluded by C007-DEC-005 in any case.

## Presented

1. A — Packets rendered from data (Recommended)
2. B — Base plan and row texts

## Recommendation

**A.** The packet is the record of what the reviewer got, it holds no expected result, and it is made again by a command after a
correction. No near tie.

## Rejected

- C — The critic agent on prepared workspaces: paid runs beyond those that C007-DEC-005 allows. P-01's later answers (Q-reviewer-01,
  Q-reviewmech-01; C007-ADR-006 item 3) allow one process per packet, without tools and outside the eval runner. What still holds against C:
  81 sessions in place of five, each of an agent with tools, and all of the eval runner, whose sessions C007-NFR-101 counts.
- D — P-01 reviews: a required P-01 effort that no decision asks for.
- E — The author checks: C007-DOD-004 asks for a reviewer who did not write the items.
