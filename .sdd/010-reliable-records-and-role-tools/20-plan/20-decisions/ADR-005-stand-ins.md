---
id: C010-ADR-005
artifact: plan/adr
change: CHG-010
phase: 20-plan
status: accepted
---
# C010-ADR-005 — Stand-ins: gh from a PATH folder, sdd and specialists as replaced files of the plugin copy

## Context and problem

Five scenarios need `gh`, `sdd` or the critic to behave in a set way (C010-REQ-217, C010-REQ-502, C010-REQ-503, C010-REQ-602). The harness has what `gh` needs. It has nothing for `sdd`, which Claude Code starts by its path in the
plugin, and nothing for a specialist whose agent file exists. A wrong stand-in does harm that no test shows: the hooks start the same `sdd.mjs`, and a hook that ends with another code than 2 refuses nothing, so a
stand-in that always fails would switch the guards off in that session.

## Considered options

`OA-009-stand-ins.md` (C010-OA-009) scores five candidates and presents two:

- **A — Replaced files in the plugin copy of the session** (recommended, 4.80).
- **B — A switch in the CLI** (3.10).

## Decision outcome

**A** for `sdd` and the specialists; for `gh` the means that exist.

| Stand-in | Scenarios | How |
|---|---|---|
| `gh` for the conductor | C010-TS-512, C010-TS-513 | a folder with a shell script `gh`, given to `machine()` as `prepend`. The view exists in Bash only, so no `.cmd` file is needed. The script records its calls in a file beside itself, outside the workspace, and answers by their number: failed first, passed later |
| `gh` for the CLI and the sdd MCP server | C010-TS-510 | `plantExe()`, a native program; the server passes over a `.cmd` file, so such a stand-in could never record a start |
| `sdd` whose clock verb fails | C010-TS-607, third row | the bundle of the plugin copy is renamed in its folder to `sdd-real.mjs`; the new `sdd.mjs` ends with code 1 when its first argument is `now`, and imports the real one for every other call, those of the hooks included |
| the critic | C010-TS-261 | the agent file of the copy is replaced by a small agent with the tools Read, Write and Bash, which writes the review file and registers it with the real CLI |

`build()` in `evals/harness/overlay.mjs` gains one parameter for this: a map from a path in the plugin to its new content, which is part of the key of its cache. A replaced agent carries the words "Evaluation stand-in", so
`architectReal()` still refuses it.

## Consequences

- Good: the shipped CLI gets no test code, and the texts of the conductor stay the real ones.
- Good: the real bundle lies in the same folder, so it finds its templates as before (`src/workspace/templates.ts:47`).
- Bad: a case with a stand-in runs on a plugin that nobody ships. Its result says something about the conductor only.
- Check in the first case: a call that the bash guard refuses is refused in the session with the stand-in `sdd` too.
- C004-T-030 plans a relay that returns hand-backs of specialists as files. It is not built. If it already replaces agent files when CHG-010 starts, its way is extended and no second one is added. Its relay alone does not serve
  C010-TS-261, because that critic has to register a review.
- Constraints: C010-CON-03, C010-CON-08. Components: C010-COMP-001, C010-COMP-012, C010-COMP-015, C010-COMP-016.
