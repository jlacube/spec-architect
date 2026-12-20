---
id: "C004-IF-001"
artifact: spec/interface
change: "CHG-004"
phase: 10-spec
status: draft
kind: CLI
---
# C004-IF-001 — sdd CLI additions and changes (delta to C001-IF-01 and C002-IF-007)

Every command of C001-IF-01 and C002-IF-007 keeps its arguments, output and exit codes except where a row below says
otherwise. Global options, error form, write discipline (atomic writes, nothing written outside `.sdd/`, no network) and
the executable lookup of C002-IF-007 apply unchanged. Providers: C004-COMP-001 to C004-COMP-007
(`../60-architecture/architecture.md`). Formats named here: usage reading and the record, C004-IF-002 and C004-IF-003;
review baseline, changed IDs, linked IDs and input packs, C004-IF-004; gate summary lines and Gate log cells, C004-IF-005;
guard rows of the writing verbs, C004-IF-006. Figures (token counts, durations, times) are printed in the forms of
C004-IF-003 §8.

## Synopsis

```text
sdd check <NNN> [--json]
sdd changes <NNN> --since approval|review|<commit> [--phase <phase>] [--json]
sdd pack <NNN> --phase <phase> --since approval|review|<commit> [--ids <ID>[,<ID>…]] [--name <label>]
sdd review-baseline <NNN> <phase>
sdd id next <TYPE> [--change <NNN>] [--block <capability>] [--count <n>]
sdd usage <NNN> [--json]
sdd estimate <NNN> <phase> [--kind first-pass|correction|revision] [--json]
sdd change revise <NNN> <phase> --reason "<text>" [--kind correction|revision]
sdd gate record <NNN> <phase> --decision revise|stop --note "<text>" [--kind correction|revision]
sdd gate approve …          (options unchanged; Usage cell and usage entry: "Gate events" below)
sdd gate show <NNN> <phase> (arguments unchanged; added lines: C004-IF-005 §1)
sdd change stop …           (options unchanged; usage entry: "Gate events" below)
```

`<phase>` is `00-ideation`, `10-spec` or `20-plan`. `<commit>` is any git revision that `git rev-parse --verify
<commit>^{commit}` resolves in the repository; a value that starts with `-` is a usage error (ERR-CLI-003 naming the
value), so no value reaches git as an option. `approval` and `review` are reserved words, never read as revisions. An
invalid `--count` or `--kind` value is ERR-CLI-003 naming the option and the value; nothing is written.

## Commands

