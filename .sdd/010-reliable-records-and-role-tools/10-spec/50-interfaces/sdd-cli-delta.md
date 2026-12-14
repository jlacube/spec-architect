---
id: "C010-IF-001"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: CLI
---
# C010-IF-001 — sdd CLI additions and changes (delta to C001-IF-01, C002-IF-007 and C004-IF-001)

Every command of these contracts keeps its arguments, output and exit codes except where a row below says otherwise. Global
options, error form, write discipline, change lookup (C005-IF-001) and executable lookup apply unchanged. The verbs of the
glossary: registration verb `sdd review register`, clock verb `sdd now`, commit verb `sdd commit`. Providers: C010-COMP-001 to
C010-COMP-011.

## Synopsis

`<text>` and `<line>` are free text of several lines or of one; each option that takes one also has the file form
`--<option>-file <path>` (C010-IF-009).

```text
sdd now [--json]
sdd review register <NNN> <file>
sdd item set <NNN> <phase> --item <line>… --state open|fixed|resolved|rejected|waived --by P-01|conductor|critic [--reason <text>]… [--where <places>]… [--note <text>]… [--source <Q-id>]
sdd decision add <NNN> --by P-01|conductor [--decision <line>] [--ref <ID>] [--reason <text>] [--note <text>] [--source <place>]…
sdd commit <file>…
sdd gate show <NNN> <phase> [--propose <line> --propose-reason <line>]…
sdd gate approve <NNN> <phase> --note <text> [--reason <text>] [--waive <line> [--waive-note <text>]]… [--by <line>] [--usage <line>] [--commit]
sdd gate record <NNN> <phase> --decision revise|stop [--note <text>] [--reason <text>] [--kind correction|revision] [--defect <D-id>]… [--no-defect]
sdd gate constitution --decision approve|approve-with-waivers|revise|stop --note <text> [--reason <text>] [--by <line>]
sdd change new "<title>" [--title-file <path>] [--profile lite|full] [--kind greenfield|brownfield|mixed]
sdd change revise <NNN> <phase> [--reason <text>] [--note <text>] [--source <Q-id>] [--kind correction|revision] [--defect <D-id>]… [--no-defect]
sdd change stop <NNN> [--reason <text>] [--note <text>] [--source <Q-id>]
sdd task set <T-ID> [--status <s>] [--commit <sha>] [--note <text>] [--reason <text>] [--failing-run <text>]
sdd defect add --ref <ID> --summary <text> --by <line>
sdd defect update <D-id> --change <NNN> --by <line> [--evidence run|reading|test] [--at <line>] [--cause <text>] [--cause-state suspected|confirmed] [--shown-by <n>]…
```

## Commands

