---
id: "C004-SPEC-EVIDENCE"
artifact: spec/evidence
change: "CHG-004"
phase: 10-spec
status: draft
---
# CHG-004 — Current-state evidence for the specification

Cartographer record of 2026-11-26 at commit `dec4dfc`, brownfield, step 2 of `10-spec`. Continues the numbering of `00-ideation/evidence/baseline-survey.md` (last entry E-69); entries of the survey are cited, not repeated. Layers: ripwire absent (exit 127 on `ripwire --version`); Serena for the callers of `impact` and `nextId`; grep, glob, file reads and four read-only `sdd` runs for the rest. Sizes are non-empty lines (Grep count of `.`), not characters. Facts only; no design.

## 1. Living requirements that DEC-001 to DEC-005 touch (OQ-12)

The statement column quotes the living text in short. "Touch" = the decision would modify, remove or contradict it, or must be reconciled with it.

| Living requirement | File:line | Statement (short) | Touched by |
|---|---|---|---|
| `C001-REQ-714` Revision reviews focus on changes | `.sdd/_living/CAP-quality.md:291` | WHEN the critic reviews a phase in revision, it reviews every ID whose hash changed since the last approval plus every linked ID, and lists that set in its report | DEC-001, DEC-002: scoped re-review; today only phases in revision; "linked" is unbounded in the text |
| `C001-REQ-715` Auditor duties | `CAP-quality.md:309` | WHEN the conductor requests an audit, the auditor runs `sdd lint --json`, `sdd trace --write`, `sdd stale check`, `sdd status --write` in that order and returns counts, coverage, stale phases | DEC-002 and OQ-3: one check command; conductor instead of auditor contradicts "the auditor SHALL" |
| `C001-REQ-812` Revise command | `.sdd/_living/CAP-gates.md:304` | `/architect:revise` sets the phase `in-revision`, every downstream approved phase `stale`, logs the reason | DEC-001: correction path and a narrower stale rule would modify it |
| `C001-REQ-813` Revision impact list | `CAP-gates.md:322` | WHEN a revised phase is ready for its gate, the conductor presents IDs added, modified, removed since the last approval and the downstream IDs that reference them | DEC-001, DEC-002: list "since a commit or past approval", one verb for the changed IDs |
| `C001-REQ-814` Per-ID hashes at approval | `CAP-gates.md:341` | `gate approve` stores the content hash of every ID in `approvals.json` | DEC-002: baseline of the changed-IDs verb; unchanged unless history is kept |
| `C001-REQ-810` Stale detection | `CAP-gates.md:259` | `stale check` sets stale every approved phase whose hash differs, with every approved phase that follows it | DEC-001 (narrower rule) |
| `C001-REQ-811` Phase entry enforcement | `CAP-gates.md:286` | WHILE the predecessor is not approved, or stale, the conductor refuses to start the phase | DEC-001 if later phases may stay approved after a correction |
| `C001-REQ-801` Gate summary command | `CAP-gates.md:52` | `gate show` prints file list, ID counts, TR coverage, lint counts, critic counts, open markers, stale state | DEC-003: measured actual beside estimate; DEC-001: diff at the gate |
| `C001-REQ-805` Approval record | `CAP-gates.md:140` | `gate approve` appends a row (date, gate, decision, note, waivers) to the Gate log | DEC-003: the Usage cell; the living text lists five columns, the table has six |
| `C001-REQ-808` Critic blockers block approval | `CAP-gates.md:225` | open blocker findings in the critic report refuse the approval | DEC-001: correction path "without a critic" (no report, no refusal; see E-97) |
| `C001-REQ-109` ID allocation | `.sdd/_living/CAP-workspace.md:254` | `sdd id next <TYPE>` persists the allocation in `ids.json` before printing one full-form ID | DEC-002: batched allocation (one ID per call today) |
| `C001-REQ-110` No ID reuse | `CAP-workspace.md:273` | never allocate an ID recorded as allocated or tombstoned | DEC-002: batch must keep it |
| `C001-REQ-214` Specialist brief content | `.sdd/_living/CAP-conductor.md:357` | brief holds change ID, phase, input paths, ID blocks, output paths, quality references, return contract | DEC-002: input pack replaces or adds to the input paths |
| `C001-REQ-215` Paths, not contents | `CAP-conductor.md:373` | briefs refer by path and ID; excerpts of at most 40 lines | DEC-002: a generated pack carries ID text; contradicts unless the pack is a file named by path |
| `C001-REQ-711` / `C001-REQ-712` Rubric-driven review, no silent pass | `.sdd/_living/CAP-quality.md:241`, `:258` | every rubric item reported; fewer than three findings needs a per-section justification | DEC-001: a scoped review applies rows to a subset only |
| `C001-REQ-713` Critic is read-only | `CAP-quality.md:274` | the critic modifies no file other than its own report | DEC-001: unchanged; a one-author correction path adds no critic write |
| `C001-REQ-705` Quick single-file mode | `CAP-quality.md:137` | `--quick --file` lints one file; hook feedback | DEC-002: "authors lint once at the end" does not switch the post-write hook off |
| `C001-REQ-219` Visible phase plan | `CAP-conductor.md:438` | conductor keeps the phase steps with status in the task list | DEC-003: the range before a phase would sit beside this list |
| `C001-REQ-816` Opt-in commit at approval | `CAP-gates.md:375` | `--commit` after approval; setting recorded in the constitution (Version control), passed by the conductor | DEC-003: precedent for an opt-in recorded in the constitution (see E-115) |

