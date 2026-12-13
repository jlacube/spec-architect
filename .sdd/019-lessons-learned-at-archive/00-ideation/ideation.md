---
id: "CHG-019"
artifact: ideation
change: "CHG-019"
phase: 00-ideation
status: draft
version: 0.2.0
created: "2026-12-13"
---
# Lessons learned at archive — ideation

## 1. Document control
| Field | Value |
|---|---|
| Change | CHG-019 "Lessons learned at archive" · full · brownfield |
| Version | 0.2.0 |
| Date | 2026-12-13 |
| Status | draft |
| Authors | conductor (with sdd-researcher, sdd-cartographer and sdd-options-analyst) |
| Approver | P-01 (Jerome LACUBE) |

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-13 | conductor | Rounds 1 to 4, research note, survey, three options analyses, four decisions; all sections written |
| 0.2.0 | 2026-12-13 | conductor | Round 5 (Q-overlap-01, Q-consent-01), C019-DEC-005; critic CR-1 to CR-9 addressed; then CR-2 to CR-4 remainders and CR-10 to CR-12 (not re-read by the critic) |

**Words used here.** "A lesson" is one thing that went wrong or cost time during a change, with its source and a stable code. "The collector" is
the `sdd` command of C019-DEC-002. "The register" is CHG-019's living lessons file. "A change seed" is a proposed new change or revision that P-01
approves before it enters the normal gates. "The records" are the `.sdd` files of a change. E-nn are the entries of `evidence/baseline-survey.md`;
CR-n the findings of `critic-report.md`.

## 2. Problem statement
What goes wrong during a change stays where it happened: critic findings in one report, defects in one `change.md`, the time a task took only in
the commit times of its status commits, failed tool calls in a session transcript that Claude Code deletes after 30 days by default (C019-R-001).
Nothing gathers them across changes, so the same mistake can come back. On 2026-12-12 P-01 asked the conductor to review every failed call of one
session by hand; the review found about 31 distinct failures and nine product gaps (E-39). That review took a full conductor turn and depended on
someone asking for it. Affected: P-01, who repeats corrections, and every later change that meets the same gap.

## 3. Q&A decision record
Full entries with options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| new-change round (conversation of 2026-12-12; not in the log, which starts with the ideation) | Profile and kind | full (Recommended), brownfield (Recommended) |
| Q-sources-01 | Sources of the lessons | .sdd records + transcripts (Recommended) |
| Q-trigger-01 | When lessons are collected | At archive + on demand (Recommended) |
| Q-output-01 | Where approved lessons go | Lessons file + change seeds (Recommended) |
| Q-reach-01 | This repository or user-level | This repository only (Recommended) |
| Q-scope-01 | Hosts of the transcript reader | 1 + log that we will need to address the other 2 in a later change |
| Q-collector-01 | Who collects | sdd command (Recommended) |
| Q-transcripts-01 | How transcripts reach the collector | Stable extract (Recommended) |
| Q-ranking-01 | Grouping, ranking, seeds | Recurrence + threshold (Recommended) |
| Q-privacy-01 | What may be kept from transcripts | Codes and counts only (Recommended) |
| Q-overlap-01 | Owner of the lessons file | Two files (Recommended) |
| Q-consent-01 | Consent to transcript reading | Own opt-in row (Recommended) |

## 4. Goals and non-goals
### 4.1 Goals
Each goal names how it is checked; the spec turns these into acceptance scenarios.

1. **G-1 Collect on demand, record at archive:** the collector runs on demand for one change and prints its lessons and proposed seeds, writing no
   file under `_living/` (`.sdd/SDD.md`: only the archive writes there). At archive, `sdd archive` writes the change's lessons and P-01's answers on
   its seeds into the register, after the confirm round of `/architect:archive` (E-05, E-09) (C019-DEC-002). Check: an on-demand run on a fixture
   changes no file; an archive of a fixture writes the register rows.
2. **G-2 Lessons from the records on every host:** each source kind has a signature kind: a critic finding (rubric item and severity, E-12); a
   defect (the kind of ID it references, E-14); a Gate log Revise or Stop decision (gate, E-17); a phase whose questions log has more than five
   rounds (the fatigue guard); a task whose duration between its in-progress and done status commits (E-18) passes the band of its size class, the
   band taken from the plan's own hours where the plan gives them and otherwise not judged (C019-DEC-001, C019-DEC-004). Check: fixtures with known
   records give the expected lessons; a plan without hours gives no duration lesson.
