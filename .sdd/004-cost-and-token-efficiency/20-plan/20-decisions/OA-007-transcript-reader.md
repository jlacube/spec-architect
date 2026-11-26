---
id: C004-OA-007
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "How the usage engine reads a transcript file"
---

# C004-OA-007 — How the usage engine reads a transcript file

## Problem

C004-IF-003 §2 and §3 say which transcript files the usage engine (C004-COMP-006) reads and which fields of each line it
uses. Architecture §6 (Performance) says that a command skips the files last modified before its period read and makes
one streaming pass per file. Open: how a file is read inside the sdd CLI, and with what memory bound.

What binds the choice (read at commit `f211f20`):

- The CLI is synchronous: `runCli()` returns a number (`src/cli/run.ts:75`); `gateSummary()`, `approve()` and `record()`
  of the gate engine are synchronous (`src/gate/gate.ts:62`, `:154`, `:184`). A search of `src/` for `async`, `await` and
  `Promise` finds 29 matches in 4 files, all under `src/mcp/`. The gate engine (C004-COMP-002) calls the usage engine
  inside a gate event (C004-IF-001, Gate events, step 2).
- C004-REQ-106: an unreadable file counts one file, a line that is not a JSON object counts one line, a cut-off last line
  included, and the rest of the file is still totalled (C004-IF-003 §3).
- C004-CON-08: transcripts are opened read-only, only for the period read, never copied. C004-CON-09: nothing read is
  written. The CLI writes nothing outside `.sdd/`, and `estimate` and `changes` are read-only (C004-IF-001).
- `sdd estimate` runs at the end of every phase step (flow F1), `sdd gate show` at every gate (F4).
- The method's source, the measuring script, reads each file whole: `scripts/measure/session-usage.mjs:56` › `readJsonl()`
  (`readFileSync` and `split("\n")`).
- C004-IF-003 §5.3 carries a session's change from turn to turn, and §3 counts a request once per `message.id`. So every
  file that is read is read from its first line; the period read applies to whole files (their modification time), not to
  byte ranges.

Settled elsewhere and out of scope here: the transcript folder (C004-IF-003 §2, resolved in `src/io/paths.ts`,
C004-CON-07; recorded in C004-ADR-002) and which facts the reader keeps (C004-OA-008).

## Criteria

| Criterion | Weight |
|---|---|
| Fits the synchronous CLI | 30% |
| Bounded memory | 25% |
| Simple and testable | 25% |
| Fast period read | 20% |

- **Fits the synchronous CLI:** no signature of the gate engine, the CLI front-end or their tests changes.
- **Bounded memory:** memory does not grow with the size of a transcript file.
- **Simple and testable:** little code; chunk boundaries, CRLF line ends, an invalid line and a cut-off last line can be
  tested with small files.
- **Fast period read:** time to read the files of a gate event's period read and the one-time reads of C004-IF-003 §9.

## Candidates

- **A — Synchronous chunked line reader:** `openSync` and `readSync` into one fixed buffer, split at byte 0x0A, each
  complete line decoded as UTF-8, the incomplete rest carried into the next read.
- **B — Asynchronous line reader:** `readline` over `createReadStream`, with async functions from the usage engine up
  through the gate engine and `runCli()`.
- **C — Whole-file read:** `readFileSync` and `split("\n")`, as the measuring script does.
- **D — Parallel workers:** a worker-thread pool reads several files at once and posts their facts back.
- **E — Offset cache:** each file's last read offset, with the session state at that offset, kept in a store outside
  `.sdd/`, so that later commands read only the bytes appended since.

## Scores

| Candidate | Fits the synchronous CLI | Bounded memory | Simple and testable | Fast period read | Weighted |
|---|---|---|---|---|---|
| A — Synchronous chunked line reader | 5 | 5 | 4 | 4 | 4.55 |
| B — Asynchronous line reader | 1 | 5 | 3 | 4 | 3.10 |
| C — Whole-file read | 5 | 2 | 5 | 4 | 4.05 |
| D — Parallel workers | 1 | 4 | 1 | 5 | 2.55 |
| E — Offset cache | 5 | 5 | 2 | 5 | 4.25 |

- **A:** *Fits 5* — a plain function, called from the synchronous gate event. *Memory 5* — the buffer plus the longest line.
  *Simple 4* — about forty lines with the carry logic; tests cut small files at every byte position. *Fast 4* — one
  sequential read per file; `JSON.parse` dominates, as in C.
- **B:** *Fits 1* — `approve()`, `record()`, `gateSummary()`, `runCli()` and every test that calls them become
  asynchronous. *Simple 3* — a known API, but every caller changes.
- **C:** *Memory 2* — a file is held twice (the string and the line array), and V8 refuses a string above about 512 MB
  (`ERR_STRING_TOO_LONG`), so one long main session can stop the read. *Simple 5* — five lines, proven on this repository's
  transcripts by the measuring script.
- **D:** *Fits 1* — the ripple of B. *Simple 1* — workers, messages and their tests for the few files of a gate event.
  *Fast 5* — only for the many files of a one-time §9 read.
- **E:** *Simple 2* — invalidation, and a snapshot of the turn state of §5.3 per file. *Fast 5* — only appended bytes.

## Sensitivity

C overtakes A only when bounded memory falls to about 5 % and simplicity rises to about 45 % (A 4.35, C 4.65). That would
be plausible only if transcripts were known to stay small; Claude Code documents neither the format nor its sizes
(C004-AS-04), and a main-session file grows as long as the session runs. E is rejected whatever its total.

## Presented

1. A — Synchronous chunked line reader (Recommended)
2. C — Whole-file read

## Recommendation

**A.** It streams with bounded memory inside the synchronous CLI, as architecture §6 asks. No near tie: A leads C by 0.50.

## Rejected

- B — Asynchronous line reader: turns the gate engine and the CLI front-end asynchronous for no memory gain over A.
- D — Parallel workers: the ripple of B plus worker code, for a gain on the one-time §9 reads only.
- E — Offset cache: writes state outside `.sdd/` from read-only commands such as `estimate` (C004-IF-001), and its
  snapshot keeps the turn state that C004-OA-008 holds in memory only.
