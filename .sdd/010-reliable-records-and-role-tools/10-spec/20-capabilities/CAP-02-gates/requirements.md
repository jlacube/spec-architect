---
id: "C010-CAP-02"
artifact: spec/requirements
change: "CHG-010"
phase: 10-spec
status: draft
capability: "gates"
---
# C010-CAP-02 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md` (E-nnn; finding F-n: its §1), the
baseline survey (survey E-nn). A Rationale names the facts that a record must hold; its form is set in `50-interfaces/`.

### C010-REQ-201 — The approval covers text and links
- **Delta:** MODIFIED C005-REQ-121
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL compute the approval hash of a phase from the text of every file of the phase folder, the links of its artifacts and the archive-task marker, with generated files, process logs, the report-field lines of the task sections of a lite `20-plan/plan.md`, line-end forms and trailing whitespace left out, and the content hash of an ID from the text and the links of that ID by the same numbered hash rule.
- **Rationale:** C010-DEC-003. Today all frontmatter is left out and process logs are covered (survey E-08 to E-10; `C-06`). By decision a changed title, estimate, status or report of a task ends no approval. The archive-task marker is part of the option that P-01 chose (C010-OA-003, candidate A); in a lite plan the hash covers it already (C005-TS-168). An ID that a frontmatter defines (task, ADR, options analysis, decision, research note) gets its links into its hash, so the changed-IDs verb names a task whose links changed and C004-REQ-402 stays as it is (finding F-2). C004-CON-11 binds CHG-004 only. The steps of the rule, the one for a phase of a single file included: `50-interfaces/`, beside those of C001-IF-13 §2, which stay in use (C010-REQ-203).
- **Stories:** C010-US-201
- **Priority:** Must
- **Acceptance:** C010-AC-201.1
- **Evidence:** `.sdd/_living/CAP-gates.md:157` › `C005-REQ-121` (frontmatter removed, generated files left out; layer: grep); E-142 — `src/gate/hash.ts:74` › `phaseHash` (every file of the phase but the generated ones; per-ID hashes of the body only; layer: grep)

### C010-REQ-202 — Each stored hash names its rule
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI stores an approval hash or the content hashes of the IDs of a phase, THE sdd CLI SHALL store with them the number of the hash rule that computed them.
- **Rationale:** C010-DEC-003; finding F-2. Records that need the number: the approval record of a phase (`approvals.json`, which C001-REQ-814 fills) and its review baseline (`review-baseline.json`, C004-REQ-403). Without it on the per-ID hashes, every ID that a frontmatter defines reads as modified after the update. The registry already carries a `hash_scope` per phase that nothing writes (finding F-3).
- **Stories:** C010-US-201, C010-US-202
- **Priority:** Must
- **Acceptance:** C010-AC-202.1

### C010-REQ-203 — A stored hash is compared by its own rule
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI compares a phase or an ID with a stored hash, THE sdd CLI SHALL hash the present content by the rule whose number is stored with that hash, or by the rule in force before CHG-010 where no number is stored.
- **Rationale:** C010-DEC-003 and C010-OA-003 (Recommendation); C010-CON-05. A number that the sdd CLI does not know: C010-REQ-218. Holds for the stale check, the gate summary, the changed-IDs verb and the input pack, so C001-REQ-810 stays as it is. Check: the six approved phases of CHG-004 and CHG-008 stay approved. A comparison with a git commit has no stored hash; both sides take the current rule. The rule without a number is that of C005-REQ-121, so C005-REQ-122 goes on as well.
- **Stories:** C010-US-202
- **Priority:** Must
- **Acceptance:** C010-AC-203.1

