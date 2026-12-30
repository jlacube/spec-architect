---
id: "C021-IF-001"
artifact: spec/interface
change: "CHG-021"
phase: 10-spec
status: draft
kind: CLI
---
# C021-IF-001 — sdd CLI changes of 0.2.1 (delta to C001-IF-01, C001-IF-10 and C004-IF-001)

Every command keeps its arguments, output and exit codes except where a text below says otherwise. No command gains or loses an
argument or an option, so the synopsis of C004-IF-001 stands. Error form, write discipline, change lookup (C005-IF-001) and
the text check of C020-IF-005 apply unchanged. "Replaces" names the older text that no longer counts; the archived file is not edited
(C021-CON-01). Overlap rule, gate summary lines, Gate log cells and entry lines: C021-IF-002. Codes: `errors.md`.

## Phase values

Replaces: C004-IF-001, "Synopsis", first sentence of the paragraph under the block (`<phase>` is …).

1. A phase is exactly `00-ideation`, `10-spec` or `20-plan`. The value is compared as given: letter case counts, nothing is trimmed
   or normalised, and the empty value is no phase.
2. The rule holds for every command with a `<phase>` argument and for every command with `--phase`, today `lint`, `changes` and
   `pack`.
3. Any other value is ERR-CLI-003, whose `<detail>` is:

   | Given as | Detail |
   |---|---|
   | argument | `<phase> must be one of 00-ideation, 10-spec, 20-plan: <value>` (as in 0.2.0) |
   | option | `--phase must be one of 00-ideation, 10-spec, 20-plan: <value>` (0.2.0 checks it for `lint` only and leaves out the value) |

4. The refusal is a usage error. It comes before the workspace, the change and a baseline are looked up, hence before ERR-CLI-001,
   ERR-CLI-002 and ERR-CLI-023, and no file is written.

## Commands

| Command | Arguments / options | Effect | Replaces | Requirements |
|---|---|---|---|---|
| `lint` | unchanged | As before; an unknown `--phase` value is named in the message | C001-IF-01, row `lint`, for `--phase` | C021-REQ-301 |
| `changes` | unchanged | As before. ERR-CLI-023 is left for a baseline that one of the three phases lacks | C004-IF-001, row `changes`, last sentence | C021-REQ-301 |
| `pack` | unchanged | As before, and the place is fixed: the pack is a file directly in `packs/` of the change that `<NNN>` names, and its name is the label with `.md`. Every label, the default one included, matches `[a-z0-9-]{1,40}` as a whole; the writer checks that before it creates a folder or a file (`../60-architecture/architecture.md` §6.1) | C004-IF-001, row `pack`, `<change>/packs/<label>.md` and the rule for the label | C021-REQ-301, C021-REQ-302 |
| `estimate` | unchanged | As before. The measured figures are those of the open window of the phase given, whether that window is the active one or suspended (C004-IF-003 §5 item 2) | C004-IF-001, row `estimate`, last sentence | C021-REQ-101 |
| `usage` | unchanged | Unchanged: the open window that it prints is the active one, never a suspended one (C021-NG-06). Its output is described anew under "Output" | none | — |
| `gate show` | unchanged | As before, with the lines of C021-IF-002 §2 | C004-IF-001, row `gate show` | C021-REQ-101, C021-REQ-106 |
| `gate record` | unchanged | "Gate events" below. With `--decision stop` the phase named has to be one of the three and has no further effect | C004-IF-001, row `gate record`, `stop` unchanged | C021-REQ-102, C021-REQ-104, C021-REQ-105 |
| `change revise` | unchanged | "Gate events" below; for an active change as before | C004-IF-001, row `change revise`, for a change that is not active | C021-REQ-103, C021-REQ-104 |
| `change stop` | unchanged | "Gate events" below; for an active change as before | C004-IF-001, row `change stop`, "As today" | C021-REQ-102, C021-REQ-104, C021-REQ-105 |
| `archive` | unchanged | As before. In addition one WARN-CLI-007 per overlap of the archive side (C021-IF-002 §1), with and without `--dry-run`, printed before everything else, so also when the archive is then refused with ERR-CLI-009. Operations, files and exit code are the same as without the warning | C001-IF-01, row `archive` | C021-REQ-201 |

### Gate events

Replaces: C004-IF-001, "Gate events", step 1 ("runs its refusal checks as today"), for `gate record`, `change revise` and
`change stop`. `gate approve` keeps its checks.

1. **Without the change:** the usage errors of the arguments and of a missing option, then the text check (ERR-CLI-037), in the order of
   C020-IF-005; then, as in 0.2.0, the value of `--decision` and a `--kind` given with `--decision stop` (both ERR-CLI-003).
2. **Change lookup** of C005-IF-001. A change under `.sdd/_archive/` ends here with ERR-CLI-014 (rule L3). Only then, as in 0.2.0, the
   value of `--kind` is judged: for a revise, any value but `correction` and `revision` is ERR-CLI-003.
3. **Status check** on the `status` field of `change.md`:

   | Status | Revise | Stop |
   |---|---|---|
   | active | goes on | goes on |
   | stopped | ERR-CLI-014 | ends with success: prints `already stopped: CHG-<NNN>, nothing recorded` |
   | archived, the folder still directly under `.sdd/` | ERR-CLI-014 | ERR-CLI-014 |

4. **Steps 2 to 4 of C004-IF-001**, unchanged: usage entry, `approvals.json` and `change.md`, append to the usage record.

A call that ends in step 1, 2 or 3 reads no transcript and writes no file; `registry.json` and `SDD.md` are files too.

**Phase of a Stop.** A Stop takes the current phase of the change: the `phase` field of `change.md`, `00-ideation` where the field is
absent. The Gate log row, the usage entry and the printed result carry that phase, whichever phase `gate record` names.

