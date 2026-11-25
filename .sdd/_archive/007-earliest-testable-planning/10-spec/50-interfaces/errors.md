---
id: "C007-SPEC-ERRORS"
artifact: spec/error-catalogue
change: "CHG-007"
phase: 10-spec
status: draft
---
# C007 — Error catalogue

CHG-007 adds one lint rule, in the rule series of the CHG-001 catalogue (§3 of its `errors.md`), and no CLI error, warning
or guard rule. Codes of earlier changes that the acceptance scenarios name (`LINT-PLAN-001`, `LINT-TASK-004`,
`LINT-HAND-002`, `TR-12`, `TR-13`, `ERR-CLI-010`, `ERR-CLI-016`) keep their rows, messages and fixes.

## Lint rules

| Code | Severity | Condition | Message | Fix | Spec |
|---|---|---|---|---|---|
| LINT-DEMO-001 | error | While the plan is open, `stale` included, in a change that is neither stopped nor archived: a milestone of a full plan has neither a complete demo block nor a complete demo exception, or a lite plan has no complete checkpoint row (C007-IF-01 §8). One finding per milestone ID, or one per lite plan | `<M-ID> has no complete demo block and no complete demo exception: <detail>` (full); `No complete checkpoint row: <detail>` (lite). Values of `<detail>`: C007-IF-01 §8 | Give the milestone, or one row of the checkpoint table, a demo (After, Steps, Expected result, and Scenarios with a TS ID or a DoD ID, DOD-nnn or DOD-G-nn) or a demo exception (Reason foundation, no-visible-effect or external-dependency, and Why) | C007-REQ-122, C007-REQ-123, C007-REQ-124 |
