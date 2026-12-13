---
artifact: critic-report
change: CHG-019
phase: 00-ideation
reviewed_ids: [C019-DEC-001, C019-DEC-002, C019-DEC-003, C019-DEC-004, C019-DEC-005]
---
# Critic report — CHG-019 00-ideation

Paths without a folder are in `.sdd/019-lessons-learned-at-archive/00-ideation/`.

**Re-review of ideation 0.2.0 (2026-12-13).** Scope: CR-1 to CR-9 checked against ideation 0.2.0 (the changed parts: §1, §3, §4.1 G-1 to G-8,
§4.2 items 1, 2 and 7, §5, §7, §8, §9, §11), round 5 of `questions-log.md`, C019-DEC-005 and the changed C019-DEC-003. C019-DEC-001, C019-DEC-002
and C019-DEC-004 were re-read because the findings and the changed goals link to them. For the new G-3 and G-4, CHG-004's
`10-spec/50-interfaces/usage-reading.md` §1 and §5 and its glossary entry "Phase window" were read. `sdd lint 019 --phase 00-ideation` reports
0 errors, 0 warnings, 0 infos. Round 5: the "Words (verbatim)" cell of C019-DEC-005 matches the answers at `questions-log.md:129` and `:140`
character for character. DEC-005 lists the three presented options of each question and the two rejected candidates of Q-overlap-01. Q-consent-01
considered 3 candidates, fewer than the 4 or 5 of the options-analysis method. It presents at least two options and P-01 chose the recommendation,
so this is noted here and is not a finding. Result: six findings resolved (CR-1, CR-5 to CR-9). Three are resolved in part and stay open as minor
(CR-2, CR-3, CR-4: DEC text left over from 0.1.0, and standard error). Three findings are new (CR-10 major, CR-11 and CR-12 minor).

**First review (ideation 0.1.0).** Read: `ideation.md`, `questions-log.md`, DEC-001 to DEC-004, OA-001 to OA-003,
`research/R-001-lessons-and-transcripts.md`, `evidence/baseline-survey.md`; for the dependencies, CHG-004's `10-spec/50-interfaces/usage-reading.md`
(§1 to §3, §5) and `10-spec/60-architecture/constraints.md:17`, the seeds of CHG-011 and CHG-015, and `.sdd/SDD.md`. DEC fidelity: the "Words
(verbatim)" cells of DEC-001 to DEC-004 match the answers of `questions-log.md` character for character. OA-001 and OA-002 still mention "short
quotes" in their problem statements because they were written before round 4. DEC-001 records the narrowing, so this is not a finding.

## Summary
Open findings:

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 5 |

Resolved: CR-1 (the blocker), CR-5, CR-6, CR-7, CR-8, CR-9. Open: CR-10 (major); CR-2, CR-3, CR-4 (re-graded from major to minor), CR-11, CR-12
(minor).

## Findings
### CR-1 — The ideation gives CHG-019 the lessons file that CHG-011's record keeps by P-01's choice
- **Severity:** blocker
- **Refs:** C019-DEC-002
- **Evidence:** "**Overlap to settle in the spec:** CHG-011's and CHG-015's seeds name "the lessons file" (E-nn of the survey); CHG-019 owns it once approved." — `ideation.md:90` (0.1.0); "**Handed over to CHG-015 (2026-12-10, P-01's choice):** the state file of direction 13. Session rotation and the lessons file of that direction stay here." — `.sdd/011-implementation-phase-and-coordination/change.md:35`; "They can be one file with two writers or two files; the question is not yet asked." — `evidence/baseline-survey.md:301`; "| Which CHG-011 and CHG-015 seed items move to CHG-019 | conductor, with P-01 | deferred | 10-spec |" — `ideation.md:142` (0.1.0); "**Neighbours:** CHG-011 (session rotation, lessons file)" — `.sdd/015-compaction-and-session-state/change.md:40`
- **Why it matters:** §5 stated an answer as fact ("CHG-019 owns it") while §11 deferred the same question, and that answer reversed what CHG-011's seed records as the result of P-01's 2026-12-10 choice. The survey asked for this question to be put to P-01, and it was not. Which change owns the file decides what CHG-019 builds: a register that only the archive step fills, or a file that CHG-011 also writes during the session. This is a scope question answered by assumption, so the return-contract rule makes it blocking, not deferred. CHG-015's seed holds no lessons file of its own.
- **Suggested fix:** Ask P-01 (Q-overlap-01), or reword §5 to keep P-01's split, and drop CHG-015 from the overlap line and the open question.
- **Status:** resolved — P-01 answered Q-overlap-01 "Two files (Recommended)" (`questions-log.md:129`), recorded in C019-DEC-005. §5 now reads "CHG-011 keeps its session-rotation lessons file (E-37, Q-overlap-01); the spec states how the register and that file link. CHG-015 only names CHG-011's file as a neighbour." (`ideation.md:108-109`). Non-goal 7 leaves CHG-011's file unchanged (`ideation.md:95`). The link between the two files is a deferred §11 row owned by sdd-architect (`ideation.md:161`).

