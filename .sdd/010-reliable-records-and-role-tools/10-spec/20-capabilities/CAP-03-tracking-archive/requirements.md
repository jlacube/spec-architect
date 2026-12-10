---
id: "C010-CAP-03"
artifact: spec/requirements
change: "CHG-010"
phase: 10-spec
status: draft
capability: "tracking-archive"
---
# C010-CAP-03 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md` (E-nnn; finding F-n: its §1), the
baseline survey (survey E-nn). "The revise command" is `sdd change revise` or `sdd gate record --decision revise`. A defect record stays in
`change.md` with its copy in `registry.json`; the closed `defect` object of the registry schema needs a field for each new
fact below (finding F-3), and `50-interfaces/` sets it.

### C010-REQ-301 — A task record corrected without a new status
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd task set` runs without a new status, THE sdd CLI SHALL replace in the report of the task each value that the call gives, a note, a commit or, for a blocked task, a reason, and keep the status and every other value of the report.
- **Rationale:** today every call needs a transition, so blocked to blocked is refused and a wrong commit stands (survey E-31; `B-10`, `C-30`). A failing run is such a value too (C010-REQ-303). Calls that are refused: C010-REQ-309. Fact to hold: note and blocked reason apart from each other; today both stand in `notes`, where one overwrites the other. The reason goes when the task leaves `blocked`, and the note stays (`40-domain/state-machines.md` §4). A lite task keeps its report fields in `plan.md`. C001-REQ-901 to C001-REQ-904 and C001-REQ-922 go on for calls with a status.
- **Stories:** C010-US-301
- **Priority:** Must
- **Acceptance:** C010-AC-301.1

### C010-REQ-302 — Evidence and cause of an open defect
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN defect evidence, a cause or both are given for an open defect, THE sdd CLI SHALL add them to the record of the defect with their author and date, the cause with its state `suspected` or `confirmed`, and keep the status `open`.
- **Rationale:** C010-DEC-005; today a defect takes text only when it is closed (survey E-33; `C-30`). Calls that are refused: C010-REQ-305, C010-REQ-310. Facts to hold: each piece of evidence (what it is — a run, a reading or a test — and where it is), the cause, its state, and for a confirmed cause the evidence that shows it. A later cause takes the place of the earlier one. Whoever investigates states the cause, implementer or conductor; for a text error the faulty line is evidence enough (Q-nocause-01).
- **Stories:** C010-US-301, C010-US-304
- **Priority:** Must
- **Acceptance:** C010-AC-302.1

### C010-REQ-303 — Failing run in the task report
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd task set` runs with a failing run, THE sdd CLI SHALL write it into a field of its own in the report of the task, outside the approval hash of the plan, and keep it there until a later call gives another failing run.
- **Rationale:** the report has no place for it, so "tests first" can only be claimed in a note (survey E-32; `B-11`). Fact to hold: which test failed, and in which run. Both hash rules have to leave the field out: a lite `plan.md` approved before the update would go stale with the first field that its rule does not know (C010-REQ-203). First in the cut order of ideation §5.
- **Stories:** C010-US-302
- **Priority:** Could
- **Acceptance:** C010-AC-303.1

### C010-REQ-304 — A new defect names the role that found it
- **Delta:** MODIFIED C001-REQ-907
- **Pattern:** event-driven
- **Statement:** WHEN `sdd defect add` runs with the ID of the faulty item, a summary and the role that found the defect, THE sdd CLI SHALL add to `change.md` and `registry.json` a defect `D-<seq>` with that ID, the summary, that role as reporter, the date and the status `open`.
- **Rationale:** `B-20`: without the option the git user is recorded, so a defect of the implementer reads as P-01's (survey E-34). The role is a required value without a default: a call that leaves it out is refused as one without a summary is today, with a message that shows the option. The hand-offs of plans approved before the update give the command without the role; their first call is refused once with the fix. Second in the cut order of ideation §5.
- **Stories:** C010-US-303
- **Priority:** Should
- **Acceptance:** C010-AC-304.1
- **Evidence:** `.sdd/_living/CAP-tracking-archive.md:172` › `C001-REQ-907` ("the reporter", without a source; layer: grep); survey E-34 — `src/cli/commands.ts:282` › `defectAdd` (falls back to the git user name; layer: grep)

