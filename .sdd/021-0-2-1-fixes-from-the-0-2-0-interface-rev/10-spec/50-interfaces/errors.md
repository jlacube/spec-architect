---
id: "C021-SPEC-ERRORS"
artifact: spec/error-catalogue
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Error catalogue

One new code, in the form of C001 `errors.md` §2 (C001-NFR-601). `src/cli/errors.ts` mirrors §1, and its comparison test
(`tests/integration/cli/frontend.test.ts`) reads this file too, once the task that adds the code has added the file to its list. A code
in backticks in the first column is no definition: that test counts it as none, so §2 defines nothing twice.

## 1. CLI warnings

| Code | Condition | Message | Fix | Spec |
|---|---|---|---|---|
| WARN-CLI-007 | `sdd archive` runs, with or without `--dry-run`, for a change with an overlap of the archive side (C021-IF-002 §1). One warning per overlap, printed before the operations and also before a refusal with ERR-CLI-009; operations and exit code stay as they are. `<living>` is the living requirement, `<NNN>` the other change, `<citing>` its citing requirement and `<tag>` the tag of that citation. `<effect>` and `<action>`: the second table of C021 `errors.md` §1 | `<living>` is `<effect>` by this archive, and `<citing>` of `CHG-<NNN>` cites it as `<tag>` | After this archive, in `CHG-<NNN>`: `<action>` | C021-REQ-201 |

`<effect>` and `<action>` of WARN-CLI-007 depend on the tag with which each of the two changes cites `<living>`. `<new>` is the citing
requirement of the archived change:

| Tag in the archived change | `<tag>` | `<effect>` | `<action>` |
|---|---|---|---|
| MODIFIED | MODIFIED | `replaced` | `cite the new requirement <new> in <citing> and carry over its content` |
| MODIFIED | REMOVED | `replaced` | `cite the new requirement <new> in <citing> only if it is to be removed too` |
| MODIFIED | RENAMED | `replaced` | `cite the new requirement <new> in <citing>` |
| REMOVED | MODIFIED, REMOVED or RENAMED | `removed` | `cite <living> in <citing> no more` |

WARN-CLI-007 is the first warning code that no catalogue holds; CHG-010 has WARN-CLI-005 and WARN-CLI-006 (C021-CON-04).

## 2. Codes of earlier changes

These codes keep their row, message and fix in the catalogue of the change that defines them.

| Code | Defined in | What CHG-021 changes |
|---|---|---|
| `ERR-CLI-003` | C001 | also for `--phase` of `changes` and `pack`; `<detail>` for `--phase` names the value, for `lint` too (C021-IF-001, "Phase values"; C021-REQ-301) |
| `ERR-CLI-014` | C001 | also for a revise of a stopped change, and for a revise or a Stop of an archived change whose folder still lies directly under `.sdd/`; never for a Stop of a stopped change (C021-IF-001, "Gate events"; C021-REQ-104, C021-REQ-105) |
| `ERR-CLI-016` | C001 | also when the pack writer is given a label that does not match `[a-z0-9-]{1,40}`: `<detail>` is `pack label <label> does not match [a-z0-9-]{1,40}`. No command line reaches it (`../60-architecture/architecture.md` §6.1) |
| `ERR-CLI-023` | C004 | no longer for an unknown phase, which is ERR-CLI-003 first |