**Repeated Stop.** It is no gate event: the new note or reason is not kept. So the shipped Stop procedure, `gate record --decision stop`
and then `change stop`, records one Stop, and both of its commands end with exit code 0 (C021-CON-03).

## Exit codes

Replaces: C004-IF-001, "Exit codes", rows 0 and 2. The other rows stand.

| Code | Meaning |
|---|---|
| 0 | Success, warnings included (WARN-CLI-002 to WARN-CLI-004, WARN-CLI-007); `estimate` also with `no recorded change`; `changes` also when nothing changed; a repeated Stop |
| 2 | Usage error or refused operation: ERR-CLI-002, ERR-CLI-003, ERR-CLI-009, ERR-CLI-014, ERR-CLI-023, ERR-CLI-037 |

## Output

All of it goes to standard output, except where `--json` sends warnings to standard error, as before.

- `gate record`: `recorded: CHG-<NNN> <phase> revise|stop`. For a Stop, `<phase>` is the phase recorded, not the one named.
- `change revise`: `revised: CHG-<NNN> <phase> in-revision`. `change stop`: `stopped: CHG-<NNN>`. Both as in 0.2.0.
- Repeated Stop, from either command: the one line `already stopped: CHG-<NNN>, nothing recorded`.
- `archive`: first the WARN-CLI-007 lines, then as in 0.2.0: `archive CHG-<NNN>[ (dry run)]: <n> operation(s)`, one line per operation
  and, without `--dry-run`, `archived: CHG-<NNN> → .sdd/_archive/<folder>` as the last line. A warning is no operation and is not
  counted in `<n>`.

### Output of `usage`

Replaces: C004-IF-001, "Output", item `usage` (W1). The text describes what 0.2.0 prints; the output does not change.

1. `Usage CHG-<NNN> — usage reading on|off`.
2. One entry line per entry of the change, in record order (C021-IF-002 §4).
3. Exactly one line on the open window:
   - `open window: not measured (usage reading off)`, with usage reading off;
   - `open window <phase> (<kind>) since <time>: <figures>`, `<figures>` being `not measured` when the transcript folder is missing;
   - `no open window`;
   - `open window: not measured`, when it cannot be told whether a window is open: a gate event of a change without entries has no time
     (C004-IF-003 §9), or the transcript folder is missing and only a transcript could give the opening.
4. `unassigned since <time>: <figures>`, only with usage reading on and when the record holds an entry of any change; `<figures>` is
   `not measured` when the transcript folder is missing.
5. `unreadable: <f> files · <l> lines`, only with usage reading on and when the transcript folder exists.
6. `record lines skipped: <n>`, only when the record holds lines that do not parse or do not match C004-IF-002; an empty line is not
   counted.
7. `appended: <n> baseline entries`, only when the run appended any.

`--json`: `{ "change", "reading": bool, "appended": n, "entries": [<C004-IF-002 entry>], "open_window": { "phase", "kind", "since",
"totals": {…} | null } | null, "unassigned": { "since", "totals": {…} | null } | null }`. `totals` is null where the line says
`not measured`. `open_window` is null for `no open window`, for `open window: not measured` and with usage reading off.

### Output of `estimate`

Replaces: C004-IF-001, "Output", item `estimate` (W2). Only the condition of the `Measured` line changes the output, for a suspended
window (C021-REQ-101).

1. `Range <phase> (<profile>, <kind>): total <lo> – <hi> · cache reads <lo> – <hi> · output <lo> – <hi> · working time <lo> – <hi> · <n>
   changes` (`1 change` for one), with ` · few data` appended for one or two changes; or `Range <phase> (<profile>, <kind>): no recorded
   change`.
2. `Compare: README, section "<heading>"`, always; `<heading>` as in C004-IF-001.
3. With usage reading on and an open window of the phase, active or suspended, one of:
   - `Measured (open window since <time>): total <v> · cache reads <v> · output <v> · working time <v>`, with ` · above the top of the
     range` appended when the measured total is above the top total;
   - `Measured (open window since <time>): not measured`, when the transcript folder is missing.

   Two cases count as no open window of the phase, as in 0.2.0, and give no line:
   - the last gate event of the change is a Stop: then no window is open, neither the active one nor a suspended one;
   - it cannot be told whether the window is open, for the reasons given for `open window: not measured` under "Output of `usage`"; for
     example the first pass of `00-ideation` when the transcript folder is missing, since only a transcript gives its opening.

`--json`: `{ "phase", "profile", "kind", "changes": n, "label": null | "few data" | "no recorded change", "range": { "total": [lo, hi],
"cache_reads": [lo, hi], "output": [lo, hi], "working_time": [lo, hi] } | null, "measured": <measured>, "above_top": bool }`, integers,
`working_time` in seconds. `<measured>` is:

- `{ "total", "cache_reads", "output", "working_time", "since" }` for a measured window;
- `{ "since", "total": null }` for an open window that was not measured; the three other figures are absent and `above_top` is false;
- `null` without an open window of the phase, the two cases of item 3 included, or with usage reading off.

## Text of the archive command

Replaces: C001-IF-10, row `/architect:archive`, "preview, confirmation, `sdd archive`". It becomes: preview; each WARN-CLI-007 of the
preview and the planned operations shown to P-01; confirmation; `sdd archive` (C021-REQ-202).

Step 2 of `plugins/architect/commands/archive.md` reads, on its present lines 13 and 14, so that no line of the file moves
(C002-REQ-112, C002-REQ-118):

```text
2. Show P-01 each overlap warning (`WARN-CLI-007`) in full, then the planned operations as returned (living file,
   operation, ID). With `--dry-run`, stop here.
```
