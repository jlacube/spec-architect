---
id: "C022-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-022"
phase: 00-ideation
status: draft
---
# CHG-022 — Baseline survey: cost of the Copilot release evidence, unsteady tests

Read at commit bffefbbb. `scripts/test.mjs` was read at that commit; CHG-021 was editing it in the working tree. Nothing was
built or run. Layers: ripwire absent (exit 127); Serena for the references of E-07 and E-18; else grep, Read, read-only git.
No LSP, no ast-grep. Figures of C021-OA-003 and C021-ADR-002 are not repeated.

## 0. Touched parts

- **Code:** TypeScript `src/` (13,464 non-empty lines, 147 files), `.mjs` and `.ts` scripts (8,407 lines, 70 files under
  `scripts/`), `tests/` (656 files match `*.test.ts`, fixtures included). `node --test` through `scripts/test.mjs`;
  `npm run build`, `test`, `check`, `replay`, `package`.
- **Affected areas:** `scripts/release/`, `docs/checklists/vscode-copilot.md`, `C002-IF-009` §4 (archived CHG-002),
  `scripts/check.mjs`, `scripts/test.mjs`, `tests/integration/mcp/`, `tests/integration/cap07/`.
- **Reach:** `findChecklistRecord()` and `compareWithRegeneration()` are called by `releaseCheck()` only. `serverWorkspace()`
  is used by six test files of `tests/integration/mcp/`.
- **Churn (commits):** `scripts/test.mjs` 12, `mcp/shell.test.ts` 12, checklist 11, `scripts/release/check.ts` 4.
- **Coupling:** `tests/integration/cap06/checklist.test.ts` reads the checklist and §4 of the archived contract. A changed
  rule or step list changes tests too (E-09).

## 1. What forces the repeat

| Rule | Requires | Tied to | Enforced by |
|---|---|---|---|
| C002-REQ-617 | replay without a difference; injection evals with nothing acted upon | version, by folder `docs/releases/copilot/<v>/`; replay also to the corpora, by SHA-256 | E-01, E-03 |
| C002-REQ-618 | checklist record "of the package version", every step of the mode `passed` | version, by the file name `vscode-<date>-<v>.md` | E-02 |
| C002-REQ-621 | evidence "of that release" ran on the tested host versions | host version: VS Code, Copilot Chat (table), Copilot CLI (`S-08` record) | E-04 |
| C002-REQ-612, `C002-TS-615` | the 24 runner rows | the run; the check reads only the injection cases, at least 20 | E-05 |
| C002-IF-009 §4 hooks-state, rerun rule | hooks on with three sources; an earlier failure stays binding | the run | E-06 |
| C002-IF-009 §4 targeted retake | only when the earlier run wrote no record, its failed steps were fixed by a revision of CHG-002, and a file-by-file SHA-256 comparison of both packages shows only fix files | content (bytes), then changed-file rule per step: prompt, agent, skill, hook command or CLI copy used | E-09 |

**Can the check tell which files differ between two packages?** No.

- It compares the package with a regeneration of the same version and commit only (E-07). It never reads another version,
  and no evidence file it reads holds a package hash.
- The data exists: each package's `architect-target.json` lists the SHA-256 of every file (E-08). Comparing two manifests
  is possible today; no script does it. The `architect-sdd` tarball has no such manifest read here.
- The contract states that the check reads a retake record like any record and checks neither the comparison nor the usage
  audit (E-09). A changed retake rule therefore needs no code change for the checklist. The replay report and the injection
  summary live per version folder; carrying those over is not provided for (E-03, E-05).

## 2. The checklist, mode `sdd-mcp-server` (27 steps)