### C010-REQ-305 — No confirmed cause without evidence
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a cause is given as `confirmed` without a reference to the defect evidence that shows it, THEN THE sdd CLI SHALL refuse the call without changing the defect record.
- **Rationale:** C010-DEC-005 ("The CLI refuses `confirmed` without such a reference"); `B-05`. Whether the evidence does show the cause, the sdd CLI cannot judge.
- **Stories:** C010-US-304
- **Priority:** Must
- **Acceptance:** C010-AC-305.1

### C010-REQ-306 — No revision on a suspected cause without P-01's word
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the revise command is requested for `10-spec` or `20-plan` for a defect whose cause is not `confirmed`, without P-01's words for this revision and their source, or for a defect that is closed or unknown in the change, THEN THE sdd CLI SHALL refuse it without changing a file, naming the defect with the state of its cause or as closed or unknown, or the part of P-01's word that is missing.
- **Rationale:** C010-DEC-005. A defect without a stated cause counts as suspected (Q-nocause-01). With P-01's words the call goes through, and the words become a decision entry that names the defect and the phase (C010-REQ-107, C010-REQ-110); they hold for this revision only. Where P-01 chooses Revise at a gate, that answer is his word and the gate the source; the gate is a source only while it is open, the gate of a correction included (C010-REQ-110), so both revise commands ask for the same proof during the implementation. What P-01 types with `/architect:revise` is his word too, once it is logged (C010-REQ-214). Holds for both revision kinds, so for a correction too; a refusal comes before every write of C004-REQ-310, as its other refusals do (C004-IF-001, Gate events).
- **Stories:** C010-US-305
- **Priority:** Must
- **Acceptance:** C010-AC-306.1

### C010-REQ-307 — A revision says whether a defect causes it
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the revise command is requested for `10-spec` or `20-plan` while the change has an open defect, and the call neither names a defect nor states that no defect causes the revision, THEN THE sdd CLI SHALL refuse it without changing a file, listing the open defects with the state of their cause.
- **Rationale:** C010-DEC-005, Consequences: otherwise leaving the defect out would be the way around C010-REQ-306. The list lets the conductor repeat the call without a search.
- **Stories:** C010-US-305
- **Priority:** Must
- **Acceptance:** C010-AC-307.1

### C010-REQ-308 — The Revise row names the defect
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the revise command records a revision that a defect causes, THE sdd CLI SHALL write the ID of each such defect into the text of the Gate log row of that revision.
- **Rationale:** finding F-6: C004-NFR-301 counts the defect IDs that the text of the Revise rows names (C004-IF-005 §1; E-139), and an option that only checks the defect would take that count away. For a call that states that no defect causes the revision, the sdd CLI adds no defect ID, because the count would take it as a cause. C004-REQ-310 stays as it is.
- **Stories:** C010-US-305
- **Priority:** Must
- **Acceptance:** C010-AC-308.1

### C010-REQ-309 — Task call without a status refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd task set` runs without a new status and gives no value, or gives a reason for a task that is not blocked, THEN THE sdd CLI SHALL refuse the call without changing a file, naming what is missing or that a reason without a status needs a blocked task.
- **Rationale:** the counterpart of C010-REQ-301. A reason on a task that is not blocked would stand in the report without a meaning.
- **Stories:** C010-US-301
- **Priority:** Must
- **Acceptance:** C010-AC-309.1

### C010-REQ-310 — Evidence or cause refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF defect evidence or a cause is given for a closed or an unknown defect, or the call for a defect gives neither evidence nor a complete cause, THEN THE sdd CLI SHALL refuse the call without changing a file, naming the defect as closed or unknown or what is missing.
- **Rationale:** the counterpart of C010-REQ-302. A closed defect keeps the record that it was closed with; `sdd defect reopen` comes first (C001-REQ-923). A cause is complete with its text and its state.
- **Stories:** C010-US-301, C010-US-304
- **Priority:** Must
- **Acceptance:** C010-AC-310.1
