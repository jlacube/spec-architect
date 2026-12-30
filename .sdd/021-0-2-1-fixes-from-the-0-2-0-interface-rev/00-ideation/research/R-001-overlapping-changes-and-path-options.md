---
id: C021-R-001
artifact: ideation/research
change: CHG-021
phase: 00-ideation
status: draft
---
# R-001 — Overlapping spec changes, and option values that become file names

## Question
1. How do spec-driven or change-file tools (first of all OpenSpec, `Fission-AI/OpenSpec`, whose archive merges delta specs
   into main specs) handle two active changes that modify the same requirement: do they detect it, warn or refuse, and at
   which command? One or two comparable tools at most besides it.
2. What is the established guidance for a CLI option whose value becomes part of a file name (path traversal, CWE-22):
   allowlist of known values, check of the resolved path, or both; and the Node.js documentation of the functions concerned
   (`path.resolve`, `path.relative`), including Windows specifics.

Asked to inform the design of the 0.2.1 fixes: the overlap of `C004` defect D-009 and the deviation D1 of
`docs/chg004-evidence.md`.

## Method
- DeepWiki: one question on `Fission-AI/OpenSpec`. WebFetch of `src/core/specs-apply.ts` and of the bulk-archive workflow
  template (main branch). Two WebSearch queries on overlap and change dependencies. `openspec.dev/docs/team-workflow`
  returned HTTP 404 and is not used.
- Comparable tool: Django migrations (Context7 `/websites/djangoproject_en`, then `migrate.py` on the main branch).
- Path guidance: Context7 `/websites/nodejs_latest-v22_x_api`, the CWE-22 page, `lib/path.js` of the `v22.x` branch, one
  WebSearch on Windows device names.
- Repository files read: the two inputs, `src/gate/pack.ts`, `src/cli/commands.ts` lines 780-819.
- 14 external calls (the brief asked for about 12).

## Findings

### Q1 — overlap of two active changes
- OpenSpec's core CLI has no check that compares the delta specs of active changes for the same requirement (`validate`,
  `archive`, `list`, `status`, `sync`). The function that applies a delta reads only the change's own spec file and the
  target main spec. — sources: https://deepwiki.com/search/0a932a18-4821-40e5-bb02-905e3f1ee21c (2026-12-30), https://raw.githubusercontent.com/Fission-AI/OpenSpec/main/src/core/specs-apply.ts (2026-12-30) — confidence: medium (absence of a feature; the source read covers one function, the rest rests on DeepWiki)