| Command | Arguments / options | Effect | Requirements |
|---|---|---|---|
| `check` | `<NNN>`; `--json` | Runs, in this order and each as its own command would: the lint of the change (`lint <NNN>`), the trace write (`trace <NNN> --write`), the stale check (`stale check <NNN>`) and the status write (`status --write`). Every step runs even when an earlier one reports findings; an internal error stops the run at that step (ERR-CLI-016 names the step). Writes what the trace write, the stale check and the status write write (C004-IF-006) | C004-REQ-210, C004-REQ-211, C004-REQ-213 |
| `changes` | `<NNN>`; `--since approval\|review\|<commit>` (required); `--phase <phase>` (optional); `--json` | Read-only. Lists, per phase, the IDs added, modified and removed since the baseline, each with its linked IDs (C004-IF-004 §2, §3). With `--phase`, that phase; without it, every phase that has the baseline, in phase order. ERR-CLI-023 when the named phase, or with no `--phase` every phase, lacks the baseline | C004-REQ-402, C004-REQ-404, C004-REQ-311 |
| `pack` | `<NNN>`; `--phase <phase>` and `--since …` (both required); `--ids <ID>[,<ID>…]`: IDs the dispatch must handle, full or short form, each defined in the change; `--name <label>`: `[a-z0-9-]{1,40}`, default `<phase>-<since word>-<YYYYMMDD-HHMMSS>` (`<since word>` is `approval`, `review` or `commit`) | Writes the input pack `<change>/packs/<label>.md` (C004-IF-004 §4) with the changed IDs of the phase since the baseline, the IDs of `--ids`, the linked IDs of both, the removed IDs and the open findings of the phase's critic report, replacing a pack of the same label; prints its repository-relative path. ERR-CLI-023 for a missing baseline; ERR-CLI-003 for an `--ids` entry the change does not define or an invalid label | C004-REQ-405, C004-REQ-404, C004-REQ-406, C004-REQ-501 |
| `review-baseline` | `<NNN> <phase>` | Stores the per-ID content hash of every ID defined in the phase as its review baseline in `<change>/review-baseline.json` (C004-IF-004 §1), replacing the phase's earlier record. ERR-CLI-014 for a stopped or archived change; ERR-CLI-003 when the phase folder does not exist | C004-REQ-403, C004-REQ-502 |
| `id next` | adds `--count <n>`, an integer 1 … 100, default 1 | Allocates n IDs of the type in one read-modify-write of `ids.json`: the n lowest free numbers above the counter, tombstoned and defined numbers skipped (C001-REQ-110), persisted before any is printed; prints the n full-form IDs, one per line, ascending. A capability block without room for all n refuses with ERR-CLI-003 (`block <CAP> for <TYPE> has room for <k> of <n>`) and allocates none. No lock is added (E-99): callers do not allocate in parallel | C004-REQ-401, C004-REQ-503 |
| `usage` | `<NNN>` (an active or archived change); `--json` | With usage reading on (C004-IF-003 §1): when the record holds no entry of the change, computes its baseline entries and appends them to `.sdd/usage.jsonl`, all of them or none (C004-IF-003 §9: WARN-CLI-002 for a missing transcript folder, WARN-CLI-004 for missing gate commits, a Gate log row without a time, or no request of the change in the transcripts); then prints the change's entries, the measured open window and the unassigned figures since the last entry. With usage reading off: opens no transcript, appends nothing, prints the change's entries from the record and `open window: not measured (usage reading off)`. A run for a change that has entries appends nothing and lists them | C004-REQ-102, C004-REQ-111 |
| `estimate` | `<NNN> <phase>`; `--kind`, default the revision kind of the phase's open window (`correction` or `revision` from the last Revise row of an `in-revision` phase, else `first-pass`); `--json` | Read-only. Prints the range of the phase for the change's profile and the kind (C004-IF-003 §10), with the number of changes behind it or the label `few data` or `no recorded change`; the range comes from the record only, never from a transcript. When usage reading is on and the phase has an open window, it also prints the measured figures of that window (the only transcripts it reads, C004-IF-003 §2) and, when their total is above the top of the range, the words `above the top of the range` | C004-REQ-112, C004-REQ-113, C004-REQ-114, C004-REQ-116 |
| `change revise` | adds `--kind correction\|revision`, default `revision` | As today (C001-IF-01), and the Gate log row records the kind (C004-IF-005 §2); appends a usage entry ("Gate events"). On a phase already `in-revision` it is accepted as today: the status stays `in-revision`, the later phases keep their status, one Gate log row is appended, and the usage entry closes the phase's open window and opens one of the new kind (C004-IF-003 §7). With `--kind revision` on the phase of an open correction it ends that correction (the switch, C004-IF-005 §1) | C004-REQ-310, C004-REQ-304, C004-REQ-302 |
| `gate record` | adds `--kind correction\|revision` for `--decision revise`, default `revision`; with `--decision stop` the option is a usage error | As `change revise` for `revise`, a phase in revision included; `stop` unchanged; both append a usage entry ("Gate events") | C004-REQ-310, C004-REQ-104 |
| `gate approve` | unchanged | As today, and: the Usage cell holds the measured figures of the window that the approval closes, where usage reading is on and that window is measured and holds at least one request, else the `--usage` text or `unavailable` (C004-IF-005 §2); appends a usage entry ("Gate events") | C004-REQ-312, C004-REQ-104 |
| `gate show` | unchanged | As today, plus the lines of C004-IF-005 §1 under their conditions | C004-REQ-117, C004-REQ-118, C004-REQ-303, C004-REQ-311, C004-REQ-313 |
| `change stop` | unchanged | As today; appends a usage entry ("Gate events") | C004-REQ-104 |

### Gate events

