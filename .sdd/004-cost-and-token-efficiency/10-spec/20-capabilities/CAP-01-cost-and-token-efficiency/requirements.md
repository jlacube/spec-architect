---
id: "C004-CAP-01"
artifact: spec/requirements
change: "CHG-004"
phase: 10-spec
status: draft
capability: "cost-and-token-efficiency"
---
# C004-CAP-01 — Requirements

Terms: `../../40-domain/glossary-delta.md`; entities: `../../40-domain/domain-model.md`. All requirements are `ADDED`
(new living file `CAP-cost-and-token-efficiency.md`).

### C004-REQ-101 — Usage reading setting in the constitution template
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE constitution template SHALL contain a `## Usage` section whose Setting | Value table gives the row `Read session usage` the value `no`, with a comment that names what the sdd CLI reads and writes when the value is `yes`.
- **Rationale:** Q-usage-01; DEC-003. Same form as the Version control section (E-115). The sdd CLI reads the first level-2 heading that starts with `Usage` (C004-IF-003 §1). The comment names token totals by type, working time, role, phase, kind and `sdd` call counts (critic re-review point 3).
- **Stories:** C004-US-101
- **Priority:** Must
- **Acceptance:** C004-AC-101.1

### C004-REQ-102 — No transcript read without the setting
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the constitution of the workspace does not set usage reading to `yes`, THE sdd CLI SHALL NOT open any session transcript.
- **Rationale:** Q-usage-01 (opt-in per workspace). No rule binds what the CLI reads outside the repository today (E-113).
- **Stories:** C004-US-101
- **Priority:** Must
- **Acceptance:** C004-AC-102.1

### C004-REQ-103 — README on usage reading
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL state what usage reading reads and writes, that it reads local files only and sends nothing off the machine, and that it stays off until the constitution sets it to `yes`.
- **Rationale:** ideation §9 (reading transcripts surprises an adopter: "stated in the README"); C004-CON-02.
- **Stories:** C004-US-101
- **Priority:** Must
- **Acceptance:** C004-AC-103.1

### C004-REQ-104 — Usage entry at each gate event
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHERE usage reading is on, WHEN the sdd CLI records a gate event, THE sdd CLI SHALL append one usage entry for that event to the usage record.
- **Rationale:** Q-record-01; DEC-003. The entry of a Revise records the time that opens a window, and closes the open window of its phase first, if any; the entry of an approval or a Stop closes the open window of its phase, if any (glossary delta, Phase window). The switch is such a Revise: it closes the correction window and opens a `revision` window (C004-REQ-302, C004-REQ-310). Appended only (C004-INV-02).
- **Stories:** C004-US-102
- **Priority:** Must
- **Acceptance:** C004-AC-104.1

### C004-REQ-105 — Content of a usage entry
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL give each usage entry that closes a phase window the total, input, cache creation, cache reads and output tokens, the working time and the count of specialists' `sdd` calls of the requests that the assignment rule gives to that window, with the token figures and the call count also split by role.
- **Rationale:** DEC-005 items 1 and 2; DEC-003 ("totals by token type, role and phase"); output shown beside the total (critic re-review point 2); the count serves C004-NFR-103. Working time is not split by role (C004-IF-003 §6). Totals only (C004-INV-01, C004-NFR-201). Method of the measuring script (E-109, E-110).
- **Stories:** C004-US-102
- **Priority:** Must
- **Acceptance:** C004-AC-105.1

### C004-REQ-106 — Unreadable transcripts
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF a session transcript, or a line of it, cannot be read, THEN THE sdd CLI SHALL record in the usage entry the number of files and lines that it could not read.
- **Rationale:** the transcript format is not documented (C004-AS-04); a total with a known gap is shown as such.
- **Stories:** C004-US-102
- **Priority:** Should
- **Acceptance:** C004-AC-106.1

