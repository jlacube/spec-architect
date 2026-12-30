---
id: "C021-SPEC-CONSTRAINTS"
artifact: spec/constraints
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Architecture constraints

The constraints that come from the ideation, numbers 01 to 06, are in `../10-context/scope.md` §4 and are not repeated. Those that the
architecture adds:

| ID | Constraint | Source | Affects |
|---|---|---|---|
| C021-CON-07 | One rule checks every phase value, in the CLI front-end and before any lookup; no command body has a phase check of its own that differs from it. The pack writer checks the whole label itself and does not rely on its caller | C021-REQ-301, C021-REQ-302; `architecture.md` §6.1; E-01, E-02, E-04 | C021-COMP-001, C021-COMP-005 |
| C021-CON-08 | The overlap rule exists once and serves both sides. It reads the `Delta` fields of the change folders, not the archive plan, and changes nothing in the lint engine | C021-DEC-001; C021-NG-03; C021-AS-03; E-32 | C021-COMP-001, C021-COMP-002, C021-COMP-004 |
| C021-CON-09 | The status check of a revise and of a Stop stands in the gate engine, so that `gate record`, `change revise` and `change stop` share it, and it runs before the usage reading and before every write, `registry.json` and `SDD.md` included | C021-DEC-002; C021-REQ-104, C021-REQ-105; E-19, E-20, E-24 | C021-COMP-001, C021-COMP-002 |
