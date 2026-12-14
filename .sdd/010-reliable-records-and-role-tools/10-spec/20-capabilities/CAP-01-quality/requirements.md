---
id: "C010-CAP-01"
artifact: spec/requirements
change: "CHG-010"
phase: 10-spec
status: draft
capability: "quality"
---
# C010-CAP-01 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md` (E-nnn; finding F-n: its §1), the
baseline survey (survey E-nn). A Rationale names the facts that a record must hold; its form is set in `50-interfaces/`.

### C010-REQ-101 — One review file per review
- **Delta:** MODIFIED C001-REQ-710
- **Pattern:** event-driven
- **Statement:** WHEN the critic reviews a phase, THE critic SHALL write one new review file, or in an old-report change the old report, in which each new finding carries an ID that no other finding of the phase has, a severity (`blocker`, `major` or `minor`), the referenced artifact IDs, a verbatim quote with file and line, the reason it matters and a suggested fix, and each earlier finding that the critic checked carries the result `resolved` or `open`.
- **Rationale:** C010-DEC-001: the critic's words stay as written, and the state leaves the file. One file per review fits the critic, which can write a whole file but not edit one (survey E-48). IDs are unique in their phase because a waiver names a finding by phase and ID. The result `open` for a fixed finding says that the fix is wrong. A finding of the input pack without a result keeps its state, so a fix that nobody checked never reads as resolved. C001-REQ-711 to C001-REQ-713 and C004-REQ-206 keep their text; "critic report" in them is read by the glossary delta. A fix check (C010-REQ-217) is a review too; its file holds results and no new finding. Old-report change: C010-CON-05.
- **Stories:** C010-US-101, C010-US-106, C010-US-107
- **Priority:** Must
- **Acceptance:** C010-AC-101.1
- **Evidence:** `.sdd/_living/CAP-quality.md:225` › `C001-REQ-710` (one report per phase under a fixed name; layer: grep); E-128 — `plugins/architect/skills/critique-rubrics/SKILL.md:33` › `Findings` (six fields per finding, `Status` among them; layer: grep)

### C010-REQ-102 — The critic registers its own review
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the critic has written a review file, THE critic SHALL register it before it hands back, correcting each form error that the registration names.
- **Rationale:** the critic learns of a form error in the run in which it made it (C010-OA-001, Sensitivity), on every host, also where no hook runs after a write. An eval shows that the critic keeps to the form (C010-DEC-001, Consequences). A review that stays unregistered stops the gate (C010-REQ-106).
- **Stories:** C010-US-101
- **Priority:** Must
- **Acceptance:** C010-AC-102.1

### C010-REQ-103 — Registration of a review file
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the registration verb runs on a review file in the strict form, THE sdd CLI SHALL append to the state log one entry for the review, one entry with the state `open` for each new finding and one entry with the stated result for each earlier finding that the file says the critic checked, all of them or none.
- **Rationale:** C010-DEC-001. Facts to hold — review: file, phase, content hash (C010-REQ-106); finding: ID, phase, severity, state; all: the critic as author, the review file as source, date and time. The entry for the review makes a review without a finding count as registered. This is the only way to the state `resolved` (C010-REQ-109). A review may leave numbers out, as long as its number is above every registered one of its phase: no agent can delete a file, and one that the critic wrote under too high a number can then be registered.
- **Stories:** C010-US-101, C010-US-107
- **Priority:** Must
- **Acceptance:** C010-AC-103.1

### C010-REQ-104 — Registration refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a file given for registration departs from the strict form, holds a secret that the lint reports, lies outside the folder for review files, is already registered or belongs to an old-report change, THEN THE sdd CLI SHALL refuse it without adding an entry, naming each cause, a departure from the form or a secret with its line and the broken rule.
- **Rationale:** GOAL-1 of the ideation: a malformed review is refused and never miscounted. A secret is refused here because a registered file can no longer be corrected (C010-REQ-106) and the gate commit takes it; the message names the kind of secret and never its text, as the lint does (C001-NFR-203). The forms of `C-02` and `C-03` (an unknown status word, a severity with more text on its line, findings in a table) are test cases. Departures also are a finding ID used twice in the phase and a result for a finding that the phase does not have.
- **Stories:** C010-US-101, C010-US-106
- **Priority:** Must
- **Acceptance:** C010-AC-104.1

### C010-REQ-105 — Each finding counted once
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL take the state of a registered finding from its latest entry in the state log and count the finding once, under the severity of its registration, wherever it counts or lists findings.
- **Rationale:** C010-GOAL-01; C010-DEC-001 ("the current state is computed from that log"). Today the state is guessed from the text of the report (survey E-01 to E-05). One rule for the gate summary, the approval checks, the input pack and the overview page.
- **Stories:** C010-US-101
- **Priority:** Must
- **Acceptance:** C010-AC-105.1