### C004-REQ-107 — A turn belongs to the change its prompt names
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL assign each turn of a main session to the change that its prompt names, a phase command without a change number naming the change that the command takes without one at the prompt's time, where a phase window of that change is open at the prompt's time or the turn itself opens one, by its prompt or by its own revise call, otherwise to the change of the previous turn of the same session, and from a revise call of the turn on to the change of that call.
- **Rationale:** OQ-8; critic CR-7, CR-13, CR-15, CR-16. A prompt names a change by its number or full ID (C004-IF-003 §4 item 1); a prompt that names more than one change names none. A phase command typed without a number (`/architect:ideate`, `/architect:specify`, `/architect:plan`, `/architect:revise`) names the change that the command itself takes without one (`plugins/architect/commands/ideate.md:10-11`, `specify.md:10-11`, `plan.md:10-11`, `revise.md:10`): the single active change in that command's phase at the prompt's time, or for `/architect:revise` the single active change, read from the Gate logs, the gate commits and the time each change was created, so that a change created after the prompt never qualifies; none when zero or several qualify, as when the command asks P-01 (C004-IF-003 §4 items 2 and 3; critic CR-16; C004-TS-166). A `/architect:new` prompt is no phase command and names a change only by number, so its turn keeps the previous turn's change and its requests (size estimate, profile, change folder) count there or as unassigned (C004-IF-003 §4 item 4; critic CR-15; C004-TS-163). No naming rule depends on a later prompt, so an entry written between the `/architect:new` and `/architect:ideate` prompts counts each request as a later entry does (C004-INV-05; C004-TS-165). A session that holds several changes splits at the prompts that name them (ideation critique CR-8). A change named in passing that has no open window, such as a seeded change or an archived change named by a living ID, keeps the turn with the previous turn's change (critic CR-7, CR-12). The window of `00-ideation` opens at the first `/architect:ideate` prompt that names the change (glossary delta, Phase window); the baseline script also opened it at `/architect:new` (E-111). The turn opens a window by its own `/architect:ideate` prompt or by its own revise call (glossary delta: a main-session shell call of `sdd change revise`, or `sdd gate record … --decision revise`), C004-IF-003 §5.3; a window that another session opens during the turn does not count (C004-TS-162). From its own revise call on, a turn counts for the change of that call whatever its prompt names (critic CR-16). So the turn in which P-01 orders a correction after the last G3 approval, with or without the change number, takes the change through its revise call, and the author's dispatch and the next turn ("Approve") count in the correction window; the turn's requests before the revise fall in no window and are unassigned (C004-REQ-110; C004-TS-161, C004-TS-167). Alternative considered for CR-15: keep the `/architect:new` turn with the change of the next `/architect:ideate` prompt and let a request counted by an earlier entry count in no later entry (rejected: every entry would recompute the earlier entries from the transcripts up to their times, to keep the few requests of one turn). Alternative considered for CR-16: require the change number in every phase command (rejected: the commands document the form without it, `plugins/architect/commands/ideate.md:3`, and a phase typed without it would go unmeasured or count for another change). Alternatives considered for CR-7: open the ideation window at the first prompt that names the change (rejected: a passing mention opens it and pulls in later turns) or at the change's creation (rejected: changes are seeded long before their ideation, `.sdd/003-opencode-release/change.md`); give a turn whose prompt names a change without an open window to that change (rejected: it and the following turns that name no change would be unassigned although they continue the previous work). Alternative considered for CR-13: any opening of a window of the named change before the turn's last record (rejected: an ideation opened in another session during the turn moves a turn that names the change in passing, and the end of a turn is unclear when a dispatch runs past the next prompt).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-107.1

### C004-REQ-108 — A dispatch belongs to its turn
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL assign every request of a dispatch to the turn in which the conductor started the dispatch.
- **Rationale:** OQ-8; as the baseline (E-111). A dispatch that ends after the turn still counts there.
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-108.1

### C004-REQ-109 — A request belongs to the phase window of its time
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL assign each request of a change to the phase window of that change in which the request's time falls, taking for every request of a dispatch the time of the dispatch's first record.
- **Rationale:** OQ-8. The window gives the revision kind (glossary delta), so first passes, corrections and revisions stay apart (OA-003). Time between windows is waiting for P-01 or unassigned work, never a phase. A window suspended by the Revise of an earlier phase holds no time while suspended (critic CR-1), so the time of a request falls in at most one window of its change (C004-INV-05).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-109.1

### C004-REQ-110 — Requests that fit no window are shown apart
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the assignment rule gives a request no change, or no phase window of its change, THEN THE sdd CLI SHALL count the request in the unassigned totals of the usage entry and in no phase window.
- **Rationale:** OQ-8 ("requests that fit none are shown apart"); ideation §9 (wrong assignment). C004-INV-05. Requests of a turn kept with the previous turn's change (C004-REQ-107) fit a window of that change or count here, so a passing mention never moves them to another change (critic CR-7).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-110.1

