---
id: "C010-IF-005"
artifact: spec/interface
change: "CHG-010"
phase: 10-spec
status: draft
kind: conventions
---
# C010-IF-005 — Numbered hash rules and approval record

Delta to C001-IF-13 §2, C001-IF-03 §4 (`approvals.json`), C005-IF-005 and C004-IF-004 §1 and §2. Provider: C010-COMP-007.
Consumers: the gate engine, the change-set engine, the record committer, P-01 (`sdd hash`).

## §1 The two rules

| Rule | Steps | Stored with the number |
|---|---|---|
| 1 | C001-IF-13 §2 with step 2a of C005-IF-005 | never: a stored hash without a number is one of rule 1 |
| 2 | §2 and §3 below | yes; the rule in force for every hash that the CLI stores from CHG-010 on |

The lite report fields that CHG-010 adds (`- **Blocked reason:**`, `- **Failing run:**`, C010-IF-008 §1) join the four fields of
step 2a under both rules. Rule 1 changes in no other point.

A record with a number that the CLI does not know comes from a later release (C010-REQ-218). A command that would have to compare with
it ends with ERR-CLI-003 (`approvals.json names hash rule <n>; this sdd CLI knows rules 1 and 2`) and changes nothing. `sdd check` writes
the trace before its stale check (C004-IF-001), so it looks at the rule numbers of the change before its first step and ends there.

## §2 Rule 2: hash of a phase

1. **Files.** Every file of the phase folder and its subfolders, except, directly in the phase folder and by exact name,
   the generated files `80-traceability.md` and `85-open-items.md` and the process logs `questions-log.md`, `critic-report.md` and
   `90-critic-report.md`. No other name, folder or frontmatter key takes a file out; a name that starts with `_` does not either.
   A link that leads outside the phase folder is not followed and counts as no file. A file that git ignores counts, as under rule 1,
   since the hash is the same with and without git; a gate commit refuses while such a file lies there (C010-IF-010 §5).
2. **Text of a file.** Decode UTF-8, drop a byte order mark, read CRLF and CR as LF, and split into lines. In a file whose name ends in
   `.md` and whose first line is `---`, take out everything up to and including the next line `---`. In `plan.md` of a lite
   `20-plan`, take out the report-field lines of the task sections (§1). Strip spaces and tabs at the end of each line. Join with LF.
3. **Links of a file.** For a `.md` file with frontmatter: for each top-level key except `id` and `report`, the IDs that the trace model
   finds in the lines of that key (`findIds()`, short forms resolved to the change), each once, in byte order. A key with at least
   one ID gives the line `<key>` TAB `<ID>,<ID>…` LF; the lines stand in byte order of the key. A task file that carries the archive-task
   marker (`archive_task: true`, C005-IF-002) adds the line `archive_task` TAB `true` LF in its place.
4. **Hash of a file.** SHA-256, in lowercase hex, of: the lines of step 3, then one LF, then the text of step 2. A file without links
   starts with that LF.
5. **Hash of the phase.** `sha256:` and the SHA-256 of the lines `<path>` TAB `<hash of the file>` LF, the path relative to the phase
   folder with `/`, sorted by path in byte order. One file, or none, makes no special case.

Example: from the first task file below, steps 2 to 4 hash the second text (TAB shown as `→`).

```markdown
---
id: C004-T-031
title: Add expiry validation
milestone: C004-M-02
status: in-progress
depends_on: [C004-T-029]
implements: [REQ-014, C004-REQ-012]
verified_by: [C004-TS-040]
estimate: M
report: { commit: null, completed_at: null, notes: "see C004-REQ-099" }
---
# Add expiry validation
```

```text
depends_on→C004-T-029
implements→C004-REQ-012,C004-REQ-014
milestone→C004-M-02
verified_by→C004-TS-040

# Add expiry validation
```

So a changed title or estimate, a new order of a list and `sdd task set` leave the hash as it is; a title that names an ID
counts with that ID only.

