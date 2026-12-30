---
id: "C021-CAP-03"
artifact: spec/requirements
change: "CHG-021"
phase: 10-spec
status: draft
capability: "workspace"
---
# C021-CAP-03 — Requirements

D1 is named in ideation §1. "Survey" is `00-ideation/evidence/baseline-survey.md` (E-01 to E-40); entries from E-41 on are in
`evidence/spec-evidence.md`.

### C021-REQ-301 — Unknown phase refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the phase given to an `sdd` command, as an argument or with `--phase`, is not exactly `00-ideation`, `10-spec` or `20-plan`, THEN THE sdd CLI SHALL refuse the command with ERR-CLI-003, naming the value, and exit code 2 and write no file.
- **Rationale:** D1; ideation §4.1 (G-1). Only `sdd pack` and `sdd changes` lack the check today (survey §1, E-01, E-02); the statement covers every command, so that one rule holds for all. An exact comparison also refuses each path form of Windows and POSIX, `..` segments included (C021-R-001). No living requirement becomes false: C004-REQ-402 and C004-REQ-405 act on a phase of the change, and C004-REQ-404 refuses a missing baseline of one (E-50 to E-52). With `approval` or `review` an unknown phase gets ERR-CLI-003 in place of today's ERR-CLI-023, because it is refused before a baseline is looked up (E-51).
- **Stories:** C021-US-301
- **Priority:** Must
- **Acceptance:** C021-AC-301.1

### C021-REQ-302 — Place of an input pack
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL write an input pack only into the folder `packs/` of the change that the command names.
- **Rationale:** D1; ideation §4.1 (G-1). C004-REQ-405 and C004-REQ-406 stay true and do not say where a pack lies (E-52); today the path has no check of its own (survey E-04). Apart from C021-REQ-301, since it holds whatever part of the file name a caller can set. Whether the final path gets a second check is decided in `60-architecture/` (ideation §11).
- **Stories:** C021-US-301
- **Priority:** Must
- **Acceptance:** C021-AC-302.1