### C004-REQ-111 — Baseline entries by the same rule
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the usage verb runs for a change whose phases were approved before its usage entries existed, THE sdd CLI SHALL append the change's baseline entries, computed by the assignment rule with the commit times of its gate commits and the times of its Revise and Stop events found in the session transcripts as gate event times, only where the usage record holds no entry of the change, its gate commits exist, every row of its Gate log gets a time in the order of the Gate log and the transcripts hold at least one request of it, and otherwise append none and print the entries that the record holds of the change or a warning that names the change and what is missing.
- **Rationale:** OQ-8 ("the baseline follows the same rule"). One outcome, the guarded append, with its scenarios in C004-AC-111.1: the append (C004-TS-126), Revise events (C004-TS-127, C004-TS-153), the second run (C004-TS-151), missing transcripts (C004-TS-155), missing gate commits (C004-TS-159) and a Gate log row without a time (C004-TS-164) (critic CR-11, CR-14). A Revise or Stop row without a time, or times that break the order of the Gate log, leave the windows of the change unknown, so the whole change gets no entries and a later run can try again (C004-IF-003 §9, all or nothing). Revise events are prompts that run `/architect:revise` and main-session shell calls of `sdd gate record … --decision revise` or `sdd change revise`, each naming the change, checked against the order of its Gate log (critic CR-3; C004-IF-003 §9). Q-baseline-01 (refuse a second run): no change counts twice and the record stays append-only (C004-INV-02); a gap found later cannot be filled. A change whose transcripts are gone gets no entries, so it counts in no range and in no profile baseline (critic CR-4; C004-AS-05). Gate commits have the message form of C001-REQ-816; this repository commits at approval (E-115). Any change may get baseline entries, and they count in ranges (C004-REQ-112); only the baseline changes of C004-NFR-101 make up the profile baselines (critic CR-3). For CHG-005 to CHG-007 the entries are extracted once, early in the implementation, and committed with the usage record (Q-stats-01; `../../10-context/scope.md` §1), so no later estimate or target check needs their transcripts. The recomputed figures may differ from `docs/chg004-usage/baseline.md`; the targets use the recomputed ones. No time limit is set for the usage verb: C004-NFR-104 bounds eval spend and C001-NFR-101 to C001-NFR-103 bound lint and hook times only, and the verb runs once per change to compute its baseline entries, a second run appending nothing (C004-TS-151) (critic CR-12).
- **Stories:** C004-US-103
- **Priority:** Must
- **Acceptance:** C004-AC-111.1

### C004-REQ-112 — Range of a phase
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the estimate verb runs for a phase of a change, THE sdd CLI SHALL print, from the usage entries of the other changes of the same profile for that phase and revision kind, the lowest and the highest total, cache reads, output and working time, with the number of changes behind them.
- **Rationale:** DEC-003; OA-003 (range, count, kinds apart); DEC-005 item 2. A change with two windows of one phase and kind counts their sum. The entries are read from the usage record only, never from transcripts (Q-stats-01); baseline entries of every change count, the baseline changes of C004-NFR-101 and any other (critic CR-3).
- **Stories:** C004-US-104
- **Priority:** Must
- **Acceptance:** C004-AC-112.1

### C004-REQ-113 — Few or no recorded changes
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF fewer than three changes stand behind a range, THEN THE sdd CLI SHALL print with it the label `few data` for one or two changes and `no recorded change` for none.
- **Rationale:** OA-003 ("with fewer than 3 it says few data"); R-001 F (a range is trusted when its basis is known).
- **Stories:** C004-US-104
- **Priority:** Must
- **Acceptance:** C004-AC-113.1

### C004-REQ-114 — The conductor states the range
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the conductor starts a phase or a revision of a phase, THE conductor SHALL run the estimate verb for it before it dispatches the first specialist, so that the range it prints is shown to P-01 in the session.
- **Rationale:** DEC-003; G-4. Beside the visible phase plan (C001-REQ-219, unchanged). The printed output is the stated range: in four eval sessions over three rule wordings the conductor ran the estimate and dispatched with no message in between (Q-rangeshown-01, `../../questions-log.md` round 8; D-006).
- **Stories:** C004-US-104
- **Priority:** Must
- **Acceptance:** C004-AC-114.1

