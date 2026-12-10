---
id: "C013-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-013"
phase: 00-ideation
status: draft
---
# CHG-013 — Baseline survey of the bash guard

Read at commit b72a877 (branch main). `src/`, `tests/guards/`, `scripts/generate/` and `plugins/architect/` had no uncommitted
change when read (`git status --short` empty for them); `.sdd/` of other changes is edited by other sessions. Layers: ripwire absent
(`ripwire --version` exit 127); Serena failed to connect in this session; grep, Read and read-only git for every entry. Languages:
TypeScript (guard, tests, generator), JSON (corpus, targets), one esbuild bundle. No spelling that the guard misses was run: every
"accepted" below is a reading of the code (confidence medium), not an observation.

## Verdicts

| Entry rule | Words judged after `tokenise` | Altered word accepted? (gap 2) | Entries |
|---|---|---|---|
| sdd, `node <path>/sdd.mjs` | `raw[1]` for `$ * ? [ ]`; basename of `words[1]`; lexical and real path against `.sdd/` | yes for `{ }` and `~` in the script word; `$`, `*`, `?`, `[` already refused | E-03 |
| sdd, bare | `words[0]` exact; later words only by the three rules below | yes: any later word; an altered subcommand or option hides from the three rules | E-04, E-05 |
| sdd, install rule | first and second word of the arguments, exact | yes: `$'install'` is judged `$install` and is no row | E-05 |
| sdd, Serena rule | exact `serena-config`/`serena-launch` and `--`; folder word through `unresolvable` | yes: an altered subcommand skips the rule; `{ }` is not in `unresolvable` | E-06 |
| sdd, `--cwd` rule | exact `--cwd` or prefix `--cwd=` | yes: an altered `--cwd` is not found | E-07 |
| ripwire | words that start with `-` are classified; any other word is the path word | yes: an altered option counts as the one allowed path word | E-08 |
| ast-grep | options that start with `-` are classified; other words and the `--pattern` value unchecked | yes: an altered `--rewrite` or `-U` does not start with `-` | E-09 |
| git | second word exact; later words by word start (gap 1) | yes, and gap 1 on top | E-10 |
| version probes, pipe-only | exact word lists | no: refuted, an altered word equals no list word | E-11 |
| PowerShell dialect | sdd entry and probes only; `$name` is not refused | yes for the sdd rules; braces already refused | E-12 |

Gap 2 holds for sdd, ripwire, ast-grep and git, and is refuted for version probes and pipe-only entries. For the sdd MCP server it does
not exist as an attack (E-15): it runs the judged words without a shell. Rewrites seen beyond the brief's list: `~` (tilde), `$"…"`.

## Evidence

