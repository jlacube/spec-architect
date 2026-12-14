---
id: "C010-CAP-04"
artifact: spec/requirements
change: "CHG-010"
phase: 10-spec
status: draft
capability: "workspace"
---
# C010-CAP-04 — Requirements

Terms: `../../40-domain/glossary-delta.md`. Evidence: `../../evidence/spec-evidence.md` (E-nnn), the baseline survey (survey
E-nn). Names of subcommands and options, and the place of the files, are set in `50-interfaces/`.

### C010-REQ-401 — Free text from a file, unchanged
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN an option or a positional that takes free text, of any subcommand, is given in the file form, THE sdd CLI SHALL record the text of the file so that the text read back from the record, the one-line rows of the Gate log and of gate G0 apart, differs from it only in these points: a byte order mark at the start and the line end after the last line are dropped, and every other line end is a single line feed.
- **Rationale:** C010-GOAL-06; ideation §5 (item 4). Today eleven options and positionals take text as an argument only (survey E-25 to E-28); the rule holds for these and for each one that CHG-010 adds (reasons, evidence, causes, decisions). The sdd CLI reads UTF-8 with or without a byte order mark, and UTF-16 with one, the form that Windows PowerShell 5.1 gives to redirected output (to be shown by the test of C010-AS-04). Line feeds: C001-NFR-404. The Gate log keeps its one-line form; the full words stand in the state log (ideation §8; C010-REQ-213). The argument form stays valid, for P-01's gate answer too (C010-REQ-214). One text serves several calls: the gate of a correction gives one answer to several approve calls (C004-REQ-309), a Stop gives it to two commands, and a refused command is run again; so reading leaves the file as it is (C010-IF-009 §2).
- **Stories:** C010-US-401
- **Priority:** Must
- **Acceptance:** C010-AC-401.1, C010-AC-401.2

### C010-REQ-402 — Text file refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a text file does not exist, lies outside `.sdd/` as written or after following links, is neither UTF-8 nor UTF-16 with a byte order mark, holds a NUL character, holds no visible character, holds more than one line for an option that takes one line, or is given together with the argument form of the same option, THEN THE sdd CLI SHALL refuse the command before it writes anything, naming the file and the cause.
- **Rationale:** a text in another encoding would reach the record damaged, which is the fault that the file form removes (`B-09`). UTF-16 without a byte order mark can read as valid UTF-8 with a NUL character after each letter, so a NUL character counts as a wrong encoding. One-line options are for example titles, names and waived items; `50-interfaces/` lists them. The folder rule keeps a file from elsewhere, such as one with a secret, out of a record that is committed. It comes before the text check of CHG-020 (C010-IF-009 §4, "Order"), so rows 3 and 4 of C020-TS-126, whose file lies outside the workspace, change with this requirement: their file moves below `.sdd/_texts/` (`../../10-context/current-state.md`, "Scenarios in force whose call or record changes").
- **Stories:** C010-US-401
- **Priority:** Must
- **Acceptance:** C010-AC-402.1

### C010-REQ-403 — The folder for text files is harmless
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL keep the folder that the interface sets for text files outside every approval hash, the lint, the trace, every gate commit and every record commit.
- **Rationale:** the files outlast the call (C010-REQ-401), and an agent has no command to delete a file, so the folder has to be harmless when old files stay in it; a new text may replace an old file. Pattern: the input packs (C004-REQ-406; C004-IF-004 §4).
- **Stories:** C010-US-401
- **Priority:** Must
- **Acceptance:** C010-AC-403.1

### C010-REQ-404 — Hand-off commands in the file form
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE Reporting protocol section of `handoff.md` SHALL give every note, reason and defect summary of its commands in the file form, in both profiles.
- **Rationale:** no guard checks the implementer's session, so the text it follows is the only protection (ideation §4.1, goal 6). The section comes from the hand-off templates and from the planning skill (`plugins/architect/templates/full/20-plan/handoff.md:24`, `plugins/architect/skills/planning/SKILL.md:236`), so both change. C005-REQ-105 (bare `sdd` commands after the install line) goes on; the command that adds a defect also shows the role of C010-REQ-304.
- **Stories:** C010-US-402
- **Priority:** Must
- **Acceptance:** C010-AC-404.1

