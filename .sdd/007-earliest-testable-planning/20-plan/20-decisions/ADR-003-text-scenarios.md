---
id: C007-ADR-003
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-003 — One comparison helper for the scenarios that read a shipped text

## Context and problem

The scenarios that read the planning skill, the phase-plan skill, the plan templates and the plan rubric pass or fail by the
comparison rules in the heads of `../../10-spec/20-capabilities/CAP-01-planning/acceptance.md` and of
`../../10-spec/20-capabilities/CAP-02-quality/acceptance.md`. The spec states the rules and not their implementation. With a search
of its own in each test, words that stand in two blocks would pass and a phrase with bold or backticks inside would fail.

## Considered options

`OA-006-text-scenarios.md` (C007-OA-006) scores five candidates and presents two:

- **A — One helper for both rules** (recommended, 4.70).
- **B — One helper per capability** (4.10).

## Decision outcome

**A.** One implementation, tested on small texts of its own, decides every text scenario in the same way.

1. **Module.** `tests/integration/chg007/text-rule.ts`, with `text-rule.test.ts` beside it. It gives: the body of a file without
   frontmatter; the section whose heading holds a name, where exactly one heading must hold it; the blocks of a text; the
   items of the rubric section; "states" and "literal".
2. **Blocks.** Headings and fences come from `parseBlocks()`. A block is what the head of C007-CAP-01 lists. A list item takes its
   continuation lines and not its nested items; a comment is one block from `<!--` to `-->`; a heading line is no block.
3. **"Literal".** Lines joined, backticks and asterisks dropped on both sides, letter case kept. The guidance comments of the
   two templates (C007-TS-105, C007-TS-140) are compared character for character, as "literally" there asks.
4. **Expected literal texts** are read from `10-spec/50-interfaces/plan-demos.md` through `tests/helpers/spec-file.ts`: the items of
   §5.1 and §5.2 with the slot replaced, the comments of §10. Their header lines and separator lines come from there too.
5. **Rubric items.** An item starts at `P` and a number that stands as a word; text from one number to the next belongs to the
   first (head of C007-CAP-02). "Exactly one item holds" counts the items.
6. **Tests of the helper** hold one text per kind of block, words spread over two blocks (not stated), a phrase with bold and
   backticks inside (stated), another letter case (stated, not literal), and a name that two headings hold (an error).

## Consequences

- Good: C007-DOD-001 and C007-DOD-003 rest on one rule; a literal text cannot drift from C007-IF-01.
- Good: no new dependency; the helper works after the archive.
- Bad: a wording fix in C007-IF-01 §5 or §10 fails tests until the shipped text follows. That is wanted.
- What the author of the shipped texts must know, because a natural wording fails:
  - C007-TS-112 compares without regard to case. In step 4 of the phase-plan skill a block that holds "before" and "covered
    tasks" may hold the letters "after" only inside "other than After".
  - C007-TS-137 wants the words "one sub-section per task" in one piece. Today the heading form stands between "one" and
    "sub-section" (`plugins/architect/skills/planning/SKILL.md:99-100`), so the sentence is reworded.
  - C007-TS-153 wants the heading texts `## 4. Demos` and `### Checkpoints` in a block, so they stand in a sentence or a list
    item, not as headings of the skill.
  - A literal item text stands in one block: as one list item or as one line of a fence.
  - Inside the rubric section no item names another item by its number: the number would start a new item.
- Affects C007-COMP-02, C007-COMP-03, C007-COMP-04, C007-COMP-05; constraints C007-CON-03, C007-CON-05.
