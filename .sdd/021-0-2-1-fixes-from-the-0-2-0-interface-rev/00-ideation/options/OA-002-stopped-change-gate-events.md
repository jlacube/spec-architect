---
id: C021-OA-002
artifact: ideation/option-analysis
change: CHG-021
phase: 00-ideation
status: draft
title: "Gate events on a stopped change"
---

# C021-OA-002 — Gate events on a stopped change

## Problem

Deviation D4 of the interface review (`docs/chg004-evidence.md`, section DOD-G-04): two contract texts of CHG-004
disagree. `usage-reading.md:216` says that a stopped change accepts no gate event (ERR-CLI-014); `sdd-cli-delta.md:61` says
that the refusal checks stay as today. Decide what `change revise`, `gate record` and `change stop` do on a stopped change.

State today:

- Only `gate approve` refuses a stopped change (`src/gate/gate.ts:216`). `record()`, which serves the three other
  commands, does not check the status (`src/gate/gate.ts:274-291`).
- **A stopped change cannot be resumed.** The state machine gives `stopped` no way out
  (`.sdd/_archive/001-architect-agent-suite/10-spec/40-domain/state-machines.md` §2), no command sets a change back to
  `active`, and ERR-CLI-014 advises "Create a new change". `change revise` on a stopped change sets the phase
  `in-revision` but leaves the change `stopped`, so `gate approve` refuses that phase and `sdd archive` refuses the change
  (`src/archive/plan.ts:238`). The one way back is to edit `change.md` by hand.
- C001-INV-06 already says that a stopped or archived change accepts no phase start, gate or task update.
- **The shipped Stop procedure uses two commands:** `gate record --decision stop`, then `change stop`
  (`plugins/architect/skills/gate-protocol/SKILL.md:72`). The first already stops the change, so the second always runs on
  a stopped change. Today it writes a second Stop row in the Gate log and, with usage reading on, a second usage entry.

Binding: C001-REQ-815 (a Stop records reason and date), C001-INV-06, existing 0.2.0 workspaces, a small fix release.

Out of scope: deviation D3 (the phase of a Stop entry); `sdd task set` and the defect commands, which do not check for a
stopped change either.

## Criteria

| Criterion | Weight |
|---|---|
| Agrees with the change lifecycle | 30% |
| Compatible with the 0.2.0 procedure and workspaces | 25% |
| Clean Gate log and usage record | 20% |
| Small fix | 15% |
| Clear outcome for the user | 10% |

## Candidates

- **A — Refuse all three:** each of the three commands fails with ERR-CLI-014 on a stopped change and writes nothing. The
  Stop procedure is cut to one command.
- **B — Refuse revise, repeated stop does nothing:** a revise fails with ERR-CLI-014 and writes nothing. A stop, by either
  command, succeeds, says that the change is already stopped, writes nothing and keeps the first reason and date.
- **C — Keep the behaviour, correct the text (do less):** all three stay accepted; the living contract says so in place of
  the sentence of `usage-reading.md`.
- **D — Add a resume command:** a new command sets a stopped change back to `active`; until then the three are refused.
- **E — Accept with a warning:** the three commands work as today and print a warning; no usage entry is written.

## Scores

| Candidate | Agrees with the change lifecycle | Compatible with the 0.2.0 procedure and workspaces | Clean Gate log and usage record | Small fix | Clear outcome for the user | Weighted |
|---|---|---|---|---|---|---|
| A — Refuse all three | 5 | 3 | 5 | 3 | 3 | 4.00 |
| B — Refuse revise, repeated stop does nothing | 4 | 5 | 5 | 4 | 4 | 4.45 |
| C — Keep the behaviour, correct the text | 1 | 5 | 2 | 5 | 2 | 2.90 |
| D — Add a resume command | 2 | 4 | 4 | 1 | 5 | 3.05 |
| E — Accept with a warning | 2 | 4 | 3 | 4 | 3 | 3.10 |

- **Lifecycle.** A is C001-INV-06 and `usage-reading.md:216` to the letter. B records no gate event either, but answers a
  repeated stop with success instead of ERR-CLI-014 (4). C contradicts C001-INV-06. D adds a transition that the state
  machine does not have. E still changes a stopped change.
- **Compatible.** The second command of the shipped Stop procedure fails under A wherever the 0.2.0 text is still in use,
  after a Stop that was in fact recorded; under B it goes through. B takes away no working route: a revise of a stopped
  change leads nowhere today.
- **Records.** A and B leave one Stop row and one entry per Stop. C keeps the double rows and entries. E keeps the double
  Stop rows.
- **Small.** B is one status check in `record()`, before the usage reading, and one output line. A also changes the
  procedure, including the sentence on `change stop` that a CHG-020 test holds word for word
  (`tests/integration/chg020/rules.ts:64`) and the Copilot wiring. D needs a command, its guard row, a lifecycle change
  and tests.
- **Clear.** Under A a normal Stop run by the 0.2.0 text ends with "Create a new change". Under B the second command says
  that the change is already stopped. C lets a revise look successful although nothing can follow it.

## Sensitivity

- B leads A by 0.45. Moving weight from "Compatible with the 0.2.0 procedure and workspaces" to "Agrees with the change
  lifecycle" makes them equal only at 10 % and 45 %, which is not plausible for a fix release.
- If the two-command procedure were gone everywhere, A would score 5 on compatibility and lead with 4.50. That could
  hold in a later release, not in 0.2.1.
- C, D and E are at least 0.90 behind A and 1.35 behind B; no change of one score puts one of them first.
- If P-01 wants stopped changes to be resumable, D becomes a feature of its own. B does not stand in its way.

## Presented

1. B — Refuse revise, repeated stop does nothing (Recommended)
2. A — Refuse all three

## Recommendation

**B** (4.45 against 4.00 for A): it ends the revise that leads nowhere, keeps one Stop row and one usage entry per Stop, and
the shipped two-command Stop goes on working. No near tie. For the specification:

- The check covers `archived` as well as `stopped`, as in `gate approve`, for a change whose archive was interrupted.
- It runs before the usage reading, so a refused or repeated command adds no usage entry.
- The contract states both cases, so that the two texts of D4 no longer disagree.

## Rejected

- C — Keep the behaviour, correct the text: contradicts C001-INV-06 and keeps a revise that can never be approved (2.90).
- D — Add a resume command: a new feature with a lifecycle change, too large for a fix release (3.05).
- E — Accept with a warning: still changes a stopped change and leaves double Stop rows (3.10).
