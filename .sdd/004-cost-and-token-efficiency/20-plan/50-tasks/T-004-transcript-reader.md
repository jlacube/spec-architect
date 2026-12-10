---
id: C004-T-004
title: "Transcript reader: chunked lines, facts only, unreadable counts"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-02
status: done
depends_on: [C004-T-003]
implements: [C004-REQ-106, C004-NFR-201]
satisfies_ac: [C004-AC-106.1]
verified_by: [C004-TS-114, C004-TS-115, C004-TS-116, C004-TS-113]
components: [C004-COMP-006, C004-COMP-009]
risk_refs: []
estimate: M
report: { commit: f8ccb1e, completed_at: 2026-12-10, notes: "Reader reduces each line to facts, counts unreadable files and lines, keeps no transcript text; npm run check green; the usage.read trace data is ready and is emitted by the first command that reads" }
---

# C004-T-004 — Transcript reader: chunked lines, facts only, unreadable counts

## Intent

Build `src/usage/reader.ts` as C004-ADR-002 decides: a synchronous chunked line reader over the main-session and dispatch
files of the period read, which reduces each line at once to the facts that C004-ADR-003 lists and drops the text. It counts
unreadable files and lines without stopping (C004-REQ-106) and keeps no transcript text past its callback (C004-NFR-201).

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `src/usage/reader.ts` › `forEachLine()`, the file lister, the fact reducer | C004-ADR-002 items 2 to 5; facts of C004-ADR-003 item 1 (`reader.ts` row), each prompt with its time, command word and named change or none |
| add | `tests/unit/usage/reader.test.ts` | files cut at every byte position, CRLF lines, an invalid line, a cut-off last line, an unopenable file, a period filter by modification time |
| add | `tests/fixtures/transcripts/` | sample JSONL files in the form of the CAP-01 acceptance head ("a request 100/20/500/30 at 10:05"), with planted marker strings for C004-TS-113 |

## Preconditions

- C004-T-003 done (`transcriptFolder()`, the setting reader).

## Step outline (no production code)

1. List main-session files and `<session>/subagents/**` dispatch files with their `.meta.json` (C004-IF-003 §2); skip files
   modified before the start of the period read, except the main-session files of the `00-ideation` exception.
2. Read lines into one 1 MiB buffer, split at LF, strip one trailing CR, carry the rest; count a line that does not parse or is
   no object; count a file that cannot be opened and go on.
3. Reduce each line to facts only (C004-IF-003 §3): requests deduplicated by message ID with time and four token counts,
   turns, main-session `sdd` shell calls as verb, change, phase and decision, question tool-call intervals, record times;
   per dispatch its first record time, role, requests and `sdd` call count.
4. Emit one `SDD_DEBUG` event `usage.read` per command with files, lines, unreadable counts and milliseconds.
5. Test the reader on the fixtures; assert in a unit test that no marker string of the fixtures is held by any returned fact
   (the reader's part of C004-TS-113; the CLI part is C004-T-015). The tables of C004-TS-114 to C004-TS-116 are written here at
   module level; their CLI test files come with C004-T-015.
6. Commit with the rebuilt bundle.

## Verification

- `npm run typecheck`
- `npm test -- unit/usage`
- `npm run build`, then `git status --porcelain plugins/architect/scripts` after the commit prints nothing

## Done when

- [ ] Every byte cut of the sample files gives the same facts as the whole file, with a cut-off last line counted only when it does not parse
- [ ] Unreadable files and lines are counted and the other files are still read
- [ ] No returned fact holds a marker string or other transcript text
- [ ] No asynchronous code reaches `src/gate/` or `src/cli/`
