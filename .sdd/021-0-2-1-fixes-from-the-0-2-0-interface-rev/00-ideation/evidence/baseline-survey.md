---
id: "C021-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-021"
phase: 00-ideation
status: draft
---
# CHG-021 — Baseline survey: the code behind the 0.2.1 fixes

Read at commit f0f2234 (branch main). `git status --short` showed no change under `src/`, `tests/`, `scripts/`, `plugins/`
or in `CHANGELOG.md`. Nothing was executed against the code under survey: every "would" below is a reading of the code
(confidence medium), not an observation.

Layers: ripwire absent (`ripwire --version` exit 127). Serena answered `find_referencing_symbols` for TypeScript (the
entries that say serena; its 0-based lines are not quoted). Everything else is grep, Read and read-only git. No LSP tool.
`ast-grep` was not needed.

## 0. Touched parts

- **Language:** TypeScript (`src/`, `tests/`), one tracked esbuild bundle (`plugins/architect/scripts/sdd.mjs`), Markdown
  (skills, commands, install notes, `CHANGELOG.md`). Node 20 or later.
- **Size (non-empty lines):** `src/cli/commands.ts` 765, `src/usage/index.ts` 411, `src/archive/plan.ts` 399,
  `src/gate/gate.ts` 271, `src/lint/engine.ts` 217, `src/usage/estimate.ts` 212, `src/gate/revise.ts` 169,
  `src/gate/pack.ts` 143, `src/usage/entry.ts` 85, `src/usage/windows.ts` 80.
- **Tests:** `tests/unit/`, `tests/integration/<capNN|chgNNN|cli|gate>/`, `tests/guards/`, `tests/replay/`; paid evals
  in `evals/`.
- **Commands (`package.json`):** `npm run build`, `npm run typecheck`, `npm test` (build, then `node scripts/test.mjs
  [path filters]`), `npm run check`, `npm run package`.

## 1. D1 — phase values and written paths

**Result: confirmed** (by reading) for `pack`; for `changes` confirmed only with a commit as `--since`.

| Where a phase value enters | Validated |
|---|---|
| positional `<phase>`: `change revise`, `gate show`, `gate approve`, `gate record`, `hash`, `estimate`, `review-baseline` | yes (E-01) |
| `lint --phase` | yes (E-02) |
| `changes --phase` | no (E-02, E-07) |
| `pack --phase` | no (E-02 to E-06) |