### C004-REQ-115 — Range on other hosts
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE the conductor runs on OpenCode or Copilot VS Code, THE conductor SHALL mark the range that it states as measured on Claude Code.
- **Rationale:** DEC-003 consequences: only Claude Code transcripts are read.
- **Stories:** C004-US-104
- **Priority:** Should
- **Acceptance:** C004-AC-115.1

### C004-REQ-116 — Notice when the top is passed
- **Delta:** ADDED
- **Pattern:** state-driven
- **Statement:** WHILE usage reading is on and a phase window is open, THE conductor SHALL run the estimate verb for that phase at the end of each phase step, so that its output, shown to P-01 in the session, tells P-01 when the measured total of the window is above the top of the range.
- **Rationale:** DEC-003; G-4. The words `above the top of the range` in the estimate output are the notice (C004-IF-001, Output); they recur at each later step while the total stays above the top, in command output, not in a conductor message (Q-notice-01, `../../questions-log.md` round 9; same class as D-005 and D-006). Without usage reading the output holds no measured total, so no notice.
- **Stories:** C004-US-104
- **Priority:** Should
- **Acceptance:** C004-AC-116.1

### C004-REQ-117 — Target check at G3
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHERE usage reading is on and the usage record holds entries of at least one baseline change of the change's profile, WHEN `sdd gate show` runs for the phase `20-plan`, THE sdd CLI SHALL show the change's total, working time and specialists' `sdd` calls from its first phase window to that gate, each against its threshold in C004-NFR-101, C004-NFR-102 and C004-NFR-103.
- **Rationale:** Q-record-01; Q-targetnum-01. The last G3 approval before the archive gives the measured value. The profile baseline takes the baseline changes of C004-NFR-101 only, so a further change with baseline entries leaves the threshold unchanged (critic CR-3); its figures come from the usage record only (Q-stats-01).
- **Stories:** C004-US-105
- **Priority:** Must
- **Acceptance:** C004-AC-117.1

### C004-REQ-118 — Quality count at G3
- **Delta:** ADDED
- **Pattern:** complex
- **Statement:** WHERE the usage record holds entries of at least one baseline change of the change's profile, WHEN `sdd gate show` runs for the phase `20-plan`, THE sdd CLI SHALL show the change's post-gate error count beside the pass line of C004-NFR-301.
- **Rationale:** Q-record-01; Q-quality-01. The count comes from `change.md` (E-128 to E-130); the pass line takes the baseline changes of C004-NFR-101 that have entries, and no other change (critic CR-3). Shown at G3, the count is the count so far; the result of C004-NFR-301 is taken at the archive (critic CR-10).
- **Stories:** C004-US-105
- **Priority:** Must
- **Acceptance:** C004-AC-118.1

### C004-REQ-119 — Sourced statement in the README
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL state how the tokens of planning a change with Architect compare with those of a plain session, citing published sources and their limits.
- **Rationale:** DEC-005 item 3; Q-compare-01; sources in R-001.
- **Stories:** C004-US-106
- **Priority:** Must
- **Acceptance:** C004-AC-119.1

### C004-REQ-120 — Measured pair in the README
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE README SHALL report the measured pair with both totals, both working times and the differences between the two results, as one example and not as a general ratio.
- **Rationale:** DEC-005 item 3; ideation §9 (misread as a general ratio). Measured with the Architect version that the next release ships (critic re-review point 6); the toy chain of DEC-005 has no token figures and is not used. Change, rule and spend: OQ-10.
- **Stories:** C004-US-106
- **Priority:** Must
- **Acceptance:** C004-AC-120.1

### C004-REQ-121 — The range names the comparison
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the estimate verb prints a range or `no recorded change`, THE sdd CLI SHALL name in the same output the README section that compares Architect with a plain session.
- **Rationale:** G-8 ("the estimate text and the README"); link, not a copy of the figures. In the CLI output, since that output is the stated range (C004-REQ-114; Q-rangeshown-01; D-006).
- **Stories:** C004-US-106
- **Priority:** Should
- **Acceptance:** C004-AC-121.1

### C004-REQ-122 — Release notes of three changes
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE next release notes SHALL contain the release notes of CHG-004, CHG-006 and CHG-007.
- **Rationale:** Q-release-01; DEC-004 item 4; texts of CHG-006 and CHG-007: ideation §11 (OQ-1, OQ-2). Version and evidence: OQ-5.
- **Stories:** C004-US-107
- **Priority:** Must
- **Acceptance:** C004-AC-122.1
