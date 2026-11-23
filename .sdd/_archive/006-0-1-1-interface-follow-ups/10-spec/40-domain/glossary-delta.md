---
id: "C006-SPEC-GLOSSARY"
artifact: spec/glossary-delta
change: "CHG-006"
phase: 10-spec
status: draft
---
# C006 — Glossary delta

Entries of `../../../_constitution/glossary.md` that CHG-006 redefines. `sdd archive` merges both tables into it and
replaces the row whose term matches, ignoring case (C001-REQ-919). It reads them from this file only, with no profile
check, so also for this lite change (`src/archive/plan.ts:382-397`; E-51), as it did for the lite CHG-005. The Domain
notes of `../spec.md` link here.

## 1. Domain terms
| Term | Definition |
|---|---|
| Archive-task marker | The optional frontmatter key of a full-profile task file, or the optional bullet field of a lite task section, that marks the task as its change's archive task; name: C005-IF-002; values that mark a task: C006-REQ-101 (lite field) and C006-REQ-102 (full key) (Q-archive-01; C005-REQ-112, C005-REQ-114) |

## 2. System names (allowed after `THE` in EARS statements)

None: CHG-006 adds and redefines no system name.
