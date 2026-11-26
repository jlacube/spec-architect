---
id: "C004-SPEC-GLOSSARY"
artifact: spec/glossary-delta
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Glossary delta

Terms that CHG-004 adds to `_constitution/glossary.md`. CLI subcommand names and file formats are set in
`50-interfaces/`; the terms below name them by their role.

## 1. Domain terms
| Term | Definition |
|---|---|
| Session transcript | A JSONL file in which Claude Code records one main session, or one subagent of it, on the local machine, in its project folder for the repository (E-109, E-110, E-112) |
| Request | One model call recorded in a session transcript, counted once per message ID with its token usage (E-109) |
| Turn | The part of a main session from one prompt of P-01 to the next |
| Dispatch | One subagent that the conductor starts, with all its requests |
| Specialists' `sdd` calls | Shell calls made in dispatches whose command runs the sdd CLI, counted for every dispatch, a subagent outside the nine specialists under the role `other`; shell calls of main sessions do not count (C004-IF-003 §6; E-107) |
| Total (tokens) | Input + cache creation + output tokens; cache reads stand apart, and cache reads and output are shown beside the total (DEC-005) |
| Waiting for P-01 | The time while an interview round or a gate is open to P-01, and the time from the end of a conductor turn to P-01's next prompt (E-111) |
| Working time | The elapsed time of a phase window less the waiting for P-01 (DEC-005 item 1) |
| Gate event | An approval, a Revise or a Stop of a phase as the sdd CLI records it |
| Phase window | For one change and phase, the time from the event that opens it to the gate event that closes it. Opened by the first `/architect:ideate` prompt that names the change (`00-ideation`; by number, or without a number as a phase command, C004-IF-003 §4; a `/architect:new` prompt opens none), by the first approval of the preceding phase, or by a Revise of the phase; closed by the next approval of the phase, a Stop, or a Revise of the phase, which closes the open window and opens one of its own kind at the same time (C004-IF-003 §7). A re-approval of the preceding phase opens no window, so a phase re-approved in the gate of a correction or revision opened on an earlier phase closes none; that work counts in the window of the Revise. While an earlier phase is revised, the open window of a later phase is suspended: from the Revise of the earlier phase to its re-approval the later window holds no time, and it resumes at that re-approval, so no request falls in two windows (C004-INV-05) |
| Phase command | `/architect:ideate`, `/architect:specify`, `/architect:plan` or `/architect:revise`: a slash command of the suite that works on one change and, typed without a change number, takes the single change that qualifies for it; for usage reading, such a prompt names that change, read at the prompt's time from the Gate logs, the gate commits and the time each change was created, so that a change created after the prompt never qualifies, and none when zero or several qualify (C004-IF-003 §4). `/architect:new` is no phase command |
| Revise call (of a turn) | An sdd shell call of a main session, `change revise` or `gate record … --decision revise`, that reopens a phase of a change; from it on, its turn counts for that change whatever its prompt names (C004-IF-003 §5.3). Not the Revise command of the constitution glossary, which is `/architect:revise` |
| Revision kind | The kind of a phase window: `first pass` (no Revise opened it), `correction` or `revision` (opened by a Revise of that kind) |
| Assignment rule | The rule of C004-REQ-107 to C004-REQ-110 that gives each request a change, a phase window and a revision kind (OQ-8) |
| Unassigned totals | The totals of the requests to which the assignment rule gives no change or no phase window (C004-REQ-110) |
| Role (usage) | The source of a request in the usage figures: `main` for a main session, the name of one of the nine specialists for its dispatches, `other` for any other subagent; a fixed list, so no name read from a transcript is written (C004-IF-002) |
| Usage reading | The row `Read session usage` of the `## Usage` table of the constitution, which allows the sdd CLI to read session transcripts (C004-REQ-101); "on" when it reads `yes` |
| Usage record | The file in `.sdd/` to which the sdd CLI appends one usage entry per gate event (Q-record-01); it keeps extracted figures only, never transcripts, and ranges and profile baselines are read from it alone (Q-stats-01); place and format in `50-interfaces/` |
| Usage entry | One appended item of the usage record (`domain-model.md`) |
| Usage verb | The sdd subcommand that totals session transcripts into usage entries; name in `50-interfaces/` |
| Baseline entry | A usage entry computed afterwards for a change approved before its usage entries existed (C004-REQ-111) |
| Baseline change | A change whose baseline entries make up the profile baseline of its profile: fixed in C004-NFR-101 as CHG-007 (full), CHG-005 and CHG-006 (lite). Baseline entries of any other change count in ranges only |
| Profile baseline | For one profile, the mean of the values of its baseline changes that have usage entries, each value taken from the change's first phase window to its last G3 approval and read from the usage record only (OA-003; Q-stats-01) |
| Range | The lowest and the highest recorded value of one phase, profile and revision kind, with the number of changes behind them (DEC-003) |
| Estimate verb | The sdd subcommand that prints a range (C004-REQ-112); name in `50-interfaces/` |
| Critique, first critique | A critic review of a phase; the first critique of a phase reviews the whole phase |
| Fix round | The author dispatches that fix the findings of one critique |
| Alignment | A dispatch that makes the files of a phase agree with each other after a fix round |
| Re-review | A critique after a fix round, or of a phase in revision, scoped to its input pack (C004-REQ-206) |
| Round budget | The rules of C004-REQ-201 to C004-REQ-204 on when a re-review runs |
| Correction | A change to an approved phase, or at a gate, that meets the correction criteria. It is open from its revise command to the approval of its gate, or to the switch, whichever comes first |
| Switch | A revise with the kind `revision` of the phase of an open correction: it ends the correction and starts the full revision path (C004-REQ-302) |
| Correction criteria | The change replaces a value or a wording with one that P-01 gave, adds and removes no ID, and adds or changes no behaviour (DEC-001) |
| Correction path | The handling of a correction: one author, no critic, one gate for every affected phase (C004-REQ-301, C004-REQ-304 to C004-REQ-309) |
| Full revision path | The handling of every revision that is not a correction: the authors, a re-review, and the gate of each phase |
| Old value | The value or wording that a correction replaces |
| Changed IDs | The IDs added, modified or removed in a phase since a baseline: its last approval, a git commit, or its review baseline (C004-REQ-402) |
| Linked IDs | The IDs one trace edge away from a changed ID, in either direction, counting mentions in text only, not in code or quotes (E-101) |
| Review baseline | The content hashes of every ID of a phase, stored when a critique is dispatched (C004-REQ-403, C004-REQ-502) |
| Input pack | A generated file for one dispatch with the text of the changed, named and linked IDs, the removed IDs and the open findings (C004-REQ-405); outside the approval hash, the stale check, the lint and the trace (C004-REQ-406) |
| Check command | The sdd subcommand that runs the lint, writes the trace, runs the stale check and writes the status, in that order (C004-REQ-210); name in `50-interfaces/` |
| Post-gate error count | The count of C004-NFR-301 for one change |
| Pass line | The highest post-gate error count among the baseline changes of the same profile (Q-quality-01; C004-NFR-301) |
| Planted-defect eval | A critic eval on a fixture with defects placed on purpose, graded by the planted defects that the report finds (E-116) |
| Scoped brief, whole-phase brief | The two briefs of a planted-defect eval pair: a re-review with an input pack, and a review of the whole phase |
| Plain session | A Claude Code session without Architect that plans the same change (DEC-005) |
| Measured pair | One small change planned once with Architect and once in a plain session, both measured (DEC-005; OQ-10) |

## 2. System names (allowed after `THE` in EARS statements)
| Name | Component |
|---|---|
| constitution template | `plugins/architect/templates/constitution/constitution.md` (E-115) |
| next release notes | The release notes of the next Architect release, which CHG-004 makes (DEC-004) |
| eval spend check | The done-check of the plan task that runs the planted-defect eval pair: it sums the recorded costs of the task's eval sessions after each call of the runner (C004-NFR-104; C004-IF-007 §2); a plan item, not part of the plugin |
