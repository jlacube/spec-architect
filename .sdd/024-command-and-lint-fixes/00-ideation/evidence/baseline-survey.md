---
id: "C024-EVD-BASELINE"
artifact: ideation/evidence
change: "CHG-024"
phase: 00-ideation
status: draft
---
# CHG-024 — Baseline survey

Code at commit `3a8ce8ad`. The installed 0.2.0 CLI bundle, used for the `lint` and `trace` runs below, is byte-equal to
`plugins/architect/scripts/sdd.mjs` of the working tree. "Observed" means a command was run. "Derived" means read from code, not run.
Layers: ripwire is absent (exit 127); Serena answered the reference questions; grep and Read gave the rest. No test or build was run.

## 0. Summary

| Item | Still open | Files a fix touches | Tests and living requirements affected | Size | Overlap |
|---|---|---|---|---|---|
| 1. Unfilled template of a lite phase that has not started | Yes for `10-spec` (observed). Plan template: no fault today (derived) | Way A (lint does not judge): `src/lint/engine.ts`, `src/trace/`. Way B (create at phase start): `src/workspace/change.ts`, `templates.ts`, skills and agent texts of three hosts | A: `C001-REQ-118`, `C005-REQ-126`, `C001-REQ-704`; `TS-124` and `C005-TS-175` limit the form. B: `C001-REQ-117`, `C005-REQ-106`, many tests | A small to medium; B large | None in CHG-008, CHG-010, CHG-021 |
| 2. Spec correction while the plan is a draft | Yes in code. Already in the approved plan of CHG-010 | None here (CHG-010: `src/lint/engine.ts`, `src/cli/check.ts`) | `C001-REQ-807`, modified by `C010-REQ-205` | None here | `C010-REQ-205`, `C010-T-011` |
| 3. Writing commands on a stopped change | Yes | `src/cli/commands.ts` (one status check), `src/cli/writing-commands.ts` if the check follows that list | `C001-REQ-901`, `C001-REQ-907`, `C001-REQ-910`, `C001-REQ-923`, `C004-REQ-401`, `C004-REQ-210`; `ERR-CLI-014` row | Small | CHG-021 (revise, stop); `C010-IF-001` contradicts a refusal of defect commands |
| 4a. `sdd status` for one change | Yes | `src/cli/commands.ts` | `C001-IF-01` row `status`; status tests | Small | None |
| 4b. Short phase names | Yes | `src/cli/commands.ts`, `src/cli/run.ts` | `C021-REQ-301` forbids them | Small code, spec conflict | `C021-REQ-301`, `C021-T-001` |
| 4c. Help after a command group; `--change` in `sdd defect add` | Yes, both | `src/cli/run.ts`, `src/cli/commands.ts` | `tests/integration/cli/frontend.test.ts`; `C001-REQ-908` | Small | `C010-REQ-304`, `C010-T-006` (same command row) |
| 4d. Report mode of `lint` and `trace` | Yes; no command does it | `src/cli/commands.ts`; skill and agent texts that use it | `C001-REQ-704` (unconditional, so it is modified) | Small | None |
| 4e. `--count` in `sdd id next` | **No**, shipped in 0.2.0 | None | `C004-REQ-401` | None | None |

**Fit with the lite limits (derived).** Items 1, 3, 4a to 4d are open. They can be grouped into 3 stories with about 8 to 11
requirements. Way A of item 1 touches three folders (`src/cli`, `src/lint`, `src/trace`), and the living requirements lie in four
capabilities (quality, workspace, tracking-archive, gates). The lite template says a lite change covers exactly one capability.
The limit of 2 modules and the single capability are likely exceeded.

**Claims of the brief that the code corrects.** `--count` is already accepted (E-30). `C001-INV-06` is an invariant of the archived
CHG-001 domain model, not a living requirement (E-21). `/architect:revise` itself tells the conductor to translate the short names
(E-27). The template fault also affects `sdd trace`, `sdd check` and the task count of `sdd status` (E-05, E-06, E-07).

## 1. Languages, size, test layout, commands

- TypeScript. `src/`: 149 files, about 13 960 non-empty lines (Grep count). Largest touched: `src/cli/commands.ts` (765),
  `src/lint/engine.ts` (217), `src/gate/gate.ts` (271).
- Tests: `tests/unit/`, `tests/integration/` (`cap01` to `cap11`, `chg004` to `chg020`, `cli`, `gate`, `trace`, `mcp`), `tests/guards/`,
  `tests/lint-fixtures/`, `tests/replay/`.