| Command | Arguments / options | Effect | Requirements |
|---|---|---|---|
| `now` | `--json` | Prints the current time. Needs no workspace, writes no file and is no writing subcommand. CHG-020 builds it to this row and to "Output" (C020-IF-005, `now`; *revised 2026-12-14*) | C010-REQ-405 |
| `review register` | `<NNN> <file>`: the path of a review file of the change | Checks the file against the strict form and adds its entries to the state log (C010-IF-004 §3, §5). ERR-CLI-024 | C010-REQ-103, C010-REQ-104 |
| `item set` | `<NNN> <phase>`; `--item`, repeatable: an item of the phase (C010-IF-006 §2); `--state` and `--by`: the state and its author, both required; `--reason`, required for `--by conductor`: for `fixed` what was changed; `--where`, required for `fixed`: the IDs or paths that were changed, separated by commas; `--note` and `--source`: P-01's words and the question that holds them, required for `--by P-01` and refused for another author. `--reason`, `--where` and `--note` are each given once, for all items, or as often as `--item`, the k-th for the k-th item; another number is ERR-CLI-003. `--by critic` is always refused, because the critic has the registration; the message names who may set the state | Sets the state of each item and adds one entry per item, all or none, each with the texts of its item. One call so records the ticks of an acceptance list or the fixes of a round. In an old-report change only a waiver of P-01 and its withdrawal are accepted for a finding. Which author may set which state from which: `../40-domain/state-machines.md` §1 and §2. ERR-CLI-026, ERR-CLI-027, ERR-CLI-030; ERR-CLI-037 (Marked text, below) | C010-REQ-107, C010-REQ-109, C010-REQ-110, C010-REQ-212 |
| `decision add` | `<NNN>`; exactly one of `--decision` (one sentence) and `--ref` (the ID of a DEC or ADR file that the workspace defines); `--by`; for P-01 `--note` and one `--source <Q-id>`; for the conductor at least one `--source`; `--reason`: the conductor's reason beside the decision, optional for either author | Adds one decision entry. ERR-CLI-027; ERR-CLI-003 for an unknown `--ref`; ERR-CLI-037 (Marked text, below) | C010-REQ-107, C010-REQ-110 |
| `commit` | one or more files; no other option than `--cwd` and `--json` | Commits the records in the named files (C010-IF-010 §2 to §4). ERR-CLI-035, ERR-CLI-036 | C010-REQ-406, C010-REQ-407, C010-REQ-408 |
| `gate show` | adds `--propose` with `--propose-reason`, repeatable: the k-th reason belongs to the k-th item, and both are given equally often | Prints the summary of C010-IF-006 §4. Writes nothing. ERR-CLI-030 for an unknown item | C010-REQ-114, C010-REQ-116, C010-REQ-205, C010-REQ-208, C010-REQ-209 |
| `gate approve` | adds `--reason`; adds `--waive-note`, repeatable: the k-th note holds P-01's words for the k-th `--waive`. Given never, each item gets the text of `--note`; given at all, it is given as often as `--waive` | As before with the checks of C010-IF-006 §3; records the waivers and the decision in the state log (C010-IF-003 §4), hash, rule number and file hashes (C010-IF-005 §4) and the row of C010-IF-006 §5; `--commit`: C010-IF-010 §5, the walk of C018-IF-003 first. `change.md` gets no new `waivers` entry. ERR-CLI-037 (Marked text, below) | C010-REQ-106, C010-REQ-107, C010-REQ-201, C010-REQ-202, C010-REQ-205, C010-REQ-206, C010-REQ-210, C010-REQ-212, C010-REQ-213, C010-REQ-410, C010-REQ-411 |
| `gate record` | `--note` is no longer required: at least one of `--note` and `--reason`; adds `--defect` (repeatable) and `--no-defect` for `revise` | As before, and a decision entry. With `--note` the author is P-01 and the source the gate of the phase, which has to be open: the phase is `in-review`, or a correction of it is open (C010-IF-003 §5). Otherwise the call ends with ERR-CLI-027, and `change revise` or `change stop` takes the words with a question as source. Defects: C010-IF-008 §4. ERR-CLI-037 (Marked text, below) | C010-REQ-110, C010-REQ-213, C010-REQ-306, C010-REQ-307, C010-REQ-308 |
| `gate constitution` | `--decision` and `--note` required; `--by`: the approver, default the git user name | Records the decision at G0 (C010-IF-006 §7). ERR-CLI-037 (Marked text, below) | C010-REQ-214, C010-REQ-215 |
| `change new` | the title as positional or `--title-file` | As before | C010-REQ-401 |
| `change revise` | `--reason` is no longer required: at least one of `--reason` and `--note`; `--note` needs `--source <Q-id>`; adds `--defect` and `--no-defect` | As `gate record --decision revise`, the author being P-01 with `--note` and the conductor without. ERR-CLI-037 (Marked text, below) | C010-REQ-213, C010-REQ-306, C010-REQ-307, C010-REQ-308 |
| `change stop` | as `change revise` without the defect options; `--source` also takes the gate of the current phase (`G1`, `G2`, `G3`), whose row the command writes, while that gate is open (C010-IF-003 §5) | As before, and a decision entry. ERR-CLI-037 (Marked text, below) | C010-REQ-110, C010-REQ-213 |
| `task set` | `--status` is no longer required; adds `--failing-run` | C010-IF-008 §2 | C010-REQ-301, C010-REQ-303, C010-REQ-309 |
| `defect add` | `--by` is required: the role that found the defect | C010-IF-008 §3 | C010-REQ-304 |
| `defect update` | `<D-id>`, `--change`, `--by` required; `--evidence` with `--at`, `--cause` with `--cause-state`, or both pairs; `--shown-by`, repeatable | Adds evidence, a cause or both to an open defect (C010-IF-008 §3). ERR-CLI-033; ERR-CLI-003 for a closed or unknown defect | C010-REQ-302, C010-REQ-305, C010-REQ-310 |
| `stale check` | unchanged | As before by the rule of each stored hash, and names the phases whose links are not protected (C010-IF-005 §5) | C010-REQ-203, C010-REQ-204, C010-REQ-218 |
| `check` | unchanged | As before, and the line and the label of C010-IF-005 §5 and C010-IF-006 §1. An unknown rule number ends it before its first step, so nothing is written (C010-IF-005 §1) | C010-REQ-204, C010-REQ-205, C010-REQ-218 |
| `hash` | unchanged | Prints the hash by the rule of C010-IF-005 §5 | C010-REQ-203 |
| `review-baseline` | unchanged | As before by rule 2, with the rule number | C010-REQ-202 |
| `pack` | unchanged | As before, with the changes of C010-IF-004 §8 | C010-REQ-115 |

