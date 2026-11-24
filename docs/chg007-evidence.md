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
