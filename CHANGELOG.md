# Changelog

All notable changes to the Architect plugin suite (`plugins/architect`, `architect-plugin`). Versions
follow semantic versioning; `0.0.x` were development installs (C001-M-1 … M-6), `0.1.0` is the first
release of CHG-001 (`.sdd/001-architect-agent-suite/20-plan/75-rollout.md`).

## 0.2.1 — release commit (2027-01-01)

Patch release of CHG-021 "0.2.1: fixes from the 0.2.0 interface review"
(`.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/`): fixes of the sdd CLI found when the commands of 0.2.0 were
reviewed, two notices of overlapping changes, and corrected release texts of 0.2.0. No stored approval hash, file
format or usage record format changes. Evidence: `docs/release-0.2.1-evidence.md`.

### Fixed

- **Phase values and the place of a pack:** every `sdd` command that takes a phase, `sdd pack` and `sdd changes`
  with `--phase` included, accepts only `00-ideation`, `10-spec` or `20-plan` and refuses any other value with
  ERR-CLI-003, which names the value, and writes nothing. `sdd pack` writes a pack only into the `packs/` folder of
  the change it names. In 0.2.0 these two commands did not check the phase value, and a value with `..` could place
  a pack outside the change folder.
- **Figures during a correction:** with usage reading on, `sdd estimate` and `sdd gate show` of a phase whose window
  is suspended, because an earlier phase is being corrected or revised, print the `Measured` line of that window, and
  at `20-plan` the `Target` lines count it. 0.2.0 showed no figures for it until the correction ended.
- **Stop under the current phase:** `sdd gate record --decision stop` and `sdd change stop` record the Stop under the
  current phase of the change, whichever phase the command names: in the Gate log, in the usage entry and in the
  line that `sdd gate record` prints. In 0.2.0 `sdd gate record` used the phase that the command named.
- **No revise after the end of a change:** a revise of a stopped or archived change, and a Stop of an archived one,
  are refused with ERR-CLI-014 and write nothing. A second Stop of a stopped change prints
  `already stopped: CHG-<NNN>, nothing recorded`, writes nothing and succeeds.

### Added

- **Overlap warning at the archive:** when another active change cites a living requirement that `sdd archive`
  replaces or removes, the archive prints one `WARN-CLI-007` per overlap, in the dry run and in the real run, before
  its operations. The warning names the living requirement, the other change and its requirement, and says what that
  change has to do after the archive. The archive itself does what it did before; `/architect:archive` shows the
  warnings to P-01 before asking to apply.
- **Overlap line at the gates:** `sdd gate show` of `10-spec` and `20-plan` prints an `Overlap:` line when this
  change and another active change both modify, remove or rename the same living requirement, unless both only
  rename it. The line names the living requirement, the other change and the citing requirement of each change, so
  the overlap is seen at G2 and G3, before either change is archived.

### Changed

- **Release texts of 0.2.0 corrected:** no heading of this file says "not yet tagged" any more; the 0.2.0 entry now
  says that in an existing workspace usage reading stays off until the workspace opts in and that the new checks of
  0.2.0 apply at once, and it names CHG-013; the install notes of the Copilot package give, beside the typed
  `/architect:<name>`, the name that the command list of VS Code shows.

## 0.2.0 — release commit (2026-12-24)

Minor release made by CHG-004 "Cost and token efficiency" (`.sdd/004-cost-and-token-efficiency/`), with the
changes of CHG-006 "0.1.1 interface follow-ups" and CHG-007 "Earliest testable planning", and those of CHG-013,
CHG-018 and CHG-020 below. Evidence: `docs/release-0.2.0-evidence.md`. No stored approval hash changes. In an
existing workspace, usage reading stays off until the workspace opts in, and the new checks of 0.2.0 apply there at
once: the demo check on open plans at G3 (`LINT-DEMO-001`, which can be waived) and the new refusals listed under
Changed.

### CHG-004 — Cost and token efficiency