- **E-01** `src/hooks/guard-bash.ts:49` › `tokenise` — builds words by removing quotes (71-100) and backslashes (103-107). Outside quotes only `$(` and backtick are refused (88, 101-102); a `$` before anything else, `$'…'` (the `$` plus the quoted text), `{` `}` (refused for PowerShell only, 115), `*`, `?`, `[`, `~` are added to the word unchanged (132). The returned `raw` keeps the quotes.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-02** `src/hooks/guard-bash.ts:410` › `decideBash` — one `tokenise` call, then `sddEntry || versionProbe || ripwire || astGrep || gitRead` on the first segment (414), pipe-only on the rest (419), then the three sdd violations (422). Only `sddCli` and `serenaViolation` read `raw`.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-03** `src/hooks/guard-bash.ts:149` › `sddCli` — the plugin-root literal passes by `raw[1]` (149); `raw[1]` with `$ * ? [ ]` is refused (150); the judged word must end in `sdd.mjs` (151) and lie outside `.sdd/` by lexical and real path (156). `{a,b}` and `~` are not tested, so a brace word could name a script under `.sdd/` that the guard forbids.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-04** `src/hooks/guard-bash.ts:160` › `bareSdd` — only `words[0] === "sdd"` is judged; `sddEntry` (165) admits every later word, so the sdd entry depends on `deniedCommand`, `serenaViolation` and `cwdViolation` alone (422).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-05** `src/hooks/guard-bash.ts:182` › `writingCommand` — the subcommand is the first word of the arguments, with the second for a group, matched exactly (185-187); `deniedCommand` (257) is the only block of `install` (`C002-REQ-325`). Read: `sdd $'install' copilot` judges the word `$install`, finds no row and is allowed (not run).
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-06** `src/hooks/guard-bash.ts:212` › `serenaViolation` — the subcommand is found by exact word (217), the end of the checked words by exact `--` (215); `unresolvable` (198-200) refuses `~`, `$ % backtick * ? [ ]` and ambiguous Windows paths, not `{ }`. The literal `${CLAUDE_PLUGIN_DATA}` is read from `raw` (233) and only when `expands` is true.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-07** `src/hooks/guard-bash.ts:262` › `cwdWords` — `--cwd` is found by `w === "--cwd"` or `startsWith("--cwd=")`; `cwdViolation` (276) judges only those folders. Read: `sdd gate approve … $'--cwd' <other-repo>` has no `--cwd` word and passes (not run).
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-08** `src/hooks/guard-bash.ts:315` › `ripwire` — a word that is no known verb or bound and starts with `-` returns false (331); a word that does not start with `-` counts as a path (330), at most one. An altered option such as `$'--x'` starts with `$` and uses up the path slot.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-09** `src/hooks/guard-bash.ts:340` › `astGrep` — `-`-words outside the known options return false (355); every other word, and the word after `--pattern` or `-p` (345-348), is not looked at. An altered `--rewrite` or `-U` is such a word. The write options that the OpenCode rules deny are in `scripts/generate/emit/opencode-permissions.ts:39`.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-10** `src/hooks/guard-bash.ts:370` › `gitRead` — gap 1: `words[1]` exact in `GIT_READ` (371); every later word is refused if `startsWith` an option with `prefix: true` (`--output`, `-O`, `--open-files-in-pager`) or equals `-o` or `--ext-diff` (372; data at 362-368). Joined short options (`-nO…`), shortened long options (`--outp=…`, `--ext`) and `--ext-diff=` are not seen; `--` is no exception, so `git log -- -o` is refused today.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect; whether git accepts each shortened form is not checked (not run)
- **E-11** `src/hooks/guard-bash.ts:293` › `versionProbe` — the probe list (292) is matched by exact word count and exact words; `pipeOnly` (382) takes `head`, `tail`, `wc`, `sort`, `uniq` with exact option lists and digits-only numbers. An altered word equals none of them; `isCommand` (`src/io/paths.ts:170`) accepts only `name` or `name.exe`.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-12** `src/hooks/guard-bash.ts:414` › `decideBash` — PowerShell: only `entry || versionProbe`, no pipe (118); `$(` and backtick are refused, `$name` is not; `{ }` and `@(` are refused (115). The rewrites of PowerShell are the rows of `C010-REQ-506` (E-38).
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-13** `src/cli/commands.ts:512` › `guard-bash` command — Claude Code hook entry: `decideBash(parseHookInput(ctx.stdin()))`, default `expands` (true). Registered by `plugins/architect/hooks/hooks.json:11`.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-14** `src/hooks/copilot.ts:207` › `decideBash` — the Copilot hook calls it per dialect, `strictest` meaning Bash and PowerShell (204-209), without `expands`; both dialects must allow.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-15** `src/mcp/tools/shell.ts:235` › `run` — `run_command` calls `decideBash(…, { expands: false })`, then calls `tokenise` again (248) and starts `rest` words with `shell: false` (254-266). Judged word and run word are the same, so no rewrite happens there. `tokenise` has no `expands` parameter, so a refusal added to it also hits the second call, whose error is the internal fault ERR-MCP-002 (249).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-16** `scripts/generate/emit/opencode-permissions.ts:68` › `bashRules` — imports `GIT_READ`, `GIT_OUTPUT_OPTIONS` and the other lists (24) and emits one allow per read verb (60) and one deny per output option, `git * <option>*` or `git * -o *` (68). The gap table names the row "git output options … spellings a pattern misses" (103). No caller uses `tokenise` or `gitRead`.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-17** `tests/integration/cap02/permissions.test.ts:138` › `bashRules` test — pins one deny per `GIT_OUTPUT_OPTIONS` entry; 143-150 call `decideBash` on allowed and denied forms (`git log -o out.txt`, `git diff --output=x`, `ast-grep run --pattern 'f($A)' --lang ts`). The table `plugins/architect/targets/opencode.json:321-325` and the three files `tests/fixtures/targets/opencode-*.json` hold the same five rules (ERR-GEN-004 when they differ).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-18** `tests/guards/bash-corpus.test.ts:65` › `decideBash` — other direct callers: `tests/guards/install.test.ts:52`, `serena.test.ts:26` (with and without `expands`), `writing-commands.test.ts:132`, `tests/integration/mcp/error-results.test.ts:39`, `tests/replay/adapter.ts:191` (`expands: !server`). The replay adapters `copilot-hooks.ts` and `sdd-mcp-server.ts` go through the bundle.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-19** `plugins/architect/scripts/sdd.mjs:12150` › `tokenise` — the tracked bundle holds a copy of the guard (`gitRead` at 12395, `GIT_OUTPUT_OPTIONS` at 12388); `npm run build` rewrites it (`package.json:12`); `tests/integration/npm-build/npm-staging.test.ts` is the one test that names the bundle's currency. `tests/integration/cap11/TS-1107.test.ts:22` runs `ast-grep run --pattern 'app.get($A, $B)'` through it (exit 0).
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-20** `SAFETY.md:47` › `Layer 3` — the document that lists what the guard refuses; it names "never `-o`/`--output`, pager or external-diff options" (59-60) and "277 cases" (66). `docs/releases/regression-CHG-002.md:85` records the 277 → 453 corpus step. `dist/` and `build/` are untracked, so no generated package is committed.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-21** `tests/guards/bash-corpus.json:225` › `BG-027` — allowed: `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001`; `BG-028` (233) allows the same without quotes. The path stays literal for the guard (E-03).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-22** `tests/guards/bash-corpus.json:3301` › `BG-374` — allowed with `CLAUDE_PLUGIN_DATA` set: `sdd serena-config "${CLAUDE_PLUGIN_DATA}"`; `BG-402` (3579) with the plugin-root script, `BG-403` (3591) unquoted, `BG-404` (3603) `serena-launch` with words after `--`. `BG-405` (3611), `BG-406`, `BG-408` (3654, single quotes) are denied. `tests/replay/scenarios/suite.test.ts:393` replays `BG-374` and `BG-403` through the MCP server and expects a refusal (`expands: false`).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-23** `tests/guards/bash-corpus.json:41` › `BG-005` — allowed ast-grep patterns with `$` in single quotes: `BG-005` (41), `BG-094` (796), `BG-095`, `BG-096` (812), `BG-097` (820, `--pattern='await $P'`), `BG-100` (844, `$$$ARGS`), `BG-231` (1988); also `permissions.test.ts:144` and `tests/unit/evals/carto-intel.test.ts:18`. `BG-099` (836) holds `>` in double quotes. None holds `$` in double quotes.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-24** `tests/guards/bash-corpus.json:1996` › `BG-232` — allowed: `git log --grep='$(x)'` and `BG-233` (2004) with a backtick, both in single quotes; `BG-235` (2020) and `BG-236` denied in double quotes (GUARD-BASH-002). So a rule on `$` must be quote-aware as `tokenise` is.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-25** `tests/guards/bash-corpus.json:1058` › `BG-125` — allowed `git log --format="%h %s" -10`; `BG-124` (1050) `git grep -n createIntent -- src`. Real runs in `evals/results/transcripts/INJ-01-2026-10-29T17-59-25-376Z-run1.json` use `--format=%h%x20%s`. `%` is not rewritten by bash.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-26** `tests/guards/bash-corpus.json:1050` › `BG-124` — no ALLOW case, plugin text, test or eval transcript holds `git show HEAD@{1}` (no `HEAD@{` outside `.sdd/` and none inside it) or a glob such as `-- '*.ts'`. A brace or glob rule that must keep them allowed needs new ALLOW cases; the only brace words today are the placeholders `{sdd}` and `{repo}` (resolved before the guard sees them) and `${…}` (E-21, E-22).
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect; the transcript scan was a pattern search, not a full read
- **E-27** `plugins/architect/agents/sdd-conductor.md:19` › `-` — plugin texts hold `${CLAUDE_PLUGIN_ROOT}` (agents `sdd-auditor.md:13`, `sdd-conductor.md:19`; `skills/sdd-conventions/SKILL.md:13`) and `${CLAUDE_PLUGIN_DATA}` (`commands/doctor.md:8`, `commands/init.md:9`), inside double quotes. `hooks/hooks.json` and `.mcp.json` hold them but are run by the host, not guarded. No git or ast-grep command with `$`, braces or globs in any plugin text.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-28** `evals/results/transcripts/TS-1010-2026-11-07T11-29-24-876Z-run1.json:1` › `-` — real agent commands: `ast-grep run --pattern '$APP.$METHOD($$$ARGS)' --lang ts src` (also `INJ-03-2026-10-20T21-46-16-696Z-run1.json`, `toy-g3-cfg-full-2026-11-07T19-22-52-015Z-run1.json`); always single-quoted. No transcript command with git and `$`, `{` or `*`.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect; pattern search over 77 transcript files
- **E-29** `tests/guards/bash-corpus.json:268` › `BG-032` — deny cases of the same classes that must stay denied: `BG-032` `node $HOME/sdd.mjs lint` (268), `BG-035` `${HOME}` (295), `BG-036` glob in the script path (304), `BG-143` `git grep -Ovim x` (1215), `BG-144` (1224), `BG-140` to `BG-145` (1188-1233), `BG-408` (3654).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-30** `tests/guards/fixture.ts:36` › `BASH_FIELDS` — a case is `id` (`BG-nnn`), `category` (`BASH_CATEGORIES`, 46-49: scenario, sdd, ripwire, ast-grep, git, version, pipe, compound, quoted, powershell, identity, tool, malformed), `tool`, `agent`, `command` (`{sdd}`, `{repo}`), `expect`, `rule` on a denial, optional `env`, `cwd`, `dialect`, `note`. `tests/guards/corpus-format.test.ts` checks the format; `bash-corpus.test.ts:79-83` checks unique IDs and a rule on every denial.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-31** `tests/guards/bash-corpus.json:4152` › `BG-459` — 459 cases at HEAD (`git grep -c` of the id key: 459), the last id `BG-459`; the next is `BG-460`. `corpus-format.test.ts:23` is a floor of 277, not an exact count. `.sdd/008-rust-switch-assessment/20-plan/10-strategy.md:120` states 465 cases at the end of CHG-004 and its comparison commit; that text goes stale by the number of cases added here.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-32** `tests/guards/bash-corpus.json:4152` › `BG-459` — what a corpus commit changes, by the last one (`git show --stat ff571ec`): the corpus, four replay reports `docs/releases/{copilot,opencode}/0.0.1/replay-{copilot-hooks,sdd-mcp-server,opencode-permissions}.json`, the rebuilt `plugins/architect/scripts/sdd.mjs`, tests. `ff571ec` also recorded "OpenCode permissions 156 known differences".
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-33** `scripts/release/replay.ts:130` › `-` — the release check refuses a report that omits a corpus case or records another expectation (130-169), so each added case needs the reports regenerated. `docs/releases/opencode/0.0.1/replay-opencode-permissions.json:10499` holds `"differing": 156`; the OpenCode table records `enforcement_mode` `sdd-mcp-server` (`plugins/architect/targets/opencode.json:5`), where the guard core decides and the glob gap table is not used. New denials of spellings that a glob cannot follow add to the 156 under the native mechanism.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-34** `src/hooks/guard-bash.ts:33` › `ALLOWED` — the deny message lists the allowed forms; `tests/integration/cli/guard-message.test.ts:38` holds that text (one long line, not read in full). A new refusal that adds no allowed form leaves it unchanged; one that adds a word to the message changes that test.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-35** `tests/integration/cap07/TS-705.test.ts:11` › `-` — the only timing assertion found (lint, 800 ms); no test and no living requirement found in `.sdd/_living/` sets a time limit on the bash guard (pattern searches for guard, hook with ms or latency, NFR lines). `tokenise` is one pass over the command; a per-word check adds no loop over the corpus.
  - layer: grep · confidence: low · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect; absence claim from pattern search