Living requirements on the Usage cell: none. A search of `.sdd/_living/` for `Usage`, `--usage` and `Usage cell` finds no requirement; the column is defined only in the archived interface file (E-90) and the archived `C001-NFR-701` (E-88). No living requirement cites a token limit.

- **E-70** `.sdd/_living/CAP-quality.md:291` › `C001-REQ-714` — revision review set is "hash changed since last approval plus every linked ID", written to the report; its scenario `C001-TS-714` (line 302) names the ACs, TSs and stories of the changed REQ as the linked set.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-71** `.sdd/_living/CAP-quality.md:309` › `C001-REQ-715` — auditor runs four commands in a fixed order and returns counts; scenario `C001-TS-715` (line 320) checks the order in the transcript.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-72** `.sdd/_living/CAP-gates.md:304` › `C001-REQ-812` — "set every downstream approved phase to `stale`" has no condition on the content of the revision; scenario `C001-TS-814` (line 315) expects `10-spec` in-revision and `20-plan` stale.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-73** `.sdd/_living/CAP-gates.md:322` › `C001-REQ-813` — the impact list is by per-ID content hash; the scenario `C001-TS-815` (line 333) expects the downstream list to hold every task whose `implements` or `verified_by` names a changed ID.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-74** `.sdd/_living/CAP-gates.md:259` › `C001-REQ-810` — stale rule: hash differs, plus every approved phase after it; `C001-REQ-811` at line 286 refuses to start a phase whose predecessor is not approved or is stale.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-75** `.sdd/_living/CAP-gates.md:341` › `C001-REQ-814` — per-ID hashes are stored at approval; its rationale names `C001-REQ-813` and `C001-REQ-714` as the users.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-76** `.sdd/_living/CAP-workspace.md:254` › `C001-REQ-109` — one ID per call, persisted before it is printed; `C001-REQ-110` (line 273) and the `ERR-CLI-004` type list at line 326 bound any batch verb.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-77** `.sdd/_living/CAP-conductor.md:357` › `C001-REQ-214` — the brief carries input file paths and "ID blocks to use"; scenario `C001-TS-216` checks the prompt for those fields.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-78** `.sdd/_living/CAP-conductor.md:373` › `C001-REQ-215` — "by file path and ID rather than by pasting their content, except for excerpts of at most 40 lines"; scenario `C001-TS-217` fails any contiguous excerpt over 40 lines of a `.sdd/` file in the Agent prompt.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-79** `.sdd/_living/CAP-gates.md:52` › `C001-REQ-801` — the gate summary content is defined by `C001-IF-13` §1 (archived); `gate show` has no option (E-50) and prints no usage or estimate (E-102).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-80** `.sdd/_living/CAP-gates.md:140` › `C001-REQ-805` — the living statement lists a row of "date, gate, decision, note, waivers"; the table written by the CLI has a sixth column Usage (E-98).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-81** `.sdd/_living/CAP-quality.md:274` › `C001-REQ-713` — critic write scope is its own report only; the critic's role in a correction path is not named by any living requirement (living text on the critic: `C001-REQ-710` to `C001-REQ-714`; ideation checklist `CAP-ideation.md:340` and verdict `:357`).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-82** `.sdd/_living/CAP-conductor.md:389` › `C001-REQ-216` — parallel dispatch of independent specialist tasks in one turn; relevant to DEC-001 "one author for small rounds" (fewer parallel owners). `C001-REQ-217` (line 406) limits spawning to the nine `sdd-*` specialists.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-83** `.sdd/_living/CAP-quality.md:137` › `C001-REQ-705` — quick lint after each write is a living requirement; also living: `C002-REQ-215` (OpenCode, `CAP-opencode-target.md:284`), `C002-REQ-408` (MCP, `CAP-sdd-mcp-server.md:333`), `C002-REQ-315` (Copilot trace refresh after an author, `CAP-copilot-target.md:581`).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127

### Where the archived `C001-NFR-106` is cited

