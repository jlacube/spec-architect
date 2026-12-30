---
id: "C021-CAP-02"
artifact: spec/requirements
change: "CHG-021"
phase: 10-spec
status: draft
capability: "tracking-archive"
---
# C021-CAP-02 — Requirements

"Survey" is `00-ideation/evidence/baseline-survey.md` (E-01 to E-40); entries from E-41 on are in `evidence/spec-evidence.md`.
An overlap is seen here from the change that is archived, exactly as C021-OA-001, section Problem, defines it. The gate line of
C021-REQ-106 looks at it from both sides.

### C021-REQ-201 — Overlap warning at archive
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd archive` runs, with or without `--dry-run`, for a change that has an overlap, THE sdd CLI SHALL print, with its operations and its exit code unchanged, one warning per overlap that names the living requirement, the other change, the citing requirement of that change and what that change has to do: after a MODIFIED by this archive, cite the new requirement and carry over its content (MODIFIED citation), cite the new requirement only if it is to be removed too (REMOVED citation), or cite the new requirement (RENAMED citation); after a REMOVED by this archive, cite the living requirement no more, whatever the tag of the citation.
- **Rationale:** C021-DEC-001; ideation §4.1 (G-5); D-009 of CHG-004. No living archive requirement mentions a warning or another change (E-55), and C001-REQ-914 to C001-REQ-921 stay true, since the archive goes on. What the other change has to do depends on its own tag, because its archive treats the cited entry by that tag (survey E-30). A MODIFIED citation replaces the entry, so a new citation alone would delete, at the second archive, what the first change added (ideation §9); C021-DEC-001 gives the sentence for this case. A REMOVED citation deletes the entry, so the other change first has to decide whether the new requirement is to go as well. A RENAMED citation keeps the entry, so there is no content to carry over. After a REMOVED by this archive there is no new requirement to cite, and the other change's own archive is refused while it cites the old one (survey E-31). A requirement that this change only renames gives no warning, since its ID stays (ideation §8, Overlap). The warning has a new code, the first that no catalogue holds (C021-CON-04; spec evidence §5).
- **Stories:** C021-US-201
- **Priority:** Must
- **Acceptance:** C021-AC-201.1

### C021-REQ-202 — Overlap warning shown before the confirmation
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN the preview of `/architect:archive` holds an overlap warning, THE conductor SHALL show that warning to P-01 before it asks P-01 to confirm the archive.
- **Rationale:** C021-DEC-001; ideation §5 (the archive command text is in scope). Today the command tells the conductor to show the planned operations only, and a warning is none (E-59), so P-01 could confirm without having seen it. Two living scenarios pin line numbers of that command file: an edit inside its existing lines moves neither (E-57, E-58; spec evidence §2.3).
- **Stories:** C021-US-201
- **Priority:** Must
- **Acceptance:** C021-AC-202.1
