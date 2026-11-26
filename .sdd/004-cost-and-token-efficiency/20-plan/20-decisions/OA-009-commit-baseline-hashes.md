---
id: C004-OA-009
artifact: plan/option-analysis
change: CHG-004
phase: 20-plan
status: draft
title: "Per-ID hashes of a phase at a commit"
---

# C004-OA-009 — Per-ID hashes of a phase at a commit

## Problem

`sdd changes` and `sdd pack` accept `--since <commit>` (C004-IF-001). For it, C004-IF-004 §2 takes as baseline "the IDs
of the phase's files at that commit, hashed by the same rule", the files read with read-only git (`git ls-tree`,
`git show <commit>:<path>`). Open: how the change-set engine (C004-COMP-003) gets those hashes.

What binds the choice (read at commit `f211f20`):

- The workspace model reads files only from disk: `parseFile()` opens its path (`src/model/graph.ts:132-133`),
  `buildChangeGraph()` lists a change folder (`:263`), and `idHashes()` takes a change folder (`src/gate/hash.ts:88`).
- The CLI writes nothing outside `.sdd/` (C004-IF-001, intro); `changes` is read-only; C004-CON-10 allows read-only git
  verbs only, started through the executable lookup.
- C004-REQ-402: added, modified and removed IDs against the baseline; the hashes must match those of `approvals.json`
  (C004-IF-004 §1), or every ID would show as modified.
- The conductor's flows use `--since approval` and `--since review` (F5, F6, F8, F9); no flow names a commit, so the
  commit baseline serves P-01 and later tools.

Out of scope: where the pack is built (C004-COMP-003, architecture §2) and its size. C004-REQ-405 (Must) requires the text
of every added, modified and linked ID, so a size cap would need a spec revision; C004-ADR-004 records how the size is
observed.

## Criteria

| Criterion | Weight |
|---|---|
| Same hashing rule | 35% |
| Small change to existing code | 20% |
| Fast commit baseline | 15% |
| Faithful to the interface | 15% |
| Testable | 15% |

- **Same hashing rule:** the commit baseline hashes each ID exactly as `gate approve` does.
- **Small change to existing code:** few and behaviour-neutral edits outside C004-COMP-003.
- **Fast commit baseline:** time of `sdd changes --since <commit>` on a phase of 20 to 60 files.
- **Faithful to the interface:** follows C004-IF-004 §2 and the write discipline of C004-IF-001 as written.
- **Testable:** unit tests without git, plus one test on a fixture repository.

## Candidates

- **A — Text entry point and one `git show` per file:** `parseFile()` is split into the file read and a `parseText()`
  that the change-set engine feeds with `git show <commit>:<path>` for each file that `git ls-tree` lists.
- **G — Text entry point and one `git cat-file --batch`:** the same entry point; all blobs of the listed files read
  through one `git cat-file --batch` process.
- **D — Second parser for commit texts:** the change-set engine parses the texts at the commit with code of its own and
  leaves the model as it is.
- **B — Temporary checkout:** the phase folder at the commit written to a temporary folder, parsed by
  `buildChangeGraph()`, then removed.
- **C — Git worktree:** `git worktree add` at the commit, parsed there, then removed.

## Scores

| Candidate | Same hashing rule | Small change to existing code | Fast commit baseline | Faithful to the interface | Testable | Weighted |
|---|---|---|---|---|---|---|
| A — Text entry point and one `git show` per file | 5 | 4 | 3 | 5 | 5 | 4.50 |
| G — Text entry point and one `git cat-file --batch` | 5 | 4 | 5 | 3 | 4 | 4.35 |
| D — Second parser for commit texts | 1 | 4 | 3 | 3 | 3 | 2.50 |
| B — Temporary checkout | 5 | 5 | 3 | 1 | 3 | 3.80 |
| C — Git worktree | 5 | 4 | 2 | 1 | 2 | 3.30 |

- **A:** *Rule 5* — the model's own parse. *Change 4* — one function of `graph.ts` split, behaviour unchanged. *Fast 3* —
  one git start per file, tens of milliseconds each on Windows. *Faithful 5* — the verbs that §2 names. *Testable 5* —
  texts in, hashes out.
- **G:** *Fast 5* — one process. *Faithful 3* — read-only, but a verb that §2 does not name. *Testable 4* — the batch
  protocol (header line, byte count) needs its own parser and tests.
- **D:** *Rule 1* — two parsers drift; a difference marks unchanged IDs as modified.
- **B:** *Change 5* — no model change. *Faithful 1* — writes outside `.sdd/` from a read-only command; a crash leaves the
  folder behind.
- **C:** *Faithful 1* — `git worktree add` writes `.git/worktrees/` and a checkout, against C004-CON-10. *Fast 2* — checks
  out the whole tree.

## Sensitivity

G overtakes A when about 4 points of weight move from "Faithful to the interface" to "Fast commit baseline". That fits
only if commit baselines become frequent; no flow of the conductor uses one. G stays available as a later speed-up that
changes no output.

## Presented

1. A — Text entry point and one `git show` per file (Recommended)
2. G — Text entry point and one `git cat-file --batch`

## Recommendation

**A.** Same parse, the verbs the interface names, and the smallest test surface. A leads G by 0.15, so no near tie by the
0.10 rule; the tie-breaker is anyway the rarity of the verb: no conductor flow pays G's speed gain.

## Rejected

- D — Second parser for commit texts: breaks "hashed by the same rule" (C004-IF-004 §2).
- B — Temporary checkout: writes outside `.sdd/` from a read-only command (C004-IF-001).
- C — Git worktree: not a read-only git verb (C004-CON-10).