3. **G-3 Lessons from Claude Code transcripts, codes and counts only:** only when P-01 has turned on the separate opt-in row (C019-DEC-005). For each
   failed or refused tool call: the tool name if it is a built-in tool or one of the plugin's own MCP tools, else `mcp-other`; the command and option
   words on a fixed word list (the CLI's commands and options); the guard or error code from the catalogues, else `uncoded` (C019-DEC-001,
   C019-DEC-003). Nothing else is written to any file, to standard output or to standard error, which reach the conductor's model context. The
   allowed vocabulary is defined once: the CLI's command and option words, built-in tool names, the plugin's own MCP tool names, the guard and error
   codes, `mcp-other`, `uncoded`, and the collector's own template text. Check: a test on a sample transcript with planted canary text scans the
   files and both output streams for any word outside that vocabulary; the CLI writes no transcript text (C004-CON-09).
4. **G-4 Attribution to a change:** each failed call is given to one change by a rule the spec defines: first a change named in the call's own
   allowed words (a change number or a full ID), else the change whose window covers its time, where a change's windows are its phase windows from
   start to gate and its implementation window from G3 to archive (taken from the Gate log and the status commits); a time covered by no window, or
   by the windows of two changes, is unassigned and never counts toward a threshold. C004-IF-003 §5 and C004-REQ-110 are its starting point for the
   phase windows, not its definition. Check: fixtures with two overlapping changes and with failures during implementation.
5. **G-5 Recurrence and seeds:** lessons are grouped by signature, ranked by the number of changes they occur in, then by severity; those seen in two
   or more changes, or once as a blocker or defect, are proposed as change seeds in one batched round that P-01 answers seed by seed (C019-DEC-004).
   Check: fixtures across two changes; the conductor text asks one round.
6. **G-6 A living register:** every archived lesson and P-01's answer on it go into the register in `.sdd/_living/`, outside the `CAP-*.md` pattern
   the capability merge reads (E-04), with rows the lint accepts (E-26). Check: lint and archive tests on the file.
7. **G-7 Effectiveness:** a lesson whose seed was built and that occurs again is marked as recurring after its fix (C019-R-001, C019-DEC-004).
   Check: a fixture where a fixed lesson comes back.
8. **G-8 A host-neutral record:** the extract of G-3 is a record with no host-specific field, so the later readers for OpenCode and Copilot (Q-scope-01)
   fill the same record. Check: the record schema names no host-specific field; the reader is the only Claude Code part.

### 4.2 Non-goals
1. No direct edits of skills, guards or the constitution by the collector (C019-DEC-002); the opt-in row is added by P-01's own choice at setup.
2. No transcript text in any file the CLI writes or in its output, and no transcript in a model's context (C019-DEC-001, C019-DEC-003).
3. No agent that words or reviews lessons in this change; a critic review may come later on top (C019-DEC-002).
4. No OpenCode or Copilot transcript reader (Q-scope-01): a later change.
5. No user-level or cross-project lessons store (Q-reach-01).
6. No new estimate or defect fields in the records (CHG-010 and CHG-012 own them); the collector reads what exists.
7. No change to CHG-011's session-rotation lessons file (Q-overlap-01).
8. No register rows for a stopped change: a stopped change is never archived (E-02), so its lessons can be printed on demand but are not recorded;
   shown to P-01 at G1, and a deferred question in section 11.

## 5. Scope boundary
- **In scope:** a new `sdd` subcommand (the collector) with its record readers, including a questions-log reader (none exists, survey §2); a
  failure extract added to CHG-004's transcript reader code (E-30, E-31), behind its own opt-in row and consent text (C019-DEC-005); the register and
  its lint acceptance; the archive's write of the register (E-05, E-06) and the step in `plugins/architect/commands/archive.md` (E-09) with the
  conductor's round for seeds; the command lists and corpus cases a new subcommand needs (E-40, E-41); tests and fixtures; the rebuilt bundle.
- **Living texts and interfaces that change (to be confirmed in the spec):** the archive procedure of `/architect:archive` and the rule that only the
  archive writes `_living/` (it now writes the register too); C004-IF-003 §1 and §3 (the reader gains a failure extract and a second opt-in), cited as
  approved CHG-004 IDs while CHG-004 is open and as living IDs after its archive; the constitution template (the new opt-in row).
- **Out of scope:** section 4.2.
- **Later:** OpenCode and Copilot transcript readers (P-01, Q-scope-01; logged in `.sdd/_notes/2026-12-12-conductor-tool-gaps.md`); a critic review of
  lessons (C019-DEC-002 consequence); richer records (CHG-010, CHG-012).
- **Overlap:** CHG-011 keeps its session-rotation lessons file (E-37, Q-overlap-01); the spec states how the register and that file link. CHG-015
  only names CHG-011's file as a neighbour.