- Commands (`package.json:12-15`): `npm run build`, `npm run typecheck`, `npm test`, `npm run check`. The CLI is shipped bundled in
  `plugins/architect/scripts/sdd.mjs`, so each fix rebuilds it.
- Another session has uncommitted edits in `scripts/test.mjs` and `tests/unit/check/test-runner.test.ts`; `src/` and `plugins/` are clean.

## 2. Item 1 — template of a phase that has not started

**Today.** `sdd change new --profile lite` writes six files, four of them in phases that have not started (E-01). Lint skips only the
plan-phase rules while `20-plan` is `not-started`; no rule or engine step looks at the status of `10-spec` (E-02, E-03).
`sdd lint 024` and `sdd lint 022` each give 13 errors and 1 warning, all in `10-spec/spec.md` (observed, E-04). CHG-022 is still in
that state, with `10-spec` set to `draft`.

| Command in the state after G1 | Result | Basis |
|---|---|---|
| `sdd lint 024` | exit 1, 13 errors | observed |
| `sdd lint 024 --phase 00-ideation` | exit 0 | observed |
| `sdd trace 024` | exit 1: `TR-01` 0/1, `TR-05` 0/1 | observed |
| `sdd check 024` | exit 1; writes `10-spec/80-traceability.md` from the template | derived (E-05) |
| `sdd gate approve 024 00-ideation` | not blocked: template findings lie outside the phase | derived (E-08) |
| `tests/integration/cli/frontend.test.ts:207` | fails while `00-ideation` stays the approved current phase | derived; seen with CHG-022 per the brief (E-09) |

**Who else reads the files.** Workspace graph, so template IDs count as definitions and as allocated numbers (E-10); `sdd status`
and the session brief count the placeholder task, so CHG-024 shows 0/1 tasks (E-07); `change profile` splits them if present (E-11);
`sdd archive` reads lite tasks and `spec.md`, only after G3 (E-11). Full-profile changes get none of these files, which is why
CHG-019 passes.

**Plan template between G2 and the plan start.** Rules that do not wait for the plan read `plan.md`. Its template refers to
`REQ-101`, `AC-101.1` and `TS-101`. While the spec defines these IDs there is no finding (observed only with the unfilled spec, E-04).
A spec that starts its numbers elsewhere would give `TR-12` there (derived, E-12). `handoff.md` showed no finding.

**Way A — lint does not judge a phase that has not started.**
- Skipping every file of such a phase makes two existing expectations false: `TS-124` writes a `spec.md` while `10-spec` is
  `not-started` and expects `TR-02` (E-13); `C005-TS-175` expects `TR-12` on a questions log in a `not-started` `10-spec` (E-14).
  Skipping only `spec.md`, `dod.md`, `plan.md`, `handoff.md` keeps the second, not the first.
- `sdd gate approve` checks lint, markers, critic and the predecessor, not the phase's own status. With the skip, approving a
  `not-started` lite `10-spec` would record an unfilled template, unless the approval ignores the skip (derived, E-15).
- Lint alone is not enough: `sdd trace` and `sdd check` compute spec coverage from the same template (E-05, E-06).
- A narrower form, "skip a scaffold file that is still equal to its rendered template", keeps both tests (derived; not tried).

**Way B — the files are created when the phase starts.**
- `C001-REQ-117` with `C001-IF-06` §3 and `TS-123` pin the six files at creation (E-16). `TS-125`, `C005-TS-114`, `C005-TS-117`,
  `C005-TS-118` and `C007-TS-141` read a scaffolded `plan.md` or `handoff.md` right after `change new` (E-17).
- No CLI command starts a phase; the conductor edits `change.md` by hand. The spec writer already takes its file from
  `sdd template show` (E-18). The hand-off's install line would then come from the planner (`C005-REQ-106`).
- It also removes the placeholder task, the template coverage gaps and the template IDs in one step.

## 3. Item 2 — spec correction while the plan is a draft

- Condition: the plan counts as started for any status but `not-started`, so also `in-revision` and `stale` (E-02).
- Rules that then report at files of `10-spec`: `TR-06` (requirement in no task), `TR-08` (scenario in no test case), and
  `LINT-OBS-001` (full profile, an NFR, while `78-observability.md` does not exist) (E-19).
- Why they block G2: the engine keeps a finding by its path, whatever phase its rule declares, and approval refuses on any error
  (E-03, E-15).