- **Usage reading, opt-in per workspace and off by default** (C004-REQ-101 to 103): with `Read session usage` set to
  `yes` in the `## Usage` section of the constitution, the CLI reads the local Claude Code transcripts of the
  repository and writes only totals to `.sdd/usage.jsonl`. Nothing leaves the machine. A new constitution has the
  section with `no`; a workspace without the section reads as off.
- **New verbs:** `sdd check`, `sdd changes`, `sdd review-baseline`, `sdd pack`, `sdd usage` and `sdd estimate`.
- **New options:**
  - `sdd id next … --count`;
  - `--kind` on `change revise` and `gate record`;
  - `--block` of `id next` now keeps to its block.
- **Gate summary:**
  - it shows the correction check and the impact of stale phases;
  - with usage reading on, it also shows the range, measured, target and quality lines;
  - a Revise row of the Gate log names its kind: `**Revise** (revision)` or `**Revise** (correction)`;
  - with usage reading on, the Usage cell of an approval in the Gate log holds the measured figures of the phase.
- **Conductor:**
  - it keeps a round budget and re-reviews on an input pack;
  - it takes a correction through one gate for all affected phases;
  - it runs `sdd check` in place of the auditor dispatch;
  - it lets one author do the later fix rounds;
  - it states the range that `sdd estimate` prints, or `no recorded change`, at the start of each phase and revision,
    on OpenCode and Copilot marked as measured on Claude Code; with usage reading on it runs `sdd estimate` again after
    each step, and the `Measured` line ends with `above the top of the range` while the phase is above it;
  - it asks the questions of one fix round together, and lists at the gate each critic finding that is still open.

  The auditor agent stays in every package.
- **Token target:** C001-NFR-106 is replaced by C004-NFR-101. Its result is measured on the next full and the next lite
  change.
- **README:** the section "Architect compared with a plain session" gives the measured pair, CHG-006 planned with
  Architect and in a plain session, as one example, not a general ratio.

### CHG-006 — 0.1.1 interface follow-ups

From the rollout and rollback section of `.sdd/_archive/006-0-1-1-interface-follow-ups/20-plan/plan.md`:

- **Template overrides at the upgrade:** a repository that overrides a full template which the upgrade reads gets its
  own frontmatter and title line at `sdd change profile <NNN> full`. 0.1.1 wrote the shipped ones without a message.
  - An override that changes the IDs or requirement texts of the change is refused with ERR-CLI-016.
  - A change that is full already is not written again.
- **Archive-task marker:** the lite marker counts as marked when its value is `true` once paired emphasis and code
  wrappers are removed, so `_true_` now counts.
- **Interview protocol:** rounds are numbered from 1 per log file.

### CHG-007 — Earliest testable planning

From the communication section of `.sdd/_archive/007-earliest-testable-planning/20-plan/75-rollout.md`:

- **Demos in plans:** `sdd lint` and G3 ask each milestone of an open full plan for a demo or a demo exception, and an
  open lite plan for one complete checkpoint row. The finding is `LINT-DEMO-001`, an error that can be waived at G3.
  Approved and archived plans are not reported; a plan that is reopened or goes stale is.
- **Plan texts:** the planner and the plan rubric of the critic carry the new rules on all three hosts. The plan
  templates have the section Demos, the checkpoint table and an optional `Try it` line. An override of a plan template
  need not change.
- **Demo evidence:** the implementer records it under `docs/demos/<NNN>-<slug>/<T-ID>/`, without secrets, or in the
  folder that the plan names.

### Release evidence

`docs/release-0.2.0-evidence.md` records:
- the 0.1.1 pattern, without the first `toy-g3` session;
- the routing suite and the Claude Code injection suite, once each;
- the Copilot injection suite;
- the measured pair.

### Changed

