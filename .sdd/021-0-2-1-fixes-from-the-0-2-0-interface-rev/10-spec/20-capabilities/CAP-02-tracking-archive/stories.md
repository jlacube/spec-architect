---
id: "C021-CAP-02"
artifact: spec/stories
change: "CHG-021"
phase: 10-spec
status: draft
capability: "tracking-archive"
id_block: { US: 201-299, REQ: 201-299, TS: 201-299 }
---
# C021-CAP-02 — tracking-archive: user stories

"Overlap" is defined in C021-OA-001, section Problem.

### C021-US-201 — An overlap is reported at archive
- **As a** P-01 spec owner
- **I want** `sdd archive` to warn me of each overlap, in the preview and in the real run, and to say what the other change has to do
- **So that** the other change takes over the new requirement with its content, instead of failing or losing content at its own archive
- **Value / outcome:** C021-GOAL-05
- **Priority:** Must · **Size hint:** S · **Capability:** C021-CAP-02
- **Context & notes:** C021-DEC-001; the real case is D-009 of CHG-004. The archive goes on with the same result and exit code (ideation §4.1, G-5). A requirement that this change only renames gives no warning (ideation §8, Overlap). The text of the archive command is in scope (ideation §5); the new code: C021-CON-04.
- **Out of scope:** refusing the archive, merging two versions, and checking that the content was carried over (C021-NG-02; C021-DEC-001)
- **Requirements:** C021-REQ-201, C021-REQ-202
- **Traces to:** ideation §4.1 (G-5), §8 (Overlap); C021-DEC-001