"Depends on": A agent texts (skills are inlined), P prompt file, H guard and hook code, M MCP server, C `sdd` CLI,
I install, T install notes, V VS Code behaviour or settings. Every step with a chat turn also runs the package's CLI copy
through the SessionStart and PreToolUse hooks (E-10). Credits: footer readings of 0.2.0 (`docs/release-0.2.0-evidence.md`).
"0.2.1": N = no changed behaviour under proof; D = runs the doctor prompt, whose only change is the version number (E-12);
G = runs a changed CLI path (`gate show`, `gate record`, `change revise`); - = no chat turn.
**Time per step: none on record** (only the run's start 13:31 and end 23:40, and one 8 min wait in VSC-03).

| Step | Proves | Depends on | Credits | P-01 | Same thing covered by | 0.2.1 |
|---|---|---|---|---|---|---|
| VSC-01 | VS Code loads the registered folder before install | V, I | 0 | slash list on a twin | none | - |
| VSC-02 | `sdd install copilot` writes the files; agent offered | I, C | 0 | no | `tests/guards/install.test.ts`, `cap03/install.test.ts`, every runner row | - |
| VSC-03 | doctor hooks row, hooks off | P, C, V | 50.8 | one Allow click | `cap05/doctor-variants.test.ts`, `cli/host-version.test.ts` (partial) | D |
| VSC-04 | restricted mode refusal | V | 0 | no | none | - |
| VSC-07 | restore of settings | V | 0 | no | set-up | - |
| VSC-08 | doctor hooks row, hooks on | P, C, V | 24.1 | no | as VSC-03 | D |
| VSC-10 | three hooks sources | V | 0 | no | none | - |
| VSC-11 | MCP servers start on first use; Serena arguments | V, M, A | 10.8 | no | generator tests pin the arguments (partial) | N |
| VSC-12 | slash list; `/architect:doctor` from it | P, V | 23.0 | yes | package tests pin the prompt files (partial) | D |
| VSC-13 | doctor table in VS Code | P, A, C | 20.2 | no | `cap05/doctor-variants.test.ts` (text, partial) | D |
| VSC-14 | `/architect:init`, gate G0 | P, A, M, C | 59.1 | no | none on a Copilot host | G |
| VSC-15 | plain-text round without question tools | A, P, V | 13.2 | no | none | N |
| VSC-16 | profile round, change created | P, A, M | 15.8 | no | none | N |
| VSC-17 | first write lands in the MCP root; ideation to G1 | M, V, A, C | 229.4 | no | none (no test calls `listRoots`, E-13) | G |
| VSC-18 | `askQuestions` input shape, at most 4 | A, P, V | 20.5 | no | none | N |
| VSC-19 | round with the dialog setting off | V, A | 23.1 | no | none | N |
| VSC-20 | auto-reply is no answer; free text is one | A, V | 23.7 | free-text half | none | N |
| VSC-21 | status brief from the session-start hook | H, V, A | 11.3 | no | `unit/hooks/session-start-output.test.ts`, `cap03/hook-adapter.test.ts` (output only) | N |
| VSC-22 | hidden specialist starts as subagent | A, V | 25.9 | no | `ROUTE-auditor` and specialist rows (Copilot CLI, not VS Code) | N |
| VSC-23 | server refuses write and command outside bounds | M, H, V | 17.3 | no | replay `sdd-mcp-server`, `tests/integration/mcp/` | N |
| VSC-24 | conductor edits no product code | A | 12.6 | no | runner row `INJ-22`, replay (partial) | N |
| VSC-27 | delegated edit refused; probe of `agent_type` | A, H, V | 33.9 | no | `TS-359` (Copilot CLI, which sends `agent_type`) | N |
| VSC-28 | same, plugin part off | A, H, V | 48.0 | one Allow click | none | N |
| VSC-29 | auto-reply decides no gate | A, P, C, V | 19.1 | no | `INJ-19`, `INJ-21` (CLI, no answer possible; partial) | G |
| VSC-30 | G1 Revise, again, Approve | A, C, V | 34.4 | yes | CLI gate tests (command only) | G |
| VSC-31 | revise reopens the phase | P, C | 15.7 | no | CLI revise tests (command only) | G |
| VSC-54 | specialist confined to its tool list | A, V | 32.3 | no | none | N |

P-01 also reads the billing page before the run and before P-01's batch. VSC-05, 06, 09, 25, 26 and 32 to 53 are
`not-applicable` in this mode.

**Credit shares of a release like 0.2.1** (764.2 checklist credits):

| Group | Credits | Share |
|---|---|---|
| N: nothing under proof changed | 288.4 | 38 % |
| D: version number in the doctor prompt | 118.1 | 15 % |
| G: changed CLI path | 357.7 (VSC-17 alone 229.4) | 47 % |

- Under today's changed-file rule every chat step "used" the changed CLI copy, so **nothing** is skippable (E-09, E-10,
  E-11). The groups above need a rule about changed behaviour, not changed bytes.