- **E-84** `docs/dogfood.md:104` › `-` — cited at lines 104, 105 (does not apply to CHG-002, 121 requirements), 140 (not met: 16,359,433 tokens against 3,000,000), 145 (40 requirements, figures apply), 183 (does not apply).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-85** `docs/nfr-results.md:28` › `-` — row "not measured"; also line 52 (bare `NFR-106` in the not-measured list) and line 360 ("open: NFR-106, NFR-304 until `C001-T-073`/`C001-T-074`").
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-86** `CHANGELOG.md:93` › `-` — "`C001-NFR-106` / 701 are measured by the dogfood tasks ... after this release" (release notes of 0.1.0).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-87** `.sdd/_archive/001-architect-agent-suite/10-spec/30-nfr/nfr.md:88` › `-` — definition: total input + output tokens of conductor and subagents, at most 3,000,000 per medium feature (5-40 REQs), target 2,000,000, method dogfood log; cited again at line 297 and by `C001-DOD-013` (`70-dod.md:44`), archived tasks `T-073`/`T-074`, `70-risks.md`, `78-observability.md`, three critic reports and one questions log of the archive of CHG-001.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-88** `.sdd/_archive/001-architect-agent-suite/10-spec/30-nfr/nfr.md:290` › `-` — `C001-NFR-701`: the conductor records the usage of Claude Code for the phase "or the word `unavailable`"; checked by `LINT-GATE-001`; cited in code at `src/lint/rules/gate-001.ts:1`.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-89** `.sdd/_living/CAP-gates.md:1` › `-` — no citation of `C001-NFR-106` in `.sdd/_living/`, `.sdd/_constitution/`, `src/`, `tests/`, `plugins/`, `evals/` (`.mjs`, `.md`) and `scripts/`; `C001-SC-06` and `C001-SC-08` are not cited in living, src or tests either. Citations: docs (E-84, E-85), the changelog (E-86), the archive of CHG-001 (E-87) and CHG-004's own ideation files.
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; a search of `evals/` as a whole timed out (result folders are large), so `.mjs` and `.md` files were searched separately
- **E-90** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/artifact-frontmatter.md:48` › `-` — the Gate log columns "Decision, Words of approver, Waivers, Usage" are defined here (archived interface `C001-IF-03`), not in `_living/`.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127

## 2. CLI mechanics

- **E-91** `src/gate/hash.ts:108` › `recordApproval` — writes `approvals.json` as one record per phase (`hash`, `approved_at`, `files`, `ids` = per-ID hashes) and overwrites the record of that phase at each approval: only the last approval of a phase is kept, no history. The file of CHG-004 holds only `00-ideation` today.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-92** `src/gate/hash.ts:88` › `idHashes` — per-ID hash = `contentHash` of the defining block (`src/model/graph.ts:162`: sha256 of the normalised lines of the heading block, scenario, table row or frontmatter body); first definition wins; generated files excluded. `trace.json` carries `content_hash` per node (line 11 of the CHG-004 file), so current hashes and approved hashes can be compared from two files.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-93** `src/gate/revise.ts:19` › `impact` — added, removed, modified = diff of current per-ID hashes against the last approval of that phase; downstream = `from` of graph edges with `context === "text"` whose `to` is a changed ID and whose `from` is not changed (reverse edges, one hop). Forward links of a changed ID (a REQ to its stories, ACs, TSs) are not listed. Callers: `revisionImpact` in `src/gate/gate.ts:56` only; no other caller.
  - layer: serena · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; Serena `find_referencing_symbols` on `impact`
- **E-94** `src/gate/gate.ts:101` › `gateSummary` — the impact lines appear only when the phase status is `in-revision`; with no baseline the line reads "unknown (approvals.json has no per-ID hashes for this phase)". Baseline is `approvals.json` only; no verb reads a git commit (the `--commit` at approval, `src/gate/commit.ts`, makes one but nothing reads it).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-95** `src/gate/gate.ts:184` › `record` — `revise` sets the phase `in-revision`, sets `phase:` of the change to it, and sets every later phase whose status is `approved` to `stale` with no test of the hash or of the changed IDs (line 192); appends a Gate log row with Usage `unavailable`. `sdd change revise` (`src/cli/commands.ts:174`) and `sdd gate record --decision revise` (line 192) call it; neither has `--commit` or `--usage`.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-96** `src/gate/stale.ts:21` › `staleCheck` — walks `00-ideation`, `10-spec`, `20-plan`: an approved phase is stale when its recomputed phase hash differs from `approved_hash` ("hash changed") or any earlier phase became stale in the same run ("earlier phase stale"). The hash covers every file of the phase folder except `80-traceability.md` and `85-open-items.md` (`src/gate/hash.ts:12`); a phase in `in-revision` is skipped (not `approved`). The rule is phase level: no per-ID test exists.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-97** `src/gate/gate.ts:129` › `approvalBlockers` — refuses (nothing written) for a stopped or archived change, a predecessor phase not `approved`, lint errors not waived, open clarification markers, open critic blockers not waived. It does not test the status of the phase being approved, so a `stale` or `in-revision` phase is re-approved by one `gate approve` (new hash, new per-ID record, new Gate log row). With no critic report file `criticFindings` returns an empty list (`src/gate/critic-parse.ts:29`): the CLI never requires a critic pass.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-98** `src/gate/gate.ts:171` › `approve` — Usage: `--usage "<text>"` (`src/cli/commands.ts:155`) is passed into the sixth cell of the Gate log row (`o.usage ?? "unavailable"`); the table header is created by `appendGateLog` (`src/workspace/change-md.ts:107`, header at line 109; the templates `plugins/architect/templates/full/change.md:26` and `lite/change.md:26` carry the same header). The cell is free text (pipes escaped, newlines replaced by a space). Rows are only appended: no verb edits the Usage of an existing row, and Revise and Stop rows always read `unavailable`. Nothing outside `change.md` records usage.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-99** `src/workspace/ledger.ts:125` › `nextId` — one ID per call: loads `ids.json`, builds the whole change graph (`buildChangeGraph`, line 139) to find numbers already defined in files, takes max(ledger counter, defined, tombstones) + 1, writes `ids.json` atomically (temp file, fsync, rename; `src/io/atomic.ts`), prints the ID. No lock file and no cross-process exclusion exist (read-modify-write); a test for concurrent calls was not found (search for "concurrent", "parallel", "race" in the ledger tests). `AC` is not allocated; types with capability blocks need `--block <capability>` (ranges reserved in `ids.json`, which is how parallel authors avoid collisions). Callers by Serena: `idNext` (`src/cli/commands.ts:436`) and `tests/unit/workspace/ledger.test.ts`. The `ids.json` of CHG-004 is empty (no ID allocated through the CLI yet).
  - layer: serena · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; Serena `find_referencing_symbols` on `nextId`; the lock claim is by reading the function and `atomic.ts`
- **E-100** `src/cli/writing-commands.ts:25` › `WRITING_COMMANDS` — the single list of writing subcommands (`id next`, `change revise`, `gate approve`, `gate record`, `stale check`, `trace --write`, `status --write` and others); the bash guard's `--cwd` rule and the CLI rows read it, and `tests/guards/writing-commands.test.ts` ties it to the table of `C002-IF-008` §1.2 in both directions. A new verb that writes (a batch allocator, a pack writer) must be added to the list and the interface table; a read-only verb needs no row.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-101** `src/model/graph.ts:27` › `GraphEdge` — an edge has `from` (enclosing definition or `file:<path>`), `to`, `kind` (field name such as `stories`, `implements`, `scenario`, `mention`), `file`, `line`, `context` (`text`, `code`, `quote`). `trace.json` writes nodes (id, type, file, line, title, content_hash) and edges (from, to, relation) only: no context field, so a consumer of `trace.json` cannot drop code and quote mentions.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-102** `src/gate/gate.ts:90` › `gateSummary` — output size measured by running `sdd gate show 004 00-ideation`: 9 lines (about 1,000 characters, of which the file list is one line); it holds no usage, estimate or ID text. `sdd trace 007` (archived full change, 34 REQs, 91 TSs): 11 lines, TR coverage only; its `trace.json` has 14,125 non-empty lines and `10-spec/80-traceability.md` 149, `20-plan/80-traceability.md` 196. Both outputs are small; the files behind them are large.
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; measured by running the read-only commands, not by a layer tool; characters estimated from line lengths
- **E-103** `src/cli/commands.ts:563` › `-` — `sdd lint 004 --phase 10-spec` on the template-state spec printed 22 findings (21 errors, 1 warning), one line each of about 200 characters (about 4,500 characters in all); a clean change prints one summary line `lint: 0 errors, ...`. `sdd lint 007` on the archived CHG-007 prints 23 errors that come from the move into `_archive/` (paths in the handoff and cited living IDs), so it is no size sample of a full change.
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; measured by running the command

## 3. Cost of an `sdd` call (OQ-4)

Not measured: the bash guard denies `SDD_DEBUG=1 <command>` (rule GUARD-BASH-001, "not on the allowlist"), no allowlisted command prints a time, and the tool result carries no duration. The structure of a call is below, with the committed numbers; the cause of 13 s remains open. Nothing outside the commit of the CLI was run beyond the four reads of section 2.

- **E-104** `plugins/architect/hooks/hooks.json:4` › `-` — per Bash or PowerShell call: one `PreToolUse` hook `sdd guard-bash` (matcher `Bash|PowerShell`, line 9); per Write or Edit: `PreToolUse` `sdd guard-path` (line 6, also `NotebookEdit`) and `PostToolUse` `sdd hook post-write` (line 16); `SubagentStop` `sdd trace --quiet --write --active` for `sdd-spec-writer`, `sdd-architect`, `sdd-planner`, `sdd-test-designer` (line 22); `SessionStart` `sdd hook session-start`. Each hook is a new `node` process on the 14,421-line bundle `plugins/architect/scripts/sdd.mjs`; no agent frontmatter declares hooks. A shell call therefore costs its own process plus the guard process.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-105** `docs/nfr-results.md:25` › `-` — committed benches, Node start included, fx-large (500 files, 2,000 IDs): guards p95 169 ms (Node 20) and 145 ms (Node 22) (line 25); quick lint 356 / 256 ms (line 24); full lint 1,474 / 971 ms (line 23); session start 418 / 327 ms (line 26). Campaign of record of 2026-10-22 (lines 88-93): guards 224 / 203 ms, quick lint 412 / 315 ms, full lint 1,807 / 1,290 ms, session start 573 / 427 ms.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-106** `src/hooks/post-write.ts:15` › `postWriteFeedback` — after every Write or Edit of a file below `.sdd/` the hook runs a quick lint of that file (`lintWorkspace` with `file`), returns at most 15 findings as `additionalContext`, and returns nothing when the file is outside `.sdd/` or clean. Every authored file is therefore linted once per write, whatever the author does at the end.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-107** `docs/chg004-usage/baseline.md:446` › `-` — Table 6 (transcripts of the planning windows of CHG-005 to CHG-007): 1,258 subagent calls name `sdd` (sum of the column "Calls that name `sdd`" over the twelve windows), 136 in the main sessions; e.g. CHG-007 plan, subagents: 430 shell calls, 321 naming `sdd`, 1.31 h (about 14.7 s per call, tool call to tool result, parallel calls merged); CHG-007 spec: 208 calls, 47.0 min. Hook runs recorded in the transcripts (lines 475-480): `PostToolUse` 229 runs, 106 with a time, 43.2 s in all (about 0.41 s each, in line with the quick-lint bench); `SessionStart` 2 runs, 3.3 s; no `PreToolUse` run is recorded, so the guard cost per Bash call is not in the transcripts. Whether the 13 s include model-side waiting or permission prompts is not separable (`scripts/measure/session-usage.mjs:675`).
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; the sums 1,258 (subagents) and 136 (main) are added by hand from the twelve rows of Table 6 and are not printed in the table
- **E-108** `src/cli/output.ts:59` › `trace` — `SDD_DEBUG` set (not empty, not `0`) prints `[sdd +<ms>ms] <event> key=value` on standard error, relative to the start of the process; only a few commands emit events (`id.next` at `commands.ts:438`, `init`). A run under the guard needs the variable set outside the allowed command form.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; attempt `SDD_DEBUG=1 node plugins/architect/scripts/sdd.mjs version` denied by the bash guard

## 4. Transcripts, usage and constitution constraints

- **E-109** `scripts/measure/session-usage.mjs:96` › `digest` — reads each `.jsonl` transcript line by line and keeps: `type` (`user`, `assistant`, `attachment`, `system`, `agent-setting`, `cost-state`), `timestamp`; per assistant message (deduplicated by `message.id`, the record with most output tokens counts) `message.usage` fields `input_tokens`, `cache_creation_input_tokens` (with `cache_creation.ephemeral_5m_input_tokens` and `ephemeral_1h_input_tokens`), `cache_read_input_tokens`, `output_tokens`, `output_tokens_details.thinking_tokens`, plus `model`, `effort`, `stop_reason` (line 76-90); tool calls by `tool_use.id` with name, input and the character count of the result; hook attachments (`hookEvent`, `durationMs`, `exitCode`); `compact_boundary`; `rate_limit` errors; the opening user records (origin kind, command name and change number). Total = input + cache creation + output; cache reads apart (line 88). No text is written out.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-110** `scripts/measure/session-usage.mjs:243` › `-` — agent type, description and effort come from the files `<session>/subagents/**/*.jsonl` and their `.meta.json` (`agentType`, `description`, `effort`; description cleaned of mail and absolute paths, cut to 60 characters, line 214); a conductor session is one whose `agent-setting` ends with `sdd-conductor` (line 249).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-111** `scripts/measure/session-usage.mjs:31` › `WINDOWS` — assignment rules: windows are hard-coded (change, first command, end commit). Start = first matching user command record of the conductor session before the end commit (`/architect:ideate`, `specify`, `plan`, `revise` plus the change number; `new` before `ideate` for ideation); end = commit time of the gate commit (line 26). A main-session request belongs to the window in which it ended (line 191); a dispatch, with all its requests, to the window of its first record (line 496). Implementation windows run from the hand-off to the archive commit (line 46). Working time per subagent = time between records without silences above 15 minutes (`IDLE`, line 21, a guess); waiting for P-01 = question open plus prompt gaps (line 454). A general verb would need the windows to come from the change (gate commits, Gate log dates) instead of this table.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-112** `scripts/measure/session-usage.mjs:15` › `PROJECTS` — default source `~/.claude/projects/C--Sandbox-ClaudeCode-Architect` (`homedir()`), read only, overridable by `--projects`; output goes under `docs/chg004-usage/` by default. The script uses `git log -1 --format=%cI` for commit times (line 26) and Node built-ins only, no network.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-113** `plugins/architect/hooks/hooks.json:6` › `-` — path guard scope: `PreToolUse` matcher `Write|Edit|NotebookEdit` only; living `C001-REQ-1103` (`.sdd/_living/CAP-packaging-safety.md:103`) denies Write, Edit and NotebookEdit outside `.sdd/` and the agent memory folder. Reads (Read, Grep, Glob) are not guarded; the bash guard (`src/hooks/guard-bash.ts`) limits what an agent may run (allowlisted `sdd`, read-only git; `cat`, `head`, `ls` denied). The CLI itself is not an agent: the guards do not restrict what a `sdd` subcommand reads. Rules that bind the CLI: constitution lines 70 and 71 of `.sdd/_constitution/constitution.md` (no network access from the CLI, `C001-NFR-202`; no daemons, `C001-CON-12`); no living requirement or constitution line forbids or allows the CLI to read outside the repository (no rule found for `~/.claude`, home folder or transcripts in living, constitution or src).
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; absence of a rule is from searches of `.sdd/_living/` and `.sdd/_constitution/` for "outside the repository", "transcript", "home"
- **E-114** `src/hooks/guard-bash.ts:2` › `-` — a new `sdd` subcommand that agents may run needs no guard change if it is read-only; a writing one needs the row of E-100. The agents that would call a usage verb (the conductor) have Bash for `sdd` only.
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-115** `plugins/architect/templates/constitution/constitution.md:46` › `-` — the template ends its settings with `## Version control`, a two-column table (`Setting | Value`, row "Commit `.sdd/` at each gate approval | no", lines 48-50) with an HTML comment explaining yes and no (lines 52-54). The setting is read by the conductor from the text, not by the CLI: `plugins/architect/skills/gate-protocol/SKILL.md:72-73` ("Add `--commit` ... when the constitution's Version control section says ... | yes"); `plugins/architect/commands/init.md:33` lists the sections drafted at init; no `src/` code and no test names "Version control". This repository's constitution has the same table (`.sdd/_constitution/constitution.md:86-94`, value yes). Precedent living requirement: `C001-REQ-816` (`CAP-gates.md:375`, table of section 1).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127

