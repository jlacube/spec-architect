---
id: "C010-IF-008"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-008 — Task report, defect record and reporting commands

Delta to C001-IF-03 §3 (task frontmatter), C001-IF-02 (defect), C005-IF-003 §3 (Reporting protocol) and C005-IF-005 §2 (report
fields). Provider: C010-COMP-010, for §4 C010-COMP-006, for §5 C010-COMP-018. Consumers: the implementer, the conductor, P-01.

## §1 Task report

| Value | Option of `task set` | Full: key of `report` | Lite: field of the task section |
|---|---|---|---|
| commit | `--commit` | `commit` | `- **Commit:**` |
| note | `--note` | `notes` | `- **Notes:**` |
| completion date | set by the status `done` | `completed_at` | `- **Completed at:**` |
| blocked reason (new) | `--reason` | `blocked_reason` | `- **Blocked reason:**` |
| failing run (new) | `--failing-run` | `failing_run` | `- **Failing run:**` |

```yaml
report: { commit: null, completed_at: null, notes: "parser done", blocked_reason: "waiting for the test account", failing_run: "C004-TS-040, run of 2026-12-10 09:20, exit code 1" }
```

- The two new keys and fields are written when they get their first value; a task without them is complete. A report written before
  CHG-010 keeps the text `blocked: …` in its note.
- A failing run says which test failed and in which run. The CLI checks only that the text is there.
- **Lite field value.** A text that holds a line end, starts or ends with white space or starts with `"` is written as a JSON string in double
  quotes; every other text stands as it is. A value that starts with `"` and reads as a JSON string is that string.
- All five fields are outside the approval hash under both hash rules (C010-IF-005 §1).

## §2 Calls of `task set`

| Call | Effect |
|---|---|
| with `--status` | the state machine as before; `--reason` is required for `blocked` and has no effect with another status, as before. A failing run stays until a call gives another one; the blocked reason goes when the task leaves `blocked`, and the note stays (`../40-domain/state-machines.md` §4) |
| without `--status`, with at least one of `--note`, `--commit`, `--failing-run`, `--reason` | the given values are replaced, everything else in the file stays byte for byte; `--reason` needs a blocked task (ERR-CLI-003 `--reason without --status needs a blocked task`) |
| without any of these | ERR-CLI-003 |

## §3 Defect record

Form: C010-IF-007, in `change.md` one flow map per defect, mirrored in `registry.json` with the same keys.

- `defect add` writes the role of `--by` as `reporter`. Without `--by`, or with a blank one, ERR-CLI-003 `--by <role> is required: the role that
  found the defect, for example implementer`.
- `defect update` needs an open defect and at least `--evidence` with `--at`, or `--cause` with `--cause-state`. The evidence gets the next
  number; the cause replaces an earlier one. `--by` is the author of both.
- `--shown-by <n>` names evidence by number, that of the same call included. `--cause-state confirmed` without one, or with a number that the
  record lacks, is ERR-CLI-033.
- `defect close` and `defect reopen` leave evidence and cause as they are.

```yaml
defects:
  - { id: D-001, ref: C004-REQ-101, summary: "the last row is missing", reporter: implementer, date: 2026-12-08, status: open, resolution: null, closed_at: null, evidence: [{ n: 1, kind: reading, at: "src/export.ts:41", by: implementer, date: 2026-12-10 }], cause: { text: "the loop ends one row early", state: confirmed, shown_by: [1], by: implementer, date: 2026-12-10 } }
```

## §4 Revision and defects

Holds for `change revise` and `gate record --decision revise` on `10-spec` and `20-plan`, whatever the kind; on `00-ideation` the options are
accepted and nothing is required.

| Open defects of the change | Call | Result |
|---|---|---|
| none | — | as before |
| one or more | neither `--defect` nor `--no-defect` | ERR-CLI-032 |
| one or more | `--no-defect` | accepted; with `--defect` together ERR-CLI-003 |
| any | `--defect <D-id>` for each defect that causes the revision | each must be an open defect of the change (ERR-CLI-003); when one has no `confirmed` cause and the call gives neither P-01's words nor a source, ERR-CLI-031; words without their source, a source without words, or a source without a logged answer is ERR-CLI-027 |

P-01's words: `--note` with `--source <Q-id>` in `change revise`; `--note` alone in `gate record`, where the gate is the source. The gate is one only while
it is open: the phase is `in-review`, or `in-revision` by an open correction (C010-IF-003 §5). In every other state `gate record --note` is
ERR-CLI-027, so that P-01's words need a logged answer whichever of the two commands runs. What P-01 types with `/architect:revise` is logged first (C010-REQ-108) and then passed on as `--note`; `--reason` takes text
of the conductor only. They hold for this call only: nothing that a later revision reads is stored with the defect. The row and the entry that the call writes: C010-IF-006 §5.

## §5 Reporting protocol of `handoff.md`

Both hand-off templates and the planning skill give this block in place of that of C005-IF-003 §3, after the sentence on the one-time
install and one more: "Write each text into its file first, then run the command; the file may be written over the next time."

```bash
npm install -g architect-sdd@{{VERSION}}
sdd task set <task-id> --status in-progress
sdd task set <task-id> --status done --commit <sha> --note-file .sdd/_texts/<task-id>-note.txt
sdd task set <task-id> --status blocked --reason-file .sdd/_texts/<task-id>-reason.txt
sdd defect add --ref <ID> --by implementer --summary-file .sdd/_texts/<task-id>-defect.txt
```

A hand-off of a plan approved before CHG-010 keeps its text: its notes and reasons still work as arguments, and its `defect add` is
refused once with the missing option.
