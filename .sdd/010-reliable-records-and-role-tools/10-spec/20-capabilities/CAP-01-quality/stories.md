---
id: "C010-CAP-01"
artifact: spec/stories
change: "CHG-010"
phase: 10-spec
status: draft
capability: "quality"
id_block: { US: 101-199, REQ: 101-199, TS: 101-199 }
---
# C010-CAP-01 — quality: user stories

Review files, the state log and the overview page (ideation §5, item 1). Terms: `../../40-domain/glossary-delta.md`. The
path guard's refusal to write the state log by hand is C010-US-505.

### C010-US-101 — Every finding counted as the critic wrote it
- **As a** P-01 spec owner
- **I want** each review kept in a file of its own in one strict form, and every finding in it counted once at the gate with its severity and state
- **So that** a blocker cannot vanish from the count and a resolved finding cannot show as open
- **Value / outcome:** C010-GOAL-01
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-01
- **Context & notes:** C010-DEC-001. A review file that breaks the strict form or is not registered refuses the gate; a file beside it that is no review file does not; the critic learns of a form error in the run in which it writes the file (C010-OA-001, Sensitivity). Test cases: the report forms of `C-02` and `C-03`. An eval shows that the critic keeps to the form (C010-DEC-001, Consequences).
- **Out of scope:** the rubric and the size of a review (C010-OA-001, Problem)
- **Requirements:** C010-REQ-101, C010-REQ-102, C010-REQ-103, C010-REQ-104, C010-REQ-105, C010-REQ-106
- **Traces to:** ideation §5 (item 1), §8; Q-records-01

### C010-US-102 — Only the right role closes a finding
- **As a** P-01 spec owner
- **I want** every state change of a finding recorded with author, date and source, and refused when its author may not make it
- **So that** "resolved" means that the critic checked it, and nothing is closed in my name without my answer
- **Value / outcome:** C010-GOAL-04
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-01
- **Context & notes:** who may set which state: the state table of C010-OA-001 as changed by C010-DEC-004. An entry for P-01 keeps his words, because the questions log leaves the approval hash (C010-DEC-001, Consequences). Today the conductor edits the status by hand (survey, Details 1; `C-13`). It may write no review itself, since the registration cannot tell the author (C010-REQ-109, C010-REQ-507).
- **Out of scope:** proof of who calls the sdd CLI (C010-NG-07); delegated decisions (C010-NG-01)
- **Requirements:** C010-REQ-107, C010-REQ-108, C010-REQ-109, C010-REQ-110, C010-REQ-117
- **Traces to:** ideation §5 (item 1), §8 (Proof of P-01's decisions); C010-DEC-001

### C010-US-103 — Waivers and decisions recorded when I make them
- **As a** P-01 spec owner
- **I want** each waiver and each decision of mine recorded when I give it, at a gate or between gates
- **So that** one place answers what was accepted knowingly, and who decided it
- **Value / outcome:** C010-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-01
- **Context & notes:** today only an approval records a waiver, with one note for all items (survey E-24; E-101, E-102; `C-12`, `B-18`), and a decision outside a question round has no record (`C-26`). DEC and ADR files keep the text of a decision; the entry holds its ID, author and source (C010-OA-001, Recommendation). Recording an answer ends no approval, also after the last gate (C010-GOAL-03).
- **Out of scope:** the log form of a delegated decision, for which the entry leaves room (C010-NG-01)
- **Requirements:** C010-REQ-107, C010-REQ-108, C010-REQ-110, C010-REQ-206, C010-REQ-212
- **Traces to:** ideation §5 (item 1), §8; C010-DEC-001

### C010-US-104 — A changed log entry stops the gate
- **As a** P-01 spec owner
- **I want** the sdd CLI to notice when an earlier entry of the state log was changed or removed, and to refuse the gate
- **So that** the log stays evidence although an unguarded session can write the file
- **Value / outcome:** C010-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-01
- **Context & notes:** ideation §8 (Protection of the state log). The usage record of CHG-004 skips bad lines; the state log needs the opposite (E-133, F-5 of `evidence/spec-evidence.md`). Whether an edit of a registered review file is noticed in the same way is settled with the form of both files (ideation §11).
- **Out of scope:** the refusal to write the file at all (C010-US-505)
- **Requirements:** C010-REQ-106, C010-REQ-111, C010-REQ-112
- **Traces to:** ideation §5 (item 1), §8; C010-OA-001 (Scores)

### C010-US-105 — One page with the whole record
- **As a** P-01 spec owner
- **I want** one generated page that lists the findings, waivers and decisions of a change with state, author, date and source
- **So that** I see where a change stands without opening the review files
- **Value / outcome:** C010-GOAL-01, C010-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-01
- **Context & notes:** the page joins the two places of C010-DEC-001, the critic's text and the state (C010-OA-001, Scores). It is generated from the state log and never edited.
- **Out of scope:** milestones and implementation state (C010-NG-04)
- **Requirements:** C010-REQ-113
- **Traces to:** ideation §5 (item 1); C010-DEC-001

### C010-US-106 — An old report keeps working and hides nothing
- **As a** P-01 spec owner
- **I want** a change that already has an old report to finish with it, and the gate to name every entry of it that the sdd CLI cannot read
- **So that** an update in the middle of a change costs no conversion and no finding goes missing without a message
- **Value / outcome:** C010-GOAL-01
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-01
- **Context & notes:** C010-CON-05. Such a change keeps today's rule that only blockers refuse (C010-DEC-004, Consequences). CHG-004, CHG-008 and this change have old reports.
- **Out of scope:** a command that converts an old report (C010-DEC-001, Consequences)
- **Requirements:** C010-REQ-101, C010-REQ-104, C010-REQ-114, C010-REQ-116, C010-REQ-210
- **Traces to:** ideation §4.1 (goal 1), §8 (two readers); C010-DEC-001; Q-oldreport-01

### C010-US-107 — A re-review closes what it checked
- **As a** P-05 workspace agent (the critic)
- **I want** the input pack to hold the fixed findings beside the open ones, and my new review file to state the result for each finding that I checked
- **So that** a fix becomes resolved only by a re-review, and no earlier review is rewritten
- **Value / outcome:** C010-GOAL-01
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-01
- **Context & notes:** the pack of CHG-004 carries open findings only (C004-IF-004 §4; E-141); C010-DEC-001 names the small delta. A re-review that finds a fix wrong reopens the finding.
- **Out of scope:** the number of re-reviews (C004-REQ-201 to C004-REQ-204 stay as they are, the fix check of C010-REQ-217 apart)
- **Requirements:** C010-REQ-101, C010-REQ-103, C010-REQ-115
- **Traces to:** ideation §5 (item 1), §8; C010-DEC-001