### C010-REQ-405 — Clock verb
- **Delta:** ADDED (built by CHG-020: C020-REQ-104 states it word for word)
- **Pattern:** event-driven
- **Statement:** WHEN the clock verb runs, THE sdd CLI SHALL print the current time of the machine to the second in ISO 8601, once as local time with its offset from UTC and once in UTC, and write no file.
- **Rationale:** C010-DEC-002; `A-05`, `B-07`. Form of the local time: the one that CHG-004 uses in its records (C004-IF-004 §1), so a stated time can be compared with a recorded one. It needs no workspace and gets no row among the writing subcommands (C004-CON-05). **CHG-020.** It builds the verb first, to this statement: C020-REQ-104 repeats it word for word, C020-IF-005 ("Commands", row `now`) sets the subcommand `sdd now` and its output, and C020-COMP-010 builds it (`.sdd/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md`, Architecture notes, "Items for CHG-010's revision", first row; E-109 and E-115 of its evidence). CHG-010 builds nothing more for it: C010-T-003 finds the verb and the edit of the command list. The ID stays, so that C010-US-403, C010-AC-405.1 and C010-REQ-602 keep their links, and the statement stays word for word that of C020-REQ-104, so that the two living entries say the same.
- **Stories:** C010-US-403
- **Priority:** Must
- **Acceptance:** C010-AC-405.1
- **Open items:** Archive, one living entry. CHG-020 is built first (C010-CON-01) and archived first, so C020-REQ-104 then stands in `.sdd/_living/`, and this entry, archived as ADDED beside it, would state the clock verb a second time. Until then a Delta that cites C020-REQ-104 fails the lint (`../../10-context/current-state.md`, "Requirements of CHG-004 and CHG-013 that CHG-010 limits without a Delta"), so the Delta stays ADDED here. Before `sdd archive` of CHG-010, once C020-REQ-104 is living, the Delta becomes `MODIFIED C020-REQ-104`, with this statement unchanged and the living entry as Evidence: the archive then replaces that entry by this one and names C020-REQ-104 in the History of the living file (C001-REQ-915), so one entry of the clock verb is left, with C010-US-403 and C010-AC-405.1 linked to it. The edit adds no ID and changes no behaviour, so P-01 can order it as a correction of `10-spec` (C004-REQ-301). If CHG-010 were archived before CHG-020, the Delta would stay ADDED and the conductor would name the pair to P-01 at the archive of CHG-020, where C020-REQ-104 would take this step.

### C010-REQ-406 — Record commit
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the commit verb runs on named files and no refusal of C010-REQ-407 or C010-REQ-408 applies, THE sdd CLI SHALL create, under a subject that it forms itself and that has another form than the subject of a gate commit, one git commit that holds the checked content of exactly those named files that have an open edit, and name each other named file as unchanged.
- **Rationale:** C010-DEC-002; C010-OA-002 ("What the verbs do"). Content that another session has staged for other files stays staged and out of the commit; the verb amends nothing and pushes nothing (C010-CON-04). It takes no message from its caller: a subject of the form `CHG-<NNN>: <gate> approved by <name>` is read back as the time of an approval (finding F-7; E-140; C004-IF-003 §9). Checked content: a file that changes between check and commit must not slip in. The repository's commit hooks can add files to a commit; C010-NFR-202 counts such a file as a fault, so the `pre-commit` hook can stop the commit and not change it (C010-IF-010 §4). When another session commits while the call runs, the checks and the commit are made again on the new last commit: the implementer commits once per task in the same tree, so this is a normal case and no reason to fail. When no named file has an open edit, there is nothing to record: the call succeeds without a commit.
- **Stories:** C010-US-404
- **Priority:** Must
- **Acceptance:** C010-AC-406.1

