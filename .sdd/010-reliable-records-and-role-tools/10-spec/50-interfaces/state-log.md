---
id: "C010-IF-003"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-003 — State log and overview page

Provider: C010-COMP-003. Consumers: the gate engine, the change-set engine, the record committer, the conductor, P-01. The form of
an entry: C010-IF-002. Who may set which state: `../40-domain/state-machines.md`. "Hash" below is `sha256:` and the SHA-256, in
lowercase hex, of the named bytes.

## §1 Files

All names are below the change folder. This table is the delta to C001-IF-06 §2; the change folder of C004-IF-004 §5 keeps its files.

| File | Content | Written by | Lint and trace | Approval hash |
|---|---|---|---|---|
| `state-log.jsonl` | the entries: UTF-8, LF, one JSON object per line | C010-COMP-003 only | LINT-SEC-001 reads it; no other rule, no trace | outside every phase folder |
| `state-log.head` | the hashes of the entries that no later entry follows, one per line; normally one line | as above | none | as above |
| `state-log.lock` | process number and start time of the call that writes; exists only during a call | as above | none | as above |
| `state-overview.md` | the overview page (§7), `generated: true` | as above | none | as above |
| `reviews/` | the review files (C010-IF-004) | the critic | LINT-SEC-001 reads them; no other rule, no trace | as above |
| `questions-log.md` | the change questions log: P-01's answers while no phase is open (C010-REQ-108), in the form of every questions log | the conductor | LINT-SEC-001 reads it; no other rule, no trace | as above |

The **state log** is `state-log.jsonl` together with `state-log.head`: the path guard closes both to agents (C010-IF-011 §3), and
the two kinds of commit take both. `state-log.lock` is in no commit.

## §2 Chain

The hash of an entry is taken over the bytes of its line without its line end, so a change from LF to CRLF changes no hash.
`prev` of an entry holds the hashes of all entries that no entry before it follows. In a log that one session after the other has
written, that is the hash of the line above; the first entry has an empty `prev`.

## §3 Log check

Every command that reads the state log runs this check first. It is the check of C010-REQ-111 ("passes the log check").

| Step | Condition | Place that a failure names |
|---|---|---|
| L1 | Neither file exists, or `state-log.head` is empty and `state-log.jsonl` is missing or empty: the log has no entry and passes. Otherwise both files exist | `state-log.jsonl is missing` or `state-log.head is missing` |
| L2 | Each line is one JSON object that is valid by C010-IF-002, with the change of the folder. An empty line is not | `line <n>: no valid entry` |
| L3 | Each hash in `prev` is the hash of a line above; no line is a copy of a line above; no finding of a phase is opened by two review files | `line <n>: follows an entry that is changed, moved or missing`, `line <n>: copy of line <m>`, `line <n>: <finding> was opened in line <m>` |
| L4 | Each hash in `state-log.head` is the hash of a line | `end of the log (line <n>): the last entry is changed or missing` |

The steps run in this order, and the first failure is named. An approval, `gate record`, `change revise`, `change stop` and every
command that adds an entry then end with ERR-CLI-028. `gate show` names the failure as a cause of refusal and prints
`not counted` in place of the critic counts and the open findings. `pack` ends with ERR-CLI-028.

What L4 allows: entries at the end that `state-log.head` does not follow yet. They come from a call that was stopped between
its two writes (§4), and the next entry closes the gap. Not noticed: a session that changes the log and `state-log.head` together,
and the removal of both files (C010-NG-07); in the second case each review file reads as not registered, so the gate still refuses.

## §4 Adding entries

One call adds all its entries or none:

1. **Lock.** Create `state-log.lock` so that the creation fails when the file exists; then wait and try again for up to 10 s, then
   ERR-CLI-029. A lock that a killed process left behind is not removed by the CLI, since two calls that both remove it could
   both write; the message gives the file.
2. **Read** both files and run the log check (§3). Every refusal of the command that rests on a state is decided on this reading.
3. **Write the log:** the earlier bytes unchanged, a line feed when the last line has none, then the new lines, in one atomic
   rewrite (C001-REQ-126). Before the first entry of a change, an empty `state-log.head` is written. The first new entry follows
   as §2 says, each further one the entry before it.
4. **Write `state-log.head`** with the hash of the last new entry.
5. **Write the overview page** (§7).
6. **Release** the lock.

A refusal or a failed write in steps 1 to 3 leaves every file as it was (ERR-CLI-017 for the write). When step 4 or 5 fails, the
entries stand: the call ends with exit code 0 and WARN-CLI-005, so that nobody repeats it.

A command that only reads takes no lock: it sees the log before or after a call, never a part of one.

**Gate events.** `gate approve`, `gate record`, `change revise` and `change stop` hold the lock from their first reading of the
log to the write of `change.md`. The entries are the first write of step (3) in C004-IF-001 "Gate events"; `approvals.json` and
`change.md` follow. When one of these two fails, the command ends with ERR-CLI-017 and the entries stand; a waiver among them
still covers its item when the command is repeated. The Gate log of `change.md` stays the record of which gate events took place.

## §5 Source of an entry

| Entry | Author | `source` |
|---|---|---|
| a registered review, and each finding or result in it | critic | the review file, for example `reviews/10-spec-r2.md` |
| a state that the conductor sets | conductor | the review file that last stated the finding, filled in by the CLI; the places of a fix are in `where` |
| any entry of P-01 | P-01 | the ID of one question with a logged answer, or the gate (`G1`, `G2`, `G3`) that the running command records |
| a gate event without P-01's words | conductor | the defects that it names, else the gate whose Gate log row the command writes |
| a decision of the conductor | conductor | what `--source` gives: question IDs, IDs or paths |