### C010-REQ-106 — Unregistered or changed review file stops the gate
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested for a phase of a change that is no old-report change while a review file of that phase is not registered, or a registered one is missing or differs, line-end forms apart, from what was registered, THEN THE sdd CLI SHALL refuse the approval, naming each such file.
- **Rationale:** ideation §4.1, goal 1 (an unregistered review refuses the gate). Only a file whose name has the fixed form is a review file. Any other file in the folder, such as an editor backup, and every file there in an old-report change, where nothing can be registered, is named in the gate summary and refuses nothing (C010-REQ-208): no agent can delete it. Settles the point that C010-US-104 leaves open: P-01 accepts a major on the critic's text, so a later edit of that text has to show as an edit of the log does. Line ends are left out because git can convert them on Windows. A review file of an earlier phase that is not as registered refuses nothing here; the gate summary names it (C010-REQ-208). The way back when no commit holds a changed or missing file: C010-IF-003 §6.
- **Stories:** C010-US-101, C010-US-104
- **Priority:** Must
- **Acceptance:** C010-AC-106.1

### C010-REQ-107 — One entry per state change, waiver and decision
- **Delta:** MODIFIED C001-REQ-809
- **Pattern:** event-driven
- **Statement:** WHEN a state change of a finding, a waiver or a decision is given to the sdd CLI, at a gate or between gates, THE sdd CLI SHALL append to the state log of the change one entry for each finding, item or decision that holds what changed, its author, its date and time, its source, the reason given with it and, for an entry of P-01, P-01's words for that finding, item or decision.
- **Rationale:** C010-DEC-001. Today only an approval records a waiver, one note serves all items, and the finding stays open (E-101, E-102; finding F-4). Facts to hold beside those of the Statement — item: its phase; `fixed`: what was changed, and where, and the conductor gives a reason with every state that he sets (a call without one of these is refused); waiver of a finding: the reason `open` or `fixed, not re-checked`, taken from the state that the finding had (C010-DEC-004); waiver of a lint finding by its path: what the lint reported there (C010-REQ-205); decision: the ID of its DEC or ADR file, else one sentence. One call takes several items with a text for each, so that the ticks of one list, or the fixes of one round, are one call; the majors that P-01 accepts as one group get one entry each, all with the words that he gave for the group. The date comes from the clock of the sdd CLI. The state log takes the place of the `waivers` lists of `change.md` and `registry.json`: they keep the waivers recorded before the update and get no new one, so the registry's waiver object needs no new field (F-3). The Gate log keeps its Waivers cell (C004-REQ-312). The entry leaves room for a delegated decision (C010-NG-01).
- **Stories:** C010-US-102, C010-US-103, C010-US-205
- **Priority:** Must
- **Acceptance:** C010-AC-107.1
- **Evidence:** `.sdd/_living/CAP-gates.md:242` › `C001-REQ-809` (gate, date and the one `--note` per item; layer: grep); E-102 — `src/gate/gate.ts:161` › `approve` (one shared note, no author, no source; layer: grep)

### C010-REQ-108 — The conductor records at once
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a fix round ends, or P-01 gives a waiver or a recorded decision outside his answer to a gate question, THE conductor SHALL record each fixed finding, each waiver and each such decision in the state log, the last two with P-01's answer in the questions log of the table below as their source, before it dispatches a specialist or presents a gate.
- **Rationale:** C010-GOAL-04; today waivers and decisions between gates live in prose (`C-12`, `C-26`, `B-18`). The sdd CLI cannot see that P-01 decided something, so this is a duty of the conductor, shown by an eval. P-01's answer goes into the questions log first, also when he gave it outside a question round, so that the entry has a source (C010-REQ-110). The log depends on the state of the change, because an answer written into the log of an approved phase ends an approval that has no rule number (C010-REQ-203; C010-GOAL-03); the rule of today's interview protocol that no round follows G3 goes. A waiver or decision that stands in his answer to a gate question is recorded with that gate (C010-REQ-214). In an old-report change the state of a finding stays in the old report while its phase is open. While the phase is approved, nothing is written into that report: a word on one of its findings other than a waiver is recorded as a decision, and the report follows when the phase is next open (C010-IF-004 §7).
- **Stories:** C010-US-102, C010-US-103
- **Priority:** Must
- **Acceptance:** C010-AC-108.1, C010-AC-108.2

