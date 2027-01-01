---
id: "C024-PLAN-IMPACT-BLASTRADIUS"
artifact: plan/impact
change: "CHG-024"
phase: 20-plan
status: draft
---
# CHG-024 — Blast radius

Commit `a0a19336`; `src/`, `plugins/`, `tests/` and `scripts/` are clean in the working tree, so the lines are those of today. ripwire is not
installed. Callers come from Serena and grep; reach is inferred from them. Evidence E-41 to E-56. Tests: `regression-set.md`.

Since the survey (`3a8ce8ad`), CHG-021 moved lines in `src/cli/commands.ts` and `src/gate/gate.ts`. The seven texts and the four lite
templates are unchanged.

## 1. Callers and their judgement

"Without" leaves the untouched templates out; "full" judges every file.

| Symbol, today | Direct callers | Judgement | Reach | Evidence |
|---|---|---|---|---|
| `lintWorkspace()` `src/lint/engine.ts:106-235` | `lint` (`commands.ts:126`), `runCheck` (`check.ts:53`), post-write hook (`post-write.ts:27`), MCP `quickLint` (`mcp/tools/files.ts:58`) | without | `lint`, `check`, post-write hook, MCP write tools | E-41 |
| the same | `lintPhase` (`gate.ts:52`), used by `gateSummary` (`:132`) and `approvalBlockers` (`:233`) | full | `gate show`, `gate approve` | E-41 |
| `specCoverage()` `src/trace/matrix.ts:50-63` | `renderSpecMatrix` (`matrix.ts:78`), `trace` (`write.ts:40`) | without | `trace`, `trace --active` (subagent-stop hook), `check` | E-42 |
| the same | `coverageFor` (`gate.ts:57`), used at `gate.ts:131` | full | `gate show` | E-42 |
| `taskStates()` `src/workspace/status.ts:64-79` | `changeEntry` (`status.ts:92`) only | without; one count for all | `rebuildRegistry`: `lint` drift rule, `status`, both hooks, every `writeStatus` caller | E-43 |
| `lookupChange()` `src/cli/commands.ts:310` | `changeOfId` (`:290`), `resolveChange` (`:528`) | none (refusal, not lint) | every command that names a change, but see section 2 | E-44 |
| `checkExit()` `src/cli/check.ts:63` | `checkCmd` (`commands.ts:454`) | none (exit code) | `check` | E-45 |
| `findCommand()` `src/cli/run.ts:34` | `runCli` (`run.ts:88`) | none | every command | E-46 |
| `changeLine()` `src/hooks/session-start.ts:15` | `sessionBrief` (`:29`, `:31`), `status --brief` (`commands.ts:553`) | none; the at-rest form only for `status <NNN> --brief` | session brief, `status` | E-47 |

- `planCoverage()` runs only for a started plan, so an untouched `plan.md` does not reach plan coverage. The filter belongs in the coverage
  count only: `ids()` also feeds the ID tables (E-42).
- The registry is compared with a rebuilt one (`engine.ts:205`). A registry written by an older CLI counts the placeholder task, so
  `LINT-REG-001` can report drift until `status --write` runs (inference, E-43).

## 2. Where a check of a change at rest can be bypassed

- `resolveChange()` calls `lookupChange()` only when a number is given. The working-folder path and the only-change path return without it, so
  `task set <short ID>` and `id next` without `--change` would miss a check placed only there (E-44).
- `defect add` never calls `lookupChange()` when a folder exists for its ID; it reads `status` itself and refuses only `archived` (E-48).
- `change profile` returns 0 for "already that profile" before anything else, so a refusal must come before that return (E-49).
- `checkOptions()` gets the options only; `status <NNN> --write` needs the positional too, before the workspace lookup (E-46).

## 3. Generated files and rebuild order

1. Edit `src/` and the seven texts.
2. `npm run build` rebuilds `plugins/architect/scripts/sdd.mjs`, the one committed generated file of this change; many tests run the bundle.
   `npm test` builds first (E-50).
3. Target packages are not committed; tests and the check generate them from `plugins/architect/`. `THIRD_PARTY_NOTICES.md` changes only
   with the bundled packages (E-50).

No command reference is generated. `SDD-CLI.md` is tracked and written by hand: its table lists `status`, `lint`, `trace` and `defect` forms
and has no `check` row. The specification does not name it (E-51).

## 4. The seven texts and the calls outside them

- Call lines today: `commands/lint.md:10`, `agents/sdd-auditor.md:15`, `gate-protocol/SKILL.md:20` and `:124`, `phase-ideation/SKILL.md:144`
  and `:149`, `phase-spec/SKILL.md:81` and `:128`, `phase-plan/SKILL.md:64-65`, `sdd-conventions/SKILL.md:15`. Neither the host tables nor
  the wiring variants replace an edited line (E-52).
