# CHG-007 — Evidence

Evidence of the DoD items of CHG-007 (`.sdd/007-earliest-testable-planning/10-spec/70-dod.md`). C007-T-001 wrote the DOD-G-03
baseline; the other entries follow from their tasks, and C007-T-019 and C007-T-020 complete them.

## DOD-G-03 — Baseline of the workspace lint before CHG-007

- **Command:** `node plugins/architect/scripts/sdd.mjs lint --json`, before the first edit of C007-T-001
- **Head commit:** `18bcb9657d94562654c071a095997e047b85b27b`
- **G3 approval commit of CHG-007** (C007-DOD-013 compares with it): `52d68a97458a048121c5559d4b61f0e183d4b884`
- **Date:** 2026-11-24
- **Exit code:** 1; 26 error-severity findings, all in the not-started specs of CHG-003 and CHG-004

| Code | Path | ID | Findings |
|---|---|---|---|
| LINT-US-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| LINT-US-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-US-101 | 1 |
| TR-12 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| TR-01 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101, C003-US-101 | 1 |
| TR-05 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/003-opencode-release/10-spec/spec.md` | C003-REQ-101 | 6 |
| LINT-US-002 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| TR-01 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| LINT-US-001 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-US-101 | 1 |
| TR-12 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-CAP-01 | 1 |
| LINT-REQ-001 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 1 |
| TR-01 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101, C004-US-101 | 1 |
| TR-05 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 1 |
| LINT-COV-002 | `.sdd/004-cost-and-token-efficiency/10-spec/spec.md` | C004-REQ-101 | 6 |

## First fixture sweep (C007-T-011) — the gap that P-01 accepted (C007-ADR-005 item 7)

The first sweep (2026-11-25, 227 rows of 150 case files) met 0 refused approvals and 0 findings in a file that its prompt does not
name. One build failed for another reason:

| Row | Fixture | First line of the error (`<temp>`: the folder of the run) |
|---|---|---|
| `evals/cap02/TS-202.eval.mjs` TS-202 | its own builder | `ENOENT: no such file or directory, open '<temp>\.sdd\undefined\change.md'` |

- **Date of the answer:** 2026-11-25
- **Answer:** accepted as it is, by P-01 in the chat: "yes, I accept the TS-202 gap"
- **Gap:** the builder copies the `.sdd/` of this repository, runs `sdd change new` and looks for a folder `002-*`. CHG-002 is archived,
  so the new change gets another number and the folder is not found. It lacks no tool: it fails on every machine, before and after this
  change, and CHG-007 does not change the case.
- **Why it is no place of role (c):** read from the builder, it runs `change new` and `status --write` and no `gate approve`, so no approval
  can be refused. The plans that it would lint are the ones of this repository: their unscoped lint has 0 `LINT-DEMO-001`
  (`node plugins/architect/scripts/sdd.mjs lint --json`, 2026-11-25), and the new change has no plan.
