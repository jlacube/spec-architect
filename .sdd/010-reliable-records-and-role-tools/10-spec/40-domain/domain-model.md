---
id: "C010-SPEC-DOMAIN"
artifact: spec/domain-model
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Domain model

The entities that CHG-010 adds to the workspace, and the parts that it adds to entities of earlier changes. Terms:
`glossary-delta.md`. Lifecycles: `state-machines.md`. Each entity is owned by the sdd CLI unless its entry names another
owner; formats, places and steps: `../50-interfaces/`.

## 1. Entity overview

```mermaid
classDiagram
  Change "1" --> "0..1" StateLog : has
  StateLog "1" --> "*" Entry : holds in order
  Entry <|-- ReviewEntry
  Entry <|-- ItemEntry
  Entry <|-- DecisionEntry
  Change "1" --> "*" ReviewFile : has
  Change "1" --> "0..1" ChangeQuestionsLog : has
  ReviewFile "1" --> "0..1" ReviewEntry : registered by
  ItemEntry "*" --> "1" Item : sets the state of
  Item <|-- Finding
  Item <|-- LintItem
  Item <|-- MarkerItem
  ReviewFile "1" --> "*" Finding : holds the text of
  StateLog "1" --> "1" OverviewPage : rendered as
  Phase "1" --> "0..1" ApprovalRecord : has
  Change "1" --> "*" Defect : has
  Defect "1" --> "*" Evidence : holds
  Defect "1" --> "0..1" Cause : has
  Cause "*" --> "*" Evidence : shown by
  DecisionEntry "*" --> "*" Defect : names
```

## 2. New entities

### State log
- **Attributes:** `entries` (list, in file order), `head` (the hashes of the entries that no later entry follows).
- **Relationships:** at most one per change, created by the first entry; moves with the change at archive.
- **Owning component:** C010-COMP-003.
- **Invariants:**
  - **C010-INV-01** Each entry names the hashes of the entries that it follows, and each of these stands before it in the file.
  - **C010-INV-02** When a call that added entries has ended with exit code 0 and without a warning, `head` names every entry that no later entry follows.

### Entry
- **Attributes:** `prev` (hashes), `time`, `change`, `author` (the critic, the conductor or P-01), `source` (list), `words`
  (P-01's words or null), `reason` (the conductor's reason or null), and those of its kind:
  - **Review entry:** `phase`, `file`, `hash` of the review file.
  - **Item entry:** `phase`, `item`, its kind (finding, lint finding, marker), `state`; for a finding its `severity`; for a
    fix the places changed; for a waiver of a finding the state that P-01 accepted (`open`, or `fixed, not re-checked`); for a
    waiver of a lint finding by its path the hashes of the lines that the lint reported.
  - **Decision entry:** one of a DEC or ADR ID, a sentence, or a gate decision with its phase, revision kind and defects.
- **Relationships:** belongs to one state log.
- **Owning component:** C010-COMP-003.
- **Invariants:** who may write which entry is C010-REQ-109 and C010-REQ-110; the schema (C010-IF-002) holds the same rules.

### Item
- **Attributes:** `phase`, `id` (a finding ID; a rule code with an ID or a path; a marker reference), `state` (that of its
  latest entry, C010-REQ-105).
- **Relationships:** a finding has its text in one review file, or in the old report of an old-report change; a lint finding and
  a marker have no entry until P-01 waives them.
- **Owning component:** C010-COMP-003 for the state.
- **Invariants:**
  - **C010-INV-03** A finding is opened by exactly one registration, and its severity never changes afterwards.
  - **C010-INV-04** A waiver ends only by an entry after it: one that sets its item to `open`, or, for a finding of an old-report change, the decision entry that approves its phase.

### Review file
- **Attributes:** `phase`, `review` (number within the phase), `reviewed_ids`, new findings, results for earlier findings, rubric results.
- **Relationships:** holds the text of the findings that it opens; registered by at most one review entry.
- **Owning component:** the critic writes it (C010-COMP-016); C010-COMP-004 checks and registers it.
- **Invariants:**
  - **C010-INV-05** A review file has at most one review entry, and no command changes the file.

### Change questions log
- **Attributes:** rounds and questions in the form of every questions log.
- **Relationships:** at most one per change, at its root; an entry of P-01 names a question of it, or of the log of a phase, as source.
- **Owning component:** the conductor writes it (C010-COMP-015); C010-COMP-003 reads whether a question has a logged answer.
- **Invariants:** none (C010-REQ-108 says when it is used).

### Overview page
- **Attributes:** the rows of findings, waivers and decisions that the entries give; for an old-report change the paths of its
  old reports.
- **Relationships:** generated from one state log and the review files that it names.
- **Owning component:** C010-COMP-003.
- **Invariants:** none (a new one replaces the old one, C010-REQ-113).

### Constitution approval
- **Attributes:** `date`, `decision`, P-01's words, the conductor's reason, approver, `hash` of the approved text (approvals only).
- **Relationships:** a row of the Approval section of the constitution; the last approval with a hash tells whether the
  present text is the approved one.
- **Owning component:** C010-COMP-006.
- **Invariants:** none.

### Text file
- **Attributes:** the bytes, read once per call.
- **Relationships:** named by the file form of one option; recorded as free text in the record of that command.
- **Owning component:** whoever writes it; the sdd CLI only reads it (C010-COMP-002).
- **Invariants:** none (C010-REQ-403).

## 3. Entities of earlier changes with new parts

### Approval record and review baseline
- **New attributes:** `rule` (number of the hash rule) on both; on the approval record also a hash per file of the phase.
- **Owning component:** C010-COMP-007 (approval record), C010-COMP-008 (review baseline).
- **Invariants:**
  - **C010-INV-06** The steps of a numbered hash rule change only in ways that leave the hash of every phase approved under that number unchanged; any other change takes a new number.

### Defect
- **New attributes:** `evidence` (list: number, kind `run`, `reading` or `test`, place, author, date) and `cause` (text, state,
  the evidence that shows it, author, date).
- **Owning component:** C010-COMP-010.
- **Invariants:**
  - **C010-INV-07** Evidence is only added, and its numbers run from 1 without a gap, so that a cause can name it by number.

### Task report
- **New attributes:** the reason of a blocked task apart from the note, and the failing run (C010-IF-008 §1).
- **Owning component:** C010-COMP-010.

### Marker
- **New attribute:** the date on which the sdd CLI first saw it (C010-IF-005 §6).
- **Owning component:** C010-COMP-011.