- Outside the list: `critique-rubrics/SKILL.md:10` instructs `sdd lint <NNN> --phase <phase>` as a run. The conductor and specialist agent
  files name the calls too; the specification leaves agent files to the `sdd-conventions` sentence (E-53).
- Scripts that call `trace` or `lint` and must stay without `--report`: `hooks.json:27` (`trace --active`), `opencode-quicklint.ts:46-48`
  (accepts exit 0 and 1), `scripts/check/encoding.mjs:67` (E-54).

## 5. Evals and recorded transcripts

- No eval or replay expectation depends on the old wording or on an exit code that changes without `--report`. The counted auditor case
  `TS-715` (also run as `C004-TS-222`) matches `check` followed by `004`, so `sdd check 004 --report` still matches; `tests/replay` holds no
  `lint`, `trace` or `check` expectation (E-55).
- The constitution asks for no eval case: `DOD-G-01` applies the eval floor to scenarios verified at level `eval`, and the specification has
  none. No repository rule asking for evals on a changed text was found (E-56).
- One side effect: `C001-ADR-003` reuses earlier eval results for a release only if agent files and preloaded skills are unchanged.
  `sdd-conventions` is preloaded by all ten agents (E-56).
- Recorded cost, if the planner wants an auditor run anyway: 0.0026 to 0.0037 USD per session of `C004-TS-222` and 0.0033 USD for one of
  `TS-715` (subscription, notional), cap 0.50 USD (E-56).

## Evidence

- **E-41** `src/lint/engine.ts:214-235` › `lintWorkspace()` — rules loop and summary, where a filter acts; callers `commands.ts:126`, `check.ts:53`, `post-write.ts:27`, `files.ts:58`, `gate.ts:52`.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-42** `src/trace/matrix.ts:50-63` › `specCoverage()` — callers `matrix.ts:78`, `write.ts:40`, `gate.ts:57`; `ids()` (:29-33) serves the tables at :88-101 too; `write.ts:35-36` computes plan coverage only for a started plan.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-43** `src/workspace/status.ts:92` › `changeEntry()` — only caller of `taskStates()`; `rebuildRegistry` callers `engine.ts:205`, `commands.ts:550`, `hook-cmds.ts:34`, `session-start.ts:27`, `status.ts:208`.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent; the other callers by grep
- **E-44** `src/cli/commands.ts:524-534` › `resolveChange()` — `lookupChange` only at :528; returns at :531 and :532 skip it. Callers at :168, :243, :338, :364, :372, :380, :395, :425, :450, :468, :480, :496, :511, :568, :583, :601, :712, :762.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-45** `src/cli/check.ts:63` › `checkExit()` — one caller, `commands.ts:454`; `traceCmd` (`commands.ts:418`) and `lint` (`commands.ts:121`) set their own exit codes.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-46** `src/cli/run.ts:34-46` › `findCommand()` — one caller at :88; `checkOptions()` is `commands.ts:835`, called at `run.ts:149`, before the workspace lookup at :153.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-47** `src/hooks/session-start.ts:15-19` › `changeLine()` — used at :29, :31 and `commands.ts:553`; `sessionBrief` leaves out archived and stopped (:27), `status --brief` only archived.
  - layer: serena · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-48** `src/cli/commands.ts:353-355` › `defectAdd()` — `changeOfId` takes the first folder of the ID's number; `ERR-CLI-008` for none, `archived` or unknown ID.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-49** `src/cli/commands.ts:571-574` › `changeProfile()` — returns 0 when the profile already matches.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-50** `package.json:1` › `-` — `test` runs `build.mjs` then `test.mjs`; tracked generated files below `plugins/architect/scripts` are `sdd.mjs` only.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-51** `SDD-CLI.md:35-45` › `-` — hand-written usage rows; linked from `README.md:44`.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-52** `plugins/architect/targets/copilot.json:232-239` › `-` — anchored lines of the edited skills and agent lie elsewhere (auditor line 13, conventions lines 13 and 16-18, the gate-protocol wiring section).
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
- **E-53** `plugins/architect/skills/critique-rubrics/SKILL.md:10` › `-` — instructed `lint` run; also `agents/sdd-conductor.md:44` names `sdd check <NNN>`.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-54** `plugins/architect/hooks/hooks.json:27` › `-` — `trace --quiet --write --active`.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent
- **E-55** `evals/cap07/TS-715.eval.mjs:21` › `-` — the check pattern has no end anchor; the replaced commands are matched apart.
  - layer: grep · confidence: high · commit: a0a19336 · disclosures: ripwire absent; nothing was run
- **E-56** `docs/chg004-evidence.md:944-946` › `-` — three counted auditor runs; also :467 and :470. Rules: `.sdd/_constitution/constitution.md:57`, `ADR-003-eval-tiers.md:115-122` of the archived CHG-001, caps in `evals/README.md:20-21`.
  - layer: grep · confidence: medium · commit: a0a19336 · disclosures: ripwire absent
