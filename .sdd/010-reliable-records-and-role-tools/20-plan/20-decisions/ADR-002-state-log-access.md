---
id: C010-ADR-002
artifact: plan/adr
change: CHG-010
phase: 20-plan
status: accepted
---
# C010-ADR-002 — One transaction function adds to the state log; readers read the head first

## Context and problem

C010-IF-003 settles the files, the chain, the log check, the order log, head, page, the waiting time and that nobody removes a lock left behind. Open is how the code offers this to six writing
commands, of which four are gate events that also write `approvals.json` and `change.md` under the lock, and to the readers, which take no lock. C010-REQ-112 (no entry lost), C010-REQ-111 (a change is
noticed) and C010-CON-09 (one writer) are at stake. Without a decision each command gets its own error path around a lock that the CLI may never clean up, and a reader can call a sound log "changed".

## Considered options

`OA-006-state-log-access.md` (C010-OA-006) scores five candidates and presents two:

- **A — Transaction function** (recommended, 4.60).
- **B — Lock handle** that each command opens and closes (3.35).

## Decision outcome

**A.** The lock, the check, the order of the writes and the release stand once, in `src/records/store.ts`.

1. **Writing.** `withStateLog(changeDir, work)` takes the lock, reads, runs the log check and calls `work` with the checked log. `work` may call `add(entries)` once. It receives entries without `schema`,
   `prev`, `time` and `change`; the store fills these, and takes `prev` from the lines of the log, never from the head. `add()` writes log, head and page and returns the warnings. A gate event
   writes `approvals.json` and `change.md` after it, still inside `work`, and reads `change.md` there too. The lock is released on every way out.
2. **Gate events, order.** Before the lock: options, text files, the state of git, the lint findings and the markers of the phase, none of which depends on an item state. Under the lock: the checks of
   C010-IF-006 §3 in their order, the usage entry (step 2 of "Gate events" in C004-IF-001), then the writes. After the release: the usage record, `registry.json`, `SDD.md`, and the gate commit, so that no
   `pre-commit` hook runs while the log is locked.
3. **Reading.** `readStateLog()` takes no lock and reads **the head first, then the log**. The writer goes the other way, so a reader in between sees a head that the log already holds, which
   passes step L4. The opposite order reports a sound log as changed. When the check of such a reading fails, or a file cannot be opened for a moment, the reading is repeated after 50 ms, at most three
   times; only the last failure counts.
4. **Lock.** Created with the flag `wx`; its content is one line `<process number> <ISO time>`. On Windows `EPERM`, `EACCES` and `EBUSY` at the creation mean a lock that is being deleted, and count like
   `EEXIST`. A new try follows after 50 ms plus a random part of up to 50 ms. ERR-CLI-029 takes `<time>` from the content, else from the time of the file. Only the process that created the lock deletes it.
5. **Bytes.** The log is handled as bytes: split at LF, one CR before it left out of the hash, the earlier bytes written back as they were. So it is written with `writeFileAtomic()`, not with
   `writeTextAtomic()`, which turns CRLF into LF (`src/io/atomic.ts:128`).
6. **Form of an entry.** A check by hand in `src/records/entry.ts`, as `isUsageEntry()` does it (`src/usage/record.ts:75`); a test holds it against C010-IF-002 with `ajv` over one table of valid and invalid
   lines. `ajv` stays out of the bundle of the sdd CLI.
7. **Test seams.** `SDD_TEST_FAULT` gets one new value, `state-log-hold=<path>`: the call waits after its reading until that file exists (C010-TS-140). C010-TS-158 uses `atomic-write-fail-at=<k>`, which exists.

## Consequences

- Good: a command cannot write without the check, forget the release or write in another order. The gate commit and the hook run without the lock.
- Bad: CHG-004 reads the transcripts as a part of a gate event, and by C010-IF-003 §4 the lock is held meanwhile. No figure for this time exists, because C004-T-015 is not built. Over 10 s a second call
  ends with ERR-CLI-029. It loses nothing and can be repeated. The task that joins the two measures the time and reports it.
- Bad: a process that is killed leaves the lock, as the contract says. The message gives the file.
- Trap: `withStateLog()` inside `work` would wait for itself; it throws at once.
- Base: the usage engine (`src/usage/`) was read as code, the calls at gate events (C004-T-015) only from the spec and plan of CHG-004.
- Constraints: C010-CON-09, C010-CON-14. Components: C010-COMP-003, C010-COMP-004, C010-COMP-006, C010-COMP-008, C010-COMP-009.