- **Size:** full profile (P-01's choice); survey estimate 28 to 40 requirements and NFRs, 12 to 18 tasks (E-40).
- **Order:** CHG-019's code needs CHG-004's reader (CHG-004 is at 19 of 53 tasks) and comes after release 0.2.0 (C004-M-09); the ideation, spec and
  plan can be written now.
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `research/R-001-lessons-and-transcripts.md` (C019-R-001) | Post-mortem practice; where hosts keep transcripts and in what format; tools that mine sessions; privacy | high for post-mortem practice and Claude Code's transcript location and retention; medium or low for how errors and hook denials appear in a transcript and for OpenCode and Copilot stores |
| `evidence/baseline-survey.md` | Archive steps, record readers, the transcript reader, living files, overlap, size | high for the code read; nothing run; no transcript content read |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| C019-DEC-001 | Sources, privacy, hosts, reach | Records on every host + Claude Code transcripts; codes and counts only; this repository |
| C019-OA-001 · C019-DEC-002 | Who collects; trigger; output | Deterministic `sdd` command, on demand and at archive; register + change seeds |
| C019-OA-002 · C019-DEC-003 | Transcript handling | Stable extract on a fixed word list, reusing CHG-004's reader code (near tie with "error records only") |
| C019-OA-003 · C019-DEC-004 | Recurrence and seeds | Signature, rank by changes then severity, propose at ≥ 2 changes or one blocker or defect |
| C019-DEC-005 | Overlap and consent | Two lessons files (CHG-011 keeps its own); a separate opt-in row for transcript reading |

## 8. Design direction
- **Readers.** One reader per record kind, reusing the existing parsers (critic findings E-12, Gate log rows E-17, git history E-18, blocks E-23,
  defects E-14, tasks E-15) and adding one for questions logs.
- **Transcript extract.** CHG-004's reader code gains an extract of failed and refused tool calls, read only under the new opt-in row; the word list
  and the code catalogues are the only path out. Version-tolerant parsing with sample-based tests, since the format is internal.
- **Signatures.** A lesson's signature is its source kind and a stable code, as G-2 and G-3 list them.
- **Register.** A living file outside the `CAP-*.md` pattern, one row per signature with its changes, counts, severity, seed status and P-01's
  words; IDs unique for the lint. Written by `sdd archive` only.
- **Archive step.** `/architect:archive` runs the collector read-only before the confirm round, shows proposed seeds in one round, and `sdd archive`
  writes the register with P-01's answers; an approved seed becomes `/architect:new` input or a revision reason.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| The transcript format changes between Claude Code versions | high | medium: transcript lessons drop out | version-tolerant reader; the records part still works; a test on samples flags drift |
| A transcript word outside the list leaks into a file or the output | low | high: private data in a tracked file or a model context | word list and code catalogues as the only path out; `mcp-other` and `uncoded` placeholders; a test that scans files and output |
| CHG-004 does not ship its reader before CHG-019's build | medium | high: no transcript lessons | build after CHG-004; the records part can ship first if needed |
| One failure counts twice when two changes are worked at once | medium | medium: a false seed | unassigned when windows overlap (G-4) |
| Template lessons are too vague to act on | medium | medium | signatures name the code and command; a critic review can be added later |
| Seeds pile up and P-01 gets too many questions | medium | medium | threshold of C019-DEC-004; one batched round per collection |
| Transcripts are deleted before the archive of a long change | high | medium | the on-demand run; the risk is stated to P-01 at long changes |

## 10. Assumptions
1. [ASSUMPTION: C019-R-001] Claude Code transcripts record failed tool calls and hook denials in a form a reader can recognise; to verify on a sample.
2. [ASSUMPTION: E-30] CHG-004's reader code ships as approved (C004-ADR-002), so CHG-019 can extend it.
3. [ASSUMPTION: C019-DEC-004] Two changes is a useful recurrence threshold; to check on the first runs.

## 11. Open questions
| Question | Owner | Blocking | Phase that settles it |
|---|---|---|---|
| How do failed tool calls and hook denials appear in a Claude Code transcript? | sdd-cartographer (sample, field names only) | deferred | 10-spec |
| Name and row format of the register, and its link to CHG-011's file | sdd-architect | deferred | 10-spec |
| Wording of the new opt-in row's consent text | sdd-spec-writer, with P-01 at G2 | deferred | 10-spec |
| OpenCode and Copilot transcript readers | conductor, with P-01 | deferred | a later change (Q-scope-01) |
| Should a stopped change's lessons reach the register (for example at `sdd change stop`)? | conductor, with P-01 | deferred | 10-spec |

## 12. Sources
- C019-R-001 lists every external source with its retrieval date (2026-12-13): Google SRE book and workbook (post-mortems), GAO on NASA lessons
  learned, Claude Code documentation (transcripts, hooks, telemetry), Copilot and OpenCode documentation, OWASP logging guidance.
- Repository sources: `evidence/baseline-survey.md` (2026-12-13); `.sdd/_notes/2026-12-12-conductor-tool-gaps.md`.