| State of the change | Questions log that takes P-01's answer |
|---|---|
| active, with an open phase | the log of that phase, of the earliest one when several are open |
| active, without an open phase, and the phase after the last approved one is `not-started` | the log of that next phase, as before (C005-REQ-103) |
| every other state, such as three phases approved or stale, or the change stopped | the change questions log |

### C010-REQ-109 — Only the right author sets a state
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a finding is to be set to `resolved` other than by the registration of a review file, to `fixed` by another author than the conductor, to `waived` by another author than P-01, to `rejected` by the critic or, for a blocker or major, by the conductor, or to any state by a change that `40-domain/state-machines.md` §1 does not list, THEN THE sdd CLI SHALL refuse the state change without adding an entry, naming who may make it or the present state that rules it out.
- **Rationale:** C010-DEC-001 and the state table of C010-OA-001 ("only the critic resolves, only P-01 waives"). P-01 may reject a minor too: his rejection then stands in his name and not in the conductor's. The state machine also says who besides the critic may reopen a finding. In an old-report change the state of a finding stands in the old report, so the sdd CLI records only P-01's waiver and its withdrawal. The author is a recorded claim (C010-NG-07): the registration cannot tell who wrote a review. So the text of the conductor forbids it to write one, and the path guard refuses it where the host names the agent (C010-REQ-507).
- **Stories:** C010-US-102
- **Priority:** Must
- **Acceptance:** C010-AC-109.1

### C010-REQ-110 — No entry in P-01's name without his answer
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an entry for P-01 is given without P-01's words, with a source that is neither a question whose answer a questions log of the change holds nor the gate that is being recorded, or, for a revision or a stop, with a gate as source that is no open gate, THEN THE sdd CLI SHALL refuse it without adding an entry, naming what is missing.
- **Rationale:** ideation §4.1, goal 4; C010-DEC-001, Consequences: the questions log leaves the approval hash, so the entry keeps the words itself. The change questions log counts as well (C010-REQ-108). The source shows that an answer was logged, not that the words are P-01's. Without the last condition two equal commands would ask for different proof: most revisions come during the implementation, when no gate is open. A gate is open in two states: its phase is `in-review`, or a correction of it is open. The phase of a correction stays `in-revision` up to its approval, so that the correction check stays (C004-REQ-303, C004-REQ-309), and P-01 can revise or stop there as at every gate. Whether he was asked already, the sdd CLI sees in neither state. An approval is the recording of its gate, whatever the status of the phase, as today.
- **Stories:** C010-US-102, C010-US-103
- **Priority:** Must
- **Acceptance:** C010-AC-110.1

### C010-REQ-111 — Changed state log stops the gate
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the state log of a change holds a line that is no valid entry, or an entry that the sdd CLI wrote to it, the last one included, was changed, moved or removed, THEN THE sdd CLI SHALL refuse every approval and every new entry for that change, naming the first place that fails.
- **Rationale:** ideation §8 (Protection of the state log). The usage record of CHG-004 skips a bad line and goes on (E-133); here a skipped line could hide a reopened blocker, so the opposite holds (finding F-5). Facts to hold: what lets the sdd CLI check each entry against the ones before it, and, outside the log, what shows that the last entries are missing. Line-end forms are no change, as in C010-REQ-106. A log merged from two branches with the lines of both stays valid, as C010-OA-001 wants; this and the way back after a refusal, also where no commit holds the log: C010-IF-003 §6. Limit: a session that also rewrites what the sdd CLI compares with is not noticed (C010-NG-07).
- **Stories:** C010-US-104
- **Priority:** Must
- **Acceptance:** C010-AC-111.1

### C010-REQ-112 — Two calls at the same time lose no entry
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF two `sdd` calls add entries to the state log of one change at the same time, THEN THE sdd CLI SHALL leave a log that passes the check of C010-REQ-111 and holds every entry whose call reported success.
- **Rationale:** finding F-5: the conductor's session and the implementer's session work in one tree (persona P-01), which C001-CON-11 (one session writes a change, no lock) does not foresee. CHG-004's way to append, a rewrite of the whole file, would lose the entry of the other session (E-133). One of the two calls may fail and be repeated; a lost entry with a success message may not happen. C001-CON-11 stays in force for the other files.
- **Stories:** C010-US-104
- **Priority:** Must
- **Acceptance:** C010-AC-112.1

### C010-REQ-113 — Overview page
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI adds an entry to a state log, THE sdd CLI SHALL rewrite the overview page of that change so that it lists each finding and each waiver with its current state, and each decision, all with author, date and source, and each finding also with its phase, severity, title and review file.
- **Rationale:** C010-DEC-001; the page joins the two places of a finding, text and state (C010-OA-001, Scores). It is a generated file, outside every approval hash, the lint and the trace, as the input packs are (C004-REQ-406), and nobody edits it. The page of an old-report change says that its findings stand in the old report. When the page cannot be written, the entry stands and the command warns, so that nobody repeats it; the next entry writes the page.
- **Stories:** C010-US-105
- **Priority:** Must
- **Acceptance:** C010-AC-113.1

