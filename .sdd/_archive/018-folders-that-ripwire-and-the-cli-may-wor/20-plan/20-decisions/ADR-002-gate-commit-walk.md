---
id: C018-ADR-002
artifact: plan/adr
change: CHG-018
phase: 20-plan
status: proposed
---
# C018-ADR-002 — The walk of the gate commit takes the kind of each entry from `lstatSync()`

## Context and problem

C018-REQ-107 refuses `sdd gate approve --commit` while the change folder holds, at any depth, an entry `.git` or a file or link
`HEAD`. C018-IF-003 fixes the walk: depth first, names in code-point order, links not followed, the first entry ending it with row
19 of the refusal texts and a folder that cannot be read with row 20. It runs before the first git call and the first write
(C018-CON-04, C018-INV-03), and refuses when in doubt (C018-CON-05). It does not say how the walk tells a folder from a link.

On Windows the obvious call answers wrongly for this purpose. `readdirSync(dir, { withFileTypes: true })` reports every reparse
point as a link, also a OneDrive Files On-Demand folder or a deduplicated folder that is no link. A walk built on it does not enter
such a folder and misses a `.git` below it. `lstatSync()` reports a link only for symbolic links and junctions. Source: libuv
`src/win/fs.c`, read and not run, confidence medium; C018-OA-002, Problem. A second trap is the order: the default `sort()` compares
UTF-16 units, not code points.

## Considered options

`OA-002-gate-commit-walk.md` (C018-OA-002) scores five candidates and presents two:

- **B — `lstatSync()` per entry** (recommended, 4.90).
- **C — File types, `lstatSync()` for links** (4.60).

## Decision outcome

**B.** One call gives each entry its kind as `lstat` does on every system. So the walk enters every folder that is no link, never
a link, and needs no platform branch outside `src/io/paths.ts` (constitution, principle 6). It is also correct if the libuv
reading proves wrong. B leads C by 0.30, so no near tie.

In `src/gate/commit.ts` (C018-COMP-005), first in `commitPreconditions(root, changeDir)` and before its git calls:

1. **Names.** Per folder, `readdirSync(dir)` gives the names. They are sorted in code-point order with the comparator of
   `phaseFiles()`, UTF-8 bytes (`src/gate/hash.ts:30`), not the default `sort()`, which puts a name above U+FFFF before one
   between U+E000 and U+FFFF.
2. **Kinds.** For each name in turn, `lstatSync(join(dir, name))`, which follows no link.
   - A name that counts as `.git` (C018-COMP-001, C018-ADR-001) ends the walk with row 19, whatever its kind.
   - A name that counts as `HEAD` ends it with row 19 unless the entry is a folder. A file, a link to a file or to a folder, and
     any other kind count (C018-CON-05); Q-nestedrepo-02 exempts only a folder.
   - A folder is entered before the next name (depth first). A link is never entered.
3. **Errors.** An error of `readdirSync()` ends the walk with row 20 naming that folder, an error of `lstatSync()` with row 20 naming
   that entry. `<entry>` is the path relative to the workspace root, with `/` (Interfaces, placeholders).
4. **Nothing else.** The walk starts no process and writes nothing. It has no depth limit: since it follows no link, it meets no
   cycle.

## Consequences

- Good: every folder that git can enter is searched, a reparse point that is no link included. A link is judged by its own name
  only, as C018-IF-003 asks. The same code gives the same kinds on POSIX, where the two calls agree.
- Bad: one `lstatSync()` per entry, a few milliseconds per gate commit for a change folder of tens to hundreds of entries.
- Limit: `readdirSync()` gives long names. A short name set by hand (`fsutil file setshortname`, administrators only) is not seen.
  Fact 4 of C018-NFR-002 records what NTFS opens as one name, and a spelling missed there is a defect of the spec (C018-DOD-003).
- Tests: C018-TS-130 (the junction `.git`, the file symbolic link `HEAD`, the folder that cannot be read), C018-TS-131 and
  C018-TS-132 run through this walk. No scenario holds a reparse point that is no link; item 2 is correct whichever way libuv
  reports one.
- Components: C018-COMP-005, C018-COMP-001. Constraints: C018-CON-01, C018-CON-04, C018-CON-05. `gateApprove()` must hand
  `g.changeDir` to `commitPreconditions()`, which it calls with the root alone today (`src/cli/commands.ts:154`). CHG-004 edits
  that function too, so the task runs alone on that file.
