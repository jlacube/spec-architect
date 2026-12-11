---
id: C010-OA-007
artifact: plan/option-analysis
change: CHG-010
phase: 20-plan
status: draft
title: "How the CLI makes a commit from checked bytes beside another session"
---

# C010-OA-007 — How the CLI makes a commit from checked bytes beside another session

## Problem

C010-IF-010 §4 says what a commit holds: the checked bytes through the filters of git, put together in an index of its own, the `pre-commit` hook as a veto only, the branch moved only
from the HEAD that was checked, and the index of the repository kept for every other path. It does not say with which git commands, nor when the index of the repository
follows. Both decide whether the work of the other session is safe. Today's way is `git add` and `git commit` on paths (`src/gate/commit.ts:34` › `commitApproval()`).

Binding: C010-CON-12, C010-NFR-202, C010-REQ-406, C010-REQ-410; C010-TS-419 to C010-TS-421, C010-TS-441, C010-TS-446, C010-TS-447.

Facts on git are from the manual of the installed version, 2.45.1 (`C:/Program Files/Git/mingw64/share/doc/git-doc/`). Nothing was run: the guard allows this agent read verbs only.

## Criteria

| Criterion | Weight |
|---|---|
| Only checked content reaches the commit | 35% |
| Safe beside another session | 30% |
| Hook and signature as the contract says | 15% |
| Few assumptions on git | 10% |
| Low effort | 10% |

## Candidates

- **A — Plumbing, index switched with the branch:** objects, tree and commit by plumbing commands in an index of its own. At the end the CLI holds git's own lock `index.lock`, moves the
  branch with the expected old value, and puts the updated index in place.
- **B — Plumbing, index afterwards:** as A, but the branch moves first; then `git update-index` sets the entries of the committed paths in the index of the repository.
- **C — `git commit` on an index of its own:** the index is built as in A; then one `git commit --no-verify` with `GIT_INDEX_FILE`.
- **D — `git commit` on paths, checked afterwards:** as today, then compare the new commit with the checked bytes and take it back when it differs.
- **E — Temporary linked work tree:** `git worktree add`, write the bytes there, commit there, then move the branch.

## Scores

| Candidate | Only checked content | Safe beside another session | Hook and signature | Few assumptions | Low effort | Weighted |
|---|---|---|---|---|---|---|
| A — Plumbing, index switched with the branch | 5 | 5 | 5 | 3 | 2 | 4.50 |
| B — Plumbing, index afterwards | 5 | 3 | 5 | 4 | 3 | 4.10 |
| C — `git commit` on an index of its own | 4 | 1 | 3 | 4 | 4 | 2.95 |
| D — `git commit` on paths, checked afterwards | 2 | 2 | 3 | 5 | 5 | 2.75 |
| E — Temporary linked work tree | 4 | 3 | 3 | 3 | 2 | 3.25 |

- **Safe beside another session.** C takes the HEAD that it finds when it starts as the parent. When another session committed after the tree was built, the new commit undoes that commit without a word.
  In B the index can stay behind when another git process holds `index.lock` at that moment. It then holds the old text of the record, and the next plain `git commit` of the other session takes the record back.
- **Only checked content.** D reads the working tree again after the check, and what the hook stages gets in.
- **Few assumptions.** A relies on git's way of locking its index: a new file `index.lock`, renamed over `index`. The manual names that lock only in passing (`git read-tree`, `--index-output`), so it is tested first.

## Sensitivity

A leads B by 0.40, all of it from the failed index update. B would pass A if that case were harmless (5 for safety: 4.70). With a retry it is rare, but its effect is the one that C010-NFR-202 exists for.

## Presented

1. A — Plumbing, index switched with the branch (Recommended)
2. B — Plumbing, index afterwards

## Recommendation

**A**, because no other git command can commit from an index that lags behind the branch. B is the fallback when the test of the lock fails: only the last step differs.

## Rejected

- C — `git commit` on an index of its own: can undo a commit of the other session; breaks C010-CON-12 ("the branch moved only from the HEAD that was checked").
- D — `git commit` on paths: reads the working tree after the check and lets the hook add files; taking a commit back breaks C010-CON-04.
- E — Temporary linked work tree: writes more into the repository, and the index of the repository still has to follow as in A or B.
