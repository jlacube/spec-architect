---
id: "C010-CAP-04"
artifact: spec/stories
change: "CHG-010"
phase: 10-spec
status: draft
capability: "workspace"
id_block: { US: 401-499, REQ: 401-499, TS: 401-499 }
---
# C010-CAP-04 — workspace: user stories

Free text by file, the clock verb, the commit verb and gate commits (ideation §5, items 4 and 6). Terms:
`../../40-domain/glossary-delta.md`. The bash guard's refusal of risky arguments is C010-US-504.

### C010-US-401 — Free text that arrives unchanged
- **As a** P-05 workspace agent
- **I want** to give every free text to the sdd CLI in a file under `.sdd/`
- **So that** it reaches the record character for character, line breaks included, whatever shell runs the command
- **Value / outcome:** C010-GOAL-06
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-04
- **Context & notes:** eleven options and positionals take free text (survey E-25); standard input is no way out (survey E-27, E-28; ideation §8). Damage seen: `B-09`. Encoding mark and line ends: C010-AS-04. The Gate log keeps its one-line form. Where such a file lies, so that no hash, lint or gate commit takes it, is settled in `50-interfaces/`.
- **Out of scope:** repair of texts damaged before the update
- **Requirements:** C010-REQ-401, C010-REQ-402, C010-REQ-403
- **Traces to:** ideation §4.1 (goal 6), §5 (item 4)

### C010-US-402 — A hand-off that prescribes the file
- **As a** P-02 implementer
- **I want** the reporting commands of the hand-off to give notes, reasons and defect summaries by file
- **So that** my texts arrive unchanged although no guard checks my session
- **Value / outcome:** C010-GOAL-06
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-04
- **Context & notes:** the hand-off templates of both profiles show the argument form today; the guards let an unguarded session pass (ideation §4.1, goal 6; `plugins/architect/templates/full/20-plan/handoff.md:24`).
- **Out of scope:** hand-offs of plans approved before the update; a guard for the implementer's session (C010-NG-01)
- **Requirements:** C010-REQ-404
- **Traces to:** ideation §4.1 (goal 6)

### C010-US-403 — A clock that an agent can read
- **As a** P-05 workspace agent
- **I want** one command that prints the current local time with its offset, and UTC
- **So that** a time that I state is read and not estimated
- **Value / outcome:** C010-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-04
- **Context & notes:** C010-DEC-002; the output in C010-OA-002 ("What the verbs do"). The bash guard refuses `date` (`A-05`, `B-07`). The rule that goes with it is C010-US-602.
- **Out of scope:** time estimates (C010-NG-02)
- **Requirements:** C010-REQ-405
- **Traces to:** ideation §5 (item 6); Q-tools-01

### C010-US-404 — Records committed without my typing, and nothing else
- **As a** P-01 spec owner
- **I want** the conductor to commit the records that the sdd CLI wrote, by a command that refuses everything that is no record
- **So that** a closed defect reaches git without a command from me, and unfinished work of the implementer stays out
- **Value / outcome:** C010-GOAL-05
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-04
- **Context & notes:** C010-DEC-002; what the verb takes and refuses: C010-OA-002 ("What the verbs do") and, for shared files, the direction of ideation §8. The exact rule for shared files is settled in `50-interfaces/`, with line classes from `evidence/spec-evidence.md` §3.1; P-01 decides if it leaves commits for him (ideation §11). Seen: `A-06`, `B-08`. The subject of such a commit must not read as a gate commit (E-140).
- **Out of scope:** pushes and amends (C010-CON-04); commits of code
- **Requirements:** C010-REQ-406, C010-REQ-407, C010-REQ-408, C010-REQ-409
- **Traces to:** ideation §4.1 (goal 5), §5 (item 6), §8 (Commits of shared files); Q-tools-01, Q-constitution-01

### C010-US-405 — Gate commits without unfinished drafts
- **As a** P-01 spec owner
- **I want** the gate commit to leave unfinished drafts out
- **So that** the commit of an approval holds what I approved, and I remove no file afterwards
- **Value / outcome:** C010-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-04
- **Context & notes:** the commit takes the whole change folder, untracked files included (survey E-46; E-106), and swept drafts twice (`A-06`). Which files it takes is settled in `50-interfaces/` (ideation §11). The staged work of the implementer no longer keeps me from my gate, and a commit that could not be made is made later (C010-REQ-407).
- **Out of scope:** the place where a critic keeps a draft
- **Requirements:** C010-REQ-410, C010-REQ-411
- **Traces to:** ideation §5 (item 6), §8
