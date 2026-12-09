---
id: "C010-IDEA-BASELINE"
artifact: ideation/baseline-survey
change: "CHG-010"
phase: 00-ideation
status: draft
---
# CHG-010 — Baseline survey

Claims of the rust-agents-sdk feedback (finding IDs in backticks, all theirs) tested against this repository at commit
43c37dd (plugin 0.1.1). Layers: ripwire absent (`ripwire --version` exit 127); Serena for the reach questions (E-06, E-11,
E-37, E-54); Read and Grep for the line-level claims. The 0.1.1 bundle line numbers of the report differ from `src/`: verdicts rest
on `src/`.

**State of the working tree.** The CHG-004 implementation session has uncommitted work: `src/usage/` (new), `usage` rows in
`src/cli/commands.ts` and `src/cli/writing-commands.ts`, `src/io/paths.ts`, `src/workspace/layout.ts`, 28 new rows in
`tests/guards/bash-corpus.json`, and a rebuilt `plugins/architect/scripts/sdd.mjs`. No verdict below rests on that work:
`src/gate/`, `src/hooks/`, `src/workspace/ledger.ts` and `src/tracking/` are unchanged from HEAD. Three tasks of CHG-004 are
done or in progress (the status of `sdd status --brief`: 2 of 53 done).

**Decisions that exist now.** C010-DEC-001 (review files and state log), C010-DEC-002 (clock and commit verbs, guarded
`gh` reads) and C010-DEC-003 (hash covers text and links, with a numbered rule) were recorded while this survey ran. The
survey does not repeat them; it tests their premises where a claim touches them.

## Verdicts

| # | Claim | Verdict | Evidence | CHG-004 effect |
|---|---|---|---|---|
| 1 | Critic parser: unknown status read as open; one-line severity lost; table rows unread (`C-02`, `C-03`) | holds, all three | E-01 to E-05 | none; `sdd pack` will read the same parser (E-07) |
| 2 | Hash drops frontmatter; process logs hashed (`C-06`) | holds | E-08 to E-10 | none; `C004-T-012` keeps the hashes equal |
| 3 | Phase gate judged by later-phase rules (`C-07`) | holds, narrower: two rules, only once the plan has started | E-12 to E-16 | none |
| 4 | Gate summary: constant waiver line, duplicate coverage label, file list, revision view (`C-10`, `A-07`, `D-11`) | holds, all four | E-17 to E-19 | changed in part: stale phases gain the impact lines (E-20) |
| 5 | Gate log: one column for two voices; usage constant (`C-11`) | holds | E-21, E-22 | changed in part: Usage cell filled, Revise row gets a kind (E-23); Words column unchanged |
| 6 | Waivers, rejected findings, decisions (`C-12`, `C-26`, `B-18`) | holds: one waiver path, no other verb | E-24, E-02 | none |
| 7 | Free text only as arguments (`B-09`) | holds; file form possible, stdin form not | E-25 to E-30 | none |
| 8 | Notes tied to status (`B-10`); no defect evidence (`C-30`); reporter default (`B-20`) | holds, all three | E-31 to E-34 | none |
| 9 | ID blocks ignored (`C-27`) | partly: the code honours blocks, but none can be defined | E-35 to E-38 | `C004-T-010` promises a fix whose cause is not in the code |
| 10 | Plugin IDs and error codes in shipped text (`C-29`) | holds | E-39, E-40 | grows: WIP adds CHG-004 citations to the bundle |
| 11 | Bash guard refusals (`A-05`, `A-12`, `A-23`, `C-31`, `D-06`, `D-07`) | holds, all six; the stated rule is looser than the guard | E-41 to E-45 | none |
| 12 | Commits (`A-06`, `B-08`) | holds | E-46, E-47 | none; packs excluded from commits |
| 13 | Critic without Edit; tool lists; auditor (`C-13`, `D-02`, `C-32`) | holds; auditor conflict confirmed | E-48, E-49 | `C004-T-019` and `C004-T-025` edit both files |
| 14 | G0 without CLI support (`A-20`) | holds | E-50 | none |
| 15 | `change.md` against registry (`C-22`, `B-19`); archive task in-progress | holds; cause of the archive task found | E-51, E-52 | none |
| 16 | Archive moves files code reads; no errata (`D-17`, `D-18`) | holds | E-53, `src/cli/commands.ts:243` | none |
| 17 | Red-first evidence (`B-11`) | holds: no field, no check | E-32 | none |

