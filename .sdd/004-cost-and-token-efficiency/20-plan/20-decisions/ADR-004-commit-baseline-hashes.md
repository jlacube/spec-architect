---
id: C004-ADR-004
artifact: plan/adr
change: CHG-004
phase: 20-plan
status: proposed
---
# C004-ADR-004 — Commit baselines through a text entry point of the workspace model; pack text from the hashed block

## Context and problem

The change-set engine (C004-COMP-003) compares a phase with one of three baselines and writes input packs (C004-IF-004
§2 to §4). Two points are open:

- **Hashes at a commit.** `--since <commit>` needs the per-ID hashes of the phase's files at that commit, "hashed by the
  same rule" and read with read-only git. The workspace model reads files only from disk (`src/model/graph.ts:132-133`
  › `parseFile()`), the CLI writes nothing outside `.sdd/` (C004-IF-001), and C004-CON-10 allows read-only git verbs only.
- **Text of an ID in a pack.** §4 copies the defining block of each ID "(C001-IF-13 §2 step 5)". The model computes that
  block's line range while it parses (`Pending.from`, `Pending.to`, `src/model/graph.ts:125-130`) but keeps only the
  first line on `GraphNode` (`:13-25`), so a pack writer would compute the range a second time.

Settled by the spec and not decided here: the pack is built by `sdd pack` in C004-COMP-003 (architecture §2), and it has no
size limit, since C004-REQ-405 (Must) requires the text of every added, modified and linked ID; a cap or truncation would
need a spec revision.

## Considered options

`OA-009-commit-baseline-hashes.md` (C004-OA-009) scores five candidates and presents two:

- **A — Text entry point and one `git show` per file** (recommended, 4.50).
- **G — Text entry point and one `git cat-file --batch`** (4.35).

## Decision outcome

**A.** One parse serves approvals, review baselines, commit baselines and pack text, with the git verbs that C004-IF-004 §2
names.

1. **Text entry point.** `parseFile()` splits into the file read and `parseText(text, rel, change, nodes, edges)`;
   `parseArtifact()` and `buildChangeGraph()` keep their signatures and results. Line endings do not matter: the model
   turns CRLF into LF before it splits lines (`src/model/frontmatter.ts:18`).
2. **Block range on the node.** `GraphNode` gains `endLine`, the last line of the block that its `contentHash` covers
   (`Pending.to`). The pack writer cuts the text of an ID from `line` to `endLine` of the current file, so the packed lines
   are the hashed lines: for a heading the range that §4 describes, for a scenario its enclosing fence, for a table row or
   bullet its line, for an ID defined by frontmatter the file body.
3. **Hashes at a commit.** `baselineAt(changeDir, phase, commit)` in `src/gate/revise.ts`: `git rev-parse --verify
   <commit>^{commit}` (C004-IF-001, Synopsis), `git ls-tree -r --name-only <sha> -- <change folder>/<phase>/`, and one
   `git show <sha>:<path>` per Markdown file, each started by the executable lookup (`nativeExecutable()`,
   `src/io/paths.ts:312`). The texts go through `parseText()` in the order that `buildChangeGraph()` walks a folder
   (`listMarkdown()`, `src/model/graph.ts:111`: names sorted per folder, depth first), generated files left out and the
   first definition winning, as `idHashes()` does (`src/gate/hash.ts:88`). A phase folder absent at the commit gives an
   empty baseline (§2).
4. **Changed and linked IDs.** `changedIds(changeDir, phase, baseline)` gives added, modified and removed IDs against any
   of the three baselines (§2); `linkedIds(graph, ids)` follows edges of context `text` in both directions (§3).
   `impact()` and `impactLines()` (`src/gate/revise.ts:19`, `:34`) become callers of them, so `gate show` keeps its lines
   for a phase in revision and adds them for a stale phase (C004-REQ-311).
5. **Writers.** `src/gate/review-baseline.ts` stores `idHashes()` of a phase in `review-baseline.json` (§1).
   `src/gate/pack.ts` builds sections 1 to 4 of §4 from `changedIds()`, `linkedIds()`, the critic parse
   (`src/gate/critic-parse.ts`) and the node ranges, writes the pack atomically (`src/io/atomic.ts`) and writes
   `packs/.gitignore` with the first pack. The `SDD_DEBUG` event `pack.write` (architecture §6) carries the bytes written
   and the ID count of each section, so the eval pair of C004-NFR-302 and the first measured change show pack sizes.

## Consequences

- Good: one parse rule; nothing written outside `.sdd/`; read-only git only (C004-CON-10); packs and baselines stay at the
  change root (C004-CON-11).
- Bad: C004-COMP-008 changes in two places without a change of behaviour (`parseText()`, `endLine`), while architecture §2
  lists it as existing and unchanged. The plan's impact names `src/model/graph.ts`; the architecture delta that the
  archive writes should name both additions (reported to the conductor; no spec text changes now). The model tests and
  this repository's approval hashes, the golden values named at `src/gate/hash.ts:2-3`, guard the refactor.
- Bad: a commit baseline starts one git process per Markdown file of the phase, about 20 to 60, so it takes seconds on
  Windows. No conductor flow uses it (F5, F6, F8 and F9 use `approval` or `review`). If it is ever needed,
  `git cat-file --batch` (C004-OA-009, candidate G) reads all blobs in one process and changes no output.
- Trap: `git ls-tree` sorts full paths byte by byte (`a-b.md` before `a/x.md`), `listMarkdown()` sorts names per folder
  (`a/x.md` before `a-b.md`). The commit's files must be parsed in the `listMarkdown()` order, or a duplicate definition
  could pick another first definition than `approvals.json` holds.
- Trap: §4 describes the block in heading terms only; item 2 reads it through C001-IF-13 §2 step 5 for the other
  definition forms. A test per form (heading, scenario, table row, bullet, frontmatter) pins the packed range.
- Components: C004-COMP-003, C004-COMP-008; constraints C004-CON-10, C004-CON-11.
