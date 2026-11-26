---
id: "C004-SPEC-IF"
artifact: spec/interfaces-registry
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Interface registry

Interfaces added or changed by CHG-004. The contracts of the archived changes stay in force except where a delta below
names a section. Components: `../60-architecture/architecture.md`. Error and warning codes: `errors.md`.

| ID | Name | Kind | File | Provider | Consumers | REQs |
|---|---|---|---|---|---|---|
| C004-IF-001 | sdd CLI additions and changes: `check`, `changes`, `pack`, `review-baseline`, `usage`, `estimate`, `id next --count`, `--kind` of `change revise` and `gate record`, usage at gate events (delta to C001-IF-01, C002-IF-007) | CLI | `sdd-cli-delta.md` | C004-COMP-001 to C004-COMP-007 | C004-COMP-010, C004-COMP-011, C004-COMP-013, C004-COMP-014, P-01 | C004-REQ-102, C004-REQ-104, C004-REQ-111 to C004-REQ-114, C004-REQ-116 to C004-REQ-118, C004-REQ-210, C004-REQ-211, C004-REQ-213, C004-REQ-302 to C004-REQ-304, C004-REQ-310 to C004-REQ-313, C004-REQ-401 to C004-REQ-406, C004-REQ-501 to C004-REQ-503 |
| C004-IF-002 | Usage entry, one line of `.sdd/usage.jsonl` | JSON document | `usage-entry.schema.json` | C004-COMP-006 | C004-COMP-002, C004-COMP-007 | C004-REQ-104 to C004-REQ-106, C004-REQ-110, C004-REQ-111; C004-NFR-201 |
| C004-IF-003 | Usage reading setting, transcript folder and reading, assignment rule, usage record, figures, baseline entries, ranges | Conventions | `usage-reading.md` | C004-COMP-006, C004-COMP-007, C004-COMP-009 | C004-COMP-002, C004-COMP-015, C004-COMP-016, P-01 | C004-REQ-101, C004-REQ-102, C004-REQ-104 to C004-REQ-113, C004-REQ-115; C004-NFR-201 |
| C004-IF-004 | Review baseline file, changed IDs, linked IDs, input pack file; layout delta (C001-IF-06 §1, §2) | Conventions | `input-pack.md` | C004-COMP-003 | C004-COMP-010, C004-COMP-012, C004-COMP-013 | C004-REQ-206, C004-REQ-402 to C004-REQ-406, C004-REQ-501, C004-REQ-502 |
| C004-IF-005 | Gate summary lines, open correction, baseline changes and Gate log cells (delta to C001-IF-13 §1 and the Gate log of C001-IF-03) | Conventions | `gate-delta.md` | C004-COMP-002, C004-COMP-003, C004-COMP-007 | C004-COMP-010, C004-COMP-011, P-01 | C004-REQ-117, C004-REQ-118, C004-REQ-205, C004-REQ-302, C004-REQ-303, C004-REQ-306, C004-REQ-308, C004-REQ-310 to C004-REQ-313; C004-NFR-101 to C004-NFR-103, C004-NFR-301 |
| C004-IF-006 | Writing sdd subcommands added (delta to C002-IF-008 §1.2) | Hook protocol | `hooks-contract-delta.md` | C004-COMP-001 | Claude Code bash guard, sdd MCP server and Copilot guard hooks (one bash guard core) | C004-REQ-210, C004-REQ-403, C004-REQ-405, C004-REQ-111 |
| C004-IF-007 | Cap exception of the planted-defect critic eval pair: one fixture, two rows, spend per plan task (delta to C002-IF-010 §2.2) | Conventions | `eval-runner-delta.md` | C004-COMP-017 | eval runner (`evals/harness/`), P-01 | C004-NFR-104, C004-NFR-302 |

## Deltas to contracts in force

| Contract in force | Section | Delta |
|---|---|---|
| C001-IF-01 sdd CLI, C002-IF-007 additions | Commands | C004-IF-001 |
| C001-IF-03 artifact formats | Gate log columns | C004-IF-005 §2 |
| C001-IF-06 workspace layout | §1, §2 | C004-IF-004 §5 |
| C001-IF-13 gate summary and approval hash | §1; §2 unchanged | C004-IF-005 §1; C004-IF-004 §5 |
| C002-IF-008 hooks contract delta | §1.2 | C004-IF-006 |
| C002-IF-010 eval runner | §2.2 | C004-IF-007 |
| C001 and C002 error catalogues | CLI errors, warnings | `errors.md` |