**Logged answer.** The question has a heading `### <Q-id>` in the `questions-log.md` of a phase folder of the same change or in its
change questions log, and the section below that heading holds a field `- **Answer:**` with a visible character. The CLI compares
no texts: a source shows that an answer was logged, not that the words are P-01's (C010-REQ-110). An answer or an order that P-01
gives outside a question round is logged in the same form first, with an ID of its own. Which of these logs the conductor writes:
the table of C010-REQ-108; the CLI accepts each of them.

**A decision while no phase is open** is recorded with its sentence. A new DEC or ADR file would lie in the folder of an approved
phase and end its approval, so one is written only when P-01 wants that, as `/architect:decide` says today.

**The gate as source** is accepted from a command that records that gate, never from `item set` or `decision add`. For a revision
or a stop it is accepted only while the gate is open (C010-REQ-110); at any other time P-01's words need a question. An approval is
the record of its gate itself and is not asked for that, as before.

**Open gate.** The gate of a phase is open in two states and in no other:

| Status of the phase | Further condition | Gate |
|---|---|---|
| `in-review` | none | that of a first pass or of a full revision |
| `in-revision` | a correction of the phase is open: the last Revise row of the phase has the kind `correction` (C004-IF-005 §1) | that of the correction |

The CLI reads both from `change.md`; it cannot see whether P-01 was asked already. Once a Revise of the kind `revision` is recorded, the
second row no longer holds, and the gate opens again when the phase is `in-review`.

## §6 Two branches, and the way back

**Merge.** Two branches that both added entries conflict at the end of `state-log.jsonl` and in `state-log.head`. Keep the lines
of both sides, in either order, in both files; for the overview page either side will do. The log check passes, since each entry
still stands below the one that it follows, and the next entry follows both ends. Where both sides set the state of one item,
the lower line counts.

**Not to be joined:** two branches that each registered a review of the same phase. Their files and finding IDs collide, and L3
fails. Keep one side, then give the other review the next number and free finding IDs and register it.

**After ERR-CLI-028.** Nobody repairs the log by hand. P-01 or the implementer takes one of two ways, since no agent may write the
files; the conductor tells P-01 which one, with the command:

1. **A commit holds both files.** Restore them from the last such commit into the working tree only:
   `git restore --source=<commit> --worktree -- <both files>`. `git checkout <commit> -- <files>` would also stage them, and staged
   content refuses both kinds of commit (C010-IF-010 §3, §5).
2. **No commit holds them,** as before the first gate commit, without git, or where the constitution has no gate commits. Remove
   `state-log.jsonl` and `state-log.head`: a change without a log has no entry and passes the log check (L1).

What the restored log lacks is recorded again from its sources, in this order: the review files read as not registered and are
registered again by their number; the conductor records the fixes again; waivers, rejections and decisions come from the questions
logs. Words whose source was a gate stand in its Gate log row; the conductor logs them as an answer first. The new entries hold the
date of the repair.

**After ERR-CLI-025 for a registered review file** that was changed or is missing: it comes back from git. When no commit holds it, as before
the first gate commit of its phase, P-01 reads the changed file, the log goes back to a state without its registration, and the file is
registered again as it stands. Where a commit holds both files of the log without that registration, as after the gate of an earlier phase,
they are restored from the last such commit with the command of the first way above; only where none does, the second way is taken. What the
log then lacks is recorded again as above. A missing file is written again by the critic first, under its name and with the finding
IDs and severities that the overview page gives for it.

## §7 Overview page

Rewritten whole from the log and the review files that it names, so an edit by hand is gone with the next entry. Each cell is one
line: line breaks become a space, `|` becomes `\|`. IDs stand in backticks.

````markdown
---
artifact: state-overview
change: CHG-010
generated: true
---
# State of findings, waivers and decisions — CHG-010

Generated by the sdd CLI from `state-log.jsonl`; an edit here is lost and counts for nothing.

## Findings
| Phase | Finding | Severity | State | Title | Review file | Author | Date | Source |
|---|---|---|---|---|---|---|---|---|
| 10-spec | `CR-2` | major | fixed (waiver stands) | No error case for an empty export | `reviews/10-spec-r1.md` | conductor | 2026-12-10 11:02 | `reviews/10-spec-r1.md` |

## Waivers
| Phase | Item | State | Accepted as | Author | Date | Source | P-01's words |
|---|---|---|---|---|---|---|---|
| 10-spec | `CR-2` | standing | open | P-01 | 2026-12-09 17:40 | `Q-confirm-01` | Accept it, we fix it in the plan |

## Decisions
| Date | Decision | Author | Source | P-01's words | Conductor's reason |
|---|---|---|---|---|---|
| 2026-12-10 09:15 | CSV stays the only export format | P-01 | `Q-export-02` | CSV only | — |
| 2026-12-10 12:00 | Revise 10-spec (revision), defects `D-001` | P-01 | `G2` | Revise: 45 days | the cause is confirmed |
````

- **Findings:** every registered finding once, by phase and number; author, date and source are those of its latest entry, the
  title that of its heading in the review file (`—` when the file is missing).
- **Waivers:** every waiver entry, the latest first, with `standing` or `ended` (`../40-domain/state-machines.md` §2).
- **Decisions:** every decision entry, the latest first; a DEC or ADR by its ID, a gate event in the words shown above.
- **Old-report change:** `## Findings` holds no table but one line per old report: `The findings of 10-spec stand in
  10-spec/90-critic-report.md.`
- A section without a row holds the line `none`.
