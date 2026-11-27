---
id: C004-ADR-003
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-003 — The usage engine as a pipeline of pure stages, with windows derived only for named changes

## Context and problem

C004-COMP-006 must read the setting, the transcripts and the record, assign every request to one window or to the
unassigned figures, measure, build the entry of each gate event and the baseline entries of past changes (C004-IF-003 §1
to §9); C004-COMP-007 reads ranges from the record (§10). The gate engine (C004-COMP-002) calls the engine inside a gate
event (C004-IF-001, Gate events). C004-DOD-001 asks for an automated test of every untagged CAP-01 scenario, most of them
assignment cases (C004-TS-117, C004-TS-122, C004-TS-156, C004-TS-160 to C004-TS-167). The naming and turn rules are those of
C004-REQ-107 as the G2 correction settled them (critic CR-15, CR-16; Q-extraction-01): a `/architect:new` prompt names a
change only by number, a phase command without a number names the change that the command takes at the prompt's time,
read from the Gate logs and the gate commits, and a turn's own revise call moves the turn (C004-IF-003 §4, §5.3). No
naming rule depends on a later prompt. Without a decision the engine would follow the one-file shape of the measuring
script (`scripts/measure/session-usage.mjs`), and the "windows of every change" (§5.1) would derive §9 gate times for
every change without entries at every gate event.

## Considered options

`OA-008-usage-engine-structure.md` (C004-OA-008) scores five candidates and presents three:

- **A — Staged pipeline of pure stages** (recommended, 4.50).
- **C — Streaming state machine** (2.85).
- **B — One-module port of the measuring script** (2.75).

## Decision outcome

**A.** Each rule of C004-IF-003 gets one module that takes facts and returns values; input and output stay at the edges.

