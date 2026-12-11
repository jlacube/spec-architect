---
id: C010-ADR-003
artifact: plan/adr
change: CHG-010
phase: 20-plan
status: accepted
---
# C010-ADR-003 — Both commits are built with git plumbing, and the index switches together with the branch

## Context and problem

C010-IF-010 §4 asks for a commit from the checked bytes, beside the staged work of another session, with one hook as a veto and a branch that moves only from the checked HEAD (C010-CON-12, C010-NFR-202). It
names no git commands. Some obvious ones break it without a word: `git commit` takes the HEAD that it finds when it starts, and an index that is updated after the branch can stay behind, so that the next
commit of the other session takes the record back.

## Considered options

`OA-007-commit-builder.md` (C010-OA-007) scores five candidates and presents two:

- **A — Plumbing, index switched with the branch** (recommended, 4.50).
- **B — Plumbing, index afterwards** (4.10).

## Decision outcome

**A.** One builder for the record commit and the gate commit. One attempt is this sequence:

| Step | Commands | Note |
|---|---|---|
| 1 State | `rev-parse`, `symbolic-ref -q HEAD`, `var GIT_COMMITTER_IDENT`; then one `git --no-optional-locks status --porcelain=v2 -z --no-renames --untracked-files=all --ignored` | gives base commit, branch, staged, changed, removed and ignored paths; `--no-optional-locks` keeps it from writing the index |
| 2 Objects | `hash-object -w --stdin --path=<path>` per file | the bytes that were checked, through the filters of that path |
| 3 Tree | `read-tree <base>` (`--empty` for a first commit), `update-index -z --index-info`, `write-tree` | with `GIT_INDEX_FILE` in a temporary folder; mode `0` takes a removed file out; a file keeps its mode, a new one gets `100644` |
| 4 Content, gate commit only | `ls-tree -r -z <tree>`, `cat-file --batch --filters` | hash of each approved phase over the new tree by the rule of its record (C010-ADR-004) |
| 5 Hook | `hook run --ignore-missing pre-commit` | on a copy of that index, with `GIT_EDITOR=:`; only its exit code counts |
| 6 Commit object | `commit-tree <tree> [-p <base>] [-S] -F -` | `-S` when `commit.gpgSign` is true, which the builder reads, because `commit-tree` does not (fact 5) |
| 7 Switch | create `index.lock`, `update-index` on it, `update-ref <branch> <new> <base>`, rename it over `index` | below |

1. **Switch.** The CLI creates `<git folder>/index.lock` with the flag `wx` and the bytes of the present index, or of an empty one from `read-tree --empty` where none exists yet. Then it checks once more: HEAD names the same branch, and the index entries of the paths equal the
   base. It sets the entries of the paths with `GIT_INDEX_FILE` pointing at the lock file, moves the branch with the expected old value (the empty value for a first commit: the branch must not exist), and renames
   the lock file with `renameWithRetry()`. Every failure before the branch moves removes the lock file, and the old index stands. When only the rename fails, the commit stands: the lock file is removed, and the call
   says that the index still holds the old entries and names `git restore --staged -- <paths>`. The lock is taken only now, so the other session waits for some git calls and never for a hook.
2. **Attempts.** When `update-ref` fails and the branch no longer stands on the base, the next attempt starts at the checks of the call, three in all. When the branch still stands there, it is a git failure and
   ends the call. A foreign `index.lock` is waited for up to 2 s, then it is a git failure too.
3. **No other hook.** `update-ref` starts the hook `reference-transaction`, and each write of an index starts `post-index-change`. So every command but that of step 5 and the lookup of item 4 runs with
   `-c core.hooksPath=<empty folder>`.
4. **Version of git.** `git hook run` is missing in old versions (to general knowledge those before 2.36; REF-WIN has 2.45.1). In step 1 the builder asks whether git
   knows the command. If it does, step 5 runs always, since `--ignore-missing` covers a repository without a hook. Only if it does not, the builder looks for a `pre-commit` hook that can run (`rev-parse --git-path hooks/pre-commit`, the one
   call besides step 5 that keeps the `core.hooksPath` of the repository): without one it leaves step 5 out, with one it ends as a git failure, never as a veto.
5. **Large output.** Calls that return contents raise `maxBuffer`; the default of `spawnSync()` is 1 MB, and the files of a large phase can pass it.
6. **Stand-in for git** (C010-TS-420, C010-TS-441, C010-TS-447). It acts when its arguments hold `commit-tree`: after the checks and before the lock. At `update-ref` it could commit nothing, since the lock is
   held. `tests/fixtures/stub-exe/recording-stub.cs` gains two settings for it: run a command before a given call, and hand every call on to the real git.

**Tested first.** The first commit of this part is `tests/integration/gate/git-facts.test.ts`, before any code relies on a fact. "Manual" is that of the installed 2.45.1.

| # | Fact | Known from | Used by |
|---|---|---|---|
| 1 | `git checkout <commit> -- <file>` also writes the index; `git restore --source=<commit> --worktree -- <file>` does not (critic report, Limitations; CR-8) | manual of both | C010-IF-003 §6, ERR-CLI-028, C010-TS-164; not by the builder |
| 2 | `git add -- <folder>` also records removed files (critic report, Limitations; CR-23) | manual | today's gate commit, whose result C010-TS-438 keeps; the builder calls no `git add` |
| 3 | `hash-object --stdin --path` applies the filters of the path | manual | step 2 |
| 4 | `update-ref` with an old value refuses when the branch has moved, and with an empty one when it exists | manual | step 7 |
| 5 | `commit-tree` signs only with `-S` | manual names `-S` only | step 6 |
| 6 | the two hooks of item 3 start, and an empty `core.hooksPath` stops them | manual for the start | all steps but 5 |
| 7 | `hook run` gives the exit code of the hook on and passes `GIT_INDEX_FILE` to it | general knowledge | step 5 |
| 8 | an index written as `index.lock` and renamed is valid: `git status` shows the staged work of others and nothing else | general knowledge | step 7 |

If fact 8 fails, candidate B replaces step 7 and a new ADR replaces this one.

## Consequences

- Good: no other git command can commit from an index that lags behind the branch; a commit made in between is never undone; a refusal leaves nothing behind.
- Good: neither of the two open facts of the critic carries the builder.
- Bad: a git start per file with an open edit, so a first gate commit of a large plan takes seconds on Windows. Not measured; no limit of the spec applies.
- Bad: a process killed in step 7 leaves `index.lock`, as git itself does, and git then names the file.
- The spec names the results: `git: <detail>` in ERR-CLI-018 and ERR-CLI-035 for another git failure (items 2 and 4, a failed signature), and WARN-CLI-006 for the failed rename of item 1 (C010-IF-010 §4).
- Constraints: C010-CON-04, C010-CON-12. Components: C010-COMP-009, C010-COMP-006.