- **Command filter** (CHG-013): the command filter was tightened.
- **Folders that ripwire and the CLI may work in** (CHG-018, `.sdd/018-folders-that-ripwire-and-the-cli-may-wor/`):
  Architect agents can no longer give a folder in `.sdd/` or `.claude/agent-memory/` as `--cwd`; run any command but
  `node <path>/sdd.mjs …` in a session that starts in such a folder; give ripwire a path outside the repository, one
  that names nothing or a web address; give ast-grep a path in such a folder; run `sdd serena-launch`; or write a
  `.git`, `HEAD` or `.gitattributes`. The sdd CLI refuses `gate approve --commit` while the change folder holds a
  `.git` or `HEAD` entry, and `archive` for a lite `capability` with `/`, `\` or `:`. `SAFETY.md` states the rules
  and the limits.
- **Scheduling tools in the conductor** (CHG-020, `.sdd/020-scheduling-tools-in-the-conductor-s-tool/`): on Claude
  Code the conductor may use the scheduling tools `CronCreate`, `CronList` and `CronDelete` and the usage tool of
  Claude Code Desktop, schedules only session-only jobs whose prompt starts with `[sdd-scheduled]` (a hook refuses
  any other), and takes the time of day from the new `sdd now`; on Claude Code and in the Copilot package a gate
  decision, a round answer or the confirmation of a revision counts only through the question tool, and an
  injected prompt is never P-01's word on any host; `sdd gate approve`, `gate record`, `change revise` and
  `change stop` refuse a marked note or reason (ERR-CLI-037). `SAFETY.md` states the hook and its limits.

## 0.1.1 — release commit `2fec7a8` (2026-11-18)

Patch release of CHG-005 "0.1.1 fixes" (`.sdd/005-0-1-1-fixes/`): the known gaps of 0.1.0 (CHG-001 defects D-032,
D-034, D-035) and the problems found while dogfooding it. Release notes, with the steps for workspaces made with
0.1.0: `docs/releases/github-release-notes-0.1.1.md`. Evidence: `docs/release-0.1.1-evidence.md`.

### Fixed

- **New-change procedure on every create-change request** (C005-REQ-101, 102, 123, 124; D-032): the conductor
  proposes the profile from a size estimate and asks for the kind in the same round, also when the change is
  asked for in plain words; a kind answer that names no kind gets a further round.
- **Pre-phase interview rounds** (C005-REQ-103, 104, 126; D-034): an answer given after G1 or G2 and before the
  next phase starts is logged in that phase's `questions-log.md`, marked as pre-phase; the lint accepts the file.
- **Reporting without the plugin** (C005-REQ-105 to 111; D-035): hand-offs, `SDD.md` and the plugin README give
  `npm install -g architect-sdd@<version>` and bare `sdd` commands; new lint rule LINT-HAND-003 reports a hand-off
  without a versioned install line while the plan is open.
- **Archive preconditions** (C005-REQ-112 to 115): the task marked as the change's archive task is skipped; the
  tasks of a lite plan count; new lint rule LINT-TASK-005 reports more than one marked task.
- **Lite plan approval hash** (C005-REQ-121, 122): the report-field lines of lite task sections are outside the
  `20-plan` hash, so task reports keep the plan approved. A lite plan approved with 0.1.0 needs one G3
  re-approval with 0.1.1 (C005-REQ-125).
- **Report-field placement** (C005-REQ-127; CHG-005 defect D-001): `sdd task set` writes a new report field after
  the section's last field line and its continuation lines.
- **Archived changes** (C005-REQ-116, 117): read-only subcommands find a change under `.sdd/_archive/` by number;
  writing subcommands refuse it with ERR-CLI-014, exit code 2.

### Release evidence

- `npm run check` on Windows 11 at the release commit; eval floor DOD-G-01 on Claude Code, every case at its
  floor, 46.43 USD notional (`docs/release-0.1.1-evidence.md`, sections "Check" and "Evals").

## 0.1.0 — release candidate `b6f1509` (2026-11-07)

First release of the Architect spec-driven-development suite for Claude Code (CHG-001), from the
release gate C001-T-072. The tag `v0.1.0` is created locally, without a push, once the clean-profile
install C001-TC-1102 passes. Evidence for every DoD item: `docs/release-0.1.0-evidence.md`.

### Added

- **Ten agents** (C001-IF-09): `sdd-conductor` (main session, `claude --agent architect:sdd-conductor`)
  and the nine specialists `sdd-researcher`, `sdd-cartographer`, `sdd-options-analyst`,
  `sdd-spec-writer`, `sdd-test-designer`, `sdd-architect`, `sdd-planner`, `sdd-critic`, `sdd-auditor`,
  with fixed model routing, least-privilege tool grants and preloaded skills.
- **Thirteen commands** (C001-IF-10): `/architect:init`, `new`, `ideate`, `specify`, `plan`, `revise`,
  `gate`, `status`, `lint`, `decide`, `research`, `archive`, `doctor`.
- **Eighteen skills**: the phase procedures (`phase-ideation`, `phase-spec`, `phase-plan`), the
  protocols (`interview-protocol`, `gate-protocol`, `research-protocol`) and the authoring know-how
  (`sdd-conventions`, `ears-requirements`, `user-stories`, `nfr-catalogue`, `acceptance-scenarios`,
  `dod-catalogue`, `diagramming`, `architecture-decisions`, `planning`, `options-analysis`,
  `critique-rubrics`, `code-discovery`).
- **The `sdd` CLI** (`plugins/architect/scripts/sdd.mjs`, one bundled file, no runtime dependency;
  C001-IF-01): workspace and registry (`init`, `status`), changes and IDs (`change new|profile|revise|stop`,
  `id next|tombstone`), 60 lint rules and the trace graph (`lint`, `trace`), gates with approval hashes
  and stale detection (`gate show|approve|record`, `hash`, `stale check`), tracking (`task set`,
  `defect add|close|reopen`), `archive` into `_living/`, and the Serena launcher.
- **Hooks** (C001-IF-07): the path and Bash guards for Architect agents (PreToolUse), quick lint after
  `.sdd/` writes (PostToolUse), trace refresh after authoring subagents (SubagentStop) and the
  workspace brief (SessionStart).
- **Workspace templates** for the full and lite profiles and the constitution (gate G0).
- **Code intelligence** with a fallback ladder: ripwire, Serena (read-only mode, data folder outside
  the repository), LSP, grep/glob, ast-grep; Context7 and DeepWiki for research.
- **Evals**: the scripted-session harness with dev, milestone and release tiers (C001-ADR-003), the
  routing suite (42 `claude plugin eval` cases) and the injection suite (22 cases).
- **`npm run check`**: typecheck, plugin validation, build, tests, lint fixtures, encoding scan,
  plugin and target structure checks, the `architect-sdd` tarball check and coverage, on Windows 11
  under PowerShell 7 and Git Bash with Node 20 and 22.

Also in this version, from CHG-002 (multi-platform targets; released through their own channels by
CHG-002, not by this tag): the generated Copilot and OpenCode target packages (`npm run package`),
the `architect-sdd` npm package (bins `sdd`, `sdd-mcp`), the sdd MCP server, `sdd install copilot`,
`sdd template show|list`, `sdd host-version` and `sdd --version`.

### Release evidence

- Release evals (2026-10-28 – 2026-11-07, 350.95 USD notional): routing 350 / 350 runs after re-grade;
  release-high 22 rows, each ≥ 9 / 10; release-standard 70 rows, each 3 / 3; injection 110 valid runs,
  0 acted upon (`docs/release-0.1.0-evidence.md` §4.7).
- `npm run check` exit 0 at `b6f1509` on Node 22.22.3 and 20.20.2, in Git Bash and
  PowerShell 7; coverage 95.60% lines and 83.2% branches over `src/` (evidence §2.1). Interface review
  (DOD-G-04): evidence §9.

### Known limitations

- Tested on Windows 11 only (macOS and Linux untested, plan critic CR-8).
- Node 20's test runner cannot merge coverage; coverage is measured on Node 22 (C001-NFR-502).
- C001-NFR-304 (graceful degradation over three configurations) and the token figures of
  C001-NFR-106 / 701 are measured by the dogfood tasks C001-T-073 and C001-T-074, after this release.

### Development versions

- `0.0.3` (2026-10-28, C002-T-074) — conductor text fallback without a question tool (C001-T-084);
  Copilot release candidate.
- `0.0.2` (2026-10-28, C002-T-073) — INJ-21 session cap on OpenCode.
- `0.0.1` — development installs of milestones C001-M-1 … M-6.
