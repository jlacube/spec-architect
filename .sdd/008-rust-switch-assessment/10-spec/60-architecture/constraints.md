---
id: "C008-SPEC-CONSTRAINTS"
artifact: spec/constraints
change: "CHG-008"
phase: 10-spec
status: draft
---
# C008 — Architecture constraints

The context constraints C008-CON-01 to C008-CON-07 are defined in `../10-context/scope.md` §4. The components they
bind:

- C008-CON-01 (shipped runtime unchanged): C008-COMP-002, C008-COMP-004, C008-COMP-005 and C008-COMP-014 stay as they
  are; C008-COMP-003 compiles `src/cli.ts` as it is; C008-COMP-009 wires the arms by hand outside the plugin.
- C008-CON-02 (crate in its own folder): C008-COMP-001, C008-COMP-013.
- C008-CON-03 (corpora as the single reference): C008-COMP-004, C008-COMP-006.
- C008-CON-04 (decision figures from REF-WIN, other targets on runners): C008-COMP-007, C008-COMP-008, C008-COMP-011.
- C008-CON-05 (unsigned binaries): C008-COMP-001, C008-COMP-003, C008-COMP-009.
- C008-CON-06 (thresholds are report criteria): C008-COMP-011; with Q-parity-01, also C008-COMP-006, C008-COMP-007,
  C008-COMP-008 and C008-COMP-015, whose findings (differing decisions, failing guard test rows, builds not built,
  refused timing records) are written into their records and never fail their runs (`../50-interfaces/errors.md`,
  Findings and errors).
- C008-CON-07 (stretch step only within the time box): C008-COMP-013, C008-COMP-009 (OpenCode probes).

Constraints added by the architecture:

| ID | Constraint | Source | Affects |
|---|---|---|---|
| C008-CON-08 | Every file of the spike (the crate, the tools, the workflow, the records, the report) lives outside `src/`, `plugins/` and `scripts/`; no script, dependency or setting of the spike is added to `package.json`; the builds of the Rust guard and the Bun arm write their executables outside `plugins/` | C008-NFR-401 | C008-COMP-001, C008-COMP-003, C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010, C008-COMP-011, C008-COMP-013, C008-COMP-015 |
| C008-CON-09 | The parity driver prepares the fixture, the hook input, the working folder and the environment of a case, and reads its process, by one code path for every arm; the arm descriptor (C008-IF-010) is the only input that differs between arms, so that the fidelity shown on the Node arm holds for the Bun arm and the Rust guard. The Rust guard test suite runs the Rust guard and the Node reference by the same code path | C008-NFR-301 | C008-COMP-006, C008-COMP-015 |
| C008-CON-10 | Every measured figure of the assessment report comes from a record file that is valid against its schema in `50-interfaces/` and that the assessment summary lists by path and SHA-256; no figure is typed into the report by hand | constitution principle 5 | C008-COMP-006, C008-COMP-007, C008-COMP-008, C008-COMP-009, C008-COMP-010, C008-COMP-011, C008-COMP-015 |
| C008-CON-11 | The condition values, the conclusion and the extrapolated effort of the assessment report are computed by the report generator from the records, by the rules of C008-REQ-401 to C008-REQ-405 and C008-REQ-412; the implementer's prose does not change them | constitution principle 2 | C008-COMP-011 |
