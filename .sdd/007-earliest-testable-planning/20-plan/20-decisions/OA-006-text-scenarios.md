---
id: C007-OA-006
artifact: plan/option-analysis
change: CHG-007
phase: 20-plan
status: draft
title: "How skill-text, template and rubric-text scenarios are compared"
---

# C007-OA-006 — How skill-text, template and rubric-text scenarios are compared

## Problem

26 scenarios read a shipped text: 21 of C007-CAP-01 (planning skill, phase-plan skill, three templates) and the five rubric
scenarios of C007-CAP-02. The heads of both `acceptance.md` files give a comparison rule: blocks in C007-CAP-01, numbered items in
C007-CAP-02, both joined with one space, without backticks and asterisks and without regard to case; a "literal" text keeps its
letter case. Open: who implements the rule, how a block is cut, and where the expected literal texts come from.

What binds the choice: the rule decides pass or fail of C007-DOD-001 and C007-DOD-003, and two testers must get the same result
(critic finding CR-8, resolved by the rule). The literal texts stand in C007-IF-01 §5.1, §5.2 and §10. `tests/helpers/spec-file.ts`
finds a spec file before and after the archive. `parseBlocks()` gives headings, fences and table rows, not list items or
paragraphs. Earlier text tests search a raw file (`tests/integration/chg006/C006-TS-117.test.ts:9-10`).

## Criteria

| Criterion | Weight |
|---|---|
| Same result in every test | 30% |
| Follows both heads exactly | 30% |
| Expected texts from one place | 15% |
| Small effort | 15% |
| No new dependency | 10% |

## Candidates

- **A — One helper for both rules:** one module with the cut into blocks, the cut into items, the normalisation and the two
  comparisons, on `parseBlocks()`, with tests of its own; literal texts are read from the contract file.
- **B — One helper per capability:** two modules, each for the head of its capability, literal texts copied into the tests.
- **C — Search in each test:** `includes` or a pattern on the raw file, as today.
- **D — Markdown library:** a parser package as a development dependency cuts the blocks.
- **E — Pinned texts:** each changed section is compared with a stored copy of the whole section.

## Scores

| Candidate | Same result in every test | Follows both heads exactly | Expected texts from one place | Small effort | No new dependency | Weighted |
|---|---|---|---|---|---|---|
| A — One helper for both rules | 5 | 5 | 5 | 3 | 5 | 4.70 |
| B — One helper per capability | 4 | 5 | 4 | 2 | 5 | 4.10 |
| C — Search in each test | 1 | 1 | 2 | 4 | 5 | 2.00 |
| D — Markdown library | 4 | 3 | 4 | 3 | 1 | 3.25 |
| E — Pinned texts | 5 | 1 | 3 | 3 | 5 | 3.20 |

- **A:** *Effort 3* — a block cutter for list items, paragraphs, table rows, fence lines and comments, with its tests.
- **B:** *Same result 4* — two normalisations that can drift. *One place 4* — copies of the literal texts.
- **C:** words spread over two blocks pass, and bold or backticks inside a phrase fail: neither is the rule.
- **D:** *Heads 3* — its blocks are not those of the head (a fence is one node, a loose list item holds paragraphs, a comment may
  be inline HTML).
- **E:** *Heads 1* — it pins wording that the spec leaves free and says nothing on the words that it asks for.

## Sensitivity

A is at least level with B, D and E on every criterion, so no weight puts one of them first. C scores higher on "Small effort"
only, and overtakes A when that criterion weighs more than about 71 %, against the purpose of the rule.

## Presented

1. A — One helper for both rules (Recommended)
2. B — One helper per capability

## Recommendation

**A.** One implementation of the stated rule, tested once, with the literal texts read where the contract states them. No near tie.

## Rejected

- C — Search in each test: not the comparison rule of the spec, and each tester would choose another one.
- D — Markdown library: a new dependency whose blocks differ from those of the rule.
- E — Pinned texts: fixes free wording and proves no stated word.
