---
id: "C021-SPEC-GLOSSARY"
artifact: spec/glossary-delta
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Glossary delta

## 1. Domain terms

| Term | Definition |
|---|---|
| Overlap | Two changes whose requirements cite the same living requirement in their `Delta` fields, so that the archive of one can break the other. Archive side: the change to archive cites it as MODIFIED or REMOVED, and another active change as MODIFIED, REMOVED or RENAMED. Gate side: two active changes cite it, at least one of them as MODIFIED or REMOVED (C021-IF-002 §1) |
| Overlap warning | The warning WARN-CLI-007 that `sdd archive` prints for each overlap of the archive side (C021-REQ-201) |
| Overlap line | The line `Overlap: …` that `sdd gate show` prints for each overlap of the gate side, for `10-spec` and `20-plan` (C021-REQ-106) |
| Current phase | The phase in the `phase` field of the `change.md` of a change; after a Revise it is the revised phase |
| Repeated Stop | A Stop given for a change that has the status `stopped`; it records nothing and is no gate event (C021-REQ-105) |
| Interrupted archive | A change with the status `archived` whose folder still lies directly under `.sdd/`; `sdd archive` completes it (C001-REQ-924) |

## 2. System names (allowed after `THE` in EARS statements)

No new name.