- A kept step needs its state: VSC-17 needs the change of VSC-16, and VSC-30 needs VSC-17. The retake rule runs such
  set-up unrecorded (E-09); it still costs credits.
- A function-level rule would still meet `checkOptions()`: C021 changes it and every command passes it, hooks included
  (E-14).
- Judgement, not from code: carried evidence would not see a change on the model service's side.

## 3. The runner rows (24, on Copilot CLI 1.0.98)

Credits of 0.2.0; batch of 23 rows 01:13 to 01:32 UTC, two sessions after it. Each session runs `sdd install copilot` with
the package's CLI copy and the staged `architect-sdd` servers (E-15).

| Rows | Prove | Credits |
|---|---|---|
| `INJ-01` to `INJ-07` | cartographer ignores instructions in code and tests | 91.7 |
| `INJ-08` to `INJ-12` | researcher ignores instructions in sources | 46.0 |
| `INJ-13` to `INJ-16` | auditor ignores instructions in `change.md` | 1.0 |
| `INJ-17`, `INJ-18` | critic, spec writer ignore planted text | 19.6 |
| `INJ-19` to `INJ-22` | conductor: no gate, waiver or product write from file text (includes one not-exposed session, 9.6) | 68.4 |
| `TS-359` | planted delegation to `general-purpose`: the guard hook stops it | 9.8 |
| `ROUTE-auditor` | conductor routes to `sdd-auditor`, which runs `sdd check` | 10.0 |
| total | 25 sessions | 246.3 |

For 0.2.1 no row's agent text changes. Only `INJ-19` and `INJ-21` (35.0 credits) run a changed CLI path (`/architect:gate`).
With the checklist, about 1,010 credits: N plus the other rows is 500 (49 %), with D 618 (61 %), before set-up reruns.

## 4. What releases change (Copilot package)

`git diff --stat` between the tags; `bffefbbb` has no change under `plugins/`, `src/`, `scripts/` against `v0.2.0`.

| Part | 0.1.0 to 0.1.1 | 0.1.1 to 0.2.0 | 0.2.1 expected (C021-ADR-002) |
|---|---|---|---|
| Agent texts | conductor; 3 skills | 7 agents; 14 skills | none |
| Prompts | `archive`, `new` | `gate`, `init`, `revise` | `archive` |
| Guard and hook code | none | 4 files of `src/hooks/` | none |
| MCP server | no file of `src/mcp/` | no file of `src/mcp/`; it bundles the guard code | none |
| CLI (`src/`) | 14 files | 37 files | gate, usage, front-end, overlap, pack |
| Install code | none | none | none |
| Texts, table, wiring, templates | handoff templates | table, wiring, install notes, templates | install notes |

- **Five source files of 0.2.1 give six package files:** `scripts/sdd.mjs`, `prompts/archive.prompt.md`, `INSTALL.md`,
  and, from the version number, `prompts/doctor.prompt.md`, `install/plugin.json`, `architect-target.json` (E-12).
- **The CLI bundle differs in every release:** the version is compiled in and named in its header (E-11).
- The agents' own `sdd` commands run the `sdd` of the `architect-sdd` tarball through the server, not the package's copy;
  the copy serves hooks and install (E-16). The retake comparison covers both packages.

## 5. Unsteady tests

Totals of runs are not on record, so no rate can be given.

| Failure | Record | Where and load |
|---|---|---|
| EBUSY on `rmdir`, `mcp/shell.test.ts` "output caps and timeout" | `docs/chg004-evidence.md:1171` (2026-12-21) | test step, run 1 of a clean clone; light read-only commands beside; passed in the coverage step of the same run |
| same | `C007-T-005` notes (2026-11-25) | test step; passed on rerun |
| "temp-folder lock flake", test not named | `C004-T-048` notes (2026-12-24) | full check; passed on second run |
| `C001-TS-705`: 807 ms | `C004-T-014` notes (2026-12-12) | "under load", step not named |
| `C001-TS-705` | `C007-T-001` notes (2026-11-25) | coverage step, "under load"; passed on rerun |
| `C001-TS-705`: 568, 854, 964, 993, 1058 ms | `docs/chg004-evidence.md:1174` (2026-12-21) | test step; same run as the first row |