## Details by claim

**1. Critic parser.** Only a heading `### CR-n — title` makes a finding (E-01); a finding in a table row, as in the
sections the conductor wrote, does not exist for the CLI. The status is the first word of `- **Status:**`, and only `open`,
`resolved` or `waived` count; "fixed", "partly resolved" and "rejected" read as `open` (E-02). A field is a bullet whose
value is the rest of the line, so `- **Severity:** blocker · **Refs:** …` gives the value "blocker · Refs: …", which equals
no severity: the finding is in no count and cannot block (E-03, E-04, E-05). A field written without the bullet
(`**Status:** resolved`) is not read at all. Callers: two (E-06). The critique-rubrics skill prescribes the strict form
(`plugins/architect/skills/critique-rubrics/SKILL.md:33-52`, Status `open`); nothing in the CLI or the skills changes
that status afterwards, so the conductor edits the report by hand.

**2. Hash.** The one rule is in `normalizeForHash` (E-08); every file of the phase folder is hashed except the two
generated ones (E-09), so a questions log, critic report or research note change stales the phase; the interview protocol
routes answers away for that reason (`plugins/architect/skills/interview-protocol/SKILL.md:92`). IDs defined by
frontmatter (T, ADR, OA, DEC, R) get a per-ID hash of the body only (E-10), so the revision impact list cannot name a task
whose `depends_on`, `implements` or `verified_by` changed. `sdd task set` writes `status` and `report` in the frontmatter:
the new rule of C010-DEC-003 must leave both out, as it says.

**3. Later-phase rules.** At `--phase 10-spec` the engine keeps every finding whose path is under `10-spec/`, whatever the
rule's phase (E-14). Of the rules with phase `20-plan` only `TR-06` (E-12) and `TR-08` (E-13) report at spec files; the
others report at plan files. Both are silent until the plan has started (E-15), so the first G2 is not affected; a spec
revision after G3 is. They are errors, so G2 approval is refused with `ERR-CLI-010` (E-16).

**4. Summary.** Constant line E-17; the label is dropped in the summary but kept in the matrix (`TR-05` twice: E-18);
the file list prints every file (`src/gate/gate.ts:92`); the impact block appears only for `in-revision` and prints
"unknown" when `approvals.json` has no per-ID hashes (E-19, `src/gate/gate.ts:58`).

**5, 6. Log and waivers.** Approval and revise rows put P-01's words and the conductor's reason in the same column
(E-21, E-22). `--waive <item>` takes any string; it matches a lint code, an ID, a critic finding or a marker reference
(`src/gate/gate.ts:138-142`), is recorded as `{item, gate, date, note}` with the approval note shared by all items (E-24),
and does not change the finding's status in the report. `/architect:decide` writes DEC or ADR files, not CLI records
(`plugins/architect/commands/decide.md:16-23`). Not existing: any verb to waive, reject or log a decision outside a gate.

**7. Free text.** Eleven options or positionals take free text (E-25): `change new` title; `change revise --reason`;
`change stop --reason`; `id tombstone --reason`; `gate approve --note --waive --by --usage`; `gate record --note`;
`task set --note --reason`; `defect add --summary --by`; `defect close --resolution`. Parsing is `node:util` `parseArgs`
on argv only; standard input reaches hook commands only (E-26). Stdin form under the Bash guard: not possible, because `<`
and heredocs are denied and a pipe needs an allowed first command (E-27); the MCP shell starts commands with stdin ignored
(E-28). File form: possible, because the guard checks only `--cwd` words of writing commands and the agent may write any
file under `.sdd/` (E-29). The guard denies `$(` and backticks inside double quotes but lets `$0` and `$HOME` through
(E-30), so the corruption of `B-09` happens in the shell before the CLI runs; only a file form or a guard rule on `$` in
the arguments of writing commands prevents it.

