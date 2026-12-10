---
id: "C010-CAP-05"
artifact: spec/stories
change: "CHG-010"
phase: 10-spec
status: draft
capability: "packaging-safety"
id_block: { US: 501-599, REQ: 501-599, TS: 501-599 }
---
# C010-CAP-05 — packaging-safety: user stories

What the guards admit and refuse: ideation §5, item 7, and the guard's part of items 1 and 4 (reason:
`../../10-context/scope.md` §1). Terms: `../../40-domain/glossary-delta.md`.

### C010-US-501 — The state of a pull request
- **As a** P-01 spec owner
- **I want** the conductor to read the pull requests of this repository and their CI results itself
- **So that** it can answer "can I merge now?" without me looking it up
- **Value / outcome:** C010-GOAL-05
- **Priority:** Must · **Size hint:** M · **Capability:** C010-CAP-05
- **Context & notes:** C010-DEC-002; the commands and the refused flags in C010-OA-002 ("What the guard admits in B"), side doors in C010-R-001 (Q3). Hosts served by the sdd MCP server get no view (C010-CON-03; E-117, E-119). A normal sign-in can also write, which leaves the guard as the only barrier (ideation §9); a read-only token is recommended in the README and the doctor text, and nothing is checked (Q-token-01). Built last, cut last (ideation §5). Seen: `A-12`.
- **Out of scope:** every `gh` command that writes; other repositories; `gh api`
- **Requirements:** C010-REQ-501, C010-REQ-502, C010-REQ-503, C010-REQ-504
- **Traces to:** ideation §5 (item 7), §8; Q-tools-01

### C010-US-502 — Read-only git forms and version probes
- **As a** P-05 workspace agent
- **I want** the bash guard to admit the remaining git forms that only read, and version probes for the languages of the project
- **So that** I can state a fact about the repository or its toolchain instead of "unknown"
- **Value / outcome:** C010-GOAL-05
- **Priority:** Should · **Size hint:** S · **Capability:** C010-CAP-05
- **Context & notes:** refused today: `git tag`, `git branch`, `git grep -o`, and the version of any language toolchain (survey E-41, E-42, E-44; `C-31`, `A-23`). The probes are third in the cut order of ideation §5.
- **Out of scope:** `git -C`, which can enter a foreign repository and which no agent needs (C010-REQ-501); chained commands (C010-NG-06); a list of refused flags instead of exact rows (C010-OA-002, Rejected, A)
- **Requirements:** C010-REQ-501
- **Traces to:** ideation §5 (item 7), §11 (languages)

### C010-US-503 — A refusal that names its cause
- **As a** P-05 workspace agent
- **I want** a refusal of the bash guard to name the word or the flag that caused it
- **So that** I correct the command at the first try
- **Value / outcome:** C010-GOAL-05
- **Priority:** Should · **Size hint:** S · **Capability:** C010-CAP-05
- **Context & notes:** the reason is the same text for every cause (survey E-44; `C-31`). One test fixes the list of allowed commands in the message byte for byte (E-120).
- **Out of scope:** the messages of the path guard; the reason for a word that the shell could alter (C013-REQ-105, C010-US-504)
- **Requirements:** C010-REQ-505
- **Traces to:** ideation §5 (item 7)

### C010-US-504 — No text that the shell could alter
- **As a** P-05 workspace agent
- **I want** the bash guard to refuse an `sdd` command whose free text the shell could alter, and to point to the file form
- **So that** a damaged text never reaches a record
- **Value / outcome:** C010-GOAL-06
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-05
- **Context & notes:** inside double quotes the guard stops `$(` and backticks but lets `$0` through (survey E-30), which damaged a defect record (`B-09`). CHG-013 refuses such a word in every command and says how to type it (C013-REQ-102, C013-REQ-103, C013-REQ-105); this story adds the file form to the reason and the refusal of a text that Git Bash takes for a path. The guard binds Architect agents only; the unguarded session is C010-US-402.
- **Out of scope:** the argument form for text that no shell alters, which stays allowed
- **Requirements:** C010-REQ-506
- **Traces to:** ideation §4.1 (goal 6), §5 (item 4)

### C010-US-505 — A state log that only the sdd CLI writes
- **As a** P-01 spec owner
- **I want** the path guard to refuse every Architect agent, the conductor included, that writes the state log itself, and every agent but the critic that writes a review file
- **So that** each entry has passed the checks of the sdd CLI, and "resolved" comes from the critic
- **Value / outcome:** C010-GOAL-04
- **Priority:** Must · **Size hint:** S · **Capability:** C010-CAP-05
- **Context & notes:** ideation §8 (Protection of the state log); the trust in C010-DEC-001 rests on it. Today an agent may write any file below `.sdd/` (survey E-29; E-115, E-116). For the unguarded session the sdd CLI notices the change (C010-US-104).
- **Out of scope:** the other files that only the sdd CLI writes (`../../10-context/scope.md` §2)
- **Requirements:** C010-REQ-507
- **Traces to:** ideation §5 (item 1), §8; C010-DEC-001