## §3 Rule 2: content hash of an ID

The set of IDs is that of C001-IF-13 §2 step 5, taken from the files of §2 step 1. The hash is `sha256:` and the SHA-256 of:

- for an ID that a frontmatter defines (task, ADR, options analysis, decision, research note, capability): what §2 step 4 hashes
  for its file;
- for every other ID: one LF, then the text of its defining block, normalised as in §2 step 2; in a lite `plan.md` without the
  report-field lines.

## §4 Records

`approvals.json` gains `rule` and `file_hashes` (the hash of each file of §2 step 4, by path). `review-baseline.json` gains `rule`.
The other keys stay (C001-IF-03 §4; C004-IF-004 §1).

```json
{
  "10-spec": {
    "rule": 2,
    "hash": "sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "approved_at": "2026-12-12",
    "files": 2,
    "file_hashes": {
      "00-index.md": "sha256:60303ae22b998861bce3b28f33eec1be758a213c86c93c076dbe9f558c11c752",
      "70-dod.md": "sha256:fd61a03af4f77d870fc21e05e7e80678095c92d808cfb3b5c279ee04c74aca13"
    },
    "ids": { "C010-DOD-001": "sha256:a4e624d686e03ed2767c0abd85c14426b0b1157d2ce81d27bb4fe4f6f01d688a" }
  }
}
```

An approval writes the record of its phase and leaves those of the other phases byte for byte, without a number where they have
none. `change.md` keeps `approved_hash` and gets no number: the number has one place. The registry key `hash_scope` stays unused.

## §5 Which rule a comparison takes

Both sides of a comparison take the rule of the stored hash.

| Comparison | Stored hash | Rule |
|---|---|---|
| `stale check`, the Stale line of `gate show`, the preconditions of `sdd archive`, the check of the earlier phases before a gate commit, "approved as it stands" in `sdd commit` (C010-IF-010 §3, §5) | `approved_hash` of the phase in `change.md` | `rule` of the phase in `approvals.json` when its `hash` equals `approved_hash`, else 1 |
| `changes` and `pack` with `--since approval`, the Impact and Correction check lines | `ids` in `approvals.json` | `rule` of that record, else 1 |
| changed files of `gate show` | `file_hashes` in `approvals.json` | `rule` of that record; without `file_hashes` the files are unknown |
| `changes` and `pack` with `--since review` | `ids` in `review-baseline.json` | `rule` of that record, else 1 |
| `changes` and `pack` with `--since <commit>` | none | 2 for both sides |
| `sdd hash` | — | that of the approval of the phase as in the first row; without an approval 2. `--json` adds `"rule"` |

**Links not protected** (C010-REQ-204). For each `approved` phase whose first row above gives rule 1, `stale check` ends its line
with ` · links not protected (approved by hash rule 1)`, and `check` prints `Links not protected: <phase>, <phase>` or
`Links not protected: none` after its `Stale:` line. With `--json` both add `"links_protected": true|false` per phase. Neither
changes a status or an exit code.

## §6 Since when a marker is open

`trace --write` and every command that includes it keep the date on which the CLI first saw a marker in the generated file
`85-open-items.md`, which gains a last column:

```markdown
| Type | File | Line | Reference | Since |
|---|---|---|---|---|
| NEEDS CLARIFICATION | `10-spec/30-nfr/nfr.md` | 44 | Q-retention-01 | 2026-12-02 |
| ASSUMPTION | `10-spec/10-context/scope.md` | 42 | 30 days are enough | unknown |
```

The date of a marker is that of the row with the same type and reference in the file as it stood before the run (for a marker
without a reference: the same type and file). A marker without such a row gets the date of the run. A row of a file that has no
column `Since` yet gives `unknown`. `gate show` reads the dates from this file and writes nothing: a marker that the file does
not hold yet is first seen by that call and is shown with the date of the call.