### CR-2 — Which step writes the register, and when, is not named; G-1's "read-only" step cannot record P-01's decisions, and the on-demand run would write `_living/` before archive
- **Severity:** minor (major in the 0.1.0 review; re-graded at the 0.2.0 re-review because only the DEC text under Status remains)
- **Refs:** C019-DEC-002
- **Evidence:** "the collector runs as a read-only step of `/architect:archive`, between the dry-run preview and the" — `ideation.md:57` (0.1.0); "It runs at each archive and on demand. Its output is a living lessons file in `.sdd/_living/`" — `decisions/DEC-002-collector-trigger-output.md:18`; "4. Current system truth lives in `_living/` (empty until a change is archived); per-change deltas live in change folders." — `.sdd/SDD.md:16`; "\"only `sdd archive` writes `_living/`\" is a convention in `SDD.md`" — `evidence/baseline-survey.md:217`
- **Why it matters:** P-01's seed decisions exist only after the seed round, so a later step must write the register, and no goal named it. Run on demand for an active change, DEC-002 writes `_living/` before the change is archived, against `SDD.md:16`.
- **Suggested fix:** Name the step that writes the register and how P-01's seed answers reach it; add the `_living/` writer rule to the living texts that change.
- **Status:** open — resolved in part. G-1 now says the on-demand run writes no file under `_living/`, and that `sdd archive` writes the lessons and P-01's seed answers after the confirm round (`ideation.md:61-64`). §8 says "Written by `sdd archive` only." (`ideation.md:137`). §5 adds "the rule that only the archive writes `_living/` (it now writes the register too)" (`ideation.md:102-103`). A declined archive writes nothing because the writer is `sdd archive` itself, and §5 cites E-06 for an idempotent re-run. Missing: C019-DEC-002 still decides "It runs at each archive and on demand. Its output is a living lessons file in `.sdd/_living/`" (`decisions/DEC-002-collector-trigger-output.md:18`). That makes the collector, at both triggers, the writer that G-1 and §8 rule out. Fix: reword DEC-002's decision so that the collector prints its lessons and seeds, and `sdd archive` writes the register after the confirm round. How P-01's seed answers reach `sdd archive` is an interface for the spec, not a finding.

