---
id: "C019-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-019"
phase: 00-ideation
status: draft
---
# CHG-019 — Questions log (00-ideation)

## Round 1 — 2026-12-13

**Restatement shown with question 1:** today nothing collects what went wrong during a change (failed tool calls, critic findings that keep
coming back, defects, estimates far from the actual time); each lesson stays buried in one change or in the conductor's memory notes. CHG-019 adds
a step at archive time that gathers these lessons and turns them into fix proposals (skills, guards, constitution, estimates) that P-01 approves one
by one; nothing is edited automatically. No correction was given.

### Q-sources-01 — Which sources should the lessons come from?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 2
- **Why it matters:** decides which inputs the collector reads, and whether private session data is in scope.
- **Options:**
  1. .sdd records + transcripts (Recommended) — critic reports, defects, questions logs, task reports and estimates, plus the session transcripts (failed calls, as in the review of 2026-12-12); transcripts read locally; only counts and short quotes kept, never private data.
  2. .sdd records only — simpler, nothing private read, but misses failed tool calls and the conductor's own mistakes.
- **Sources:** `.sdd/_notes/2026-12-12-conductor-tool-gaps.md`
- **Answer:** .sdd records + transcripts (Recommended)
- **Extracted instructions:** none

### Q-trigger-01 — When should the lessons be collected?
- **Blocking:** yes · **Material:** no
- **Why it matters:** decides the entry points (archive step, command).
- **Options:**
  1. At archive + on demand (Recommended) — automatically at archive, and with a command P-01 can run any time.
  2. At archive only — simplest; no lessons until the end of a long change.
  3. At every gate — earliest feedback; more reading at each gate.
- **Answer:** At archive + on demand (Recommended)
- **Extracted instructions:** none

### Q-output-01 — Where do approved lessons go?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 2
- **Why it matters:** decides whether fixes bypass the gates.
- **Options:**
  1. Lessons file + change seeds (Recommended) — a living lessons file in `.sdd/_living/` records every lesson; each approved fix becomes a seed for a new change or a revision, through the normal gates.
  2. Direct small edits — approved fixes applied at once without a change; bypasses spec and tests for those files.
- **Answer:** Lessons file + change seeds (Recommended)
- **Extracted instructions:** none

### Q-reach-01 — Share lessons across projects or keep them in this repository?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 2
- **Why it matters:** decides a store outside the repository and a privacy rule.
- **Options:**
  1. This repository only (Recommended) — reviewable in `.sdd/`, as CHG-001 decided for agent memory; cross-project later.
  2. Also user-level — a store outside the repository and a privacy rule.
