---
id: "C004-IF-006"
artifact: spec/interface
change: "CHG-004"
phase: 10-spec
status: draft
kind: hook protocol
---
# C004-IF-006 — Writing sdd subcommands added by CHG-004 (delta to C002-IF-008 §1.2)

C002-IF-008 stays in force; no allowlist row, deny message or decision changes. CHG-004 adds the writing subcommands below
(C004-CON-05, E-100, E-114). The single list `WRITING_COMMANDS` (`src/cli/writing-commands.ts`) equals the union of the rows
of C002-IF-008 §1.2 and of the table below, in both directions; the test that ties them (`tests/guards/writing-commands.test.ts`,
C002-TC-636) reads both tables. The read-only verbs `changes` and `estimate` get no row and keep `--cwd` unrestricted
(C002-IF-008 §1.2, BG-019). Owner: C004-COMP-001.

## §1 Allowlist

Unchanged: the sdd CLI row of C002-IF-008 §1 already admits every subcommand other than `install`.

### §1.2 Writing sdd subcommands

| Subcommand | Writes | Bash guard decision |
|---|---|---|
| `check` | as `trace --write`, `stale check` and `status --write` together: `trace.json`, `80-traceability.md`, `85-open-items.md` and `change.md` of the change, `.sdd/registry.json`, the status block of `.sdd/SDD.md` | allow; `--cwd` as below (C002-IF-008 §1.2) |
| `pack` | `packs/<label>.md` and `packs/.gitignore` of the change | allow; `--cwd` as below (C002-IF-008 §1.2) |
| `review-baseline` | `review-baseline.json` of the change | allow; `--cwd` as below (C002-IF-008 §1.2) |
| `usage` | `.sdd/usage.jsonl`, when it appends baseline entries (C004-IF-003 §9) | allow; `--cwd` as below (C002-IF-008 §1.2) |

"As below" is the `--cwd` rule of C002-IF-008 §1.2: a `--cwd` folder must resolve to the repository root or under it. The
four rows are writing commands whatever their options (`when: always`), `usage` included, since whether it appends depends
on the record, not on an option. The guard corpora hold for every row the three cases of C002-IF-008 §1.2 (C002-REQ-607).

Rows that keep their decision and write one more file when usage reading is on (C004-IF-001, Gate events): `gate approve`,
`gate record`, `change revise` and `change stop` also append to `.sdd/usage.jsonl`.