**Marked text.** *Revised 2026-12-14 (CHG-020).* CHG-020 builds the text check of C020-IF-005 into `gate approve`, `gate record`,
`change revise` and `change stop` before this change. Here it reads every option that C010-IF-009 §4 marks in its column "Mark": the options
that CHG-010 adds to these four (`--reason` of `gate approve` and `gate record`, `--note` of `change revise` and `change stop`,
`--waive-note`) and the texts of `gate constitution`, `item set` and `decision add` that hold P-01's words or the reason beside them, each
in the text that the file form gives (C010-IF-009 §2). Its place in the order of the refusals, and why the three further commands take it:
C010-IF-009 §4. A refused call ends with ERR-CLI-037 and writes nothing.

**Stopped and archived changes.** `review register`, `item set` and `decision add` refuse both (ERR-CLI-014). `defect update` follows
`defect close`: it refuses an archived change and works on a stopped one. `commit` takes no change; which files it takes is set in
C010-IF-010 §3. All other commands decide as before.

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Success; also `commit` when no named file has an open edit, and a call that ends with WARN-CLI-005 or WARN-CLI-006 |
| 2 | Usage error or refused operation, ERR-CLI-037 included; nothing is written, no commit is made. One exception, as before: a gate commit that fails after the approval leaves the approval recorded (C010-IF-010 §5) |
| 3 | Internal error (ERR-CLI-016) or failed write (ERR-CLI-017) |

## Output

- `now`: two lines, `local 2026-12-10T14:03:22+01:00` and `utc 2026-12-10T13:03:22Z`; with `--json` `{ "local": "…", "utc": "…" }`.
- `review register`: `registered: reviews/10-spec-r2.md — 1 new finding, 1 resolved, 1 open`.
- `item set`: one line per item, `CR-2: open → fixed`.
- `decision add`: `recorded: decision C010-DEC-001` or `recorded: decision "CSV stays the only export format"`.
- `commit`: `committed: <short sha> (<n> files)`, one line `removed: <path>` per file that the commit takes out, one line `unchanged: <path>`
  per named file without an open edit, and, whatever files the call was given, one line `not committed: <path>` per further file with an
  open edit in the folder of a phase that is approved as it stands (C010-IF-010 §3); `nothing to commit` when all are unchanged. `--json`: `{ "commit": "<sha>"|null, "files": ["<path>"],
  "removed": ["<path>"], "unchanged": ["<path>"], "not_committed": ["<path>"] }`, a removed file in both of the first two lists.
- `gate approve`: as before; `waived: <item>` per item of the call; with `--commit` one line `removed: <path>` per file that the commit takes
  out and one line `left out: <path>` per file left out. When the commit fails after the approval, or the call has no `--commit` although
  the constitution asks for it, one line `not committed: <path>` per file that the commit would have held or taken out (C010-IF-010 §5).
- `gate constitution`: `recorded: G0 approve by <approver> on <date> (text sha256:<hex>)`, without the hash for `revise` and `stop`.
- `change revise`, `gate record`: as before, with ` for D-001, D-002` at the end when defects are named.
- `task set`: as before with `--status`; else `C010-T-004: report updated (note, commit)`.
- `defect update`: `D-001: evidence 2, cause confirmed`.
- `stale check`, `check`: C010-IF-005 §5.