- What they protect: `C001-REQ-605`, `C001-REQ-609`, `C001-REQ-615` at G3, where the plan rules are kept by phase (E-03).
- CHG-010 (plan approved, not implemented) fixes exactly this: with `--phase`, and so at approval, a rule that declares a phase belongs
  to that phase (`C010-REQ-205`, `C010-IF-006` §1, `C010-T-011`); `sdd check` marks such lines ` — settled at G<n>` (E-20).
- Left after CHG-010 (derived): `sdd lint <NNN>` and `sdd check` still exit 1. So a change whose plan is `stale` and whose `10-spec`
  is re-approved as current phase can fail `frontend.test.ts:207` until the plan revision starts, the same class as item 1.

## 4. Item 3 — writing commands on stopped and archived changes

`C001-INV-06`: "A stopped or archived change accepts no phase start, gate or task update" (E-21). "Archived" below is the folder in
`.sdd/_archive/`; "in place" is status `archived` with the folder still in `.sdd/` (interrupted archive). Today column: derived from
code (E-22, E-23, E-24).

| Writing command | Stopped today | Archived today | In place today | CHG-021 changes | Open after CHG-021 |
|---|---|---|---|---|---|
| `gate approve` | `ERR-CLI-014` | `ERR-CLI-014` | `ERR-CLI-014` | nothing | none |
| `change revise`, `gate record --decision revise` | **writes** | `ERR-CLI-014` | **writes** | refuses stopped and both archived forms | none |
| `change stop`, `gate record --decision stop` | **writes** a second Stop row, new reason | `ERR-CLI-014` | **writes** | stopped: success, writes nothing; archived: refused | none |
| `task set` | **writes** | `ERR-CLI-014` (full ID) | **writes** | nothing | stopped, in place (breaks `C001-INV-06`) |
| `defect add` | **writes** | `ERR-CLI-008` | `ERR-CLI-008` | nothing | stopped |
| `defect close`, `defect reopen` | **writes** | `ERR-CLI-014` | **writes** | nothing | stopped, in place |
| `id next`, `id tombstone` | **writes** | `ERR-CLI-014` | **writes** | nothing | stopped, in place |
| `change profile` | **writes** | `ERR-CLI-014` | **writes** | nothing | stopped, in place |
| `check`, `trace --write`, `pack` | **writes** | `ERR-CLI-014` | **writes** | nothing | stopped, in place |
| `stale check` | **may mark stale** | `ERR-CLI-014` when named | skipped | nothing | stopped |
| `review-baseline` | `ERR-CLI-014` | `ERR-CLI-014` | **writes** | nothing | in place |
| `archive` | `ERR-CLI-014` | `ERR-CLI-014` | resumes (intended) | warning only | none |
| `usage` | appends | appends (intended) | appends | nothing | out of scope by `C004-IF-001` |

Not per change: `init`, `change new`, `status --write`. Skipped by design: `trace --active`, `hook subagent-stop` (stopped and
archived). Not implemented: `extract-features`.

- `C021-NG-05` leaves "the other writing commands" to a later change (E-25).
- CHG-010 states that its new `defect update` "follows `defect close`: it refuses an archived change and works on a stopped one";
  its `review register`, `item set` and `decision add` refuse stopped and archived (E-26). Refusing `defect close` on a stopped
  change contradicts that approved sentence.
- No existing test was found that expects success of `task set` or a defect command on a stopped change (grep for `stopped`; not run).

## 5. Item 4 — command gaps

| Gap | Today | Evidence |
|---|---|---|
| `sdd status <NNN>` | `status` takes no positional: `ERR-CLI-003` "unexpected argument" | E-28 |
| `sdd change revise <NNN> spec` | refused: `<phase>` must be one of the three folder names; same check for `gate show`, `gate approve`, `gate record`, `hash`, `estimate`, `review-baseline` | E-29 |
| `--phase` on `lint` | refused; `changes` and `pack` accept any text today (`C021-T-001` closes it) | E-29, E-31 |
| `sdd defect --help` (also `change`, `gate`, `id`, `task`) | "unknown command defect --help" | E-32 |
| `sdd defect add --change` | unknown option; the change comes from the full ID in `--ref` | E-33 |
| `sdd lint` and `sdd trace` exit 0 on findings | no option; `--quiet` and `--json` keep exit 1; `check` exits 1 and writes; `trace --active` exits 0 but prints no findings; `gate show` exits 0 and prints counts only | E-34 |
| `sdd id next --count <n>` | accepted, 1 to 100 | E-30 |