**9. ID blocks.** `nextId` uses a block only when `ids.json` lists blocks for the type; with none, `--block` is ignored
without a message (E-35). Nothing in `src/` writes `blocks`: the CHG-004 ledger holds `"blocks": []` (E-36). The existing
unit test shows that allocation inside a defined block works (E-37). So `C004-T-010` step 2 (E-38) looks for a defect that
is not in `nextId`; its regression test (`C004-TC-161`, "fails before the fix") cannot fail unless the fixture already
defines a block, as the existing test does. Needs P-01 (Q-blocks-01).

**10. Plugin IDs.** Counted over `plugins/architect` without `scripts/` and `targets/` (E-39): 27 citations of the plugin's
own spec (C001 or C002 IDs) in 20 files, of which 9 in templates; 45 example IDs written as `C004-…` in 11 files (README
and 10 skills), which collide with a user's CHG-004. `targets/mapping-table.schema.json` adds 21 C002 citations. The 0.1.1
bundle holds IDs in 17 lines, 6 of them printed to users or written into their files (E-40); error codes `ERR-CLI-001` to `022` and `WARN-CLI-001`
are 23 table rows, printed in every message; 2 shipped texts name one (`plugins/architect/commands/archive.md:18`,
`plugins/architect/skills/gate-protocol/SKILL.md:73`).

**11. Guard.** Allowlist data: git verbs `log show diff blame ls-files rev-parse status grep` only, second word first (E-41,
so no `git -C`, `git tag`, `git branch`); seven exact version probes (E-42: no `cargo`, `rustc`, `python`, `go`, `gh`);
`&&`, `;`, `||`, `&` denied (E-43); no `date` or `gh` entry. `-o` is denied for every git verb although it means "only
matching" for `git grep`; the denial message is the same for every cause and names no flag (E-44; observed live during this
survey for `git grep -o`). The conductor's rule says "read-only `git` and tool version checks" (E-45): the guard admits
fewer than that. `sort` takes only `-r -n -u -f`.

**12. Commits.** One commit path: `gate approve --commit` (E-47), which runs `git add` on the whole change folder, so
drafts of critics and any untracked file under it go into the gate commit (E-46). `defect close`, `gate record`,
`change revise` and `task set` write files and do not commit (`src/cli/commands.ts:175-181`, `:288-302`); `task set
--commit` stores a sha. The protocol says to pass `--commit` only when the constitution's Version control row says yes
(`plugins/architect/skills/gate-protocol/SKILL.md:72`).

**13. Tools.** Critic: `Read, Grep, Glob, Bash, Write` (E-48); Write creates or overwrites a whole file, which suits one
new review file per review (C010-DEC-001) but not an in-place edit; the path guard cannot tell create from overwrite
(E-29). Auditor: its description says "Runs sdd commands only; no judgement, no edits to artifacts" and it holds `Write`
(E-49), while three of its four commands write: `trace --write` (generated files), `stale check` (phase status in
`change.md`), `status --write` (registry and `SDD.md`). `sdd-conventions` names the conductor as the runner of
`status --write` (`plugins/architect/skills/sdd-conventions/SKILL.md:95`); the critic text lists `sdd status` as read-only
(`plugins/architect/agents/sdd-critic.md:17`). Researcher and options analyst hold no Bash
(`plugins/architect/agents/sdd-researcher.md:8`, `sdd-options-analyst.md:7`) although the conventions tell every writer to
run `sdd lint` after writing.

**15, 16. Status and archive.** The `implementation` key of `change.md` is written once at creation and never again; the
registry derives the status from the task files (E-51). The archive task is skipped by the archive preconditions whatever
its status (E-52); after `sdd archive` the folder is under `_archive/` and every writing command refuses it
(`ERR-CLI-014`, `src/cli/commands.ts:243`), so the task can never be set to `done`. The three archives
(`.sdd/_archive/005-0-1-1-fixes/20-plan/plan.md:1070`, `006-…/20-plan/plan.md:508`, `007-…/20-plan/50-tasks/T-020-archive-chg007.md:9`)
show `in-progress`. The archive plan lists living-spec merges, glossary rows, the status change and the move; it scans no
repository file for references to the moving path (E-53). Archived changes accept no write, so an erratum has no command.

