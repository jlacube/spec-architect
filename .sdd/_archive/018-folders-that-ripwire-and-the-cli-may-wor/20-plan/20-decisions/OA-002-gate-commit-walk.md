---
id: C018-OA-002
artifact: plan/option-analysis
change: CHG-018
phase: 20-plan
status: draft
title: "Kinds of entries in the walk of the gate commit"
---

# C018-OA-002 — Kinds of entries in the walk of the gate commit

## Problem

C018-REQ-107 refuses `sdd gate approve --commit` while the change folder holds, at any depth, an entry named `.git` or a file or
link named `HEAD`. C018-IF-003 fixes the walk. It goes from the change folder down, depth first, names in code-point order. It
does not follow links, since git records a link as a link. The first entry ends it with row 19 of the refusal texts, and a folder
that cannot be read with row 20. Names compare through C018-COMP-001 (C018-CON-01, C018-ADR-001). The walk runs before the first
git call and the first write (C018-CON-04, C018-INV-03) and refuses when in doubt (C018-CON-05). Open: how the walk tells a folder,
a file and a link apart, and so which entries it enters.

What binds the choice (read at commit `256cc5c`):

- **Two answers on Windows.** `readdirSync(dir, { withFileTypes: true })` reports every reparse point as a link. `lstatSync()`
  reports a link only for the reparse points that libuv reads as links, symbolic links and junctions, and reports any other
  reparse point by its folder or file kind. Source: libuv `src/win/fs.c`, `fs__scandir` and `fs__stat_handle`, read from the libuv
  source as Node 20 bundles it and not run here; confidence medium. Folders of OneDrive Files On-Demand and deduplicated or
  cloud-file folders can be reparse points that are no links. A walk that does not enter them leaves every `.git` below them unseen.
- **POSIX.** The file type that `readdirSync()` gives is the `lstat` type, and Node calls `lstat` itself where the file system
  gives none.
- **Precedent.** `phaseFiles()` walks a phase folder with `statSync()`, which follows links, and sorts full paths by UTF-8 bytes,
  which is code-point order (`src/gate/hash.ts:19-31`). `findRepositoryRoot()` takes `.git` as any entry (`src/io/repo-root.ts:17`,
  E-107 of `10-spec/evidence/spec-evidence.md`).
- **Runtime.** Node 20 and later (`package.json:8-10`); `readdirSync()` with `recursive` arrived in Node 20.1.
- **Order of the call.** `gateApprove()` calls `commitPreconditions(ctx.root)` before the first write (`src/cli/commands.ts:154`).

Out of scope: the comparison of names (C018-ADR-001), the texts of rows 19 and 20, and which spellings NTFS opens as one name
(fact 4 of C018-NFR-002).

## Criteria

| Criterion | Weight |
|---|---|
| Finds every entry git can record | 35% |
| Nothing started or written first | 20% |
| Deterministic result and reason | 15% |
| Simple and reviewable | 20% |
| Low cost | 10% |

- **Finds every entry git can record:** every `.git` and every file or link `HEAD` below the change folder is found, below any
  folder that is no link, on Windows and elsewhere.
- **Nothing started or written first:** no git process and no write before the walk has decided (C018-CON-04, C018-INV-03).
- **Deterministic result and reason:** the same first entry on every run, in code-point order, and row 20 names the folder that
  cannot be read.
- **Simple and reviewable:** one rule for the kind of an entry, readable without knowledge of a platform's file API.
- **Low cost:** system calls and time per gate commit on a change folder of tens to a few hundred entries.

## Candidates

- **B — `lstatSync()` per entry:** the names from `readdirSync(dir)`, the kind of each from `lstatSync()`; folders entered, links
  never.
- **C — File types, `lstatSync()` for links:** the kinds from `readdirSync(dir, { withFileTypes: true })`; each entry that it marks
  as a link asked again with `lstatSync()`.
- **A — File types only:** the kinds from `readdirSync(dir, { withFileTypes: true })`; entries marked as folders entered.
- **D — One recursive read:** `readdirSync(changeDir, { recursive: true, withFileTypes: true })` once, then the entries filtered
  and sorted.
- **E — Ask git:** `git status --porcelain --ignored --untracked-files=all` in the change folder, its output read for the names.

## Scores

| Candidate | Finds every entry git can record | Nothing started or written first | Deterministic result and reason | Simple and reviewable | Low cost | Weighted |
|---|---|---|---|---|---|---|
| B — `lstatSync()` per entry | 5 | 5 | 5 | 5 | 4 | 4.90 |
| C — File types, `lstatSync()` for links | 5 | 5 | 5 | 3 | 5 | 4.60 |
| A — File types only | 2 | 5 | 5 | 5 | 5 | 3.95 |
| D — One recursive read | 2 | 5 | 2 | 4 | 3 | 3.10 |
| E — Ask git | 3 | 1 | 3 | 2 | 2 | 2.30 |

- **B:** *Finds 5*: a reparse point that is no link is entered as the folder it is; a link is not entered. *Simple 5*: one call
  decides the kind, as `lstat` does on every system. *Cost 4*: one more system call per entry, a few milliseconds per gate commit.
- **C:** *Finds 5*: the same kinds as B. *Simple 3*: two sources for one kind, and the reason for the second is a Windows detail of
  libuv that the reviewer must know. *Cost 5*: the extra call only for entries marked as links.
- **A:** *Finds 2*: on Windows a folder that is a reparse point but no link is not entered, so a `.git` below it is missed, against
  "at any depth" of C018-REQ-107.
- **D:** *Finds 2*: it enters folders by the same file types as A. *Deterministic 2*: it reads the whole tree first and one folder
  that cannot be read fails the whole call, so row 20 cannot name the folder; the depth-first code-point order must be rebuilt.
  *Cost 3*: reads everything after the first match. Also missing in Node 20.0.
- **E:** *Nothing 1*: starts git before the walk, with the settings and hooks that C018-REQ-107 guards against. *Finds 3*: git lists
  a nested repository as one untracked folder without its `.git`, and its output quotes unusual names.

## Sensitivity

B leads C by 0.30: +0.40 from "Simple and reviewable" (5 against 3), -0.10 from "Low cost" (4 against 5). C passes B only if "Low
cost" weighs more than twice "Simple and reviewable", above about 40% with today's 20%. That is implausible for a command that runs
a few times per change on folders of tens to hundreds of entries. A or D could rise only if "Finds every entry" lost most of its
weight, which C018-REQ-107 does not allow.

## Presented

1. B — `lstatSync()` per entry (Recommended)
2. C — File types, `lstatSync()` for links

## Recommendation

**B.** One call gives the kind of every entry the way `lstat` does on every system, so the walk enters every folder that is no link,
and never a link, whatever the Windows reparse tag. B leads C by 0.30, more than 0.10, so no near tie. B is also correct if the libuv
reading of the Problem proves wrong, since `lstatSync()` is the reference for both.

## Rejected

- A — File types only: on Windows it does not enter a folder that is a reparse point but no link, so it can miss a `.git` below it
  (C018-REQ-107, "at any depth").
- D — One recursive read: the same miss as A; row 20 cannot name the folder that fails; not in Node 20.0.
- E — Ask git: starts git before the check, against C018-CON-04 and C018-INV-03.
