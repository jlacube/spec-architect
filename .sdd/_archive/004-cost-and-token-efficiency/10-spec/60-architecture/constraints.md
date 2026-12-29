---
id: "C004-SPEC-CONSTRAINTS"
artifact: spec/constraints
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Architecture constraints

C004-CON-01 to C004-CON-06 are in `../10-context/scope.md` §4. The constraints below follow from them and from the
interfaces of `../50-interfaces/`.

| ID | Constraint | Source | Affects |
|---|---|---|---|
| C004-CON-07 | Platform-specific path code, the transcript folder of C004-IF-003 §2 included (home folder, `CLAUDE_CONFIG_DIR`, the slug of the repository path), lives only in `src/io/paths.ts` | C001-NFR-402 (portability; `PLG-PORT-002`) | C004-COMP-009, C004-COMP-006 |
| C004-CON-08 | Every command that may read transcripts reads the constitution setting first; while it is off, no transcript path is resolved and no transcript is opened; transcripts are opened read-only, only for the period a command measures (C004-IF-003 §2), and never copied; the usage record keeps extracted statistics only, and ranges, profile baselines, thresholds and pass lines are computed from the record and the `change.md` files without reading a transcript | C004-NFR-201; C004-NFR-101 to C004-NFR-103 (method); DEC-003; constitution, Forbidden technologies (via C004-CON-02) | C004-COMP-006, C004-COMP-002, C004-COMP-007 |
| C004-CON-09 | The usage record, the Gate log and every other file the CLI writes hold no text taken from a transcript: an entry holds integers, change IDs, phase names, enum values and ISO 8601 times only (C004-IF-002 has no free-text field) | C004-NFR-201; C004-INV-01 | C004-COMP-006, C004-COMP-002 |
| C004-CON-10 | Every `git` start of the new verbs (commit baselines, baseline entries) uses the executable lookup of C002-IF-007, runs read-only git verbs only, and passes no user value that starts with `-` | C002-CON-17; C001-NFR-202 | C004-COMP-003, C004-COMP-006 |
| C004-CON-11 | Input packs and the review baseline stay at the change root, outside every phase folder, and the usage record at the workspace root, so that no phase hash, stale check or lint definition covers them; the approval hash algorithm (C001-IF-13 §2) does not change | DEC-002; C004-REQ-406 | C004-COMP-003, C004-COMP-006, C004-COMP-008 |