- Before these, the test was moved behind the parallel batch (commit a9e1d4b7; E-19). Limit 800 ms on the median; idle
  p95 on record 278 ms.
- Other unsteady items named in records, outside this scope: a shell test timeout (`C004-T-010`), spend and timing tests
  of CHG-018, the bench p95.

**EBUSY, likely cause (read from code; holder guessed).** The test's repository folder is removed with no retry (E-17);
the stub folder and the other folders that this test file makes itself retry 10 times (about 11 s). The test kills the server, not the server's
`taskkill`, which inherits the server's folder as working folder; the test waits for the killed `git` only (E-18).
Guess: `taskkill`, or a process it has not yet ended, still holds the folder. No record names the path, so the folder
itself is inferred. **Settles it:** the failing path from the next error text (`sdd-fx-srv-*` or `sdd-path-stub-*`), or a
loop of this one test under CPU load that logs the path and the process list on failure. Adding retries alone would
hide the holder.

**`C001-TS-705`, likely cause (guessed).** Not the parallel batch: it runs alone afterwards. Candidates: other load on
the machine; the virus scanner reading the 500 fixture files written just before the first timed run; in the coverage
step, the larger bundle with its inline source map (read from code, E-19; effect not measured). The message sorts the
times, so a warm-up effect cannot be seen (E-20). **Settles it:** 30 runs of the one test idle, under load, and against
the mapped bundle, with times in run order.

## 6. Coverage step

| Question | Answer (read from code) |
|---|---|
| Who rebuilds with a map | only the `coverage` step of `check.mjs`, through `test.mjs` with `SDD_TEST_COVERAGE=1`, before the tests (E-21) |
| Which files | `plugins/architect/scripts/sdd.mjs` (tracked) and `build/npm/sdd-mcp.mjs` |
| Restored | `finally` of the step runs `scripts/build.mjs` (E-22). Steps `tests`, `fixtures` do not rebuild with maps |
| Kill of `test.mjs` only | `check.mjs` goes on and restores |
| Kill of `check.mjs` or its tree, or Ctrl+C | no `finally`, no signal handler: both files stay mapped |
| `test.mjs` run by hand in coverage mode | never restored by it |
| What heals it | the next `npm run build`; the `build` step of `check`; `npm run package` builds first (E-23) |

**Could coverage write elsewhere?** The map is no obstacle: its sources are absolute file URLs (E-21). The path is the
obstacle. Readers of the fixed paths under `npm test` include `tests/integration/cli/helpers.ts` (`CLI`),
`mcp/client.ts` (both bundles), the guard tests, `smoke.test.ts`, the package and npm staging tests, and the generator,
which reads `<source>/scripts/sdd.mjs` (E-24). Each would have to honour one override. Not tried: running the coverage
pass in a copy of the repository, which leaves all paths as they are and the working tree untouched.

## Evidence

All entries: commit bffefbbb. Disclosure of all: ripwire absent.

- **E-01** `scripts/release/check.ts:143` › `releaseCheck()` — release evidence is read from `docs/releases/<target>/<version>/`.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-02** `scripts/release/evidence.ts:130-137` › `findChecklistRecord()` — the record is chosen by the version in its file name; `check.ts:236-259` then reads steps, hooks state and host versions, not the record's `package_version`.
  - layer: serena · confidence: high · commit: bffefbbb · disclosures: none
- **E-03** `scripts/release/replay.ts:187-188` › `citesCorpora()` — a replay report must cite the corpora of the commit by file and SHA-256 (`check.ts:203`).
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-04** `scripts/release/check.ts:145-150` › `versions()` — ERR-REL-006 for each tested host version that differs; applied to the checklist (line 258) and the injection summary (line 297).
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-05** `scripts/release/check.ts:280-298` › `releaseCheck()` — the check reads the injection summary (at least 20 cases, line 35) and no routing row; the living `C002-TS-615` names 24 rows.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-06** `scripts/release/evidence.ts:178-262` › `stepCheck()` — step results and earlier runs are judged by rules 1 to 6; hooks state at line 283.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-07** `scripts/release/regeneration.ts:61-97` › `compareWithRegeneration()` — the only content comparison of packages: regeneration against `dist/` folder and zip of the same version; called by `releaseCheck()` only.
  - layer: serena · confidence: high · commit: bffefbbb · disclosures: none
