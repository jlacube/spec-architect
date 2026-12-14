---
id: "C010-SPEC-IF"
artifact: spec/interfaces-registry
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Interface registry

Interfaces added or changed by CHG-010. The contracts of the earlier changes stay in force except where a delta below names a section;
those of CHG-004 and CHG-013 are the base (C010-CON-01). Components: `../60-architecture/architecture.md`. Error and warning codes: `errors.md`.

| ID | Name | Kind | File | Provider | Consumers | REQs |
|---|---|---|---|---|---|---|
| C010-IF-001 | sdd CLI additions and changes | CLI | `sdd-cli-delta.md` | C010-COMP-001 to C010-COMP-011 | C010-COMP-015, C010-COMP-016, C010-COMP-017, the implementer, P-01 | C010-REQ-103, C010-REQ-107, C010-REQ-203, C010-REQ-204, C010-REQ-208, C010-REQ-213, C010-REQ-215, C010-REQ-301, C010-REQ-302, C010-REQ-304, C010-REQ-306 to C010-REQ-310, C010-REQ-405, C010-REQ-406 |
| C010-IF-002 | Entry of the state log | JSON document | `state-log-entry.schema.json` | C010-COMP-003 | C010-COMP-006, C010-COMP-008, C010-COMP-009 | C010-REQ-103, C010-REQ-107, C010-REQ-109, C010-REQ-110, C010-REQ-213, C010-REQ-306 |
| C010-IF-003 | State log: files, chain, log check, lock, sources, merge and way back, overview page | Conventions | `state-log.md` | C010-COMP-003 | C010-COMP-006, C010-COMP-008, C010-COMP-009, C010-COMP-015, P-01 | C010-REQ-105, C010-REQ-107, C010-REQ-108, C010-REQ-110 to C010-REQ-113 |
| C010-IF-004 | Review file, registration, finding IDs, old report, findings in the input pack | Conventions | `review-file.md` | C010-COMP-004, C010-COMP-005, C010-COMP-008, C010-COMP-016 | C010-COMP-003, C010-COMP-006, C010-COMP-015, P-01 | C010-REQ-101 to C010-REQ-104, C010-REQ-106, C010-REQ-114 to C010-REQ-116, C010-REQ-217 |
| C010-IF-005 | Numbered hash rules, approval record, comparisons, date of a marker | Conventions | `approval-record.md` | C010-COMP-007, C010-COMP-008, C010-COMP-011 | C010-COMP-006, C010-COMP-009, P-01 | C010-REQ-201 to C010-REQ-204, C010-REQ-208, C010-REQ-209, C010-REQ-218 |
| C010-IF-006 | Lint of a phase, items and waivers, approval checks, gate summary, Gate log row, acceptance list, gate G0 | Conventions | `gate-delta.md` | C010-COMP-006, C010-COMP-011 | C010-COMP-009, C010-COMP-015, P-01 | C010-REQ-205 to C010-REQ-215, C010-REQ-217 |
| C010-IF-007 | Defect of `change.md` and `registry.json` | JSON document | `registry-defect.schema.json` | C010-COMP-010 | C010-COMP-006, C010-COMP-011 | C010-REQ-302, C010-REQ-304, C010-REQ-305, C010-REQ-310 |
| C010-IF-008 | Task report, defect record, revision and defects, reporting commands | Conventions | `tracking-delta.md` | C010-COMP-006, C010-COMP-010, C010-COMP-018 | C010-COMP-007, C010-COMP-009, the implementer, C010-COMP-015 | C010-REQ-301 to C010-REQ-310, C010-REQ-404 |
| C010-IF-009 | Free text in the file form, and the options that the text check of CHG-020 reads | Conventions | `free-text.md` | C010-COMP-002 | C010-COMP-001, C010-COMP-012, C020-COMP-009, all agents, the implementer | C010-REQ-401 to C010-REQ-404; C010-NFR-301 |
| C010-IF-010 | Record commit and gate commit | Conventions | `record-commit.md` | C010-COMP-009 | C010-COMP-006, C010-COMP-015, P-01 | C010-REQ-216, C010-REQ-406 to C010-REQ-411; C010-NFR-202 |
| C010-IF-011 | Guards: allowlist, writing subcommands, pull request view, state log, review files, free text, messages, callers | Hook protocol | `hooks-contract-delta.md` | C010-COMP-012 | C010-COMP-013, C010-COMP-014 | C010-REQ-501 to C010-REQ-503, C010-REQ-505 to C010-REQ-507; C010-NFR-201 |
| C010-IF-012 | Agent definitions and duties | Agent definitions | `agents-delta.md` | C010-COMP-015, C010-COMP-016, C010-COMP-017 | plugin structure check, generator | C010-REQ-101, C010-REQ-102, C010-REQ-217, C010-REQ-601, C010-REQ-602 |