### CR-3 — The word list has no tool names and no codes for uncatalogued failures, and the privacy check does not cover the output a model reads
- **Severity:** minor (major in the 0.1.0 review; re-graded at the 0.2.0 re-review because only the two items under Status remain)
- **Refs:** C019-DEC-003, C019-DEC-001, C004-CON-09
- **Evidence:** "words that are on a fixed word list (the CLI's commands and options, the guard and error code catalogues), and the code; no free text." — `decisions/DEC-003-transcript-extract.md:19`; "refusal codes, tool and command names from the fixed word list, counts" — `questions-log.md:110`; "reduces each failed call to a closed-vocabulary fact: tool name, error class, the guard rule or `ERR-…` code, and for" — `options/OA-002-transcript-handling.md:43`
- **Why it matters:** P-01's chosen privacy option puts tool names on the fixed list, but DEC-003's list had none. MCP tool names carry the names of the user's servers. Failures that have no catalogue code had no code. The check did not cover the output that reaches a model context.
- **Suggested fix:** List the parts of the word list in DEC-003 and G-3, with one fixed token for other MCP names and a closed set for failures that have no code. Make the G-3 check scan the written files, stdout and stderr.
- **Status:** open — resolved in part. G-3 now gives the tool name only for a built-in tool or one of the plugin's own MCP tools, else `mcp-other`. It keeps the CLI's commands and options, and the catalogue code, else `uncoded` (`ideation.md:70-73`). Standard output is now covered as the channel to the conductor's model context. Missing: (a) standard error is not named: "Nothing else is written to any file or to standard output, which reaches the conductor's model context." (`ideation.md:73`). The conductor's Bash call also reads standard error, so a parse error that echoes a transcript line would leak there. Non-goal 2 ("or in its output", `ideation.md:90`) covers this in general, but G-3 and its check, which the spec turns into scenarios, name standard output only. (b) C019-DEC-003's decision still defines the word list without tool names, `mcp-other` or `uncoded` (`decisions/DEC-003-transcript-extract.md:19`). Fix (b) in DEC-003. Fix (a) together with CR-11.

### CR-4 — The CHG-004 dependency leaves out the consent, the C004-IF-003 changes and how the spec cites C004 IDs before CHG-004 is archived
- **Severity:** minor (major in the 0.1.0 review; re-graded at the 0.2.0 re-review because only the DEC-001 sentence under Status remains)
- **Refs:** C019-DEC-003, C004-IF-003, C004-ADR-002, C004-NFR-201, C004-M-09
- **Evidence:** "CHG-004's reader and its opt-in." — `decisions/DEC-003-transcript-extract.md:20` (0.1.0); "Depends on CHG-004's reader and its opt-in setting, and on CHG-004 shipping first (CHG-004 is paused at C004-T-020)." — `decisions/DEC-001-sources-privacy-reach.md:33`; "The setting is read first by every command that may read transcripts (`usage`, `estimate`, `gate show` and the gate" — `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:32`
- **Why it matters:** A "yes" in `Read session usage` agrees to usage numbers only. Reusing it for failure extracts widens that agreement without P-01's answer. The C004-IF-003 changes were not listed, and the way the spec cites unarchived C004 IDs was not stated.
- **Suggested fix:** Ask or defer the consent question; remove "and its opt-in" from DEC-003 and DEC-001; list C004-IF-003 §1, §3 and the template; state how C004 IDs are cited; write C004-M-09 for "0.2.0".
- **Status:** open — resolved in part. P-01 decided the consent (Q-consent-01 "Own opt-in row (Recommended)", `questions-log.md:140`; C019-DEC-005). DEC-003 now says "Its consent is a separate opt-in row (C019-DEC-005), not CHG-004's." (`decisions/DEC-003-transcript-extract.md:20`). §5 lists C004-IF-003 §1 and §3 and the constitution template, with "cited as approved CHG-004 IDs while CHG-004 is open and as living IDs after its archive" (`ideation.md:103-104`). "0.2.0" is now C004-M-09 (`ideation.md:111`). §11 holds the consent-text row (`ideation.md:162`). Missing: C019-DEC-001 still says "Depends on CHG-004's reader and its opt-in setting" (`decisions/DEC-001-sources-privacy-reach.md:33`), which C019-DEC-005 reverses. Fix: "Depends on CHG-004's reader code (transcript reading has its own opt-in row, C019-DEC-005)".