`gate approve`, `gate record`, `change revise` and `change stop` record a gate event. With usage reading on, each one, in
this order: (1) runs its refusal checks as today, writing nothing on a refusal; (2) computes the usage entry of the event
(C004-IF-003 §7), reading the transcripts; (3) writes `approvals.json` and `change.md` as today, an approval with the
Usage cell of C004-IF-005 §2; (4) appends the entry to `.sdd/usage.jsonl`. A transcript or line that cannot be read is
counted in the entry (C004-REQ-106), never an error. A missing transcript folder gives an entry with null figures and
WARN-CLI-002. A failed append after step 3 gives WARN-CLI-003 and exit 0: the gate event stands (C004-CON-01). With usage
reading off, steps 2 and 4 are skipped and no transcript path is resolved (C004-REQ-102).

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Success, warnings included (WARN-CLI-002 to WARN-CLI-004); `estimate` also with `no recorded change`; `changes` also when nothing changed |
| 1 | `check` only: its lint step or its trace step reported an error-severity finding (as `lint` and `trace`, C001-IF-01) |
| 2 | Usage error or refused operation: ERR-CLI-002, ERR-CLI-003, ERR-CLI-014, ERR-CLI-023 |
| 3 | Internal error (ERR-CLI-016) or failed atomic write (ERR-CLI-017) of the command's own files; nothing of that file is changed |

## Output

- `check`: `Lint: <e> error · <w> warn · <i> info`; then one line per error-severity finding in the C001-IF-01 form
  (warnings and infos are not listed: `sdd lint` lists them); `Coverage: <rule> <covered>/<total> · …` with the TR rules
  that `trace` prints; `Stale: none` or `Stale: <phase> (hash changed|earlier phase stale) · …`. `--json`: one object
  `{ "lint": { "error": n, "warn": n, "info": n, "errors": [<finding of C001-IF-11 lint-report.schema.json>] },
  "coverage": [ { "rule": "TR-01", "covered": n, "total": n } ], "stale": [ { "phase": "<phase>", "reason": "hash
  changed|earlier phase stale" } ] }`.
- `changes`: per phase a head line `<phase> since <label>: <a> added · <m> modified · <r> removed` (or `<phase> since
  <label>: no change`), `<label>` being `approval <date>`, `review <time>` or `commit <short sha>`; then one line per ID,
  added, modified, then removed, each group in ID order: `  added <ID> (<file>:<line>) — linked <ID>, <ID>`, `  modified …`
  or `  removed <ID> — linked …`; `linked none` when there is none. `--json`: `{ "change": "CHG-<NNN>", "since": { "kind":
  "approval|review|commit", "ref": "<date, time or full sha>" }, "phases": [ { "phase", "added": [ { "id", "file", "line",
  "linked": ["<ID>"] } ], "modified": […], "removed": [ { "id", "linked": [] } ] } ] }`.
- `pack`: one line, the repository-relative path of the pack with `/` separators.
- `review-baseline`: `review baseline <phase>: <n> IDs at <time>`.
- `id next`: n lines, one full-form ID each, ascending; nothing else.
- `usage`: a head line `Usage CHG-<NNN> — usage reading on|off`; one line per entry of the change in record order (C004-IF-003
  §8 entry line); then, reading on, `open window <phase> (<kind>) since <time>: <figures>` or `no open window`, `unassigned
  since <time>: <figures>`, `unreadable: <f> files · <l> lines`; `record lines skipped: <n>` when the record holds lines
  that do not parse; `appended: <n> baseline entries` when the run appended any. `--json`: `{ "change", "reading": bool,
  "appended": n, "entries": [<C004-IF-002 entry>], "open_window": {…} | null, "unassigned": {…} | null }`.
- `estimate`: `Range <phase> (<profile>, <kind>): total <lo> – <hi> · cache reads <lo> – <hi> · output <lo> – <hi> ·
  working time <lo> – <hi> · <n> changes` (`1 change` for one), with ` · few data` appended for one or two changes, or `Range <phase>
  (<profile>, <kind>): no recorded change`; then always `Compare: README, section "<heading>"`, the heading of the README
  section of C004-TS-144 (C004-REQ-121; Q-rangeshown-01, D-006); then, under its condition, `Measured (open window since <time>): total <v> ·
  cache reads <v> · output <v> · working time <v>`, with ` · above the top of the range` appended when the measured total
  is above the top total. `--json`: `{ "phase", "profile", "kind", "changes": n, "label": null|"few data"|"no recorded
  change", "range": { "total": [lo, hi], "cache_reads": [lo, hi], "output": [lo, hi], "working_time": [lo, hi] } | null,
  "measured": { "total", "cache_reads", "output", "working_time", "since" } | null, "above_top": bool }` (integers;
  `working_time` in seconds).
- Errors and warnings: the C001-IF-01 forms, codes in `errors.md`.