### C010-REQ-204 — Approvals that do not protect their links are named
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd stale check` runs, THE sdd CLI SHALL name each approved phase whose approval hash is stored without a rule number as a phase whose links the approval does not protect.
- **Rationale:** C010-DEC-003, Consequences ("the stale check says so"). The phase keeps its status. The check command runs the stale check (C004-REQ-210) and shows the line too. What the release notes say about an older sdd CLI: C010-DOD-012.
- **Stories:** C010-US-202
- **Priority:** Must
- **Acceptance:** C010-AC-204.1

### C010-REQ-205 — Lint errors of the phase's own rules refuse
- **Delta:** MODIFIED C001-REQ-807
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested for a phase while the lint reports an error-severity finding of a rule of that phase that no standing waiver covers, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-010` listing each such finding.
- **Rationale:** `C-07`: once the plan has started, TR-06 and TR-08 report at specification files and refuse G2, so plans were edited to get a specification approved (survey E-12 to E-16). What the two rules report still refuses at G3, because the lint of `20-plan` takes the findings of its rules at files of any phase. The lint of one phase gives the same findings as the approval, and the check command goes on reporting all of them and marks those of a later gate (C010-IF-006 §1). A waiver names a lint finding by rule code and ID, no longer by the ID alone (C010-REQ-212). For a finding without an ID it names the path, and it covers only what the lint reported there when P-01 gave it: otherwise the waiver of one false alarm would hide a real key that enters the same file later. A secret in a review file refuses the gate of the phase in its name, one in the state log or in the change questions log every gate of the change, since the gate commit takes these files (C010-IF-006 §1).
- **Stories:** C010-US-203
- **Priority:** Must
- **Acceptance:** C010-AC-205.1
- **Evidence:** `.sdd/_living/CAP-gates.md:207` › `C001-REQ-807` (every error finding for that phase; layer: grep); survey E-14 — `src/lint/engine.ts:217` › `lintWorkspace` (a finding counts by its path, whatever the phase of its rule; layer: grep)

### C010-REQ-206 — An open question refuses unless it is waived
- **Delta:** MODIFIED C001-REQ-720
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested for a phase that still contains, outside code spans, quoted strings and fenced code blocks, a `[NEEDS CLARIFICATION]` marker that no standing waiver covers, THEN THE sdd CLI SHALL refuse the approval with error `ERR-CLI-011`.
- **Rationale:** today only an item listed with the same call counts as waived. A waiver that P-01 gave between gates (C010-REQ-107) would be asked for again at the gate.
- **Stories:** C010-US-103, C010-US-203
- **Priority:** Must
- **Acceptance:** C010-AC-206.1
- **Evidence:** `.sdd/_living/CAP-quality.md:402` › `C001-REQ-720` (marker "not listed in a `--waive` argument"; layer: grep); E-101 — `src/gate/gate.ts:138` › `approvalBlockers` (reads the items of the running call only; layer: grep)

### C010-REQ-207 — No gate question before the causes of a refusal are settled
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the gate summary of a phase names a cause of refusal other than an earlier phase that the same gate approves or a cause that stops only the gate commit, THEN THE conductor SHALL NOT ask the gate question for that phase.
- **Rationale:** ideation §5, item 3 ("the approval checks run before the gate is presented"). A cause is settled by a fix, or by P-01's word on it in the acceptance list (C010-REQ-108, C010-REQ-211). First exception: the gate of a correction, where one answer approves several phases in order (C004-REQ-309) and the later ones wait for the earlier one. Second exception: a cause that stops only the gate commit (`../../40-domain/glossary-delta.md`), such as a staged part of a file that the commit takes. The entry that the check of C018-REQ-107 finds in the change folder, or a folder that it cannot read, is no such cause and holds the gate question back wherever it stands (C010-REQ-411). P-01 keeps the choice that he has today: the gate question says that the commit cannot be made now and that Approve records the approval without it, and the commit follows with the commit verb (C010-REQ-407). Shown by an eval.
- **Stories:** C010-US-203
- **Priority:** Must
- **Acceptance:** C010-AC-207.1