### CR-5 — No rule assigns a failed call to a change, so "the number of changes" can count one failure twice
- **Severity:** major
- **Refs:** C019-DEC-004, C004-REQ-110
- **Evidence:** "lessons are grouped by signature, ranked by the number of changes they occur in" — `ideation.md:65` (0.1.0); "a request with no change, or whose change has no open window at that time, is counted in the unassigned" — `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:179`
- **Why it matters:** A transcript belongs to a session, not a change. Without a rule, one failure could count in every change active at its time and meet DEC-004's two-change threshold alone.
- **Suggested fix:** Use C004-IF-003 §5's turn-to-change rule. A call counts in at most one change, and unassigned calls never count toward the threshold. Add a fixture and a risk.
- **Status:** resolved — G-4 adds an attribution rule under which unassigned calls never count toward a threshold. It has a fixture check (`ideation.md:75-77`), and §9 has the risk (`ideation.md:147`). One failure can no longer count in two changes. The rule as worded departs from C004-IF-003 §5 and leaves implementation-time calls unassigned: new finding CR-10.

### CR-6 — G-2 names sources that have no signature kind (questions logs, Gate log) or no data (estimates against actual time)
- **Severity:** major
- **Refs:** C019-DEC-001, C019-DEC-004
- **Evidence:** "command and option, estimate size class with its overrun band." — `ideation.md:116` (0.1.0); "files hold no start time, so the actual duration of a task is not in the records" — `evidence/baseline-survey.md:128`
- **Why it matters:** An overrun band needed data the records lack, and non-goal 6 forbids adding it. Questions logs and Gate log rows had no signature kind, so the G-2 check could not name their expected lessons.
- **Suggested fix:** Name each source's signature kind and the data that exists for it; give one fixture per source.
- **Status:** resolved — G-2 gives each source a signature kind: critic rubric item and severity, the kind of ID a defect references, a Gate log Revise or Stop decision, a questions log with more than five rounds (the fatigue guard, C001-REQ-220), and the time between a task's status commits against the plan's own hours, "otherwise not judged" (`ideation.md:65-69`). The check covers a plan without hours. Status commits (E-18) and plan hours (E-16) exist, so non-goal 6 holds. Stop as a recorded source is CR-12.

### CR-7 — Survey references left as the placeholder "E-nn"
- **Severity:** minor
- **Refs:** C019-DEC-002
- **Evidence:** "the command lists and corpus cases a new subcommand needs (E-nn of the survey)" — `ideation.md:84` (0.1.0)
- **Why it matters:** The scope boundary cited the baseline without an entry.
- **Suggested fix:** Write the entry numbers.
- **Status:** resolved — `ideation.md:101` cites E-40 and E-41, and `ideation.md:108` cites E-37. "E-nn" now appears only where the term is defined (`ideation.md:29`).

### CR-8 — The host-neutral record in P-01's Q-scope-01 answer is in no goal or design line
- **Severity:** minor
- **Refs:** C019-DEC-001
- **Evidence:** "\"1\" → Claude Code only, with a host-neutral record." — `questions-log.md:69`
- **Why it matters:** The later change that P-01 asked to log assumes this record.
- **Suggested fix:** Add it to G-3 or §8.
- **Status:** resolved — G-8 makes the extract a host-neutral record and adds a schema check (`ideation.md:85-86`).

### CR-9 — The profile confirmation has no entry in the questions log
- **Severity:** minor
- **Refs:** C019-DEC-001
- **Evidence:** "| new-change round | Profile and kind | full (Recommended), brownfield (Recommended) |" — `ideation.md:42` (0.1.0)
- **Why it matters:** §3 said the log holds the full entries, but the profile answer had no recorded source.
- **Suggested fix:** Log it, or point §3's row to where it is recorded.
- **Status:** resolved — §3's row now says the answer came from the new-change round of 2026-12-12 and why the log does not hold it (`ideation.md:44`). P-01's answer is recorded with its source, which meets I10.