C010-REQ-108, C010-REQ-207, C010-REQ-211, C010-REQ-214, C010-REQ-217, C010-REQ-409 and C010-REQ-503 are duties of the conductor with the
commands of C010-IF-001 and the list of C010-IF-006 §6. C010-REQ-504 is a text of C010-COMP-019 and C010-REQ-219 one of C010-COMP-018;
neither needs a contract.

## Deltas to contracts in force

| Contract in force | Section | Delta |
|---|---|---|
| C001-IF-01, C002-IF-007, C004-IF-001 sdd CLI | Commands | C010-IF-001 |
| C001-IF-02 registry schema | `$defs.defect` | C010-IF-007 |
| C001-IF-03 artifact formats | Gate log words; task `report`; `approvals.json` | C010-IF-006 §5; C010-IF-008 §1; C010-IF-005 §4 |
| C001-IF-06 workspace layout | root; change folder | C010-IF-009 §3; C010-IF-003 §1 |
| C001-IF-07, C002-IF-008, C004-IF-006 guards | allowlist, §1.2, messages, path guard | C010-IF-011 |
| C001-IF-09 agent definitions | rows of the table | C010-IF-012 |
| C001-IF-11 critic report | §2 | C010-IF-004 |
| C001-IF-13, C005-IF-005 gate summary, approval hash | §1; §2 | C010-IF-006; C010-IF-005 |
| C002-IF-001 OpenCode rules | §6.3 | C010-IF-011 §7 |
| C004-IF-004 baseline and pack | §1, §2; §4 | C010-IF-005 §4, §5; C010-IF-004 §8 |
| C004-IF-005 gate lines | §1, §2 | C010-IF-006 §4, §5 |
| C005-IF-003 Reporting protocol | §3 | C010-IF-008 §5 |
| C013-IF-001 bash guard | options, order of the checks, git words, reasons | C010-IF-011 §1, §4, §5, §6 |
| C013-IF-002 shell corpus | mark `form_only` | C010-IF-011 §4 |
| C018-IF-001 bash guard | "Summary after "Allowed:""; its refusal texts stay | C010-IF-011 §5 |
| C018-IF-003 gate commit | the walk stays first; the causes after it | C010-IF-010 §5; C010-IF-006 §3 |
| C020-IF-001 row A0 | the readers of the agent tables | C010-IF-012 §1 |
| C020-IF-005 text check | the options that it reads; ERR-CLI-037 | C010-IF-009 §4; C010-IF-001; C010-IF-006 §3; `errors.md` §3 |
| C020-IF-006 answer per host | acceptance list in plain text | C010-IF-006 §6 |
| C001, C002 and C004 error catalogues | CLI errors, warnings, guard rules | `errors.md` |

*Revised 2026-12-14 (D-002 to D-005, CHG-020):* the five rows of CHG-018 and CHG-020 above. Both changes come before this one: CHG-018 is
archived, CHG-020 is built first. Their contracts stand, and each section named here says what CHG-010 adds to them.