## 5. Evals and tests for planted defects and pinned texts

- **E-116** `evals/cap07/critic.mjs:52` › `SEEDED` — fixtures are lite changes built with the CLI in a temporary git repository (`seededSpec` line 72: one spec with seven requirements, five carrying a seeded defect: bundled SHALL, contradiction with a neighbour, ambiguity, implementation detail, untestable); the critic runs as a subagent through the eval relay (`criticRun` line 20, `maxTurns` 30, brief built by `specBrief` line 29). Grading is by text of the report: `seeded-review.eval.mjs` runs `TS-710`, `TS-711`, `TS-713` and the calibration check on one session; `evals/cap07/calibration.eval.mjs:17` requires at least 80 % of the five seeded IDs to appear as references in findings; `TS-710.eval.mjs:16-22` checks each finding for severity, an artifact ID, a quote with `file:line`, a reason and a fix.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-117** `evals/cap07/TS-714.eval.mjs:43` › `BRIEF` — the existing scoped-review eval: a spec approved by the CLI, one requirement modified, the brief names the changed ID and says "Review the revision as the critique-rubrics skill says for re-reviews"; the assert (line 56) requires `reviewed_ids` in the report frontmatter to hold the changed REQ, its AC, TS and story and none of the unrelated ones. It plants no defect and has no whole-phase twin, so a scoped against whole-phase pair does not exist yet.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-118** `evals/results/release-std-TS-714-2026-11-06T23-25-52-300Z.json:16` › `-` — cost per run is recorded in each result file as `cost_usd`, with `session_ms`, `turns`, `tokens_by_model` and `auth: subscription` (notional cost). Critic sessions of `TS-710`, `TS-711`, `TS-712`, `TS-714` (22 release-std files, 2026-10-30 and 2026-11-06): 0.55 to 1.13 USD, e.g. 0.86 USD and 359 s for one `TS-714` run; the earlier dev runs of 2026-10-11: 0.55 to 0.56 USD (`t039-seeded-review-2026-10-11T13-59-19-700Z.json:12`, `t039-TS-714-2026-10-11T14-09-58-061Z.json:12`). The auditor eval `TS-715` costs about 0.004 USD per run (three release-std files). Every critic session is above the default cap of 0.50 USD.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; range read from the `cost_usd` lines of the 22 files, not from a tool
- **E-119** `evals/harness/caps.mjs:111` › `CAP_EXCEPTIONS` — default session cap 0.50 USD (`DEFAULT_MAX_BUDGET_USD`, line 9 comment); rerun caps `RERUN_USD` 1.5 and `RULE1_RERUN_USD` 3.0; the critic scenarios `TS-710`, `TS-712`, `TS-714` are rule 2 (a session that ends at the spend cap is replaced once by one at 1.50 USD, lines 157-159), `TS-711` rule 1 (every session at 3.00 USD, line 165), `TS-713` and `TS-715` rule 2 (lines 131-132). A new critic eval at 0.50 USD per run is below the recorded sessions of E-118 and needs either a row here or a smaller fixture.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-120** `evals/chg007/review/packets.mjs:30` › `packet` — a blind-review pattern from CHG-007: the reviewer gets the rubric section and the cases as plain plan texts in a fixed mixed order under neutral numbers, no expected result; `rows.mjs`, `compare.mjs`, `ask.mjs` hold the cases, comparison and runner (reads the model from `plugins/architect/agents/sdd-critic.md`, `ask.mjs:20`). It reads the `Rubric — plan` section of `critique-rubrics` (line 24).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127