- Short names conflict with `C021-REQ-301` and `C021-IF-001` "Phase values": a phase is exactly one of the three names, "compared as
  given" (E-31). CHG-010 adds `item set <NNN> <phase>`, one more command for any alias (E-26).
- The conductor's skills mostly run `sdd check`, not `lint` or `trace` alone (E-35). A report mode on `lint` and `trace` only leaves
  `check` as a failed call.

## 6. Overlap and texts

- **CHG-008:** its plan changes no product code; no task commit touches `src/`, `plugins/`, `tests/guards/` (E-36).
- **CHG-010:** `C010-REQ-205` takes item 2. Same files as items 3 and 4: `src/cli/commands.ts` (tasks `C010-T-004`, `005`, `006`,
  `014`, `015`, `016`, `018`, `019`, `021`, `023`, `024`), `src/tracking/` (`C010-T-005`, `006`), `src/lint/engine.ts`
  (`C010-T-011`). `change revise` and `change stop` get new options (`C010-IF-001`); phase values are untouched.
- **CHG-021:** `checkOptions()`, `record()`, `changeRevise()`, `changeStop()`, `gateRecord()`, `archiveCmd()` in the same files (E-37).
- **Skills, agents, commands that name affected commands** (E-38): `commands/revise.md`, `commands/lint.md`, `commands/status.md`;
  skills `sdd-conventions`, `gate-protocol`, `phase-ideation`, `phase-spec`, `phase-plan`, `planning`; agents `sdd-auditor`,
  `sdd-critic`, `sdd-planner`; both `handoff.md` templates (`defect add`); `README.md` of the plugin.
- **Copilot and OpenCode:** one CLI, so the fixes apply alike. They differ in the wiring texts `targets/{copilot,opencode}/wiring/`
  (`cli-conventions`, `gate-protocol`, `file-inspection`); a change to lines 13 or 16 of `sdd-conventions` moves anchors in
  `targets/copilot.json`, `targets/opencode.json` and `tests/integration/cap01/wiring.test.ts` (E-39).
- **`docs/`:** hits are evidence, release and run records, which are history. User-facing procedures that name the commands:
  `docs/dogfood.md`, `docs/exercises/real-world-validation.md`, `docs/checklists/vscode-copilot.md` (grep; no line needs a change for
  an added option or alias).

## 7. Blast radius and hotspots

| Symbol | Direct callers (Serena) | Reach note |
|---|---|---|
| `createChange` | `changeNew` | way B of item 1 only |
| `gatherSpecFacts` | `lintWorkspace`, `buildTrace`, `spec-facts.test.ts` | lint, trace, gate, matrices |
| `lintWorkspace` | `lint`, `lintPhase` (gate), `runCheck`, `postWriteFeedback`, MCP `quickLint` | every lint path |
| `trace` | `traceCmd`, `runCheck`, `traceActiveChanges`, `trace/chg-001.test.ts` | hooks included |
| `resolveChange` | 17 command functions and `gateContext` in `commands.ts` | a check put here or in `lookupChange` reaches them, not `defect add` |
| `record` | `changeRevise`, `changeStop`, `gateRecord` | CHG-021 rewrites its head |
| `setTask` | `taskSet` | narrow |
| `checkPositional` | `execute` in `run.ts` | one place to translate an alias |

Hotspots (commit count, `git log`): `src/cli/commands.ts` 42, `src/gate/gate.ts` 12, `src/lint/engine.ts` 5.

## 8. Evidence

