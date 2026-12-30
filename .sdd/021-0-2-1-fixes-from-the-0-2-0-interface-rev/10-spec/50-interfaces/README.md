---
id: "C021-SPEC-IF"
artifact: spec/interfaces-registry
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Interface registry

## 1. Registry

| ID | Name | Kind | File | Provider | Consumers | REQs |
|---|---|---|---|---|---|---|
| C021-IF-001 | sdd CLI changes of 0.2.1 | CLI | `sdd-cli-delta.md` | C021-COMP-001, C021-COMP-002, C021-COMP-003, C021-COMP-005, C021-COMP-006 | P-01, the conductor, the specialists | C021-REQ-101, C021-REQ-102, C021-REQ-103, C021-REQ-104, C021-REQ-105, C021-REQ-106, C021-REQ-201, C021-REQ-202, C021-REQ-301, C021-REQ-302 |
| C021-IF-002 | Overlap rule, gate summary and usage entries | conventions | `gate-delta.md` | C021-COMP-002, C021-COMP-003, C021-COMP-004 | P-01, the conductor, C021-COMP-001 | C021-REQ-101, C021-REQ-102, C021-REQ-105, C021-REQ-106, C021-REQ-201 |

Codes: `errors.md`. C021-REQ-401 to C021-REQ-406 set release texts and packages and have no interface of their own.

## 2. Older texts replaced

Each delta names the text that it replaces where it replaces it. In short, by interface:

| Older interface | Replaced by |
|---|---|
| C001-IF-01 (`lint`, `archive`), C001-IF-10 (`/architect:archive`) | C021-IF-001 |
| C004-IF-001 (phase values, seven command rows, Gate events step 1, exit codes 0 and 2, output of `usage` and `estimate`) | C021-IF-001 |
| C004-IF-003 §7 (phase of an entry, no gate event after a Stop) and §8 (entry line) | C021-IF-002 §4 |
| C004-IF-005 §1 (rows `Range` and `Target`, example, two definitions) and §2 (row Stop) | C021-IF-002 §2, §3 |

C004-IF-002, C004-IF-004, C005-IF-001, C020-IF-003 and C020-IF-005 stand unchanged.

## 3. Items for the revision of CHG-010

The one list of what CHG-010 (approved, not built) takes over when it is revised. "C010" files are those of its
`10-spec/50-interfaces/`. Neither change cites a living requirement that the other one cites (`../evidence/spec-evidence.md` E-62).

| # | Place in CHG-010 | What to take over | From |
|---|---|---|---|
| 1 | C010-IF-006 §4, table and example; C010-REQ-208, "The lines that CHG-004 adds stay" | the `Overlap` lines between `Correction check` and `Range`, for `10-spec` and `20-plan` | C021-IF-002 §2; C021-REQ-106 |
| 2 | C010-IF-006 §4, row "`Correction check: …` and the lines after it — as C004-IF-005 §1" | the reference becomes C004-IF-005 §1 as changed by C021-IF-002 §2: suspended window in `Measured` and `Target`, `Compare` line | C021-IF-002 §2; C021-REQ-101 |
| 3 | C010-IF-006 §5, "which every gate event writes"; C010-IF-003 §3, the sentence after the table ("An approval, `gate record`, … then end with ERR-CLI-028"), and §4, "Gate events" | a repeated Stop is no gate event: no decision entry, no lock, no log check | C021-IF-001, "Gate events"; C021-REQ-105 |
| 4 | C010-IF-001, rows `gate record`, `change revise`, `change stop` | the status check comes after ERR-CLI-037 and before ERR-CLI-027, ERR-CLI-028, ERR-CLI-029, ERR-CLI-031 and ERR-CLI-032 | C021-IF-001, "Gate events"; C021-REQ-104 |
| 5 | C010-IF-001, row `gate record`, "the gate of the phase, which has to be open"; C010-IF-003 §5 | for a Stop, "the phase" is the current phase, not the one named: the open gate is judged on it, and it is the source of the decision entry | C021-IF-001, "Phase of a Stop"; C021-REQ-102 |
| 6 | C010-IF-001, "Stopped and archived changes", "All other commands decide as before" | "before" is C021-IF-001 for `gate record`, `change revise` and `change stop` | C021-IF-001, "Gate events" |
| 7 | C010-IF-001, "Exit codes", row 0 | WARN-CLI-007 and a repeated Stop are successes too | C021-IF-001, "Exit codes" |
| 8 | C010 `errors.md` §2, §3 | WARN-CLI-007 is taken, so a further warning starts at WARN-CLI-008; in the rows ERR-CLI-003 and ERR-CLI-014, "as before" includes the cases of this change | `errors.md` |
| 9 | the task of CHG-010 that extends the lists of `tests/integration/cli/frontend.test.ts` | the lists then hold the files of CHG-021 as well | `errors.md` |

Two texts of CHG-010 need no change: C010-IF-006 §6 records a Stop at the gate of a correction on the revised phase, which is the current
phase; C010-IF-004 §8 keeps the place of the pack.