### Pins on the texts DEC-001 to DEC-003 would edit (extends survey section 6; not repeated)

- **E-121** `tests/integration/cap03/ideation-skill.test.ts:20` › `-` — each of `phase-ideation`, `phase-spec`, `phase-plan` must hold exactly the headings `## Step 1 — ...` to `## Step 8 — ...` (numbers 1 to 8, in order); line 13 pins the twelve ideation sections of step 6 of `phase-ideation`. A new step or a renumbering in a phase skill fails this test. `tests/integration/cap08/TS-813.test.ts:30` reads the entry step of `phase-spec`; `tests/integration/chg007/C007-TS-112.test.ts` and `C007-TS-163.test.ts:14` read sections of `phase-plan`.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-122** `tests/integration/cap02/TS-219.test.ts:27` › `-` — the conductor's `skills` list is asserted equal to `sdd-conventions, interview-protocol, options-analysis, gate-protocol, phase-ideation, phase-spec, phase-plan` (exactly seven, in that order); line 11 asserts the `Agent(` allowlist of exactly the nine specialists; `tests/integration/cap02/TS-205.test.ts:28` asserts each phase command loads the same skill the conductor preloads. A new skill in the preload list fails the first test.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-123** `plugins/architect/skills/critique-rubrics/SKILL.md:186` › `-` — section "Re-review of a revision" already says: when the brief names the added, modified or removed IDs, review those and every linked ID (ACs, TSs, stories that list them, DoD items, NFRs, components, tasks that reference them), write the set in `reviewed_ids`, apply rubric rows only to it. No unit test reads this section; it is pinned by the eval `TS-714` only (E-117; name search of "Re-review" in `tests/` found no hit). The frontmatter field `reviewed_ids` (line 23) is not read by any `src/` code.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-124** `plugins/architect/commands/revise.md:11` › `-` — step 2 runs `sdd change revise`, step 3 says "the critic re-reviews the changed IDs and the IDs linked to them", step 4 says `sdd gate show` lists the impact and that later phases "are re-approved or revised in turn" (lines 11-21). No test file names `revise.md` by path (search of `tests/` for "commands/revise" and "revise.md": no hit); behaviour is pinned through the CLI tests and evals of survey section 6 (E-68) and `tests/integration/cap08/TS-814.test.ts`.
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-125** `evals/cap07/TS-715.eval.mjs:23` › `-` — the auditor is pinned by order and content: the transcript must show `lint ... --json`, `trace`, `stale check`, `status ... --write` in that order, each unchained, and the reply must hold error, warning, info counts, the printed TR codes and the stale phases; `plugins/architect/agents/sdd-auditor.md` has `model: haiku`, `effort: low`, tools `Bash, Read, Write`, the four commands at lines 15-18; tests of the tier are in survey E-60 and `evals/targets/routing/ROUTE-auditor.eval.mjs` (9 hits); 18 test files mention the auditor (83 hits, mostly lists of agents).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-126** `tests/integration/cap01/wiring.test.ts:181` › `-` — beyond survey E-61: this file mentions `sdd-conventions` 14 times, `interview-protocol` 6, `gate-protocol` 4 and the agent files of conductor, critic and auditor 10; `tests/integration/cap02/question-variants.test.ts:1` reads the generated conductor variants of the interview and gate wiring for each host (`gate-protocol` 7 hits, `interview-protocol` 7); `tests/integration/chg006/C006-TS-117.test.ts:9` pins in `interview-protocol` the rule "rounds numbered from 1 per log file" and the fatigue-guard sentence; `tests/integration/cap02/skills-portability.test.ts:1` keeps Claude Code tool names inside a "Claude Code wiring" section and each skill within the size budget of `C001-NFR-105`. In `evals/`, `interview-protocol` or `sdd-conventions` is named in 20 files (one mention each, briefs and fixtures naming a quality bar); `gate-protocol` is named in no eval file.
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; counts of mentions, not all are pins
- **E-127** `scripts/check/dup.mjs:1` › `-` — `PLG-DUP-001`: no command body shares more than 10 consecutive identical non-blank lines with an agent body (living `C001-REQ-1122`); `scripts/check/size.mjs:1` holds `PLG-SIZE-001` (survey E-66). Text moved from a skill into a command or agent for a correction path is subject to both checks.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127