- **E-01** `src/workspace/change.ts:82` › `createChange` — a lite change gets every file of the scaffold list at creation; the list (`src/workspace/templates.ts:18-25`) holds ideation, questions log, `spec.md`, `dod.md`, `plan.md`, `handoff.md`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-02** `src/lint/spec-facts.ts:73-76` › `gatherSpecFacts` — only the plan phase has a started flag: status other than `not-started`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-03** `src/lint/engine.ts:214-224` › `lintWorkspace` — every rule runs; a finding is kept when its path is under the phase (`inScope`, lines 89-93), or when the rule declares that phase (cross-phase). No step reads a phase status.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-04** `.sdd/024-command-and-lint-fixes/10-spec/spec.md:16` › `-` — observed: `sdd lint 024` gives 13 errors, 1 warning, all in this file (`LINT-US-002`, `LINT-US-001`, `LINT-REQ-001`, `LINT-COV-002`, `TR-01`, `TR-05`, `TR-12`, `LINT-EARS-003`); `sdd lint 022` gives the same; nothing on `plan.md` or `handoff.md`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: CLI run, installed 0.2.0 bundle
- **E-05** `src/trace/write.ts:36-49` › `trace` — spec coverage is computed and `10-spec/80-traceability.md` written whenever the folder exists; only open items and plan outputs look at the status (lines 25-30).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-06** `src/cli/check.ts:63` › `checkExit` — `check` exits 1 on a lint error or a coverage gap.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-07** `src/workspace/status.ts:74-77` › `taskStates` — the task sections of a lite `plan.md` are counted whatever the plan status; `.sdd/registry.json` shows 1 task for CHG-024; `src/hooks/session-start.ts:18` prints the count.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-08** `src/gate/gate.ts:50-52` › `lintPhase` — approval lints only the phase being approved.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-09** `tests/integration/cli/frontend.test.ts:207-232` › `-` — lints every non-archived change whose current phase is `approved`, over the whole change, not the phase.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: not run
- **E-10** `src/workspace/ledger.ts:163-169` › `nextId` — numbers defined in the change's files raise the counter, the template's `101` included.
  - layer: grep · confidence: medium · commit: 3a8ce8ad · disclosures: effect on allocation derived
- **E-11** `src/workspace/upgrade.ts:29-31` › `readLite` — an absent lite file is skipped by the upgrade; `src/archive/plan.ts:100-108` reads lite tasks from `plan.md`, after G3.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-12** `plugins/architect/templates/lite/20-plan/plan.md:23-35` › `-` — the template refers to `REQ-101`, `AC-101.1`, `TS-101`; `src/lint/rules/tr-12.ts:10-14` does not wait for the plan.
  - layer: grep · confidence: low · commit: 3a8ce8ad · disclosures: the failing case is derived, not observed