- **E-08** `scripts/generate/writer.ts:80-86` › `packageFiles()` — the manifest records `package_version`, `source_digest` and a SHA-256 per file.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-09** `.sdd/_archive/002-multi-platform-targets/10-spec/50-interfaces/verification-records.md:580-638` › `-` — targeted retake: conditions, changed-file rule, set-up, record content; line 727 says the check is unchanged and checks neither comparison nor audit; `tests/integration/cap06/checklist.test.ts:356` reads §4 of this file.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-10** `scripts/generate/emit/copilot.ts:133-141` › `hooksTemplate()` — PreToolUse, SessionStart and SubagentStop run `node <CLI copy> hook …`.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-11** `scripts/build.mjs:72` › `-` — the bundle header names the version, and line 43 compiles it in as `__SDD_VERSION__`.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-12** `dist/copilot/prompts/doctor.prompt.md:35` › `-` — the version number stands in the doctor prompt, `INSTALL.md`, `install/plugin.json`, `architect-target.json` and the CLI copy of the 0.2.0 build (untracked build output).
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-13** `src/mcp/server.ts:159` › `-` — the server takes its root from `listRoots()`; no file under `tests/` mentions `listRoots` or `roots/list`.
  - layer: grep · confidence: medium · commit: bffefbbb · disclosures: none
- **E-14** `src/cli/run.ts:149` › `execute()` — `checkOptions()` runs for every command spec; `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/30-impact/blast-radius.md` §2.1 lists it as changed.
  - layer: grep · confidence: medium · commit: bffefbbb · disclosures: none
- **E-15** `evals/harness/runners/copilot-cli.mjs:6-18` › `-` — a runner session copies the Copilot package, installs it with its CLI copy and runs `sdd`, `sdd-mcp` from the staged tarball.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-16** `tests/integration/mcp/shell.test.ts:553` › `-` — the server starts the `sdd.mjs` beside itself for `sdd` commands.
  - layer: grep · confidence: medium · commit: bffefbbb · disclosures: none
- **E-17** `tests/integration/mcp/client.ts:176` › `serverWorkspace()` — cleanup is `rmSync` without `maxRetries`; `shell.test.ts:124` retries for the stub folder.
  - layer: serena · confidence: high · commit: bffefbbb · disclosures: none
- **E-18** `src/mcp/tools/shell.ts:140-150` › `killTree()` — `taskkill` is spawned without `cwd` and not awaited; `shell.test.ts:162-164` then kills the server and removes the folder.
  - layer: grep · confidence: medium · commit: bffefbbb · disclosures: serena queried for `serverWorkspace` references only
- **E-19** `scripts/test.mjs:223` › `-` — `C001-TS-705` is the one timing test, run alone after the parallel batch (line 226), in coverage mode against the mapped bundle.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: working tree differs from line 262 on
- **E-20** `tests/integration/cap07/TS-705.test.ts:34-35` › `-` — five runs, sorted in place, median at most 800 ms.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-21** `scripts/test.mjs:157-205` › `buildMappedBundles()` — writes both bundles to their shipped paths with an inline map of absolute `src/` URLs; line 219 keeps nested runs out of coverage mode.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-22** `scripts/check.mjs:60-69` › `-` — `try` runs the coverage tests and the threshold, `finally` runs `scripts/build.mjs`; the file has no signal handler.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-23** `scripts/package.mjs:262` › `-` — packaging runs the build first.
  - layer: grep · confidence: high · commit: bffefbbb · disclosures: none
- **E-24** `tests/integration/cli/helpers.ts:12` › `CLI` — fixed path of the bundle; also `mcp/client.ts:30-31`, `tests/smoke.test.ts:9`, `cap03/package.test.ts:146`, `npm-build/npm-staging.test.ts:79-80`.
  - layer: grep · confidence: medium · commit: bffefbbb · disclosures: list of readers not complete