### C010-REQ-208 — Gate summary
- **Delta:** MODIFIED C001-REQ-801
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate show <change> <phase>` runs, THE sdd CLI SHALL print the gate summary with the number of files, the files and IDs changed since the last approval of the phase or, for a phase never approved, the names of all its files, the ID counts per type, each coverage figure under a label of its own, the lint counts by severity for the rules of the phase, the critic counts by severity and state, the number of reviews of the phase and of each earlier one with the date of the last, the blockers and majors of earlier phases that are open or fixed without a standing waiver, each review file of an earlier phase that is not as registered, each file beside the review files that is none, the open markers, the stale state, each waiver that the conductor proposes with the conductor's reason, and each cause of refusal.
- **Rationale:** `C-10`, `D-11`. Today the waiver line is a constant, two coverage figures share the label TR-05, and every file is listed (survey E-17, E-18). What changed is printed for any status of a phase that had an approval: today the lines disappear when the conductor sets a revised phase `in-review` to present it (survey E-19; E-114). Facts to hold: the proposed waivers come with the call; the approval record needs a hash per file, so that a changed interface or architecture file that defines no ID is named; for an approval without file hashes the summary says that changed files are unknown. At a first approval every file is new to P-01, and a draft among them would be approved and committed unseen (`A-06`), so the names stand there. The number of reviews tells "no finding" from "never reviewed". A review of a phase that is already approved cancels no approval, so its findings must show at the next gate (Q-laterblocker-01): blockers refuse (C010-REQ-210), majors are named only. A review of it that was written and never registered may hold a blocker that nobody counted, so its file is named too. The causes of refusal are all those of `sdd gate approve`, those of a gate commit included where the constitution turns gate commits on: the entry that C018-REQ-107 finds in the change folder, or a folder of it that its check cannot read, and the causes of C010-REQ-411 (D-004). `sdd gate approve` ends at that entry alone (C010-REQ-411); the summary runs both parts and names the entry as one more line beside the causes of C010-REQ-411, so that P-01 sees every cause at once (C010-IF-006 §3, "Check 3, two parts"). The lines that CHG-004 adds stay (C004-IF-005 §1).
- **Stories:** C010-US-203, C010-US-204
- **Priority:** Must
- **Acceptance:** C010-AC-208.1
- **Evidence:** `.sdd/_living/CAP-gates.md:52` › `C001-REQ-801` (file list, one label per rule; layer: grep); survey E-17 — `src/gate/gate.ts:99` › `gateSummary` (constant waiver line; layer: grep); `.sdd/_living/CAP-packaging-safety.md:2221` › `C018-REQ-107` (a cause of `gate approve --commit` that CHG-018 adds; layer: grep)

### C010-REQ-209 — Open items and since when they are open
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd gate show` runs for a phase, THE sdd CLI SHALL list each open item of that phase with its severity or marker type, its state and the date since when it is open, or `unknown` where no record holds that date.
- **Rationale:** ideation §4.1, goal 2 ("what is open and since when"). Facts to hold: the date of a finding is that of its first entry in the state log; a marker has no date today, so the sdd CLI has to keep the date on which it first saw the marker. A marker that moves keeps its date, and one whose reference changes counts as a new one; the exact rule: C010-IF-005 §6. Findings of an old report show `unknown`. The conductor takes the findings for C004-REQ-205 from this list.
- **Stories:** C010-US-204
- **Priority:** Must
- **Acceptance:** C010-AC-209.1