### C010-REQ-407 — Only records are committed
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a file named to the commit verb does not exist and is no removal that the table below takes, lies outside `.sdd/` as written or after following links, has staged content, is ignored by git, or holds an open edit that the table below does not take, or git can make no commit, THEN THE sdd CLI SHALL refuse the whole call, commit nothing, and name each such file with its cause, or the cause in git.
- **Rationale:** C010-DEC-002; ideation §8 (Commits of shared files); line classes from `evidence/spec-evidence.md` §3.1 (E-108 to E-114). Git can make no commit outside a git repository, without a committer identity, with a detached HEAD, during a merge, rebase or cherry-pick, when there is a `pre-commit` hook and git is too old to run it, when that hook refuses, when the branch keeps moving, and after another git failure (C010-IF-010 §4). `pre-commit` is the only hook that runs: hooks on the message do not, because the sdd CLI forms the message itself; the README says so. The verb cannot tell which session wrote a line, so it judges the kind of edit and takes the records of both (`B-08` shows a registry part that was missed otherwise). The table is complete: what it does not name is refused. That leaves P-01 no routine commit between gates. Texts of a phase wait for their gate commit; when that commit failed or was left out, the verb makes it later, since the hash of the approval shows that the text is the approved one. A file that the revision removed belongs to that commit: if it stayed in git, a fresh checkout would bring it back and the phase would read as stale. For the same reason the verb names each file of such a phase that still has an open edit and was not given to it (C010-IF-010 §3). Not in the table is the result of `sdd archive` (the living spec, the glossary and the moved folder), which the sdd CLI could not tell from edits by hand: whoever runs the archive commits it, as today (Q-archivecommit-01).
- **Stories:** C010-US-404
- **Priority:** Must
- **Acceptance:** C010-AC-407.1

| File | Open edits that the verb takes |
|---|---|
| `change.md` | the status entries of the phases, `phase:`, the status of the change with its stop entry, the `waivers` and `defects` lists, and rows added to the Gate log; not a changed or removed row, and no other line |
| task file; in a lite change, `plan.md` | the keys `status` and `report`; in `plan.md`, the report-field lines of a task section |
| `registry.json` | any, when the file equals what the sdd CLI rebuilds from the working tree, its time stamp apart |
| `SDD.md` | those between the two markers of the status block |
| state log | any, when the log passes the check of C010-REQ-111 |
| overview page, ID ledger, approval records, review baseline, usage record, `trace.json`, `80-traceability.md`, `85-open-items.md` | any; only the sdd CLI writes these files |
| process logs, the change questions log, registered review files | any, when a review file still equals what was registered (C010-REQ-106); entries of the state log name them as their source |
| every file in the folder of a phase | any, when the phase is approved as it stands; this is the gate commit made later, a new and a removed file included. Otherwise only what another row takes |
| `_constitution/constitution.md` | any, since C010-REQ-408 lets the verb run only when the text is the one that P-01 last approved at G0; no gate commit takes this file |

A `change.md` or `SDD.md` that the last commit does not hold has nothing to compare it with. It is refused, because the first gate
commit of the change takes it; it is taken when that gate commit is the one made later, that is when a phase of the change is
approved as it stands.

### C010-REQ-408 — No record commit against the constitution
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the constitution does not allow record commits, or its present text is not the one that P-01 last approved at G0 through the sdd CLI, THEN THE sdd CLI SHALL refuse every call of the commit verb, naming the rule, gate G0 and which of these causes holds.
- **Rationale:** Q-constitution-01; C010-REQ-216. After an update every existing workspace is in this state until P-01 amends its constitution; gate commits go on under their own row (E-145). The text must be the approved one, because an agent can edit the constitution file: an edit that P-01 has not approved opens nothing. The record of G0 holds a hash of the approved text and not the text (C010-REQ-215), so after any edit the sdd CLI cannot see whether the approved text allowed record commits; the verb then refuses, whatever was edited, until P-01 approves the text or the approved one is back. How the sdd CLI reads the rule: C010-IF-010 §1.
- **Stories:** C010-US-404
- **Priority:** Must
- **Acceptance:** C010-AC-408.1