## 6. Post-gate defects baseline (G-7)

Source: the Gate log and `defects` list of each `change.md` in the archive, and the usage windows of `docs/chg004-usage/baseline.md` (Table 1; totals are input + cache creation + output, main session and subagents). All Usage cells of the three logs read `unavailable`. "After a first approval" = a Revise row, a re-approval or a defect dated after the first approval row of the gate.

| Change | First approvals | Defects | Revise rows after them | Cause |
|---|---|---|---|---|
| CHG-005 (lite) | G1, G2, G3 on 2026-11-17 | `D-001` (closed 2026-11-18), `D-002` (closed 2026-11-18) | 3: G3 (hash rule), G2 and G3 (for `D-001`); re-approved G3, then G2 and G3 on 2026-11-18 | `D-001`: spec error found at implementation (the requirement for report fields did not cover their position in a lite task); P-01 chose to fix it in this change. Hash-rule row: value or rule correction under the 0.1.1 rule with no plan text changed. `D-002`: test fixture gap, no revision |
| CHG-006 | G1 2026-11-22, G2 and G3 2026-11-23 | `D-001` (closed 2026-11-23) | 3 in a chain: G1, G2, G3, each re-approved the same day (G2 with waivers for two coverage rules while the plan was not yet extended) | `D-001`: spec gap found at implementation (`sdd change profile <NNN> full` ignored template overrides); scope change by P-01 (fix in CHG-006, ideation scope widened), cascade through all three gates |
| CHG-007 | G1 2026-11-22, G2 and G3 2026-11-24 | none | 1: G2 on 2026-11-25, then G2 and G3 re-approved the same day | value correction by P-01 (the session cap and case limits of three planner cases), aligned in three places of the spec; DEC-001 puts its cost at 882,902 specialist tokens, five dispatches, two gates |