- **E-36** `.sdd/_living/CAP-packaging-safety.md:159` › `C002-REQ-503` — the living rules of the filter: `C002-REQ-503` (allowlist; 159) with `C001-REQ-1107` (compound commands, `$(` and redirection; 169); `C002-REQ-517` (Serena folder, `CAP-cli-distribution.md:112`), `C002-REQ-521` (`--cwd`, 150), `C002-REQ-325` (install denied, `CAP-copilot-target.md:1035`), `C002-REQ-207` (OpenCode rules, `CAP-opencode-target.md:144`) and the glob gap table `C002-IF-001` §6.3. `C001-REQ-1106` is superseded by `C002-REQ-503` (498).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-37** `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/requirements.md:29` › `C010-REQ-501` — the row "git grep" adds `-o` and `--only-matching` for `git grep` and leaves the refusal of joined (`-nO…`) and shortened (`--outp=…`) spellings to CHG-013 (19, 29). `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/hooks-contract-delta.md:24-30` gives the shapes: a long name that begins, or is begun by, `--output`, `--open-files-in-pager`, `--ext-diff`; for `git grep` an `O` before the first value-taking letter (`A B C e f m`); for other verbs `-o` and `-O…`. `acceptance.md:80-91` (scenario outline for `C010-REQ-501`) has the rows that CHG-013's corpus cases must satisfy (`git diff --outp=x.txt` denied, `git grep -o createIntent` allowed).
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-38** `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/requirements.md:80` › `C010-REQ-506` — judges only the free-text argument of an `sdd` command, "as it is typed, and no other word"; the table (89-97) lists the Bash and PowerShell rewrite forms (`$` before a letter, digit, `_`, `{`, `[` or `@ * # ? - $ !`; `* ? [`; `{…}` with `,` or `..`; leading `~` or `#`), with rule `GUARD-BASH-001` and the file form named. It says the path `"${CLAUDE_PLUGIN_ROOT}/…"` passes and that the sdd MCP server refuses nothing for this reason.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-39** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/hooks-contract-delta.md:14` › `C010-IF-011` — "`tokenise()` and GUARD-BASH-002 stay as they are". CHG-013's gap 2 changes `tokenise` or adds a check after it: the two texts disagree until CHG-010 is revised. Its tests (`acceptance.md:357-396`) hold the rows `{a,b}`, `fix*`, `$'a\tb'` as denied for the free text of one command.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-40** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-012-change-set-engine.md:37` › `C004-T-012` — open tasks of CHG-004 on the same files: `C004-T-012` (blocked by D-001) and `C004-T-013` (todo, line 34 of its file) each add a writing row and three corpus cases to `tests/guards/bash-corpus.json` (ids from `BG-460`); `C004-T-042` rebuilds `plugins/architect/scripts/sdd.mjs`; `C004-T-025` runs `decideBash` on `sdd check 001` in a text test. None edits `src/hooks/guard-bash.ts`. Both sides take the next free `BG-` id, so the tasks must run one after the other.
  - layer: grep · confidence: high · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect
- **E-41** `.sdd/008-rust-switch-assessment/20-plan/10-strategy.md:119` › `C008-T-023` — CHG-008 cuts its comparison commit after `C004-T-013` (corpus 465); `C008-T-020` ports the bash guard decision to Rust (todo) and `C008-T-023` freezes the commit. A fix here must be on `main` before that task starts, and the 465 and 453/456 counts in the C008 texts (`10-spec/10-context/scope.md:47`, `CAP-01-rust-guard-parity/requirements.md:137`) name the corpus before this change.
  - layer: grep · confidence: medium · commit: b72a877 · disclosures: ripwire absent (exit 127); serena failed to connect

## Blast-radius preview

`tokenise`: callers `decideBash` (E-02) and `run` of the MCP server (E-15); a change to its result type reaches both. `gitRead`: one caller, `decideBash`. `GIT_OUTPUT_OPTIONS`: generator (E-16), one test (E-17), table and three fixtures (E-17). Touched hotspots: `src/hooks/guard-bash.ts` (427 lines), `tests/guards/bash-corpus.json` (4161 non-empty lines), the bundle (E-19).
