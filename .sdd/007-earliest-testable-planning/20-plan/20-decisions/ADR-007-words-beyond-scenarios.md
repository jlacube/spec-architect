---
id: C007-ADR-007
artifact: plan/adr
change: CHG-007
phase: 20-plan
status: proposed
---
# C007-ADR-007 — The shipped texts state what CR-34 to CR-37 ask for, without a revision of the spec

## Context and problem

Four minor findings of the spec review are open (CR-34 to CR-37, `../../10-spec/90-critic-report.md`). Their rules stand in the approved
spec and not in the words that the text scenarios ask of the planning skill and of the plan rubric. With these words alone three
rows of C007-TS-210 fail and C007-DOD-004 cannot be met; an adopter's planner also sets `After` by a term that no text explains to
it. The author of the texts needs the list and the layout that keeps the item counts of C007-TS-201 to C007-TS-209 true.

## Considered options

`OA-010-words-beyond-scenarios.md` (C007-OA-010) scores five candidates and presents three:

- **A — Add the rules, with supporting tests** (recommended, 4.65).
- **B — Add the rules, without tests** (4.20).
- **C — Revise the spec first** (4.00).

## Decision outcome

**A.** Every scenario can be met without a change of the spec, and the added rules repeat what the spec states, so a revision would
cost a stop of the plan and change no behaviour.

**Planning skill** (C007-COMP-02), beside the words of the scenarios:

1. CR-34, the meaning of the covered tasks: "Covered tasks: in a full plan the tasks of the Tasks cell that are not dropped; in a lite
   plan the tasks that are not dropped and whose results the Steps of the row use." The last covered task follows it.
2. CR-36 (2), the rule for `After`: in the block of C007-TS-122, row 1, "archive task left out unless it is the only covered task and
   the demo is an archive demo".
3. CR-36 (1), revision: an archive demo whose archive task is no longer the only covered task is replaced by another demo or by a demo
   exception; step and entry take the ordinary form in the new carrier task.
4. CR-36 (2), revision: a demo whose milestone or row then covers the archive task only is replaced by an archive demo, or by a demo
   exception with another reason than `foundation`.
5. CR-36 (3), revision: a row that becomes an exception with another reason than `foundation` loses its `After`, and the former
   carrier task its step and entry.

**Plan rubric** (C007-COMP-04), in the item of C007-TS-209:

6. CR-35 (1): each demo run is written into its last covered task in that list, "which its After names"; an `After` that names another
   task is a finding that names the milestone or the row.
7. CR-35 (2): "n/a when no row has Steps: the plan has no demo run".
8. CR-35 (3): "archive task left out unless it is the only covered task and the demo is an archive demo; any other demo run in the
   archive task is a finding".
9. CR-37 (2): the section names neither the glossary nor an interface contract nor another skill.

**Layout of the rubric section.** P1 to P7 stay as they are. The five new items are P8 to P12, in the order of C007-REQ-201 to
C007-REQ-205, each a list item that starts with its number. Each meaning stands in the item that uses it: there is no item of terms,
because the critic reports a result per item, and no text without a number after P12, which would count as part of P12. The five
tangible checks stand in the item of C007-REQ-203, written "UI: a screen or a user step; …". No item names another one by number
(C007-ADR-003).

**Tests.** `tests/integration/chg007/review-points.test.ts`, on the helper of C007-ADR-003, one case per number 1 to 9. It carries no
TS ID.

## Consequences

- Good: the rows of C007-TS-210 can pass with the rubric alone; planner and critic of an adopter share the terms.
- Good: no revision; CR-34, CR-35 and CR-36 are met by text, CR-37 (2) by a test. CR-37 (1), (3) and (4) concern spec wording only,
  stay open as they are, and can be fixed when the spec is next revised.
- Accepted: the two guidance comments of C007-IF-01 §10 stay without "and the demo is an archive demo", and F5 with diagram 8.7
  stays without the opposite case. The skill text is the stricter one, and the rubric reports a plan that follows the comment
  alone.
- Bad: rules that a shipped text holds without a TS ID. A later change of these texts may drop a case of the test only with a reason.
- Size: both skills are far below the limit of C007-CON-03 today; C007-DOD-010 measures it.
- Affects C007-COMP-02, C007-COMP-04; constraints C007-CON-03, C007-CON-06.