### C010-REQ-210 — Blockers and majors refuse without P-01's word
- **Delta:** MODIFIED C001-REQ-808
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested for a phase while a blocker or major finding of that phase or a blocker finding of an earlier phase, or in an old-report change a blocker finding of that phase only, is in the state `open` or `fixed` and no standing waiver covers it, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-012` listing each such finding with its phase, severity and state.
- **Rationale:** C010-DEC-004; Q-majors-01, Q-fixedmajors-01; `C-08`. Earlier phases: Q-laterblocker-01; the approval of the earlier phase stays valid, and the blocker is resolved by the critic, or waived or rejected by P-01, before the later phase is approved. A fix in the text of the approved phase starts with a revision of it that P-01 ordered (C010-IF-006 §3). A `rejected` finding refuses nothing. A waiver holds until the finding is reopened, so it is not asked again at a later approval of the phase. Minors and assumptions are listed only (C010-REQ-209). An old-report change keeps today's rule (C010-CON-05; C010-DEC-004, Consequences): its report knows no state `fixed`, nobody can end a waiver there by a registered result, so the waiver holds only for the approval that it was given for, and the open findings of earlier phases, whose waivers have ended that way, are named only.
- **Stories:** C010-US-106, C010-US-205
- **Priority:** Must
- **Acceptance:** C010-AC-210.1
- **Evidence:** `.sdd/_living/CAP-gates.md:225` › `C001-REQ-808` (blockers only; layer: grep); E-101 — `src/gate/gate.ts:138` › `approvalBlockers` (only a blocker with the status open refuses; layer: grep)

### C010-REQ-211 — One list of the points that need P-01's word
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN a phase that is ready for its gate has points to confirm, THE conductor SHALL ask P-01, before the gate question, to tick, or, on a host whose wiring keeps the text form (C020-IF-006 §2), to name by number in plain text, what he accepts in one list with one entry per open major, its ID and one line on it, one entry for all fixed majors, which says that nobody re-checked them, and one entry per proposed waiver with the conductor's reason, and offer him beside the list to go on, to revise or to stop.
- **Rationale:** Q-gateanswer-01; C010-DEC-004. One place for every point that the gate question would otherwise wait for. Revise and Stop stand beside it so that P-01 reaches them without accepting anything; they are decisions at the gate and are recorded as such (C010-REQ-214). Only a given choice is an answer to the list; a question or a remark of P-01 is none (C010-IF-006 §6). The list covers every phase that the gate approves, as at the gate of a correction (C004-REQ-309); how it is split over questions: C010-IF-006 §6. Each ticked point is recorded as a waiver, those of a phase with one call, with the text of its entry as P-01's words and the question as source (C010-REQ-107, C010-REQ-108). A point that he does not tick: C010-REQ-217. A blocker stands in the list only as a proposed waiver. A major whose waiver stands is not asked again (C010-DEC-004), also when it was fixed since: P-01 ticks a major, chooses Revise, and the fix round then fixes it (`40-domain/state-machines.md` §1). No list at a gate without points to confirm. The majors of an old-report change are no entries, since they refuse nothing; a proposed waiver is one there too. **CHG-020.** On a scheduling host (Claude Code and every host of the Copilot target package; Domain notes of `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`) a gate decision counts only through the question tool (C020-REQ-108; C020-IF-006 §1 and §2), so P-01 ticks the list there, and a typed answer, numbers included, is none. Where that tool is absent, refused or fails, the conductor shows the list as the content of its reply, with the statement that only an answer through the question tool counts and the way out, and ends its turn (C020-REQ-110). Where the wiring of the host keeps the text form, OpenCode today, an answer counts through the question tool or as the next message after the list (C020-IF-006 §2, row OpenCode; C020-TS-132; E-100 of the CHG-020 evidence): there P-01 may also type one of the three choices, alone or with the numbers of the entries that he accepts, and numbers alone mean to go on (C010-IF-006 §6).
- **Stories:** C010-US-205
- **Priority:** Must
- **Acceptance:** C010-AC-211.1

### C010-REQ-212 — No waiver for an item that does not exist
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an item given for a waiver is neither a finding nor a lint finding nor a marker of the phase, THEN THE sdd CLI SHALL refuse the call without recording anything, naming the item.
- **Rationale:** finding F-4: today any text is recorded as a waived item (E-101), so a mistyped ID looks like an acceptance. Holds at a gate and between gates. A lint finding is given as `<rule code>:<ID>`, for example `TR-03:C010-AC-206.1`, so that the waiver of one finding of an ID covers no other finding of it; an ID alone is no item. A rule code alone stands for the findings of that rule that the lint reports at that moment. All forms: C010-IF-006 §2.
- **Stories:** C010-US-103, C010-US-205
- **Priority:** Must
- **Acceptance:** C010-AC-212.1

### C010-REQ-213 — P-01's words apart from the conductor's reason
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI records a gate decision or a revision of a change, THE sdd CLI SHALL keep P-01's words and the conductor's reason as two texts, each labelled with whose text it is, in one line each in the Gate log row and unchanged in an entry of the state log.
- **Rationale:** `C-11`; ideation §8. Today both stand in one cell without a mark (survey E-21, E-22). Either text may be missing, and the row then shows which one it holds. Gate G0 belongs to no change; its row is C010-REQ-215. The row keeps its six columns with the usage cell last (C004-IF-005 §2; E-139), so C004-REQ-310 and C004-REQ-312 stay as they are. Rows written before the update are not changed (C010-CON-05).
- **Stories:** C010-US-206
- **Priority:** Must
- **Acceptance:** C010-AC-213.1

### C010-REQ-214 — P-01's gate answer passed on unchanged
- **Delta:** MODIFIED C001-REQ-803
- **Pattern:** event-driven
- **Statement:** WHEN P-01 chooses Approve, Approve with waivers, Revise or Stop at a gate, G0 included, or orders a revision or a stop outside a gate, THE conductor SHALL record the decision through the sdd CLI with P-01's complete answer unchanged as P-01's words and text of its own only as the conductor's reason.
- **Rationale:** attributable decisions, not approvals only; C010-REQ-213 is the counterpart in the sdd CLI, and C010-REQ-215 for all four decisions at G0. Most revisions after an approval start with `/architect:revise` and P-01's own text; today that text would read as the conductor's reason. Outside a gate his text goes into the questions log of C010-REQ-108 first and is named as the source. The gate of a correction is a gate like every other: its phase keeps the status `in-revision`, and his Revise or Stop is recorded there with the gate as source (C010-REQ-110; C010-IF-006 §6). The acceptance list settles the causes of refusal before the gate question, so no gate waits for Approve with waivers. It stays the choice with which P-01 accepts, in the same answer, a point that no list offered, such as an open minor or an assumption that he wants on record; he names it, or the conductor asks for it, and each item gets the words that he gave for it (finding F-4). How the text reaches the sdd CLI: C010-US-401. C001-REQ-804 (no approval without P-01's answer) stays as it is. **CHG-020.** On a scheduling host a revision outside a gate is ordered only by P-01's choice `Revise` through the question tool in the confirmation of C020-IF-006 §4 (C020-REQ-108), since the request may be an injected prompt (C020-REQ-109). There his answer to that confirmation is P-01's words: the conductor logs it under the ID of that question, as every answer (C010-REQ-108), and passes it as `--note` of `sdd change revise` with that ID as `--source`. `--reason` holds the conductor's own wording of the reason that its question showed, and never the text of the request: that text may be P-01's own `/architect:revise` or an injected prompt, the conductor cannot tell which (C020-IF-006 §4 point 1), and under the label of the conductor's reason either would name the wrong author. The text of the request stays in the logged question that `--source` names (C010-IF-009 §4, "One meaning per name"). Until CHG-010 is built, `sdd change revise` takes `--reason` only, and CHG-020 passes the answer there (C020-IF-006 §4 point 3; Architecture notes of `.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`, "Items for CHG-010's revision", row C010-IF-009).
- **Stories:** C010-US-206, C010-US-207
- **Priority:** Must
- **Acceptance:** C010-AC-214.1
- **Evidence:** `.sdd/_living/CAP-gates.md:102` › `C001-REQ-803` (the two approve choices only, as `--note`; layer: grep); E-143 — `plugins/architect/skills/gate-protocol/SKILL.md:63` › `Record` (one note per decision; layer: grep)

### C010-REQ-215 — The constitution gate recorded by the sdd CLI
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01's decision at gate G0 (Approve, Approve with waivers, Revise or Stop) is given to the sdd CLI with his words, THE sdd CLI SHALL add to the Approval section of `_constitution/constitution.md` a row with the date, the gate, the decision, P-01's words, the conductor's reason where one is given, each text labelled with whose it is, and the approver, and, for the two approve decisions only, set the status of the constitution to `approved` and put a hash of the approved text into that row.
- **Rationale:** `A-20`: the gate commands take the three phases only, so G0 is recorded by hand (survey E-50). Without P-01's words the call is refused, as for a phase. The constitution belongs to no change and so to no state log; the row is its only record. Revise and Stop leave the status and the last approval as they are, so a text approved before stays the approved one. The hash leaves out the status and the Approval section, so that C010-REQ-408 can tell the approved text from a later edit (C010-IF-006 §7). An edit makes no change stale: the stale check does not read the constitution. C001-REQ-127 (no ideation before G0) stays as it is.
- **Stories:** C010-US-207
- **Priority:** Must
- **Acceptance:** C010-AC-215.1

### C010-REQ-216 — The constitution allows record commits
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL hold, in its constitution and in the constitution template, a Version control rule that allows record commits of named files under `.sdd/` outside gate approvals, never of code and never with a push, in the words that P-01 approves at G0.
- **Rationale:** Q-constitution-01. Today the section names the commit at a gate approval only (survey E-55; E-145). P-01 decides on the exact text at G0 during the implementation. A repository that takes the template answers the rule for itself, as it does the row on gate commits.
- **Stories:** C010-US-208
- **Priority:** Must
- **Acceptance:** C010-AC-216.1

### C010-REQ-217 — What P-01 does not accept is worked on before he is asked again
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN P-01 chooses to go on and leaves a point of the acceptance list unaccepted, THE conductor SHALL take the step of the table below for that point before it shows the list or the gate question of that phase again.
- **Rationale:** Q-notticked-01 ("One check on your word"). Not to accept is an ordinary answer; without a step the same list would come back until P-01 gives in. It takes his choice to go on: a question or a remark refuses nothing, starts nothing and uses up no fix check; the conductor answers it and asks the list again (C010-IF-006 §6). Only the critic can set `resolved`, and C004-REQ-202 ends the re-reviews after the second one, so the fix check is a small exception to that limit (`../../10-context/current-state.md`), bounded by the word of P-01, by the findings that he did not accept, and to once per finding and gate. How it is dispatched: C010-IF-012 §2. In a correction no critic runs (C004-REQ-306), so there is no fix check either. P-01 can also reject a point in his own words; that is recorded as his rejection (C010-REQ-109).
- **Stories:** C010-US-205
- **Priority:** Must
- **Acceptance:** C010-AC-217.1

| Point that P-01 did not accept | Step of the conductor |
|---|---|
| an open major | it goes into a fix round; C004-REQ-201, C004-REQ-202 and, in a correction, C004-REQ-306 decide whether a re-review follows |
| fixed majors that had no fix check at this gate | one fix check of all of them |
| a fixed major that had its fix check at this gate, or any fixed major or fixed blocker at the gate of a correction | no dispatch: the conductor says that no further check follows, and asks P-01 to accept or reject it, or to choose Revise or Stop |
| any other proposed waiver | its cause is removed: the question behind a marker is asked, a lint error or a blocker goes into a fix round, a blocker of an earlier approved phase only after P-01 has ordered the revision of that phase (C010-IF-006 §3). The waiver is not proposed again with the same reason |

### C010-REQ-218 — Unknown rule number refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a command has to compare with a stored hash whose rule number the sdd CLI does not know, THEN THE sdd CLI SHALL refuse the command without changing a file, naming that number.
- **Rationale:** C010-DEC-003. Such a number comes from a later release; another rule in its place would give a wrong result without a message, and a stale check would end a valid approval. The check command writes the trace before it compares, so it looks at the numbers first (C010-IF-005 §1).
- **Stories:** C010-US-202
- **Priority:** Must
- **Acceptance:** C010-AC-218.1

### C010-REQ-219 — A rejected blocker counts as settled, if P-01 approves the wording
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE P-01 approves the wording at G0, THE repository SHALL hold, in its constitution and in the constitution template, a Quality bar that counts a blocker rejected by P-01 as settled.
- **Rationale:** C010-DEC-001, Consequences. Today the Quality bar names blockers "resolved or waived" (survey E-55; E-145). P-01 decides on it apart from the rule of C010-REQ-216, at the same gate. If he keeps the bar as it is, the conductor asks him for a waiver where he would reject a blocker.
- **Stories:** C010-US-208
- **Priority:** Must
- **Acceptance:** C010-AC-219.1
