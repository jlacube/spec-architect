---
id: "C010-SPEC-CONSTRAINTS"
artifact: spec/constraints
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Architecture constraints

C010-CON-01 to C010-CON-08 are in `../10-context/scope.md` §4. The constraints below follow from the decisions, the NFRs and the
interfaces of `../50-interfaces/`.

| ID | Constraint | Source | Affects |
|---|---|---|---|
| C010-CON-09 | One module writes the files of the state log, always under its lock, with one atomic rewrite per call; every reader of an item state takes it from that module, and no other code parses the log or guesses a state from a review file | C010-DEC-001; C001-NFR-301 | C010-COMP-003, C010-COMP-004, C010-COMP-006, C010-COMP-008, C010-COMP-009 |
| C010-CON-10 | The options that take free text stand in one data module without imports, read by the option parser, by the bash guard and, through the column "Mark" of C010-IF-009 §4, by the text check of C020-IF-005, whose own list of the four commands' options it replaces; no second list exists in the code (*revised 2026-12-14, CHG-020*) | C010-NFR-301; C002-CON-06 | C010-COMP-001, C010-COMP-002, C010-COMP-012 |
| C010-CON-11 | Rows of the bash guard that do not hold for every caller stand in exported lists of their own; the OpenCode generator reads none of them, and a call without a caller name gets none of them | C010-DEC-002; C010-NFR-201 | C010-COMP-012, C010-COMP-013, C010-COMP-014 |
| C010-CON-12 | Both kinds of commit go through one builder: content from the bytes that were checked, an index of its own, the `pre-commit` hook as a veto and no other hook, the branch moved only from the HEAD that was checked, and the checks made again when it moved. No other code starts a git command that writes; git is started through the executable lookup of C002-IF-007 | C010-NFR-202; C002-CON-17 | C010-COMP-009 |
| C010-CON-13 | Hash rule 1 stays in the code beside rule 2 as long as a workspace can hold an approval without a rule number; its golden values keep passing | C010-DEC-003 | C010-COMP-007 |
| C010-CON-14 | Files that CHG-010 adds to a change lie at the change root or in `reviews/`, never in a phase folder, and text files outside every change folder, so that no approval hash has to leave them out by name | C010-DEC-001; C010-DEC-003 | C010-COMP-002, C010-COMP-003, C010-COMP-007, C010-COMP-016 |