### C010-REQ-114 — The gate names what the old reader cannot read
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHILE a change is an old-report change, WHEN `sdd gate show` runs for a phase, THE sdd CLI SHALL name, with file and line, each finding of the old report of the phase whose severity or status word the rules in force before CHG-010 do not know, and each finding ID at the start of a heading, a list item or a table row for which these rules read no finding.
- **Rationale:** ideation §4.1, goal 1; C010-CON-05 (no conversion): the findings are read and counted by those rules, as before. Words that the rules know: the three severities, and `open`, `resolved` and `waived` (survey E-02). The forms of `C-02` and `C-03` are test cases. A table row that repeats the ID of a finding that was read is C010-REQ-116. The names do not refuse the approval (C010-DEC-004, Consequences).
- **Stories:** C010-US-106
- **Priority:** Must
- **Acceptance:** C010-AC-114.1

### C010-REQ-115 — Fixed findings in the input pack
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the input-pack verb runs for a phase of a change that is no old-report change, THE sdd CLI SHALL put each finding of the phase in the state `fixed` into the input pack beside the open ones, with its state, what was changed and where, and name in the pack the next review file and the next free finding ID of the phase.
- **Rationale:** C010-DEC-001, Consequences: the fixed findings are the ones that a re-review checks, and C004-REQ-405 packs the open ones only (E-141). With the two names the critic reuses neither a file nor an ID (C010-REQ-101). C004-REQ-405 stays as it is; its "critic report" is read by the glossary delta. An old report knows no state `fixed`, so the pack of an old-report change does not change.
- **Stories:** C010-US-107
- **Priority:** Must
- **Acceptance:** C010-AC-115.1

### C010-REQ-116 — The gate says that tables of an old report are not read
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHILE a change is an old-report change, WHEN `sdd gate show` runs for a phase in whose old report a table row starts with the ID of a finding that the sdd CLI counts as open, THE sdd CLI SHALL say in one line that the report has tables that repeat such findings and that it does not read them.
- **Rationale:** Q-oldreport-01 ("One line of warning"); ideation §4.1, goal 1. A table of re-check results that repeats the ID of a finding that was read is common (C010-OA-001, Scores), so the gate names none of these findings and says once that the tables are there. P-01 looks up the findings himself. The line does not refuse the approval (C010-DEC-004, Consequences).
- **Stories:** C010-US-106
- **Priority:** Must
- **Acceptance:** C010-AC-116.1

### C010-REQ-117 — The sdd CLI refuses a marked text in P-01's name outside the gate commands
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the text of a note or a reason given to `sdd gate constitution`, `sdd item set` or `sdd decision add`, read from its text file where the file form is given, starts with the prefix of a scheduled prompt or a known host marker, its leading white space, control and format characters left out, THEN THE sdd CLI SHALL refuse the command with error `ERR-CLI-037` before it records anything, naming the option and the marker that it found.
- **Rationale:** Q-textcheck-01 ("Extend to all three"); C010-GOAL-04. C020-REQ-107 refuses such a text at the four gate commands. These three record P-01's words too: his decision at gate G0 (C010-REQ-215), his waiver or rejection, also from the acceptance list (C010-REQ-107, C010-REQ-109; C010-IF-006 §6), and his decision entry (C010-REQ-108), so a prompt that he did not type would stand in his name there as through the four commands (C020-REQ-109). The check, its message and its fix are those of CHG-020 (C020-IF-005, "Text check" and "Codes"); `../../50-interfaces/errors.md` §3 widens the condition of ERR-CLI-037 to these commands. Which options it reads (the rows that C010-IF-009 §4 marks, each value of a repeated option) and its place in the order of the refusals, after the text files (ERR-CLI-034) and the required options (ERR-CLI-003) and before the command with its own checks: C010-IF-009 §4, "Text check". So a refused call writes nothing and reads no file of the workspace but its text files; the conductor records nothing for it and asks P-01 through the question tool (C020-REQ-108). As in CHG-020, the check says nothing about who typed a text without a mark.
- **Stories:** C010-US-102, C010-US-206
- **Priority:** Must
- **Acceptance:** C010-AC-117.1
- **Open items:** with this requirement CHG-010 holds 66 requirements; P-01 raised the limit of C010-CON-02 to 66 (Q-limit-02).