### C010-REQ-409 — The conductor commits its records
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHILE the constitution allows record commits, WHEN an `sdd` command that the conductor ran has recorded an approval at gate G0 or changed records of a change that awaits no gate, THE conductor SHALL commit these records with the commit verb before it ends its turn.
- **Rationale:** C010-GOAL-05; `A-06` (P-01 typed the commits of five closed defects). A change awaits no gate when all its phases are approved or it is stopped; otherwise its next gate commit takes the records, and a commit per turn would only fill the history (`B-08`). An approval whose gate commit failed or was left out counts too: after the last gate no other gate commit follows, so its records include the files of the approved phases, the removed ones too. `sdd gate approve` names them in both cases (C010-IF-010 §5). A row of Revise or Stop at G0 goes with the approval that follows it. When the verb refuses, the conductor tells P-01 the file and the cause. When it ends with WARN-CLI-006, the conductor gives him at once the files and the command of the warning, which its own shell may not run, and says that nobody may commit before. The sdd CLI cannot see the end of a turn, so this is a duty of the conductor, shown by an eval.
- **Stories:** C010-US-404
- **Priority:** Must
- **Acceptance:** C010-AC-409.1

### C010-REQ-410 — Gate commit without drafts
- **Delta:** MODIFIED C001-REQ-816
- **Pattern:** optional-feature
- **Statement:** WHERE `--commit` is passed to `sdd gate approve`, THE sdd CLI SHALL, after recording the approval, create one git commit that contains only the folders of the approved phases of the change as they stand, without the files that are gone from them, its `change.md`, its change questions log, its review files that are registered and unchanged since, the files beside the phase folders that only the sdd CLI writes, `.sdd/SDD.md` and `.sdd/registry.json`, with the message `CHG-<NNN>: <gate> approved by <approver>`, and name each file that it removes and each uncommitted file of the change folder that it leaves out, files that git ignores apart.
- **Rationale:** `A-06`: the commit takes the whole change folder and swept drafts twice. Left out are the folders of phases that are not approved and every file beside the phase folders that is no record. A file inside the folder of an approved phase is always taken: the approval covers it (C010-DEC-003), so a checkout without it would read as stale. A file that a revision removed leaves the commit for the same reason, as today, when `git add` takes the whole folder. P-01 sees its name before he approves, at a first approval in the list of all files, later among the changed ones (C010-REQ-208), so a draft there does not pass unseen. With the review files of C010-REQ-101 a critic has no cause to leave a draft there. In a repository without a commit the gate commit is the first one, as today. What stops the commit before anything is recorded: C010-REQ-411. A file that changes between the approval and the commit stops the commit after the approval, so that it holds what was approved (C010-NFR-202; C010-IF-010 §5); the commit verb then makes it (C010-REQ-407). The message stays, because it is read back (E-140). A registered review file that was changed since its registration no longer holds what the critic registered, so the commit leaves it out and names it (C010-IF-010 §5, "Files" and "Left out"). **CHG-018 (D-005).** Its glossary row "Gate commit", written from C001-REQ-816, names the whole change folder; `../../40-domain/glossary-delta.md` redefines the row by the list "Files" of C010-IF-010 §5, where the interface calls this commit the gate commit of the glossary. C018-REQ-107 still walks the whole change folder, the folders that this commit leaves out included: an entry there would reach a later gate commit once its phase is approved.
- **Stories:** C010-US-405
- **Priority:** Must
- **Acceptance:** C010-AC-410.1
- **Evidence:** E-106 — `src/gate/commit.ts:34` › `commitApproval` (adds and commits the whole change folder, `SDD.md` and `registry.json`; layer: grep); E-107 — `src/cli/commands.ts:145` › `gateApprove` (order of checks, approval and commit; layer: grep); `.sdd/_constitution/glossary.md:216` › `Gate commit` (the change folder, `.sdd/SDD.md` and `.sdd/registry.json`, from C001-REQ-816; layer: grep)