- The collision surfaces only when the second change is archived, against the then current main spec. `archive` throws when
  a MODIFIED target is not found, when an ADDED or RENAMED name already exists with other content, when a RENAMED source
  and target are both missing, and when the current requirement has scenarios that the MODIFIED block lacks ("Refresh the
  change spec before archiving to avoid dropping scenarios"). A REMOVED entry whose requirement is already gone gets a
  warning and the run continues. — sources: https://raw.githubusercontent.com/Fission-AI/OpenSpec/main/src/core/specs-apply.ts (2026-12-30) — confidence: high (source of the main branch; release version not checked)
- `validate` applies the same scenario-loss comparison to one change against the current main spec, so a stale change can
  be seen before archive, but only after the other change has been merged. — sources: https://deepwiki.com/search/0a932a18-4821-40e5-bb02-905e3f1ee21c (2026-12-30) — confidence: medium (DeepWiki names `validator.ts` `findMainSpecModifiedIssues`; that file was not opened)
- The stale-base guard compares scenario names. Inference: two changes that edit the text of the same requirement or
  scenario and keep the names are not stopped, and the later archive overwrites the earlier text. — sources: https://raw.githubusercontent.com/Fission-AI/OpenSpec/main/src/core/specs-apply.ts (2026-12-30) — confidence: low (inference from the `diffScenarioNames` guard; not run)
- The only overlap rule between active changes found is in the `bulk-archive` agent workflow: "A conflict exists when 2+
  selected changes have delta specs for the exact same `<capability-path>`" (capability, not requirement). The agent looks
  for implementation evidence, then syncs one change, or both oldest first ("newer overwrites"), or skips the spec sync
  with a warning. A conflict never refuses the archive. — sources: https://raw.githubusercontent.com/Fission-AI/OpenSpec/main/src/core/templates/workflows/bulk-archive-change.ts (2026-12-30) — confidence: high (the template text itself)
- Django migrations, a change-file tool with an explicit check: `migrate` detects multiple leaf nodes (two unordered
  migrations of one app) and refuses with "Conflicting migrations detected; multiple leaf nodes in the migration graph",
  naming `makemigrations --merge` as the fix. The check is on the dependency graph, not on what the migrations change. — sources: https://raw.githubusercontent.com/django/django/main/django/core/management/commands/migrate.py (2026-12-30), https://docs.djangoproject.com/en/6.1/topics/migrations/ (2026-12-30) — confidence: high (source and official documentation)

### Q2 — option value in a file name
- CWE-22 lists as mitigations: "accept known good" input validation (a list of acceptable inputs); enforcement by
  conversion, a mapping from a fixed set of input values to the real file names, rejecting all other inputs; and decoding
  and canonicalizing inputs before validating them. Denylists are described only as a complement. The page extraction
  returned no sentence that says whether one of these alone is enough. — sources: https://cwe.mitre.org/data/definitions/22.html (2026-12-30) — confidence: medium (primary source, read through a summarising fetch)
- `path.resolve` processes segments from right to left until it has an absolute path, else uses the current working
  directory; an absolute segment discards what precedes it; the result is normalized. A segment with `..` is therefore
  collapsed, not rejected. — sources: https://nodejs.org/docs/latest-v22.x/api/path.html (2026-12-30) — confidence: high (official v22 documentation)
- `path.relative(from, to)` resolves both arguments and returns the relative path, or an empty string when they are equal;
  an empty argument means the current working directory. — sources: https://nodejs.org/docs/latest-v22.x/api/path.html (2026-12-30) — confidence: high (official v22 documentation)
- On Windows, `path.win32.relative` compares case-insensitively and returns the destination itself (an absolute path) when
  the two paths share no root, for example another drive or UNC share. Inference: a containment check that only rejects a
  result beginning with `..` accepts such a target; it must also reject an absolute result. — sources: https://raw.githubusercontent.com/nodejs/node/v22.x/lib/path.js (2026-12-30) — confidence: medium (behaviour read in the source; the consequence is an inference, not run)
- On Windows, a drive letter without a backslash (`C:`) refers to that drive's own working directory, so
  `path.resolve('C:')` can differ from `path.resolve('C:\\')`. The `node:path` default follows the running OS;
  `path.win32` and `path.posix` give fixed behaviour. — sources: https://nodejs.org/docs/latest-v22.x/api/path.html (2026-12-30) — confidence: high (official v22 documentation)
- Node's Windows path code treats reserved device names (`CON`, `PRN`, `AUX`, `NUL` and others) followed by a colon
  specially in `normalize` and `join`, so joining such a value does not behave like joining a plain segment. — sources: https://raw.githubusercontent.com/nodejs/node/v22.x/lib/path.js (2026-12-30) — confidence: medium (source read through a summarising fetch; branch head, not a given release)

## Confidence
Medium to high. The OpenSpec archive behaviour and the Node.js documentation are primary sources. It would rise with a run of
two overlapping changes on a released OpenSpec version, and with a Windows test of the path cases on the supported Node
versions.

## Implications
- D-009 of `C004`: among the tools read, none offers a requirement-level check between two active changes to copy.
  OpenSpec finds a collision late (at the second archive) and, inferred, only partly. In D-009 the finding came right after
  the first archive (`LINT-DELTA-001` on the change still active).
- Earlier detection is open as a design choice: a comparison of the MODIFIED and REMOVED targets of all active changes
  (at lint, at a gate or before archive; refuse or warn). No source read gives a preference.
- Two granularities were seen: capability (OpenSpec bulk-archive, Django per app) reports more pairs, including harmless
  ones; requirement matches D-009 exactly.
- D1: the value set of `<phase>` is closed (three phases). `commands.ts:791` and `:810` already allowlist it for the
  positional and for `lint --phase`; `pack` and `changes` skip that check. `pack.ts:19-20` also defines a pattern
  `LABEL = /^[a-z0-9-]{1,40}$/` for `--name`; the default label (`pack.ts:23-26`) is not tested against it in that file.
- An allowlist of `--phase` also covers the `changes` symptom of D1 (wrong message, exit 0), where nothing is written and a
  path check would not apply.
- A resolved-path check is a second, separate layer. Its base matters (inference): a phase of `../x` still lands inside the
  change folder, so a check against `.sdd/` would accept it; a check against `<change>/packs/` would not. A plain string
  prefix test would also accept a sibling such as `packs-x`.

## Conflicting evidence
None found. A WebSearch summary read the bulk-archive rule as a sign that the concern is the same requirement; the template
text itself (opened) says capability path, and is taken.

## Follow-up questions
- Does `pack --name` apply `LABEL` in `commands.ts` or the command body, and which other option values reach a path?
- Not opened, seen only in search results: a Node.js security release of July 2025 about Windows device names in
  `path.join` and `path.normalize` (`https://nodejs.org/en/blog/vulnerability/july-2025-security-releases`). It matters
  only if a free-form value is still joined into a path.
