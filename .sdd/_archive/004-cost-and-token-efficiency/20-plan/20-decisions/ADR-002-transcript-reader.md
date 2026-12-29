---
id: C004-ADR-002
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-002 — A synchronous chunked line reader for transcripts, with the folder from `src/io/paths.ts`

## Context and problem

The usage engine (C004-COMP-006) reads Claude Code transcripts at the gate events and in `sdd usage`, `sdd estimate` and
`sdd gate show` (C004-IF-003 §1 item 3). The files are JSONL in an undocumented format (C004-AS-04), and a main-session
file grows while its session runs. The CLI is synchronous from `runCli()` (`src/cli/run.ts:75`) down to `approve()`
(`src/gate/gate.ts:154`), and architecture §6 asks for one streaming pass per file. C004-REQ-106 counts unreadable files
and lines without stopping; C004-NFR-201, C004-CON-08 and C004-CON-09 forbid keeping or writing transcript text. Without a
decision an implementer would port `readJsonl()` of the measuring script (`scripts/measure/session-usage.mjs:56`), which
holds each file whole.

## Considered options

`OA-007-transcript-reader.md` (C004-OA-007) scores five candidates and presents two:

- **A — Synchronous chunked line reader** (recommended, 4.55).
- **C — Whole-file read** (4.05).

## Decision outcome

**A.** It streams with bounded memory and changes no signature in the synchronous CLI.

1. **Folder** (settled by C004-IF-003 §2; recorded here for the implementer). `src/io/paths.ts` (C004-COMP-009) gains
   `transcriptFolder(env, home, repositoryRoot)`: the value of `CLAUDE_CONFIG_DIR` when it is an absolute path, by the
   test that `userDataFolder()` applies (`src/io/paths.ts:58`), else `<home>/.claude`; then `projects/<slug>`, where the
   slug is the lexical repository root of `findRepositoryRoot()` (`src/io/repo-root.ts:37`: normalised, upper-case drive
   letter) with every character other than an ASCII letter or digit replaced by `-`. The real-path spelling is not
   tried: Claude Code names the folder after the path it was started in, which the conductor's shell shares. The home
   folder is read in `paths.ts` only (C004-CON-07), and only after the setting reads `yes` (C004-CON-08).
2. **Files.** `src/usage/reader.ts` lists the `*.jsonl` files directly in the folder (main sessions) and
   `<session>/subagents/**/*.jsonl` (dispatches) with their `.meta.json` files (C004-IF-003 §2). It skips every file
   whose modification time is earlier than the start of the command's period read, except the main-session files that
   the two exceptions of §2 need: every main-session file when the opening of a `00-ideation` window is needed, and the
   main-session files modified on or after the day of a phase-command prompt without a number when a Gate log row of that
   day needs its time (C004-IF-003 §4 item 3). The second set is known only once the files of the period are read, so
   those files are read in a second pass. A file that is read is read from its first line (C004-OA-008 keeps the turn
   state of §5.3 in memory).
3. **Lines.** `forEachLine(file, onLine)` opens the file read-only, reads it with `readSync` into one 1 MiB buffer, splits
   at byte 0x0A, which never occurs inside a UTF-8 multi-byte sequence, decodes each complete line, strips one trailing
   CR and carries the incomplete rest into the next read; the carry grows only for a line longer than the buffer. Empty
   lines are skipped. A line that `JSON.parse` refuses, or that is no object, counts one unreadable line; a last line
   without LF counts the same way only when it does not parse. A file that cannot be opened or read counts one unreadable
   file, and the other files are still read (C004-REQ-106). `.meta.json` files are small and read whole.
4. **Use of a line.** The callback takes only the fields of C004-IF-003 §3 and reduces them at once to the facts of
   C004-ADR-003: numbers, change numbers, enum values and times. For every prompt it keeps its time, its command word,
   the change that `namedByNumber()` of `naming.ts` finds in its text (C004-IF-003 §4 item 1), or none, and for
   `/architect:revise` its phase word (§9 item 2). The change that a phase command without a number names depends on the
   state at the prompt's time (§4 item 2) and is resolved after the read from these facts, so it needs no prompt text and
   no new read. The line and the parsed object are dropped before the next line: no transcript text outlives the callback
   (C004-CON-09).
5. **Trace.** One `SDD_DEBUG` event `usage.read` per command with the files, lines, unreadable files and lines, and the
   milliseconds (architecture §6, Observability).

## Consequences

- Good: memory is the buffer plus the facts of C004-ADR-003, whatever the size of a file; no asynchronous code reaches
  C004-COMP-002 or C004-COMP-001; the reader is tested with small files cut at every byte position, CRLF lines, an
  invalid line and a cut-off last line.
- Good: the period filter costs one `statSync` per file, and a file outside the period is opened only for the two
  exceptions of C004-IF-003 §2 (C004-CON-08).
- Bad: a gate event reads every main-session file modified in its period from the first line, so a long-running session
  is read whole at each gate event. A byte-offset shortcut is excluded (C004-OA-007, candidate E). If gate events become
  slow, a pre-filter that skips `JSON.parse` for lines whose record type is not used can go inside `forEachLine()`
  without a change for its callers; no time limit is set for these commands (architecture §6, Performance).
- Bad: a repository opened in Claude Code under another spelling of its path (a junction, a `subst` drive, an 8.3 short
  name) has its transcripts under another slug. The engine then finds no folder and prints WARN-CLI-002, as
  C004-IF-003 §2 provides for a missing folder.
- Edge: a dispatch file modified in the period whose main-session file was last modified before the period starts is
  read, but its main session is not (§2), so the dispatch's turn is unknown and its requests count as unassigned (§5.6).
  This happens only when a dispatch writes after the last record of its main session.
- Components: C004-COMP-006 (`src/usage/reader.ts`), C004-COMP-009 (`transcriptFolder()`); constraints C004-CON-07,
  C004-CON-08, C004-CON-09. The measuring script stays and is not imported (architecture §9.2).
- Follow-up: the plan task that builds the reader carries the tests of item 3 and the reader's part of the marker test
  C004-TS-113.