- **Sources:** CHG-001 ideation OA on agent memory (candidate D rejected)
- **Answer:** This repository only (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-13

### Q-scope-01 — Which agent hosts must the transcript reader support?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (C019-R-001)
- **Why it matters:** decides how many host adapters CHG-019 builds; Claude Code's location is documented but its format is internal; OpenCode has an HTTP API without a documented schema; Copilot's formats are undocumented; Claude Code deletes transcripts after 30 days by default.
- **Options:**
  1. Claude Code only (Recommended) — one adapter; a host-neutral record lets OpenCode and Copilot be added later.
  2. Claude Code + OpenCode — a second adapter, server or database access, version pinning.
  3. All three hosts — most drift risk and test cost.
- **Rejected:** host-neutral interface only, no adapter — delivers no transcript lessons, against Q-sources-01.
- **Sources:** researcher's Q-scope-01; C019-R-001
- **Answer:** 1 + log that we will need to address the other 2 in a later change
- **Extracted instructions:**
  - "1" → Claude Code only, with a host-neutral record.
  - "log that we will need to address the other 2 in a later change" → record OpenCode and Copilot transcript reading as a "Later" item of the ideation's scope boundary and as an open question with an owner, and note it in `.sdd/_notes/2026-12-12-conductor-tool-gaps.md` so a later change takes it up.
- **Merged later:** the cartographer's Q-hosts-01 (same topic and intent) is settled by this answer; its "records part on all hosts" follows from it, since the `.sdd` records are host-neutral.

## Round 3 — 2026-12-13

### Q-collector-01 — Who should collect and word the lessons of a change?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C019-OA-001)
- **Options:**
  1. sdd command (Recommended) — 3.95: deterministic, private by design, free to run, fully testable; template sentences; an agent review can be added later.
  2. Command + critic review — 3.70: better wording; one more step and tokens.
  3. Critic rubric at archive — 3.00: critic reads transcripts raw; output not unit-testable.
- **Rejected:** new specialist agent (2.75); the conductor itself (2.50).
- **Answer:** sdd command (Recommended)
- **Extracted instructions:** none

### Q-transcripts-01 — How should session transcripts reach the collector?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C019-OA-002; near tie 4.35 vs 4.30)
- **Options:**
  1. Stable extract (Recommended) — 4.35: only the failed command and option from a fixed word list (CLI commands, guard and error codes), no free text; reuses CHG-004's reader; Claude Code only.
  2. Error records only — 4.30: more private, but loses which command or option failed.
  3. You point to an export — 3.00: manual, full text, only exported sessions.
- **Rejected:** host-provided summaries (2.35); no transcript in the CLI, an agent reads them (2.25).
- **Answer:** Stable extract (Recommended)
- **Extracted instructions:** none

### Q-ranking-01 — How are lessons grouped and ranked, and when does one become a proposed change seed?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C019-OA-003)
- **Options:**
  1. Recurrence + threshold (Recommended) — 4.55: signature, ranked by number of changes then severity; proposed when seen in ≥ 2 changes or once as a blocker or defect; one batched round; each approved by P-01.
  2. Count ranking, you pick all — 4.10.
- **Rejected:** automatic seed threshold (3.35); cost-first ranking (2.95); no deduplication (3.60).
- **Answer:** Recurrence + threshold (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-12-13

### Q-privacy-01 — What may the lessons file and the collector's output hold from transcripts?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (cartographer, `evidence/baseline-survey.md`)
- **Why it matters:** Q-sources-01 allowed "counts and short quotes", but C004-CON-09 and C004-NFR-201 forbid transcript text in files the CLI writes.
- **Options:**
  1. Codes and counts only (Recommended) — refusal codes, tool and command names from the fixed word list, counts; keeps C004-CON-09 intact; testable; wording from the records.
  2. Short refusal quotes — needs a change to C004-CON-09 and C004-NFR-201 after CHG-004's archive, and a length cap.
  3. Quotes shown, not stored — the review needs transcripts in the conductor's context.
- **Rejected:** any short quote of any transcript text — can carry prompts, paths and file contents into a tracked file.
- **Sources:** cartographer's Q-privacy-01; C004-CON-09, C004-NFR-201; Q-sources-01
- **Answer:** Codes and counts only (Recommended)
- **Extracted instructions:** none (narrows "short quotes" of Q-sources-01 to no transcript text at all)

## Round 5 — 2026-12-13

### Q-overlap-01 — Who owns the lessons file: CHG-011 (2026-12-10 split) or CHG-019?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (critic CR-1)
- **Why it matters:** CHG-011's seed (E-37) keeps the session-rotation lessons file in CHG-011 by P-01's choice of 2026-12-10; the ideation 0.1.0 said CHG-019 owns "the lessons file".
- **Options:**
  1. Two files (Recommended) — CHG-011 keeps its session-rotation lessons file; CHG-019's register is a separate file filled from the records and transcripts; the spec settles how they link.
  2. One file, CHG-019 owns — CHG-011 later adds its session writer; reverses the 2026-12-10 split.
  3. Move it all to CHG-019 — CHG-019 also takes the session-rotation part.
- **Rejected:** CHG-011 owns one shared file and CHG-019 writes into it (waits on an unstarted change); leave it open (the survey asked to settle it now).
- **Sources:** critic's Q-overlap-01; C019-DEC-002, E-37
- **Answer:** Two files (Recommended)
- **Extracted instructions:** none

### Q-consent-01 — How does P-01 consent to the collector reading transcripts?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 3 (critic CR-4)
- **Why it matters:** CHG-004's opt-in "Read session usage" covers only usage numbers; DEC-003 0.1.0 had added "and its opt-in" without P-01's answer.
- **Options:**
  1. Own opt-in row (Recommended) — a separate constitution row (for example "Read session failures") with its own consent text; the records part works without it.
  2. Widen CHG-004's row — one switch for both, consent text widened after CHG-004's archive.
  3. No opt-in — always read when collecting.
- **Sources:** critic CR-4; E-32, E-33, E-36
- **Answer:** Own opt-in row (Recommended)
- **Extracted instructions:** none