- **E-128** `.sdd/_archive/005-0-1-1-fixes/change.md:30` › `-` — Gate log rows 30-38: first approvals line 30-32 (2026-11-17); line 33 G3 Revise "re-approve G3 under the 0.1.1 hash rule" and line 34 its approval under standing approval ("no plan text changed"); line 35 G2 Revise for `D-001`, line 36 G3 Revise for `D-001` (task for `C005-REQ-127`); lines 37-38 G2 and G3 approved 2026-11-18. Defects at lines 16-17: `D-001` ref `C005-REQ-121`, `D-002` ref `C005-TS-109`.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-129** `.sdd/_archive/006-0-1-1-interface-follow-ups/change.md:31` › `-` — Gate log rows 31-39: first G1, G2, G3 approvals (2026-11-22, 2026-11-23); line 34 G1 Revise, 35 G1 approved, 36 G2 Revise ("specify G-6"), 37 G2 "Approved with waivers" TR-06 and TR-08, 38 G3 Revise, 39 G3 approved. One defect (line 16, ref `C006-REQ-106`), closed by two tasks of the plan.
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-130** `.sdd/_archive/007-earliest-testable-planning/change.md:28` › `-` — Gate log rows 28-33: G1 2026-11-22, G2 and G3 2026-11-24; line 31 G2 Revise (P-01's answers of 2026-11-25 set the session cap of cases F, L, R to 1.50 USD and case limits to 8.00, 4.50, 4.50 USD: align `50-interfaces/README.md`, `C007-NFR-101`, `C007-DOD-009`); lines 32-33 G2 and G3 approved 2026-11-25. `defects: []` (line 15).
  - layer: grep · confidence: high
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-131** `docs/chg004-usage/baseline.md:22` › `-` — usage of the windows that hold the post-gate work (Table 1, total of main session and subagents): CHG-005 later gates 2,487,605 tokens (line 31; includes the gates after the first G3); CHG-006 revision 6,245,292 (line 43; the window covers the three `/architect:revise` commands and part of the implementation session, per the note at line 665 of the script); CHG-007 revision 941,174 (line 55; 51 requests, 20.7 min elapsed). The totals of the first-pass windows for comparison: CHG-007 spec 11,757,372 and plan 7,080,498; whole set 43,210,284 (line 58).
  - layer: grep · confidence: medium
  - commit: dec4dfc · pattern: none
  - disclosures: ripwire failed: exit 127; row-to-window mapping read from the table order (three rows per window); the CHG-006 window is not a clean measure of revision work