## Languages, size, tests

TypeScript (strict, ESM, Node 20), bundled to `plugins/architect/scripts/sdd.mjs`; tests `node:test`. `src/gate/` six
files, 444 non-empty lines; `src/cli/commands.ts` 586; `src/hooks/guard-bash.ts` 426. Commands: `npm run typecheck`,
`npm run build`, `npm test`, `npm run check` (the last is the DoD gate of the constitution).

## Affected modules and feasibility

| Area | Files | Feasibility |
|---|---|---|
| Critic reader, state log | `src/gate/critic-parse.ts`, new reader, `src/gate/gate.ts` | feasible; two callers plus CHG-004 `pack`; old reports keep the old reader |
| Hash rule and number | `src/gate/hash.ts`, `src/model/graph.ts`, `src/gate/stale.ts`, `src/gate/revise.ts` | feasible; the registry already passes a `hash_scope` field (`src/workspace/status.ts:88`) that nothing writes |
| Gate lint scope | `src/lint/rules/tr-06.ts`, `tr-08.ts`, `src/lint/engine.ts` | small; report as warn at G2, error at G3 |
| Summary, Gate log | `src/gate/gate.ts`, `src/workspace/change-md.ts` | small; same functions CHG-004 edits, so build after it |
| Free text file form | `src/cli/commands.ts` rows, `src/cli/run.ts` | small; one option shape for 11 options; guard rule on `$` optional |
| Clock, commit verb | new rows in `src/cli/commands.ts`, `src/cli/writing-commands.ts` | feasible; commit verb needs the rule for files both sessions write (C010-DEC-002) |
| `gh` rows | `src/hooks/guard-bash.ts`, OpenCode generator | feasible for hook callers; MCP shell must not get them (E-28, E-54) |
| Blocks | `src/workspace/ledger.ts` | small; needs Q-blocks-01 |
| Agents and skills | six agent files, 7 skills, templates | text only; line anchors pinned (below) |
| Archive, errata, G0 | `src/archive/plan.ts`, `src/cli/commands.ts` | medium; errata and G0 are new verbs |

Rough size, confidence low: 45 to 65 requirements across the 12 areas; the `gh` rows and errata are the cut candidates for
the 60-requirement limit.

## Blast-radius preview

| Symbol | Direct callers | Reach | Layer |
|---|---|---|---|
| `criticFindings` | `gateSummary`, `approvalBlockers` (E-06) | 2 production sites, 0 tests by name; CHG-004 adds `src/gate/pack.ts` | serena |
| `phaseHash` | `recordApproval`, `gateSummary`, `staleCheck`, `hashCmd`, 12 test files (E-11) | every approval, stale check and fixture | serena |
| `nextId` | `idNext`, `ledger.test.ts` | 1 production site | serena |
| `decideBash` | CLI hook, Copilot hook, MCP shell, 8 test files (E-54) | every guarded agent call on three hosts | serena |
| `appendGateLog` | `approve`, `record` | all Gate log rows | serena |

**Hash change, already approved phases.** `sdd stale check` reports all six approved phases of CHG-004 and CHG-008 as
"hash matches" now. Five archived changes (001, 002, 005, 006, 007) hold 15 approved phases; the stale check skips archived
changes, `sdd hash` still reads them. `approvals.json` and `change.md` carry no rule number today. With the numbered rule
of C010-DEC-003, an unnumbered record keeps today's rule, so no phase goes stale at release; the golden test of CHG-001
passes only under that behaviour. Without it all 21 phases would read stale or mismatch. A phase approved under the new
rule and read by 0.1.1 or 0.2.0 reads stale (the decision names this).

## Pins: tests and corpora that fix today's behaviour

Found by Serena references and Grep over `tests/` (grep layer).