### CR-10 — G-4 cites C004-IF-003 §5 but states a different rule, and a call during implementation falls in no window
- **Severity:** major
- **Refs:** C004-IF-003, C004-REQ-110, C019-DEC-004
- **Evidence:** "a transcript lesson belongs to the change whose phase window covers its time, by the rule of C004-IF-003 §5 and" — `ideation.md:75`; "C004-REQ-110; a time covered by no window, or by the windows of two changes, is counted as unassigned and never counts toward a threshold. Check:" — `ideation.md:76`; "3. **Turn and change:** each turn of a main session belongs to the change that its prompt names (§4) when a window of that" — `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:153`; "5. **Window:** a request belongs to the active window, at the request's time, of the change that its turn has at that time" — `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:177`; "closed by the next approval of the phase, a Stop, or a Revise of the phase" — `.sdd/004-cost-and-token-efficiency/10-spec/40-domain/glossary-delta.md:25`; "| One failure counts twice when two changes are worked at once | medium | medium: a false seed | unassigned when windows overlap (G-4) |" — `ideation.md:147`
- **Why it matters:** C004-IF-003 §5 does not assign by time. A turn takes the change its prompt names, its revise call, or the previous turn's change, and a request then falls in the active window of that change. Two changes with open windows at the same time do not make a request unassigned. G-4 cites that rule and then states another one, so the spec author has two rules for one behaviour. Under G-4's own wording, every failure while two changes have an open window is unassigned. In this repository several changes are in a phase at the same time (CR-5's git log: CHG-018 and CHG-020 within half an hour), so many failures would never count. Under either rule, a change's implementation lies in no phase window: from the G3 approval, which closes the `20-plan` window, to the archive. So a failed call during implementation (task work, test runs, guard refusals of the implementer) is unassigned and can never reach a seed. Without a rule for implementation time, the transcript part of G-3 and G-5 misses the failures of implementation work. The §9 mitigation relies on the same overlap rule.
- **Suggested fix:** Reword G-4: "a transcript lesson belongs to the change that C004-IF-003 §5 item 3 gives its turn (the prompt that names the change, a revise call, the previous turn); a call whose turn has no change is unassigned and never counts toward a threshold". Drop "or by the windows of two changes". Then cover implementation time: either define an implementation span per change, from the G3 approval to the archive, in which a turn that names the change counts for it, or add a deferred §11 row (owner sdd-architect, 10-spec) on how implementation-time calls are attributed. Change the check to "fixtures with two changes in one session, and a failed call during a change's implementation", and update the §9 mitigation.
- **Status:** open

### CR-11 — G-3's check looks for words outside "the list", which G-3 defines as the CLI's commands and options only
- **Severity:** minor
- **Refs:** C019-DEC-003, C019-DEC-001
- **Evidence:** "failed or refused tool call: the tool name if it is a built-in tool or one of the plugin's own MCP tools, else `mcp-other`; the command and option" — `ideation.md:71`; "words on a fixed word list (the CLI's commands and options); the guard or error code from the catalogues, else `uncoded` (C019-DEC-001," — `ideation.md:72`; "transcript scans the files and the output for any word outside the list; the CLI writes no transcript text (C004-CON-09)." — `ideation.md:74`; "one row per signature with its changes, counts, severity, seed status and P-01's" — `ideation.md:136`
- **Why it matters:** Read literally, many correct values are outside "the list": tool names such as `Bash`, codes such as `GUARD-BASH-001`, `mcp-other`, `uncoded`, the register's template text and P-01's words. The check would then fail on correct output. Read loosely, the allowed set is not defined. "A built-in tool" is not a fixed list either: Claude Code's tools change between versions (C019-R-001), so the scan has no reference for tool names. This check is the main evidence for Q-privacy-01's "codes and counts only".
- **Suggested fix:** Define the allowed vocabulary once: the CLI's commands and options, a fixed list of host tool names, the plugin's MCP tool names, catalogue codes, `mcp-other`, `uncoded`, numbers, change IDs and the CLI's own template text. Then word the check with planted canary text: "a sample transcript with a planted prompt, path, file content and unknown MCP server name gives files, standard output and standard error that hold none of it, and every transcript-derived field is in the allowed vocabulary". This also closes CR-3 (a).
- **Status:** open

### CR-12 — A stopped change's lessons, including G-2's Stop source, never reach the register
- **Severity:** minor
- **Refs:** C019-DEC-002, C019-DEC-004
- **Evidence:** "a Gate log Revise or Stop decision (gate, E-17)" — `ideation.md:66`; "At archive, `sdd archive` writes the change's lessons and P-01's answers on" — `ideation.md:62`; "every archived lesson and P-01's answer on it go into the register" — `ideation.md:81`; "three blockers: G3 not approved (`20-plan` phase status), every task not `done` or" — `evidence/baseline-survey.md:39`; "a living lessons file in `.sdd/_living/` records every lesson" — `questions-log.md:41`
- **Why it matters:** A change stopped at a gate has no approved plan, or open tasks, so `sdd archive` refuses it (E-02). G-1 writes only at archive. So the stopped change's lessons, P-01's answers on its seeds, and the Stop decision that G-2 names as a source never reach the register and never count toward recurrence or G-7. The Stop signature can appear only in an on-demand print. P-01's chosen option says the file "records every lesson". The ideation narrows that to archived changes without saying so.
- **Suggested fix:** Either add a §4.2 non-goal saying that a stopped change's lessons are shown on demand only and not recorded, and drop Stop from G-2's recorded sources, with the narrowing shown to P-01 at G1. Or add a deferred §11 row (owner conductor, with P-01; 10-spec): how a stopped change's lessons reach the register (a write at the stop would be a second writer of `_living/`).
- **Status:** open

## Rubric
| Rubric | Item | Result |
|---|---|---|
| ideation readiness | I1 Problem stated and evidenced | pass: §2 cites the 2026-12-12 note through E-39 (about 31 distinct failures, nine gaps) and C019-R-001 on retention |
| ideation readiness | I2 Goals measurable | CR-10, CR-11 (G-1, G-2 and G-5 to G-8 each name a check that can be run) |
| ideation readiness | I3 Non-goals and scope boundary explicit | CR-2, CR-12 (non-goal 7 and §5's overlap line keep P-01's split; CR-1 resolved) |
| ideation readiness | I4 Every material decision has a DEC with ≥ 2 presented options | CR-3, CR-4 (C019-DEC-005 presents three options for each of its two decisions; what remains open is DEC text left over from 0.1.0) |
| ideation readiness | I5 Open questions classified with an owner | pass: round 5 answered both blocking questions; §11 has four deferred rows, each with an owner and a phase |
| ideation readiness | I6 Key risks and assumptions listed | CR-10 (the overlap risk's mitigation rests on G-4's rule; the other six risks and the three assumptions are sound) |
| ideation readiness | I7 Brownfield: baseline survey exists and is cited | pass: survey cited in §2, §4, §5 and §6 with entry numbers (CR-7 resolved) |
| ideation readiness | I8 Sources cited for external claims | pass: C019-R-001 gives URL and retrieval date for every external claim |
| ideation readiness | I9 Q&A answers logged verbatim, including embedded instructions | pass: round 5 answers verbatim in the log and in C019-DEC-005; Q-scope-01's host-neutral record is now G-8 (CR-8 resolved) |
| ideation readiness | I10 Profile confirmed by P-01 | pass: §3 records the answer with its round and date (CR-9 resolved) |

## Verdict
**go**

- No blocker is open. CR-1 is resolved by P-01's answer to Q-overlap-01 (C019-DEC-005), and the consent part of CR-4 by Q-consent-01.
- CR-10 (major) is a text fix the conductor can make without P-01. Fix it before G1, because the spec turns G-4 into acceptance scenarios: name C004-IF-003 §5's turn rule correctly, and give implementation-time calls a rule or a deferred §11 row.
- The five minors are text fixes. CR-2, CR-3 (b) and CR-4 align C019-DEC-002, C019-DEC-003 and C019-DEC-001 with the 0.2.0 text and C019-DEC-005. CR-3 (a) and CR-11 reword G-3's check. CR-12 needs either a non-goal shown to P-01 at G1 or a deferred §11 row with P-01 as co-owner.
- The idea stays viable. The problem is evidenced, the five decisions follow P-01's answers, and the privacy rule "codes and counts only" holds in every changed line.
