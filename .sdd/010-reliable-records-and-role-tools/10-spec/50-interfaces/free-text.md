---
id: "C010-IF-009"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-009 — Free text in the file form

Provider: C010-COMP-002. Consumers: every command of §4, the bash guard (C010-IF-011 §4), the text check of C020-IF-005 (§4, column
"Mark"), the agents, the implementer.

## §1 Form

Every option of §4 has a second option with the suffix `-file`, whose value is the path of a text file: `--note "<text>"` or
`--note-file <path>`. The positional title of `change new` has the option `--title-file`. A path is read against the working folder
of the command (`--cwd` as usual). An option that §4 marks as repeatable repeats in both forms, but one call uses one form of it,
because the order between the two would be lost. Where §4 or C010-IF-001 requires the text, either form satisfies it. The argument
form is recorded as the CLI gets it, as before.

The rows of §4 stand once in the code, as data in `src/cli/text-options.ts` (C010-CON-10): the option parser, `--help`, the bash guard
and the test of C010-TS-403 read them there, and a test compares them with §4 in both directions.

## §2 Reading a text file

In this order; a failure ends with ERR-CLI-034 before the command writes anything, and names the file and the cause in quotes here:

1. Both forms of one option are given, or both forms of the title: "both forms given".
2. The path lies outside `.sdd/` of the workspace as written (after `.` and `..`) or through the real path of what it names:
   "outside .sdd/". No file, or a folder, at the path: "does not exist".
3. **Encoding.** A UTF-8 byte order mark, then UTF-8; a UTF-16 byte order mark, little-endian or big-endian, then UTF-16; without a
   mark, UTF-8. Bytes that are not valid in that encoding, and a NUL character, are "encoding".
4. Drop the mark. Read CRLF and CR as LF. Drop one LF at the end.
5. No character other than white space, control and format characters: "no visible character".
6. An LF is left in a text of the kind "one line": "more than one line".

What is left is the text. Every file is read once per call, before the first write; the CLI never writes, moves or deletes it.

**Place in a record.** In a record of one line per value (a flow map in `change.md` or a task file, a line of a lite `plan.md`, a line of
the state log, `ids.json`) the text stands as a JSON string in double quotes, so that line ends and white space at either end survive
(C010-IF-008 §1 for the lite plan). The Gate log and the row of gate G0 hold their one-line form (C010-IF-006 §5, §7).

## §3 Folder for text files

`.sdd/_texts/`, at the workspace root, is the folder that agents and implementers use: a known root entry (delta to C001-IF-06 §1), so
LINT-WS-002 reports nothing for it. It lies outside every change folder, so no approval hash, lint of a change, trace and gate
commit can reach it, and the commit verb does not take its files (C010-IF-010 §3). The folder holds `.gitignore` with the single line
`*`; `sdd init` writes it, and so does any command that reads a text file from the folder and finds none, unless the call is refused (a
refused call writes nothing, §4 "Order").

Names are free; a text may be written over an old file. The plugin texts use `<NNN>-<what>.txt` and `<task ID>-<what>.txt`. A text file
may stand elsewhere below `.sdd/`, where the rules of that place hold for it.

## §4 Options that take free text

"Many" takes several lines, "one" a single one. Every other option of the CLI takes an ID, a number, a date, a path or a word of a fixed list.
The column "Mark" (*revised 2026-12-14, CHG-020*) says whether the text check below reads the text; it stands in `src/cli/text-options.ts`
with the other columns (§1).

| Command | Option or positional | Lines | Recorded in | Mark |
|---|---|---|---|---|
| `change new` | the title | one | `change.md` | no |
| `change revise`, `change stop` | `--reason`, `--note` | many | state log; Gate log row; `stopped` of `change.md` for a stop | yes |
| `id tombstone` | `--reason` | many | `ids.json` | no |
| `gate approve` | `--note`, `--reason` | many | state log; Gate log row | yes |
| `gate approve` | `--waive` (repeatable) | one | state log; Gate log row | no |
| `gate approve` | `--waive-note` (repeatable) | many | state log | yes |
| `gate approve` | `--by` | one | `change.md` | no |
| `gate approve` | `--usage` | one | Gate log row | no |
| `gate record` | `--note`, `--reason` | many | state log; Gate log row | yes |
| `gate show` | `--propose` (repeatable), `--propose-reason` (repeatable) | one | nowhere: printed | no |
| `gate constitution` | `--note`, `--reason` | many | row of gate G0 | yes |
| `gate constitution` | `--by` | one | row of gate G0 | no |
| `item set` | `--item` (repeatable) | one | state log | no |
| `item set` | `--note` (repeatable), `--reason` (repeatable) | many | state log | yes |
| `decision add` | `--decision` | one | state log | no |
| `decision add` | `--note`, `--reason` | many | state log | yes |
| `task set` | `--note`, `--reason`, `--failing-run` | many | task report | no |
| `defect add` | `--summary` | many | `change.md`, `registry.json` | no |
| `defect add`, `defect update` | `--by` | one | `change.md`, `registry.json` | no |
| `defect update` | `--at` | one | `change.md`, `registry.json` | no |
| `defect update` | `--cause` | many | `change.md`, `registry.json` | no |
| `defect close` | `--resolution` | many | `change.md`, `registry.json` | no |

**One meaning per name.** `--note` takes P-01's words and `--reason` the conductor's reason, except in `task set`, where `--note` is
the implementer's note and `--reason` why a task is blocked, and in `id tombstone`. *Revised 2026-12-14 (CHG-020, C020-IF-006 §4):* on a
scheduling host P-01's answer to the confirmation of a revision request is his words. The conductor logs it under the ID of that question,
as every answer (C010-REQ-108), and passes it as `--note` of `change revise` with that ID as `--source`. `--reason` holds the conductor's
own wording of the reason that its question showed, never the text of the request, which stays in the logged question that `--source`
names. Until CHG-010 is built, `change revise` takes `--reason` only, and the answer goes there (C020-IF-006 §4 point 3).

**Text check of CHG-020** (*revised 2026-12-14*). The sdd CLI refuses with ERR-CLI-037 a text of a row marked `yes` that starts with the
prefix of a scheduled prompt or a known host marker, its leading white space, control and format characters left out (C020-IF-003 §3;
C020-IF-005, "Text check"). Each value of a repeated option is read. The check reads the text that the call gives: as typed, or as §2 reads
it from the file of the file form.

- **Order.** The parser's usage errors (ERR-CLI-003), then the text files of the call (§2, ERR-CLI-034), then the required options and
  option pairs (ERR-CLI-003), then this check (ERR-CLI-037), then the command with its own checks. So a refused call writes nothing,
  reads no file of the workspace but its text files, and starts no git.
- **Which rows.** Every `--note`, `--reason` and `--waive-note` that "One meaning per name" gives to P-01's words or to the reason beside
  them: those of the four commands of C020-REQ-107, and those of `gate constitution`, `item set` and `decision add`. The three further
  commands record P-01's words too, as his decision at gate G0, as his waiver or rejection from the acceptance list (C010-IF-006 §6) and as
  his decision entry; a prompt that P-01 did not type, passed there, would stand in his name as it would through the four commands. One
  rule by the meaning of the name is also one column of data for the parser, where a list of commands would be a second list to keep.
- **Rows left out.** `task set` and `id tombstone`, whose texts are no words of P-01 and record no decision; the one-line options, which
  hold an item, a name, a usage line or a summary that the conductor writes; the title of `change new`; the texts of a defect, which name a
  fault and not a decision; `--propose-reason`, which is printed and recorded nowhere.