1. **Modules** of `src/usage/` (C004-COMP-006), with the section each one implements:

   | Module | Implements | Input and output |
   |---|---|---|
   | `setting.ts` | §1 | reads the constitution row; called first by every command and gate event; while it is off nothing below runs and `paths.ts` is not called (C004-CON-08) |
   | `reader.ts` | §2, §3 | C004-ADR-002; per main session: requests (deduplicated by `message.id`, time, four token counts), turns (prompt time, command word, the change that the prompt names by number or none, and for `/architect:revise` its phase word), main-session sdd shell calls reduced to verb, change, phase and decision, question tool-call intervals, record times; per dispatch: first record time, role from `.meta.json`, requests, sdd call count, record times; unreadable counts |
   | `naming.ts` | §4 | pure, two functions: `namedByNumber()` (item 1): a prompt's text and the change numbers of `.sdd/` and `.sdd/_archive/` to the one change it names by number, none when two or more; `namedChange()` (items 2 to 4): a prompt's facts and the state of the workspace's changes at the prompt's time to the change it names: the by-number result, else for a phase command the single change that qualifies by the table of item 2, none when zero or several; `/architect:new` names a change only by number. The result never depends on a later prompt |
   | `history.ts` | §9, times of the gate events; §4 item 3 | one `git log` call for the gate commits and the commits that add a `change.md` (C004-CON-10, executable lookup); Revise and Stop times from the facts of main sessions (a Revise row's `/architect:revise` prompt through `namedByNumber()`); the order check; the reason when a row gets no time (WARN-CLI-004); the creation time of each change: the earlier of the committer time of the earliest commit that adds a `change.md` to its folder and the folder's birth time, a change with neither time counting as created before every t; pure `stateAt()`: a change's Gate log rows, placed by their Date and, on the day of t, by their §9 times, and its creation time, to whether each phase is approved at t and whether the change is active at t (created at or before t, no Stop at or before t, folder in `.sdd/` or a Gate log row after t; C004-T-005) |
   | `windows.ts` | §7 Windows from the record, §5.1, §5.2 | pure: a change's entries, or its timed rows when it has none, to its windows, the `00-ideation` window opening at the first `/architect:ideate` prompt that names the change, with or without a number, and never at `/architect:new`; the active window and the suspended ones at a time |
   | `assign.ts` | §5.3 to §5.6 | pure: the change of each turn at each time (`changeOfTurn()`): the change that `namedChange()` gives its prompt when a window of it is open at the prompt's time or the turn opens one, else the previous turn's, and from each revise call of the turn on, that call's change; each dispatch to its turn; each request to the active window, at its time, of the change its turn has then, or to the unassigned set |
   | `measures.ts` | §6 | pure: totals, working time, sdd calls, figures by role |
   | `entry.ts` | §7 table, Interval of an entry | pure: the entry of a gate event (event, kind, opens, window opened, totals), its interval and its unassigned figures, each unassigned request counted once against the earlier lines and the earlier entries of the same run (C004-INV-05) |
   | `record.ts` | C004-IF-002, §7 | reads `.sdd/usage.jsonl`, skipping and counting lines that do not parse or match; appends by atomic rewrite of the whole file with the new line last (C004-INV-02, `src/io/atomic.ts`) |
   | `baseline.ts` | §9 | `sdd usage`: all baseline entries of a change or none, with the warnings of the §9 table |
   | `index.ts` | — | the API: `usageForGateEvent()` (step 2 of a gate event: entry or none, warnings), `appendUsageEntry()` (step 4: WARN-CLI-003 on failure), `usageReport()` (`sdd usage`), `openWindowFigures()` (for the estimator) |

   The stages form no cycle: `reader.ts` applies `namedByNumber()` to each prompt inside its line callback, `history.ts`
   uses that result for §9 item 2, and `namedChange()` takes the output of `stateAt()` as an input.

2. **Estimator.** `src/usage/estimate.ts` (C004-COMP-007) reads entries through `record.ts` and the profiles and Gate logs
   from the `change.md` files; it calls `openWindowFigures()` only for the `Measured` line. It opens no transcript for a
   range, a profile baseline, a threshold or the pass line (C004-CON-08).
3. **Windows only where they can matter.** A turn takes a change only when its prompt names that change or its own revise
   call does (§5.3), and a request goes only to a window of its turn's change (§5.5). So a command builds windows for the
   change of its event and for each change that a prompt of the files read names, by number or as the change that a phase
   command without a number takes (§4 item 2), or that a main-session revise call names, and for no other. `stateAt()`
   runs only for the prompts of phase commands without a number; it reads the Gate logs from the `change.md` files and
   needs §9 times only for the rows dated the day of such a prompt (§4 item 3, with the main-session files of §2 read for
   them). Otherwise §9 times of a change without entries are derived only when a prompt or a revise call names it.
   `history.ts` runs `git log` at most once per command.
4. **Gate events.** `gate approve`, `gate record`, `change revise` and `change stop` call `usageForGateEvent()` after their
   refusal checks and `appendUsageEntry()` after their own writes, in the order of C004-IF-001, Gate events; a missing
   folder gives an entry with null figures and WARN-CLI-002 (C004-CON-01).
5. **Tests.** The pure stages are tested by tables built from the Given steps of the CAP-01 scenarios, with synthetic
   facts; the reader is tested on sample JSONL files; the end-to-end scenarios (C004-TS-113 with its marker strings, the
   gate commands) run the CLI on a fixture workspace with a fixture transcript folder set through `CLAUDE_CONFIG_DIR`.

## Consequences

- Good: each rule of C004-IF-003 has one module and one test table; the gate engine sees two functions; the estimator
  depends on the record and on `openWindowFigures()` only (architecture §8.1).
- Good: item 3 keeps a gate event's work to its period read: an archived change that no prompt of the period names
  costs at most the read of its Gate log, for the state at the time of a phase command without a number, and no
  transcript work.
- Good: no stage looks ahead. The change that a prompt names never depends on a later prompt, so an entry written between
  the `/architect:new` and `/architect:ideate` prompts counts each request as a later entry does, once (C004-INV-05,
  C004-TS-165), and `entry.ts` never recomputes an earlier entry.
- Bad: more files than the measuring script, and the facts of `reader.ts` are a contract between modules that the tests
  must pin.
- Bad: a phase command without a number makes `naming.ts` depend on the Gate log state at the prompt's time, so its
  scenario table (C004-TS-166) needs `stateAt()` fixtures with timed rows, and a prompt on the day of a Revise
  or Stop row can make the reader open main-session files outside the period read (C004-IF-003 §2).
- **One function per rule.** The naming rule of §4 lives only in `naming.ts`, the state of a change at a time only in
  `stateAt()` of `history.ts`, and the turn rule of §5.3 only in `changeOfTurn()` of `assign.ts`, each with its own scenario
  table (C004-T-006). The rules are settled by the G2 correction (CR-15, CR-16); a later revision of §4 or §5.3 replaces a
  function and its table, and changes neither the record nor the entry format.
- **The one-time extraction fixes the rule.** C004-T-009 appends the baseline entries of CHG-005 to CHG-007 (Q-stats-01,
  Q-stats-02) under the rule in force when it runs, and a change with entries is never recomputed (Q-baseline-01;
  C004-INV-02). P-01 had CR-15 and CR-16 settled before it (Q-extraction-01), so it runs under the corrected rule. The
  developer backup (C004-ADR-006) still runs before it, so that a re-extraction from the copy stays possible if a later
  revision changes §4 or §5.3.
- Components: C004-COMP-006, C004-COMP-007, C004-COMP-002 (two calls); constraints C004-CON-07, C004-CON-08, C004-CON-09,
  C004-CON-10.