- **E-01** `src/cli/commands.ts:789-794` › `checkPositional()` — A positional named `phase` must be one of `PHASES`; `src/cli/run.ts:143` calls it for every positional that is given. `estimate` checks it a second time (`commands.ts:480`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-02** `src/cli/commands.ts:808-812` › `checkOptions()` — `--phase` is checked for `lint` only. The three commands that declare the option are `lint`, `changes` and `pack` (`commands.ts:749,752,754`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-03** `src/gate/pack.ts:23-26` › `defaultLabel()` — The default pack label is `<phase>-<since word>-<YYYYMMDD-HHMMSS>`, the phase string as given. `packCmd` passes `values["phase"]` to it and to `writePack()` unchanged (`commands.ts:463,470`); `--name`, when given, is checked against `[a-z0-9-]{1,40}` (`commands.ts:465`, `pack.ts:20`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-04** `src/gate/pack.ts:149-153` › `writePack()` — The path is `join(changeDir, "packs", label + ".md")` with no containment check. Three `..` segments from `packs/` reach the repository root, more leave the repository. `mkdirSync` creates `packs/` only, so the target folder must exist. The file name always ends in `-commit-<time>.md` on this route, so no existing file is a practical target.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-05** `src/gate/revise.ts:73-87` › `baselineAt()` — With a commit as `--since`, a failed or empty `git ls-tree` of `<phase>/` gives an empty baseline, not an error, so the write of E-04 goes ahead. With `approval` or `review`, an unknown phase has no baseline and `phaseBaseline()` refuses with ERR-CLI-023 before any write (`revise.ts:93-101`, `pack.ts:75-76`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-06** `src/gate/critic-parse.ts:19-25` › `criticReportPath()` — `pack` also reads `<phase>/90-critic-report.md` through the same unchecked string (`pack.ts:109-111`), so the pack can copy findings from a report outside the change.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-07** `src/gate/revise.ts:125-146` › `changesSince()` — `changes --phase <junk> --since <commit>` compares two empty sets and prints `<junk> since commit <sha>: no change`, exit 0 (`revise.ts:153`); with `approval` or `review` it gives ERR-CLI-023. It writes nothing.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-08** `src/hooks/guard-bash.ts:332-342` › `cwdViolation()` — For a writing subcommand such as `pack` (`src/cli/writing-commands.ts:54`, guard `cwd`) the bash guard judges `--cwd`; its row has no rule for other arguments, so the D1 call passes it.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent

**Is D1 the only unvalidated route to a write outside the change folder?** Among the CLI's option and argument values,
yes: no other value found is spliced unchecked into a written path (E-09 to E-11). Commands that take a whole folder as
argument write outside the change by design (E-12).

- **E-09** `src/cli/commands.ts:506-510` › `resolveChange()` — A change number is three digits (positionals: `commands.ts:790`) and is used only to match an existing folder (`lookupChange()`, `commands.ts:292-300`). `--name` and `--ids` of `pack` are checked (`commands.ts:465,467-468`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-10** `src/workspace/change.ts:14-23` › `slugify()` — The slug of `change new` holds only `a-z`, `0-9` and `-`. `change profile` writes to a fixed map of paths plus a `slugify()`ed task title (`src/workspace/upgrade.ts:42-56,105`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-11** `src/archive/plan.ts:147-158` › `sources()` — The living file name of `archive` comes from a capability folder name, or from the lite `capability` frontmatter, which is refused when it holds `/`, `\` or `:` (`plan.ts:134,241-242`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-12** `src/cli/commands.ts:605-611` › `serenaDataDir()` — `serena-config` and `serena-launch` write into the folder argument as given (the guard limits agents to folders outside the repository, and denies `serena-launch`). `install copilot --package` is denied to agents; its agent file names come from the package manifest and are matched by `^agents/([^/]+\.agent\.md)$` (`src/cli/install-copilot.ts:50,157`), which does not exclude `\`. That is package content, not a CLI value, and the same package supplies the CLI and hooks that are installed.
  - layer: grep · confidence: low · commit: f0f2234 · disclosures: ripwire absent

**Feasibility and blast radius.** `PHASES` and a `--phase` check for one command already exist (E-02); no data or format
changes. Callers: `writePack()` one (`packCmd`), `changesSince()` one (`changesCmd`) plus `tests/unit/gate/revise.test.ts`
(serena). **Affected files:** `src/cli/commands.ts`, possibly `src/gate/pack.ts`, the bundle. **Tests on this path:**
`tests/integration/chg004/pack-command.test.ts`, `tests/integration/chg004/C004-TS-405.test.ts` and its `C004-TS-4xx`
siblings, `tests/unit/gate/revise.test.ts`, `tests/integration/cli/frontend.test.ts`, `tests/guards/bash-corpus.json`
(rows of `pack`).

## 2. D2 — open and suspended windows during a correction

**Result: confirmed** (by reading).

- **E-13** `src/usage/windows.ts:43-76` › `windowsOf()` — Windows are not stored. Each command derives them from the gate events (entries of `.sdd/usage.jsonl`, else timed Gate log rows, `src/usage/index.ts:227-240`). `windowsAt()` returns the open window of the earliest phase as `active` and the other open ones as `suspended`.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-14** `src/usage/index.ts:277-279` › `openWindow()` — Returns `active` only, and null after a Stop; `suspended` is dropped. Callers: `usageReport()` (`index.ts:302,314,332`) and `openWindowFigures()` (`index.ts:402,406,410`), so `sdd usage` shows no suspended window either.
  - layer: serena · confidence: high · commit: f0f2234 · disclosures: ripwire absent
- **E-15** `src/usage/estimate.ts:100-105` › `estimate()` — The `Measured` line is set only when the returned window's phase is the requested phase. During a correction of an earlier phase, a later phase with an open window gets none, and no `above the top of the range` words (the notice of C004-REQ-116).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-16** `src/usage/estimate.ts:202-208` › `targetLines()` — The open window is added to the 20-plan Target lines only when it is the `20-plan` window. A suspended `20-plan` window adds nothing and `open window not measured` is not shown, so a line can read `within` on the lower value.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-17** `src/gate/gate.ts:101-110` › `usageLines()` — Consumers of `estimate()` are `estimateCmd` (`commands.ts:483`) and this function (`gate.ts:102`); `targetLines()` has one caller (`gate.ts:107`); `openWindowFigures()` has two (`estimate.ts:100,202`).
  - layer: serena · confidence: high · commit: f0f2234 · disclosures: ripwire absent
- **E-18** `src/usage/index.ts:394-414` › `openWindowFigures()` — It reads transcripts from the active window's opening only (`index.ts:408`); a suspended window opened earlier. `activeIntervals()` already subtracts the windows of earlier phases (`windows.ts:79-88`), and requests are filtered by window object (`index.ts:413`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent

**Feasibility and blast radius.** The suspended windows are already computed; the usage record and its schema are not
involved. A change has to widen what `openWindow()` hands on and how far back the transcripts are read (E-18). The
`Range` kind of a phase that is not `in-revision` reads as `first pass` (`estimate.ts:86-91`). **Affected files:**
`src/usage/index.ts`, `src/usage/estimate.ts`, the bundle. **Tests:** `tests/unit/usage/windows.test.ts` (suspension),
`tests/unit/usage/estimate.test.ts`, `tests/integration/chg004/estimate-measured.test.ts`, `C004-TS-326`, `C004-TS-327`,
`C004-TS-154`, `usage-reading-on.test.ts` (all in that folder). No test found for `estimate` or `gate show` during a
correction. `CHG-010` (active) modifies the gate summary requirement C001-REQ-801.

## 3. D3 — the two stop routes

**Result: confirmed** for the phase each route records; the stated effect depends on the state (E-21, E-22).

- **E-19** `src/cli/commands.ts:247-252` › `gateRecord()` — `gate record <NNN> <phase> --decision stop` passes the named phase to `record()`, which uses it for both the usage entry and the Gate log row's gate cell (`src/gate/gate.ts:275,288`). Nothing compares it with `change.md`.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-20** `src/cli/commands.ts:235-239` › `changeStop()` — `change stop` takes `phase:` of `change.md` (default `00-ideation`) and calls the same `record()`. `phase:` is moved by a revise (`gate.ts:282`), by an approval of a later phase (`gate.ts:249-250`) and by the conductor's own edit.
  - layer: serena · confidence: high · commit: f0f2234 · disclosures: ripwire absent
- **E-21** `src/usage/entry.ts:47` › `closedBy()` — A stop entry closes the window of its own phase only. If the named phase has no open window, the entry closes none and `openWindow()` returns null afterwards (E-14). If the named phase has a suspended window (correction on an earlier phase), the stop closes that one, which the contract says a Stop does not do (`usage-reading.md:216`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-22** `plugins/architect/skills/gate-protocol/SKILL.md:72` › `-` — The shipped Stop procedure runs `gate record --decision stop` and then `change stop`. So one Stop gives two Stop rows and, with usage reading on, two entries. The second entry takes the current phase, and by reading `windowsOf()` (`windows.ts:53-63`) it closes that phase's window even when the first one named another phase. A second command that writes nothing would remove this.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent

**Feasibility and blast radius.** `record()` has three callers, `changeRevise`, `changeStop`, `gateRecord` (serena).
**Affected files:** `src/cli/commands.ts` or `src/gate/gate.ts`, the bundle. **Tests:** `tests/integration/gate/record.test.ts`,
`tests/integration/chg004/C004-TS-106.test.ts`, `tests/integration/chg004/revise-kind.test.ts`,
`tests/unit/usage/windows.test.ts:75`, `tests/unit/usage/entry.test.ts`, `tests/unit/usage/history.test.ts`.

## 4. D4 — commands on a stopped change

**Result: confirmed.**

| Behaviour on `status: stopped` | Commands |
|---|---|
| refuse, ERR-CLI-014 | `gate approve`, `review-baseline`, `archive` (E-23) |
| accept and write | `change revise`, `gate record` (revise and stop), `change stop` (E-24); `change profile`, `id next`, `id tombstone`, `task set`, `defect add/close/reopen`, `pack`, `check`, `stale check`, `trace --write`, `usage` (E-25) |
| skip the change | `trace --active`, the session-start hook, `LINT-DEMO-001` (E-26) |

- **E-23** `src/gate/gate.ts:214-216` › `approvalBlockers()` — `gate approve` refuses `stopped` and `archived`; `review-baseline` (`commands.ts:495`) and `archive` (`src/archive/plan.ts:238`) refuse too.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-24** `src/gate/gate.ts:274-291` › `record()` — No status check. A revise of a stopped change sets the phase `in-revision`, leaves `status: stopped` and, with usage reading on, appends an entry that opens a window. A second stop overwrites the `stopped` field and adds a row.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-25** `src/cli/commands.ts:292-300` › `lookupChange()` — The shared lookup refuses writes on `archived` folders only. The grep of `src/` for a status test found no other `stopped` refusal than E-23; `defect add` tests `archived` only (`commands.ts:336-337`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-26** `src/cli/hook-cmds.ts:37` › `-` — The skips: `trace --active` here, `src/hooks/session-start.ts:27`, `src/lint/rules/demo-001.ts:12`. Other lint rules include stopped changes (`src/lint/engine.ts:112`). In the usage history a Stop row makes a change inactive for good (`src/usage/history.ts:198-205`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-27** `tests/integration/chg020/rules.ts:64` › `-` — A test holds the sentence "after Stop, `sdd change stop` then stops the change". The same procedure is in `plugins/architect/targets/copilot/wiring/gate-protocol.md:37-38` and the skill row of E-22. Any refusal of `change stop` on a stopped change breaks that procedure.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent

**Callers and tests that rely on it.** Shipped procedure: E-22. Tests of the refusals:
`tests/integration/gate/record.test.ts:23-32` (approve after stop), `tests/integration/cap09/TC-1131-archive-resume.test.ts:203-212`
(archive). Tests of the stop itself: `tests/integration/cap08/TS-814.test.ts:71-97`,
`tests/integration/chg007/C007-TS-150.test.ts:24-31`; eval `evals/cap08/TS-817.eval.mjs`. No test found that runs a revise,
or a second stop, on a stopped change. Living text: C001-REQ-815; `C001-INV-06` of CHG-001 says that a stopped or archived
change accepts no phase start, gate or task update. Option analysis: `C021-OA-002`.

## 5. Archive preview

**Result:** the planner knows nothing of other changes.

- **E-28** `src/archive/plan.ts:278-291` › `locate()` — The entry to replace is the requirement heading with the cited ID in `_living/CAP-*.md`, read at `plan.ts:249-251`; two copies are a blocker unless they are the split state of this change's own move.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-29** `src/archive/plan.ts:229-252` › `planArchive()` — It reads the change's `change.md`, spec sources and glossary delta, `_living/` and the glossary. It reads no other change folder. One caller: `archiveCmd` (`commands.ts:680`), which prints the operations and, without `--dry-run`, applies them.
  - layer: serena · confidence: high · commit: f0f2234 · disclosures: ripwire absent
- **E-30** `src/archive/plan.ts:329-344` › `planArchive()` — `MODIFIED` gives an operation `replace <old ID>` and writes the new entry under the new ID; `REMOVED` gives `remove <old ID>`. Both make the old ID vanish. `RENAMED` keeps the ID (`plan.ts:346-379`). Cited IDs are the full `-REQ-` IDs of the `Delta` line (`plan.ts:274`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-31** `src/archive/plan.ts:318-325` › `planArchive()` — Afterwards, the other change's `MODIFIED`, `REMOVED` or `RENAMED` of the vanished ID fails its archive with ERR-CLI-009 ("is not in _living/"); lint reports LINT-DELTA-001 (`src/lint/rules/delta-001.ts:31-33`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-32** `src/model/graph.ts:290-296` › `loadWorkspace()` — Existing code that reads every change folder under `.sdd/` (not `_archive/`) and yields requirement nodes with their `Delta` field, full and lite alike; `pack` already calls it (`src/gate/pack.ts:92`). It does not filter by status: a caller reads `change.md` to leave out stopped or archived ones.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-33** `src/lint/engine.ts:146-167` › `lintWorkspace()` — The lint builds the graph of every change folder and parses `_living/`; `lint` without a number selects every non-archived change (`engine.ts:112`), so LINT-DELTA-001 then reads all their Deltas. It compares each with `_living/` only, never with another change (`delta-001.ts:16-33`); it skips greenfield changes, the planner does not.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-34** `src/cli/output.ts:54-56` › `warn()` — Warnings go to standard output as `<code>: <message>. Fix: <fix>`. Codes live in `src/cli/errors.ts:41-44` and must equal the rows of the `errors.md` files that `tests/integration/cli/frontend.test.ts:21,37-51` lists, so a new code needs a CHG-021 file added to that list. The archive command shows the preview to P-01 (`plugins/architect/commands/archive.md:10-13`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent

**What detection needs (facts):** the IDs of this plan's `replace` and `remove` operations (E-30); the `Delta` citations of
every other non-archived change (E-32); a status filter. Present workspace: `CHG-010` is the only active change found with a
`MODIFIED`, `REMOVED` or `RENAMED` Delta, and its twelve cited IDs are all headings in `_living/` (grep). **Affected
files:** `src/archive/plan.ts` or `src/cli/commands.ts`, `src/cli/errors.ts`, `plugins/architect/commands/archive.md`, the
bundle. **Tests:** `tests/integration/cap09/` (`TS-914` to `TS-922`, `TC-1131`), `tests/integration/chg005/` (`C005-TS-147`,
`archive-cases.ts`), `tests/integration/chg007/archive-plan.ts`, `tests/integration/chg018/` (`C018-TS-134` to `136`). No
test found that compares the whole preview output. Option analysis: `C021-OA-001`.

## 6. Release texts and versions

- **E-35** `CHANGELOG.md:7` › `-` — Heading `## 0.2.0 — release commit (2026-12-24, not yet tagged)`; the tag `v0.2.0` is on `0c9da6e1` (`git log --decorate`). The 0.1.1 and 0.1.0 headings (`CHANGELOG.md:91,122`) also say `not yet tagged` although `v0.1.1` and `v0.1.0` exist.
  - layer: grep · confidence: high · commit: f0f2234 · disclosures: ripwire absent
- **E-36** `CHANGELOG.md:11-12` › `-` — "an existing workspace keeps 0.1.1 behaviour at every gate until it opts in to usage reading". The GitHub release notes of 0.2.0 say instead that usage reading is off until opt-in and that new checks apply at once (`docs/releases/github-release-notes-0.2.0.md:1`).
  - layer: grep · confidence: high · commit: f0f2234 · disclosures: ripwire absent
- **E-37** `plugins/architect/targets/copilot/install.md:78-81` › `-` — The Copilot install notes say the commands are offered as `/architect:<name>`. The 0.2.0 manual record `VSC-12` saw the list render `architect <name>.prompt` (`docs/checklists/records/vscode-2026-12-27-0.2.0.md:121-122`). This is the only mismatch of command names found; whether a typed `/architect:<name>` works there is not established. `docs/checklists/vscode-copilot.md:50` states the same form.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-38** `tests/integration/cap03/package.test.ts:313-319` › `-` — This test requires `offered as` with `/architect:<name>` in the Copilot install notes and every slash command there in that form (also order, line 337). The other notes use `/architect-<name>` (`plugins/architect/targets/opencode/install.md:43-48`) and, for Claude Code, `/architect:doctor` (`scripts/package.mjs:72`).
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-39** `tests/integration/chg004/C004-TS-148.test.ts:21-27` › `-` — The test takes the `CHANGELOG.md` entry of the version in `plugin.json` and requires level-3 parts naming CHG-004, CHG-006 and CHG-007. A version 0.2.1 makes it fail unless that entry has such parts or the test changes.
  - layer: grep · confidence: medium · commit: f0f2234 · disclosures: ripwire absent
- **E-40** `plugins/architect/.claude-plugin/plugin.json:3` › `-` — The single version source (`scripts/build.mjs:14-15`). The 0.2.0 release also set `package.json:3`, `package-lock.json:3` and `:9` (PLG-VER-001, `scripts/check/rules.mjs:67-78`), `plugins/architect/README.md:114` (`architect-sdd@0.2.0`), and rebuilt `plugins/architect/scripts/sdd.mjs` (lines 2 and 10667).
  - layer: grep · confidence: high · commit: f0f2234 · disclosures: ripwire absent

A release also adds per-version files, not edits: `docs/releases/github-release-notes-<v>.md`, the records under
`docs/releases/copilot/<v>/` and `docs/releases/architect-sdd/<v>.md`, and `docs/release-<v>-evidence.md`. The root
`README.md:97` names 0.2.0 as a statement about a past run. Tests that pin the install line read the version from
`plugin.json` (`tests/integration/chg005/C005-TS-129.test.ts`). `.claude-plugin/marketplace.json` has no version field
(`docs/release-0.2.0-evidence.md:343`).
