---
id: C004-OA-008
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "Module structure of the usage engine and the window assignment"
---

# C004-OA-008 — Module structure of the usage engine and the window assignment

## Problem

C004-COMP-006 names five parts under `src/usage/` (setting reader, transcript reader, assignment rule, measures, record
store) and C004-COMP-007 the estimator `src/usage/estimate.ts`. The gate engine (C004-COMP-002) asks the usage engine for
the entry of a gate event before it writes `change.md` and has it appended afterwards (C004-IF-001, Gate events, steps 2
and 4). Open:

- the module boundaries and what passes between them;
- how "the windows of every change" (C004-IF-003 §5.1) are obtained at a gate event without deriving the gate times of §9
  for every change of the workspace that has no entry;
- how the naming rule (§4) and the turn rule (§5.3) are carried and can change. The G2 correction settled the two critic
  majors on them (CR-15, CR-16, `10-spec/90-critic-report.md`; Q-extraction-01; C004-REQ-107): a `/architect:new` prompt
  names a change only by number, so no prompt's change depends on a later prompt; a phase command without a number names
  the change that the command takes, from the Gate log state at the prompt's time; and a turn's own revise call moves the
  turn from that call on. This analysis does not redesign them.

What binds the choice:

- C004-CON-07 to C004-CON-10; C004-INV-02 (append-only record) and C004-INV-05 (a request counts once).
- C004-DOD-001: every untagged scenario of C004-CAP-01 (C004-TS-101 to C004-TS-167) is an automated test.
- The CLI is synchronous and each call is one process (architecture §5); the reader is that of C004-ADR-002.
- The measuring script is one file with module-level state and a fixed window table (`scripts/measure/session-usage.mjs:31`
  › `WINDOWS`, `:54` › `notes`); the CLI does not import it (architecture §9.2).

## Criteria

| Criterion | Weight |
|---|---|
| Testable against the scenarios | 30% |
| Room for a rule revision | 25% |
| Little work per command | 20% |
| Low effort from the script | 15% |
| Clear dependency direction | 10% |

- **Testable against the scenarios:** each rule of C004-IF-003 §4 to §7 and §9 can be tested from the Given steps of the
  CAP-01 scenarios without transcript files.
- **Room for a rule revision:** a revision of §4 or §5.3, such as the G2 correction of CR-15 and CR-16, changes few modules
  and no stored data.
- **Little work per command:** a gate event reads its period once and derives windows only where they can matter.
- **Low effort from the script:** code of the measuring script carries over.
- **Clear dependency direction:** the gate engine and the estimator depend on the usage engine, which depends on the
  workspace model and the platform paths only (architecture §8.1).

## Candidates

- **A — Staged pipeline of pure stages:** the reader turns files into facts; pure stages follow (naming, windows, turns
  and assignment, measures, entry); input and output sit at the edges (reader, git, record).
- **B — One-module port of the measuring script:** `src/usage/engine.ts` adapted from the script, the fixed window table
  replaced by windows from the record.
- **C — Streaming state machine:** one pass over a time-ordered merge of every file of the period, with live state (the
  change of each session, the open windows) that assigns each request as it arrives.
- **D — Persisted digest cache:** per-session digests written to a store and updated at each command; the rules run over
  the digests.
- **E — Module shared with the measuring script:** the script's reading and window code moved into a JavaScript module
  that both the script and the CLI import.

## Scores

| Candidate | Testable against the scenarios | Room for a rule revision | Little work per command | Low effort from the script | Clear dependency direction | Weighted |
|---|---|---|---|---|---|---|
| A — Staged pipeline of pure stages | 5 | 5 | 4 | 3 | 5 | 4.50 |
| B — One-module port of the measuring script | 2 | 2 | 3 | 5 | 3 | 2.75 |
| C — Streaming state machine | 3 | 1 | 5 | 2 | 4 | 2.85 |
| D — Persisted digest cache | 4 | 2 | 5 | 2 | 3 | 3.30 |
| E — Module shared with the measuring script | 3 | 3 | 3 | 4 | 2 | 3.05 |

- **A:** *Testable 5* — naming, windows, turns, assignment, measures and entries take plain facts and return plain values.
  *Revision 5* — §4 and §5.3 each sit behind one function; the reader keeps per prompt its time, command word and
  by-number change, from which every rule of §4 is computed after the read. *Work 4* — one read per file; windows only
  for the changes that a prompt (by number or as a phase command without one) or a revise call of the files names. *Effort 3*
  — more modules than the script, though its formulas (dedupe by `message.id`, the 15-minute silence) carry over.
- **B:** *Testable 2* — the rules share state in one module and are tested through it. *Revision 2* — a rule change
  touches the whole module. *Work 3* — the script reads every file of the folder. *Effort 5*.
- **C:** *Revision 1* — the settled rules already need facts that a single forward pass does not have when it reaches a
  request: a phase command without a number needs the Gate log state at the prompt's time, where a row of that day that
  gets no time lies at the next timed row (§4 item 3) and a Revise row falls back to a `/architect:revise` prompt found
  before the next approval (§9 item 2); each further revision would add such cases. *Work 5* — one pass, minimal memory.
  *Effort 2*.
- **D:** *Revision 2* — stored digests must be rebuilt when a rule changes. *Work 5*.
- **E:** *Dependency 2* — the bundle would depend on a file outside `src/`; *Revision 3* — the script and the CLI change
  together.

## Sensitivity

B overtakes A only when the effort weight passes about 55 % (the other weights scaled down); C overtakes A only when the
work weight passes about 70 %. Neither is plausible: the 67 scenarios of C004-CAP-01 make testability the larger cost, and
a gate event reads only its period (C004-IF-003 §2).

## Presented

1. A — Staged pipeline of pure stages (Recommended)
2. C — Streaming state machine
3. B — One-module port of the measuring script

## Recommendation

**A.** It makes each rule of C004-IF-003 testable on its own and keeps the naming and turn rules that the G2 correction
settled (CR-15, CR-16) in replaceable functions. No near tie: A leads C by 1.65.

## Rejected

- D — Persisted digest cache: writes from read-only commands such as `estimate` (C004-IF-001) to a store that
  C004-IF-004 §5 does not list, and keeps derived transcript data beyond the command, against the intent of C004-CON-08.
- E — Module shared with the measuring script: architecture §9.2 keeps the script as it is and out of the CLI.