### C010-REQ-411 — Gate commit refused before the approval
- **Delta:** MODIFIED C001-REQ-817
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve --commit` passes the check of C018-REQ-107 and then finds that git can make no commit, that a file that the gate commit takes has staged content, that git ignores a file in the folder of a phase that the commit takes, or that the present content of an earlier approved phase differs from its approved hash, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-018` before recording the approval, naming in one message each file, phase or state of git that stops it.
- **Rationale:** an approval without its commit breaks the opt-in of C001-REQ-816, so what can be known before is checked before. Today any staged file refuses, because `git commit` could take it (E-105). The new commit is built apart from the index and cannot take staged work of others (C010-IF-010 §4), so the implementer's staged code no longer keeps P-01 from his gate. "Git can make no commit" holds as in C010-REQ-407, a detached HEAD included, where no branch could take the commit. An ignored file is part of the hash, which works without git, but the project keeps it out of git: the commit would break one or the other, so it waits until the file is gone or no longer ignored; no approval given before changes by this. Of the four causes above only the changed phase keeps the gate question back; the other three are the causes that stop only the gate commit (`../../40-domain/glossary-delta.md`), with which P-01 can approve without the commit (C010-REQ-207). **CHG-018 (D-004).** The check of C018-REQ-107 comes first and ends the call alone: it runs before the first git call, stops at the first entry that it finds or at a folder that it cannot read, and its message names that one entry with its own reason, row 19 or 20 of the refusal texts of CHG-018, and no cause of this requirement (C018-IF-003, "`sdd gate approve --commit`"; C010-IF-010 §5, "Order and message", step 1). Three of the four causes above need git, and a call that this check refuses has started no git (C018-INV-03; C018-TS-130), so they are looked for only once the check passes; then every one that holds is named in one message, staged content and ignored files only where git can make a commit (C010-IF-010 §5, step 2). Both refusals are `ERR-CLI-018` with exit code 2; the reasons of the four causes stand in the table of C010-IF-010 §5. The entry of C018-REQ-107, and a folder that its check cannot read, keep the gate question back wherever they stand in the change folder, as the changed phase does, and are no cause that stops only the gate commit: P-01 moves the entry out of the change folder, or makes the folder readable, before he is asked, and neither the conductor nor the fix of the refusal offers an approval without `--commit` as the way past it. In the folder of a phase that the gate approves, an approval before would cover the files of the entry, which moving them out would then change. Elsewhere in the change folder (at its root, among the review files or in the folder of another phase) no approval of this gate covers the entry, and the rule holds all the same: the check reads the whole change folder at every gate commit of the change (C010-REQ-410), so the entry stops each of them until it is gone, only P-01 can move it (C018-REQ-106), and one move before the question keeps the approval and its commit together. The other three causes lie in git, may come from the work of another session or from a rule of the project, and cannot always be ended at once, so P-01 keeps the approval without the commit for them. `gate show` names the entry among the causes (C010-IF-006 §3; C010-REQ-207, C010-REQ-208).
- **Stories:** C010-US-405
- **Priority:** Must
- **Acceptance:** C010-AC-411.1
- **Evidence:** `.sdd/_living/CAP-gates.md:395` › `C001-REQ-817` (refuses outside a git repository and while other changes are staged; layer: grep); E-105 — `src/gate/commit.ts:25` › `commitPreconditions` (nothing staged at all; layer: grep); `.sdd/_living/CAP-packaging-safety.md:2221` › `C018-REQ-107` (an entry `.git`, or a file or link `HEAD`, in the change folder refuses first, before any write; layer: grep)