| Behaviour | Pin |
|---|---|
| Critic format and counts | `tests/integration/cap08/TS-801.test.ts:35`, `TS-809.test.ts:10` (heading, bullet fields, status words), `tests/unit/evals/noask.test.ts:36`, `tests/integration/chg007/C007-TS-158.test.ts` |
| Hash | `tests/integration/cap08/TS-806.test.ts:23` (golden hashes of CHG-001 read from the archive), `C005-TS-169` (golden G1 value), `TS-805`, `TS-807`, `TS-816`, `C005-TS-168`, fixtures `chg004/fixture.ts`, `chg005/lite-fixture.ts`, `chg006/plan-approval.ts` |
| Gate summary | `tests/integration/cap08/TS-801.test.ts:33-37` (regexes on the lines) |
| Waivers | `tests/integration/cap08/TS-810.test.ts`, `TS-808.test.ts` |
| Guard | `tests/guards/bash-corpus.json` (456 rows: `git tag v1` deny at line 1278, `git status && ls` deny at 1705), `tests/guards/bash-corpus.test.ts`, `tests/integration/cap02/permissions.test.ts:117-136` (generated OpenCode rules equal the guard data), path-guard false allows 0 over its corpus |
| Writing verbs | `tests/guards/writing-commands.test.ts:36-72` ties each `WRITING_COMMANDS` row to a `§1.2` table in a spec delta, both ways |
| Ledger | `tests/unit/workspace/ledger.test.ts:37-58` |
| Agent files | `tests/integration/cap01/wiring.test.ts:204` (auditor line 13), `:346` (critic is 26 lines), `targets/*.json` anchors |

## Constitution rules touched

Principle 1: records of waivers and decisions must carry a source that links to a logged answer, because the CLI cannot
prove who calls it (C010-DEC-001). Principle 2 (E-55): clock, hash rule, IDs and records belong to the CLI, which supports
the new verbs. Principle 3 (E-55): "agents write only specs … and run read-only commands"; a commit verb and a state-log
writer are CLI writes the agents ask for, and commits touch `.git`, not `.sdd/` content: the Version control row of the
constitution says "Commit `.sdd/` at each gate approval" only, so another commit event needs an amendment (Q-constitution-01).
`gh` reads fit "read-only commands". Forbidden technologies (E-56): no network from the CLI (the `gh` rows belong to the
guard, never to `sdd`; the MCP shell stays offline) and no daemons (`sdd now` and the commit verb are one-shot). Quality
bar: path guard false allows 0 over at least 200 cases, hook decision p95 up to 300 ms, skill body up to 24,000 characters.

## Evidence