- **E-13** `tests/integration/cap01/TS-124.test.ts:8-28` › `-` — writes `10-spec/spec.md` while `10-spec` is `not-started` and expects `TR-02`; living `C001-REQ-118`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: not run
- **E-14** `tests/integration/chg005/C005-TS-175.test.ts:10-17` › `-` — expects `TR-12` on a questions log in a `not-started` `10-spec`; living `C005-REQ-126` (`.sdd/_living/CAP-0-1-1-fixes.md:251`).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: not run
- **E-15** `src/gate/gate.ts:213-228` › `approvalBlockers` — refuses on change status, predecessor, lint errors, open markers, critic blockers; the status of the phase being approved is not checked.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: the approval of a template is derived, not run
- **E-16** `.sdd/_living/CAP-workspace.md:494` › `-` — `C001-REQ-117`: the CLI scaffolds exactly the lite file set; scenario `TS-123`; `tests/integration/cap01/TS-123.test.ts:14-26` compares list and interface.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-17** `tests/integration/cap01/TS-125.test.ts:60-88` › `-` — upgrades a new lite change and expects `handoff.md`; also `tests/integration/chg005/C005-TS-114.test.ts:14`, `tests/integration/chg007/C007-TS-141.test.ts:17-20`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: more tests edit scaffolded files; not counted one by one
- **E-18** `plugins/architect/agents/sdd-spec-writer.md:18-20` › `-` — the spec writer starts every file from `sdd template show`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-19** `src/lint/rules/tr-06.ts:14-20` › `tr06` — plan rule that reports at the requirement's spec file; same in `tr-08.ts:24-26` and `obs-001.ts:18-32` (its path is the NFR file while `78-observability.md` is missing).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: the history row is `C004-RISK-034`
- **E-20** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/gate-delta.md:16-22` › `-` — findings of a phase; `C010-REQ-205` at `10-spec/20-capabilities/CAP-02-gates/requirements.md:54`; task `20-plan/50-tasks/T-011-lint-by-phase-and-marker-dates.md` is `todo`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: CHG-010 implementation not started
- **E-21** `.sdd/_archive/001-architect-agent-suite/10-spec/40-domain/domain-model.md:81` › `-` — `C001-INV-06`; `.sdd/_living/` only cites it in a rationale (`CAP-tracking-archive.md:486`).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-22** `src/cli/commands.ts:292-301` › `lookupChange` — only an archived folder under `_archive/` is refused for writing commands (`usage` excepted); status `stopped` is not read here.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-23** `src/cli/writing-commands.ts:25-57` › `WRITING_COMMANDS` — the single list of writing subcommands, the base of the table in section 4.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-24** `src/gate/gate.ts:274-291` › `record` — no status check before revise or stop. Other checks: `src/gate/gate.ts:216`, `src/cli/commands.ts:495` (`review-baseline`, stopped only), `src/cli/commands.ts:337` (`defect add`, archived only), `src/cli/commands.ts:381` (`stale check` skips archived), `src/archive/plan.ts:238`, `src/cli/hook-cmds.ts:37`; `src/tracking/task.ts` and `src/tracking/defect.ts` read no status.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: table cells are derived, no command was run
- **E-25** `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/10-spec/10-context/problem-and-goals.md:48` › `-` — `C021-NG-05` (line 46: `C021-NG-03`, no lint change); gate events in `10-spec/50-interfaces/sdd-cli-delta.md:49-74`, decision `C021-DEC-002`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: CHG-021 gate events not implemented (`C021-T-002` is `todo`)
- **E-26** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/sdd-cli-delta.md:71-73` › `-` — stopped and archived changes; synopsis lines 21-37 of the same file (`item set <NNN> <phase>`, `defect add … --by`).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-27** `plugins/architect/commands/revise.md:3` › `-` — the slash command takes `ideation`, `spec`, `plan`, and line 8 maps them to the folder names before the CLI call.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: living specs pin lines 10 and 11 of this file
- **E-28** `src/cli/commands.ts:748` › `-` — row `status`: no positional; `src/cli/run.ts:146-147` refuses an extra one.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: not run
- **E-29** `src/cli/commands.ts:788-794` › `checkPositional` — a `<phase>` argument must be in `PHASES`; `--phase` is checked for `lint` only (lines 808-810).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: ripwire absent
- **E-30** `src/cli/commands.ts:746` › `-` — `id next` has `--count`; `src/workspace/ledger.ts:141-142` bounds it; living `C004-REQ-401`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-31** `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/10-spec/20-capabilities/CAP-03-workspace/requirements.md:17` › `-` — `C021-REQ-301`; rule text in `10-spec/50-interfaces/sdd-cli-delta.md:16-32`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: approved, not implemented
- **E-32** `src/cli/run.ts:34-46` › `findCommand` — for a group word the second word must be a verb, so `--help` there is an unknown command.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: not run
- **E-33** `src/cli/commands.ts:762` › `-` — row `defect add` has `--ref`, `--summary`, `--by` only; parsing is strict (`src/cli/run.ts:119`).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: not run
- **E-34** `src/cli/commands.ts:134` › `lint` — exit 1 on any error finding; `traceCmd` line 417; `gateShow` lines 171-176 returns 0; living `C001-REQ-704` (`.sdd/_living/CAP-quality.md:117`).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-35** `plugins/architect/skills/gate-protocol/SKILL.md:20` › `-` — the gate procedure runs `sdd check`; so do `phase-ideation` (line 149), `phase-spec` (line 81), `phase-plan` (line 64).
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-36** `.sdd/008-rust-switch-assessment/20-plan/10-strategy.md:135` › `-` — no CHG-008 task commit touches product code or guard tests.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-37** `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/20-plan/50-tasks/T-002-stop-and-revise.md:32-33` › `-` — targets `record()` and the three command functions; `T-001` targets `checkOptions()`, `T-005` `archiveCmd()` and `frontend.test.ts`.
  - layer: grep · confidence: high · commit: 3a8ce8ad · disclosures: none
- **E-38** `plugins/architect/commands/lint.md:10` › `-` — `/architect:lint` runs `sdd lint` then `sdd trace --write`; the other texts were found by grep for the command names.
  - layer: grep · confidence: medium · commit: 3a8ce8ad · disclosures: grep over `plugins/architect/`
- **E-39** `plugins/architect/targets/copilot.json:258-275` › `-` — anchors on `skills/sdd-conventions/SKILL.md`, same in `opencode.json`; `tests/integration/cap01/wiring.test.ts:202` pins line 13.
  - layer: grep · confidence: medium · commit: 3a8ce8ad · disclosures: the target generator was not run
- **E-40** `src/cli/commands.ts:292-301` › `resolveChange` — callers of `resolveChange`, `record`, `setTask`, `trace`, `lintWorkspace`, `gatherSpecFacts`, `createChange` and `checkPositional` as listed in section 7.
  - layer: serena · confidence: high · commit: 3a8ce8ad · disclosures: references only; dynamic dispatch through the command table is not a reference
