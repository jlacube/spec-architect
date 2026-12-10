---
id: "C010-CAP-03"
artifact: spec/stories
change: "CHG-010"
phase: 10-spec
status: draft
capability: "tracking-archive"
id_block: { US: 301-399, REQ: 301-399, TS: 301-399 }
---
# C010-CAP-03 — tracking-archive: user stories

Task and defect records (ideation §5, item 5). Terms: `../../40-domain/glossary-delta.md`.

### C010-US-301 — Complete a record while its status stays
- **As a** P-02 implementer
- **I want** to correct the note or the blocked reason of a task, and to add evidence to an open defect, without changing the status
- **So that** a wrong commit or an outdated reason does not stand until the next transition
- **Value / outcome:** C010-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-03
- **Context & notes:** every call needs a new status today, and a defect takes text only when it is closed (survey E-31, E-33; `B-10`, `C-30`). Holds for both profiles; a lite task keeps its report fields in `plan.md`.
- **Out of scope:** corrections to archived changes (C010-NG-04)
- **Requirements:** C010-REQ-301, C010-REQ-302, C010-REQ-309, C010-REQ-310
- **Traces to:** ideation §5 (item 5)

### C010-US-302 — The failing run on record
- **As a** P-01 spec owner
- **I want** the report of a task to have a field for the failing run that came before the fix
- **So that** I can check "tests first" in the record instead of believing a note
- **Value / outcome:** C010-GOAL-04
- **Priority:** Could · **Size hint:** S · **Capability:** C010-CAP-03
- **Context & notes:** the report holds commit, date and notes only (survey E-32; `B-11`). First in the cut order of ideation §5.
- **Out of scope:** a trace warning when the field is empty (C010-NG-02)
- **Requirements:** C010-REQ-303
- **Traces to:** ideation §5 (item 5)

### C010-US-303 — Who found a defect
- **As a** P-01 spec owner
- **I want** each new defect to name the role that found it, never the git user by default
- **So that** a defect that the implementer found does not read as mine
- **Value / outcome:** C010-GOAL-04
- **Priority:** Should · **Size hint:** S · **Capability:** C010-CAP-03
- **Context & notes:** survey E-34; `B-20`. Second in the cut order of ideation §5.
- **Out of scope:** defects recorded before the update, which keep their reporter (C010-CON-05)
- **Requirements:** C010-REQ-304
- **Traces to:** ideation §5 (item 5)

### C010-US-304 — A cause marked as suspected or confirmed
- **As a** P-01 spec owner
- **I want** a defect to state its cause and whether that cause is suspected or confirmed, and "confirmed" only with a reference to evidence
- **So that** I can tell an inference from a finding
- **Value / outcome:** C010-GOAL-07
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-03
- **Context & notes:** C010-DEC-005 says who confirms and what counts as evidence. What holds for a defect whose cause nobody has stated yet is settled with the requirements.
- **Out of scope:** investigation tasks with an end condition (C010-NG-02)
- **Requirements:** C010-REQ-302, C010-REQ-305, C010-REQ-310
- **Traces to:** ideation §5 (item 5); Q-defects-01

### C010-US-305 — No revision on a guess without my word
- **As a** P-01 spec owner
- **I want** a revision of a specification or plan to name the defect that causes it, and to be refused while that cause is only suspected, unless I agree
- **So that** no approved phase is rebuilt on an inference
- **Value / outcome:** C010-GOAL-07
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-03
- **Context & notes:** C010-DEC-005, also for a revision that names no defect while defects are open. The check joins the finished revise command of CHG-004 (C004-REQ-310), which both the correction and the full revision run. P-01's word is a decision entry (C010-US-103). The defect ID must stay in the text of the Revise row, which C004-NFR-301 counts (E-139).
- **Out of scope:** a revision of the ideation, which C010-DEC-005 does not name
- **Requirements:** C010-REQ-306, C010-REQ-307, C010-REQ-308
- **Traces to:** ideation §4.1 (goal 7), §5 (item 5); Q-defects-01