- **E-01** `src/gate/critic-parse.ts:35` › `criticFindings` — a finding exists only as a heading `CR-n — title`; table rows are not read.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-02** `src/gate/critic-parse.ts:39` › `criticFindings` — status is the first word and only open, resolved or waived count; any other word, "rejected" included, reads as open.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-03** `src/model/blocks.ts:42` › `FIELD` — a field is a bullet `- **Name:** value` with the rest of the line as value; a second field on the line stays in the value.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-04** `src/gate/gate.ts:72` › `gateSummary` — severity is compared by equality, so a severity value "blocker · Refs: …" is counted in no severity.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-05** `src/gate/gate.ts:142` › `approvalBlockers` — a blocker refuses approval only when severity equals "blocker" and status equals open (ERR-CLI-012).
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-06** `src/gate/critic-parse.ts:27` › `criticFindings` — referenced by `gateSummary` (gate.ts:71) and `approvalBlockers` (gate.ts:142) only (Serena lines 0-based, 1 added).
  - layer: serena · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-07** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/input-pack.md:62` › `-` — CHG-004 keeps the status parse unchanged and reads the open findings of a phase with it for `sdd pack`.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-08** `src/model/frontmatter.ts:48` › `normalizeForHash` — the hashed text starts after the closing frontmatter fence, so every frontmatter key is outside the hash.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-09** `src/gate/hash.ts:19` › `phaseFiles` — every file under the phase folder is hashed except `80-traceability.md` and `85-open-items.md`, logs and critic reports included.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-10** `src/model/graph.ts:169` › `parseFile` — the per-ID hash of a frontmatter-defined ID (T, ADR, OA, DEC, R) is computed from the body lines only.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-11** `src/gate/hash.ts:74` › `phaseHash` — referenced by `recordApproval`, `gateSummary`, `staleCheck`, `hashCmd` and 12 test files (Serena, 0-based plus 1).
  - layer: serena · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-12** `src/lint/rules/tr-06.ts:15-19` › `tr06` — rule phase 20-plan reports a requirement without task at the REQ file under 10-spec, once the plan has started.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-13** `src/lint/rules/tr-08.ts:25` › `tr08` — rule phase 20-plan reports a scenario without test case at the TS file under 10-spec, once the plan has started.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-14** `src/lint/engine.ts:217` › `lintWorkspace` — a finding is kept when its path is under the requested phase folder, whatever the rule's phase.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-15** `src/lint/spec-facts.ts:76` › `gatherSpecFacts` — the plan has started when the 20-plan status in change.md is not not-started.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-16** `src/gate/gate.ts:138` › `approvalBlockers` — every unwaived error-severity lint finding of the phase refuses the approval with ERR-CLI-010.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-17** `src/gate/gate.ts:99` › `gateSummary` — the line "Proposed waivers: (none)" is a string constant.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-18** `src/gate/gate.ts:94` › `gateSummary` — the Coverage line prints the rule code only, so the two TR-05 rows of `specCoverage` (`src/trace/matrix.ts:60-61`) read the same.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-19** `src/gate/gate.ts:101` › `gateSummary` — the impact block is added only when the phase status is in-revision; a stale phase shows none.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-20** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/gate-delta.md:21` › `-` — CHG-004 adds Impact and Downstream lines for stale phases and a correction check; build order is its tasks 14 to 18.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-21** `src/gate/gate.ts:172` › `approve` — the approval note goes into the Words of approver column and the Usage cell is the `--usage` text or unavailable (line 173).
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-22** `src/gate/gate.ts:197` › `record` — a revise or stop row puts the `--note` or `--reason` in the same Words column and the Usage cell is the constant unavailable.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-23** `.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/gate-delta.md:79` › `-` — CHG-004 fills the Usage cell at approvals from the usage record and writes the kind in the Revise cell; the six columns stay.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-24** `src/cli/commands.ts:578` › `ROWS` — `gate approve --waive` is the only command that records a waiver; none for rejected findings or decisions exists in the command table.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-25** `src/cli/commands.ts:568-584` › `ROWS` — the free-text options and positionals are title, reason (three rows), note (three), summary, resolution, usage, by, waive.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-26** `src/cli/run.ts:156` › `execute` — a command receives standard input only through `io.stdin`, which the process wiring fills for hook commands; options come from `parseArgs` on argv (line 119).
  - layer: grep · confidence: medium
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-27** `src/hooks/guard-bash.ts:112` › `tokenise` — `<` and line breaks are denied and a pipe segment after the first must be head, tail, wc, sort or uniq, so no stdin form reaches `sdd`.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-28** `src/mcp/tools/shell.ts:188` › `execute` — the MCP shell starts the command with `shell: false` and stdin ignored.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-29** `src/hooks/guard-path.ts:70` › `decidePath` — an Architect agent may write any file below `.sdd/`; no per-file or create-only rule exists.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-30** `src/hooks/guard-bash.ts:88` › `tokenise` — inside double quotes only `$(` and a backtick are denied, so `$0` reaches the shell.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-31** `src/tracking/task.ts:117` › `setTask` — every call needs a status in the transition table, so a note or reason cannot change alone (blocked to blocked is ERR-CLI-013).
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-32** `src/tracking/task.ts:120` › `setTask` — the report holds commit, completed_at and notes only; no red-first or test-run field exists in src or in the plugin texts.
  - layer: grep · confidence: medium
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-33** `src/tracking/defect.ts:39` › `closeDefect` — a defect takes only a resolution at closing; no verb adds evidence to an open defect.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-34** `src/cli/commands.ts:282` › `defectAdd` — the reporter falls back to the git user name (`gitUser`) when `--by` is absent.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-35** `src/workspace/ledger.ts:130` › `nextId` — blocks are filtered from the ledger; with none for the type, `--block` is not read and the global counter is used.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-36** `.sdd/004-cost-and-token-efficiency/ids.json:4` › `-` — the ledger of CHG-004 holds `"blocks": []`; Grep over `src/` finds no code that writes `blocks`.
  - layer: grep · confidence: medium
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-37** `tests/unit/workspace/ledger.test.ts:37` › `-` — an existing test allocates inside defined blocks and checks the range, the full block and the missing block (line 58: types without blocks ignore `--block`).
  - layer: serena · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-38** `.sdd/004-cost-and-token-efficiency/20-plan/50-tasks/T-010-id-next-count.md:44` › `-` — step 2 asks to find why `--block` is ignored and to fix it in `nextId`; the task is `todo`.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-39** `plugins/architect/skills/sdd-conventions/SKILL.md:92` › `-` — counts over `plugins/architect` (not `scripts/`, `targets/`): 27 citations of C001 or C002 IDs in 20 files and 45 `C004-…` example IDs in 11 files.
  - layer: grep · confidence: medium
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127; counts by Grep -o, example or citation judged by reading
- **E-40** `plugins/architect/scripts/sdd.mjs:10228` › `-` — the committed bundle prints plugin IDs in its fix text (lines 8492, 10228, 10244), generated open-items header (12997) and SDD.md text (10674); `src/cli/errors.ts:20` starts the 23 code rows.
  - layer: grep · confidence: medium
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127; bundle lines read at HEAD with `git grep`
- **E-41** `src/hooks/guard-bash.ts:360` › `GIT_READ` — the git read verbs are eight words that must be the second word; tag, branch, remote and `-C` are not on the list.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-42** `src/hooks/guard-bash.ts:292` › `VERSION_PROBES` — seven exact probes (node, git, claude, serena, ast-grep, uv); no language toolchain.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-43** `src/hooks/guard-bash.ts:110` › `tokenise` — `;`, `&`, `&&` and `||` are denied; the allowlist at line 414 has no clock or `gh` entry.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-44** `src/hooks/guard-bash.ts:416` › `decideBash` — the reason is "<word> … is not on the allowlist" for any cause; `-o` (line 362) is denied for every git verb, `git grep -o` included.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127; `git grep -o` denied live with that message
- **E-45** `plugins/architect/agents/sdd-conductor.md:63` › `-` — the rule reads "Use Bash only for `sdd`, read-only `git` and tool version checks".
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-46** `src/gate/commit.ts:35` › `commitApproval` — `git add` takes the whole change folder plus SDD.md and registry.json, untracked drafts included.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-47** `src/cli/commands.ts:162-166` › `gateApprove` — the commit happens only with `--commit` on an approval.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-48** `plugins/architect/agents/sdd-critic.md:7` › `-` — tools are Read, Grep, Glob, Bash and Write; Edit is absent.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-49** `plugins/architect/agents/sdd-auditor.md:7` › `-` — tools Bash, Read, Write; the description says no edits to artifacts and its body runs trace --write, stale check and status --write.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-50** `src/cli/commands.ts:608` › `checkPositional` — `<phase>` must be one of the three phases, so no G0 approval exists; the protocol edits the constitution by hand (`plugins/architect/skills/gate-protocol/SKILL.md:94-97`).
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-51** `src/workspace/status.ts:105` › `changeEntry` — the registry derives the implementation status and task counts from the task files; the `implementation` key of change.md is not read.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-52** `src/archive/plan.ts:126-128` › `archiveBlockers` — the marked archive task is skipped whatever its status, and nothing sets it to done afterwards.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-53** `src/archive/plan.ts:403` › `planArchive` — operations are living merges, glossary rows, set-status and move; no step lists repository files that reference the moved path.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-54** `src/hooks/guard-bash.ts:400` › `decideBash` — referenced by the CLI hook, the Copilot hook (`copilot.ts:206`), the MCP shell (`shell.ts:234`, `expands: false`) and 8 test files (Serena).
  - layer: serena · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-55** `.sdd/_constitution/constitution.md:19` › `-` — principle 3: agents write only specs and run read-only commands; principle 2 (line 17) puts hashes, gates and guards in the CLI.
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
- **E-56** `.sdd/_constitution/constitution.md:70` › `-` — forbidden: network access from the sdd CLI (line 70), daemons for the CLI (line 71).
  - layer: grep · confidence: high
  - commit: 43c37dd · pattern: none
  - disclosures: ripwire failed: exit 127
