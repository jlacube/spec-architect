---
id: "C010-CAP-06"
artifact: spec/requirements
change: "CHG-010"
phase: 10-spec
status: draft
capability: "conductor"
---
# C010-CAP-06 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md` (E-nnn), the baseline survey (survey
E-nn). Two duties of the conductor stand with the tool that they use: C010-REQ-409 (record commits) and C010-REQ-503 (pull
requests).

### C010-REQ-601 — Tools and duties that match
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE plugin SHALL give the critic, the auditor, the researcher and the options-analyst exactly the tools of the table below and no duty that needs another tool.
- **Rationale:** ideation §5 (item 8); survey E-48, E-49 and Details 13; `C-13`, `C-32`, `D-02`. Lists and duties were written apart from each other, so either side can be the wrong one. The researcher and the options-analyst are asked to run the lint, to allocate IDs and to write today's date, and have no shell. They also read web pages, and a shell would let an instruction planted in such a page run every writing `sdd` command, an approval included; on the hosts of the sdd MCP server the guard cannot even tell them from the conductor (E-117). So their duties change and not their tools, as C002-REQ-117 keeps the command tool from them today. The table replaces the tools column of C001-IF-09 for the auditor only; that table stands in an archived change and is pinned by two tests, so `50-interfaces/` gives a delta that both read (finding F-1; E-123 to E-125). The server profiles of the auditor on the generated targets follow from its tools (C002-REQ-117).
- **Stories:** C010-US-601
- **Priority:** Must
- **Acceptance:** C010-AC-601.1

| Agent | Tools | What changes |
|---|---|---|
| critic | Read, Grep, Glob, Bash, Write (as today) | its duty: one new review file per review, which it writes whole and registers (C010-REQ-101, C010-REQ-102). It edits no other file, so it gets no Edit |
| auditor | Bash, Read (Write removed) | nothing in its duty: it runs the check command (C004-REQ-213), and its description rules edits out |
| researcher | as today, without a shell | its duties: the brief gives the IDs and the current date; the lint findings that come back with each write take the place of the lint run |
| options-analyst | as today, without a shell | as for the researcher |

### C010-REQ-602 — No time that was not read
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE Architect agent SHALL take every date and time that it states, in a message or in a file, from the output of a tool or from the brief of its dispatch, and the current time from a run of the clock verb in the same turn.
- **Rationale:** C010-DEC-002; ideation §4.1 (goal 5); `A-05`, `B-07` (times that ran about four hours ahead). "Take from" covers a planned time that the agent works out from a time it read; where it read none, it says that it does not know the time. An agent without a shell gets the date from the conductor, who reads it with the clock verb (C010-REQ-601). Only an agent can keep this rule, so the text of the rule and an eval show it. Dates that the sdd CLI writes are not concerned. **CHG-020.** For the conductor and a time of day that it states to P-01, C020-REQ-105 sets the same rule first, in the conductor's text, with the clock verb that it builds (C010-REQ-405); this requirement adds the other agents and every date, and the conductor's text of C010-T-028 starts from CHG-020's (Architecture notes of `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`, "Items for CHG-010's revision", row of C010-T-028 and C010-T-029).
- **Stories:** C010-US-602
- **Priority:** Must
- **Acceptance:** C010-AC-602.1
