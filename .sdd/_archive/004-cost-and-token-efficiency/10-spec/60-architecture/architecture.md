---
id: "C004-SPEC-ARCH"
artifact: spec/architecture
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Architecture

Delta architecture. Evidence E-nn: `../evidence/spec-evidence.md` (E-70 onwards, commit `dec4dfc`) and
`../../00-ideation/evidence/baseline-survey.md` (E-01 to E-69). Entries marked "architect check" were read by the architect
at `dec4dfc` for a component the cartographer did not record. Contracts: `../50-interfaces/` (C004-IF-001 to C004-IF-007).

## 1. Context and scope

CHG-004 adds three parts to the sdd CLI (the check command, the usage engine, the estimator), extends five (front-end, gate
engine, change-set engine, ID ledger, platform paths) and changes the texts that the conductor, the critic, the authors and
the auditor follow, the constitution template, the user documentation and two eval parts.

| Outside the boundary | Relation |
|---|---|
| P-01 spec owner | answers gates and questions; reads ranges, measured figures and gate lines; sets the constitution's Usage row by a G0 amendment, made when the one-time extraction runs (Q-optin-01, Q-stats-02; §5) |
| P-03 adopter | gets the template row set to `no`, the README sections and the release |
| Claude Code session transcripts | local JSONL files of P-01's sessions (C004-AS-04); read-only, only with usage reading on, never copied; read only for the period a command measures (C004-IF-003 §2); the only data source outside `.sdd/` that the CLI reads |
| git | read-only: commit baselines of `sdd changes` and `sdd pack`, gate commit times of baseline entries and of the windows of changes without entries; started through the executable lookup (C004-CON-10) |
| OpenCode, Copilot VS Code | run the same texts and the same CLI (generated packages, no mapping change); no transcript is read there, so their Usage cells stay `unavailable` (DEC-003) |
| Eval runner (`evals/harness/`) | runs the planted-defect pairs under the cap exception of C004-IF-007 |

Trust boundary: a transcript holds P-01's prompts, file contents and tool output. The usage engine reads it in memory only
after the setting reads `yes`, keeps counts and sums, and writes numbers, IDs, enum values and times (C004-CON-08,
C004-CON-09). The usage record keeps extracted statistics only: once a change's entries are recorded, no command reads its
transcripts again, and ranges, profile baselines, thresholds and pass lines are computed from the record and the
`change.md` files alone (C004-IF-003, intro). No network access, no daemon (C004-CON-02).

## 2. Component catalogue

### C004-COMP-001 — CLI front-end
- **Name:** `src/cli/commands.ts` (`COMMANDS`), `src/cli/run.ts`, `src/cli/writing-commands.ts`, `src/cli/errors.ts`
- **Status:** modified
- **Responsibility:** as before, plus: parse and route `check`, `changes`, `pack`, `review-baseline`, `usage`, `estimate`, the
  options `--count` and `--kind` (C004-IF-001); list the writing verbs in `WRITING_COMMANDS`, which the bash guard reads
  unchanged (C004-IF-006); carry ERR-CLI-023 and WARN-CLI-002 to WARN-CLI-004 (`../50-interfaces/errors.md`)
- **Realizes:** C004-REQ-111, C004-REQ-112, C004-REQ-210, C004-REQ-310, C004-REQ-401, C004-REQ-402, C004-REQ-403, C004-REQ-404, C004-REQ-405
- **Interfaces:** C004-IF-001, C004-IF-006
- **Depends on:** C004-COMP-002, C004-COMP-003, C004-COMP-004, C004-COMP-005, C004-COMP-006, C004-COMP-007
- **Owned data:** none (command table, writing list, error catalogue)
- **Evidence:** E-50 (`src/cli/commands.ts:555` › `COMMANDS`, command table, layer: grep); E-100 (`src/cli/writing-commands.ts:25` › `WRITING_COMMANDS`, layer: grep); E-114 (`src/hooks/guard-bash.ts:2` › `decideBash`, a read-only verb needs no guard change, layer: grep)

### C004-COMP-002 — Gate engine
- **Name:** `src/gate/gate.ts` › `gateSummary()`, `approve()`, `record()`
- **Status:** modified
- **Responsibility:** as before, plus: at a gate event with usage reading on, take the event's entry from C004-COMP-006
  after the refusal checks, write the Usage cell of an approval from it when its window holds a request, then have it
  appended (C004-IF-001, Gate events); write the revision kind into the Revise row, also for a revise of a phase already in
  revision, which keeps its status (the switch that ends a correction, E-95); in `gate show`, the impact lines for a stale
  phase too, with linked IDs as `Downstream`, the correction check while a correction is open, the range and measured
  lines, the target lines and the quality line (C004-IF-005)
- **Realizes:** C004-REQ-104, C004-REQ-117, C004-REQ-118, C004-REQ-303, C004-REQ-310, C004-REQ-311, C004-REQ-312, C004-REQ-313
- **Interfaces:** C004-IF-001, C004-IF-005
- **Depends on:** C004-COMP-003, C004-COMP-006, C004-COMP-007, C004-COMP-008
- **Owned data:** approval fields and Gate log of `change.md`, `approvals.json` (as before)
- **Evidence:** E-94 (`src/gate/gate.ts:101` › `gateSummary`, layer: grep); E-98 (`src/gate/gate.ts:171` › `approve`, layer: grep); E-95 (`src/gate/gate.ts:184` › `record`, layer: grep); E-97 (`src/gate/gate.ts:129` › `approvalBlockers`, layer: grep)

### C004-COMP-003 — Change-set engine
- **Name:** `src/gate/revise.ts` › `impact()`, generalised, with the review-baseline, changed-IDs and input-pack writers
- **Status:** modified
- **Responsibility:** compute the IDs added, modified and removed in a phase against its last approval, its review baseline
  or a commit, and their linked IDs over text edges in both directions (C004-IF-004 §2, §3; today: last approval and reverse
  edges only, E-93); store review baselines (§1); write input packs (§4); give the gate engine the impact lines and the
  correction check
- **Realizes:** C004-REQ-303, C004-REQ-311, C004-REQ-402, C004-REQ-403, C004-REQ-404, C004-REQ-405, C004-REQ-406
- **Interfaces:** C004-IF-001, C004-IF-004
- **Depends on:** C004-COMP-008, C004-COMP-009
- **Owned data:** Review baseline (`review-baseline.json`), Input pack (`packs/`)
- **Evidence:** E-93 (`src/gate/revise.ts:19` › `impact`, layer: serena); E-91 (`src/gate/hash.ts:108` › `recordApproval`, layer: grep); E-92 (`src/gate/hash.ts:88` › `idHashes`, layer: grep)

### C004-COMP-004 — ID ledger
- **Name:** `src/workspace/ledger.ts` › `nextId()`
- **Status:** modified
- **Responsibility:** as before, plus: allocate a count of IDs in one read-modify-write, persisted before printing, refusing
  the whole batch when a capability block lacks room (C004-IF-001 `id next`); no lock is added
- **Realizes:** C004-REQ-401
- **Interfaces:** C004-IF-001
- **Depends on:** C004-COMP-008
- **Owned data:** `ids.json` (as before)
- **Evidence:** E-99 (`src/workspace/ledger.ts:125` › `nextId`, layer: serena)

### C004-COMP-005 — Check command
- **Name:** `sdd check` handler, a new module under `src/cli/`
- **Status:** new
- **Responsibility:** run lint, trace write, stale check and status write in that order through the existing engines, each
  step even after findings, and print counts, error lines, coverage and stale phases (C004-IF-001 `check`)
- **Realizes:** C004-REQ-210, C004-REQ-211, C004-REQ-213
- **Interfaces:** C004-IF-001
- **Depends on:** C004-COMP-008
- **Owned data:** none

### C004-COMP-006 — Usage engine
- **Name:** new module `src/usage/`: setting reader, transcript reader, assignment rule, measures, record store
- **Status:** new
- **Responsibility:** read the constitution setting before anything else (C004-IF-003 §1); with it on, read the transcripts
  of the folder that C004-COMP-009 resolves, read-only and in memory, for the period read only (§2), and compute requests,
  turns, dispatches, the windows of every change with the active and the suspended ones, figures, unassigned and
  unreadable counts (§3 to §6); build the entry of each gate event and the baseline entries, timing past Revise and Stop
  events from main-session sdd shell calls and revise prompts in the order of the Gate log, all or nothing, and counting
  each unassigned request once (§7, §9); append to and read `.sdd/usage.jsonl` (C004-IF-002); add `usage.jsonl` to the
  known root entries (`src/workspace/layout.ts` › `ROOT_FILES`, C004-IF-004 §5). The method follows
  `scripts/measure/session-usage.mjs` (E-109 to E-112), which stays; windows come from the record and the gate commits
  instead of its fixed table, and the `00-ideation` window opens at the first `/architect:ideate` prompt that names the
  change, not at `/architect:new` as there (E-111; C004-IF-003 §4 and §7)
- **Realizes:** C004-REQ-102, C004-REQ-104, C004-REQ-105, C004-REQ-106, C004-REQ-107, C004-REQ-108, C004-REQ-109, C004-REQ-110, C004-REQ-111, C004-NFR-201
- **Interfaces:** C004-IF-002, C004-IF-003
- **Depends on:** C004-COMP-008, C004-COMP-009
- **Owned data:** Usage record, Usage entry

### C004-COMP-007 — Estimator
- **Name:** new module `src/usage/estimate.ts`
- **Status:** new
- **Responsibility:** the range of a phase from the record (C004-IF-003 §10); the measured open window through
  C004-COMP-006 and the flag `above the top of the range`; the target figures against the profile baseline and the
  thresholds of C004-NFR-101 to C004-NFR-103; the post-gate error count against the pass line (C004-IF-005 §1). Holds the
  baseline changes per profile (full `CHG-007`; lite `CHG-005`, `CHG-006`) as constants beside the thresholds; baseline
  entries of other changes count in ranges only. Reads no transcript for a range, a profile baseline, a threshold or a
  pass line: only the record and the `change.md` files. Its output names the README comparison section (C004-REQ-121)
- **Realizes:** C004-REQ-112, C004-REQ-113, C004-REQ-116, C004-REQ-121, C004-REQ-117, C004-REQ-118, C004-REQ-313, C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301
- **Interfaces:** C004-IF-001, C004-IF-005
- **Depends on:** C004-COMP-006, C004-COMP-008
- **Owned data:** none (reads the record and the `change.md` of each change)

### C004-COMP-008 — Workspace model and engines
- **Name:** `src/model/graph.ts`, `src/lint/engine.ts`, `src/trace/write.ts`, `src/gate/stale.ts`, `src/workspace/status.ts`
- **Status:** existing
- **Responsibility:** unchanged: graph with per-ID content hashes and edges with context, files with `generated: true`
  skipped; lint, trace write, stale check, registry and status; used by the check command, the change-set engine, the ledger,
  the usage engine (change numbers) and the estimator (profiles, Gate logs, defects)
- **Realizes:** C004-REQ-210, C004-REQ-402
- **Interfaces:** C001-IF-11, C001-IF-12, C001-IF-13 (unchanged)
- **Depends on:** none
- **Owned data:** trace files, `registry.json`, status block of `SDD.md` (as before)
- **Evidence:** E-101 (`src/model/graph.ts:27` › `GraphEdge`, layer: grep); E-92 (`src/gate/hash.ts:88` › `idHashes`, layer: grep); E-96 (`src/gate/stale.ts:21` › `staleCheck`, layer: grep); architect check (`src/model/graph.ts:145` › `parseFile`, a generated file defines nothing, layer: grep)

### C004-COMP-009 — Platform paths
- **Name:** `src/io/paths.ts`
- **Status:** modified
- **Responsibility:** as before, plus: resolve the transcript folder of the repository (C004-IF-003 §2); the only
  platform-specific code of the change (C004-CON-07)
- **Realizes:** C004-REQ-105, C004-REQ-106
- **Interfaces:** C004-IF-003
- **Depends on:** none
- **Owned data:** none
- **Evidence:** architect check (`src/io/paths.ts:51` › `userDataFolder()`, per-platform user folders, layer: grep); E-112 (`scripts/measure/session-usage.mjs:15` › `PROJECTS`, the folder the measuring script reads, layer: grep)

### C004-COMP-010 — Conductor and phase skills
- **Name:** `plugins/architect/agents/sdd-conductor.md`; skills `phase-ideation`, `phase-spec`, `phase-plan`, `interview-protocol`
- **Status:** modified
- **Responsibility:** as before, plus, inside the existing Step 1 to Step 8 and the preload list (C004-CON-03):
  run `sdd estimate` before the first dispatch of a phase or revision, so that its printed range, which names the README
  comparison section, is in the session (Q-rangeshown-01), and mark a range it states as measured on Claude Code on other
  hosts; with usage reading on, run `sdd estimate` at the end of each step, whose printed output tells P-01 when the
  top is passed (Q-notice-01);
  record the review baseline before each critique; dispatch a fix round in one turn with an input pack per dispatch; ask a
  round's questions together after its last hand-back; apply the round budget; run `sdd check` instead of dispatching the
  auditor; dispatch later fix rounds and alignments to one author with leave to edit every file of the phase: the conductor
  itself in `00-ideation`, `sdd-spec-writer` in `10-spec`, `sdd-planner` in `20-plan`, each with its own preloaded skills,
  the brief carrying the pack and the findings' fixes; no agent, skill or tool is added (C001-REQ-217 unchanged); an ADR of
  `20-plan` records this choice
- **Realizes:** C004-REQ-114, C004-REQ-115, C004-REQ-116, C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-207, C004-REQ-208, C004-REQ-209, C004-REQ-211, C004-REQ-212, C004-REQ-501, C004-REQ-502
- **Interfaces:** C004-IF-001, C004-IF-004, C004-IF-005
- **Depends on:** C004-COMP-001, C004-COMP-011, C004-COMP-012, C004-COMP-013
- **Owned data:** none (ideation files, as before)
- **Evidence:** E-01 (`plugins/architect/agents/sdd-conductor.md:4` › `sdd-conductor`, layer: grep); E-04 (`plugins/architect/agents/sdd-conductor.md:50` › `sdd-conductor`, briefs and parallel dispatch, layer: grep); E-21 (`plugins/architect/skills/phase-spec/SKILL.md:76` › `phase-spec`, auditor and critic steps, layer: grep); E-23 (`plugins/architect/skills/phase-plan/SKILL.md:58` › `phase-plan`, layer: grep); E-24 (`plugins/architect/skills/phase-ideation/SKILL.md:143` › `phase-ideation`, layer: grep); E-121, E-122 (step headings and preload list pinned)

### C004-COMP-011 — Gate protocol and revise command
- **Name:** skill `gate-protocol` with its host wiring variants; command `plugins/architect/commands/revise.md`
- **Status:** modified
- **Responsibility:** as before, plus: the correction criteria and path (revise with `--kind correction` on the earliest
  phase that states the old value; one author; no critic while the correction is open; the remaining places; `sdd check`;
  one gate showing the correction's old and new value and, for every phase in revision or stale, the modified IDs that
  `sdd changes` lists (C004-REQ-308), the phase whose gate was open when P-01 ordered the correction shown at that same
  gate; approvals in phase order of every phase in revision or stale and of that phase, with P-01's answer as the words of
  each row); the switch to the full revision path by `sdd change revise <NNN> <phase> --kind revision`, which ends the
  correction, after which the critic re-reviews as on the full revision path; the impact list of every re-approved phase
  from `sdd changes --since approval`; the open findings with ID and severity at every gate
- **Realizes:** C004-REQ-205, C004-REQ-301, C004-REQ-302, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309, C004-REQ-311
- **Interfaces:** C004-IF-001, C004-IF-005
- **Depends on:** C004-COMP-001, C004-COMP-013
- **Owned data:** none
- **Evidence:** E-18 (`plugins/architect/skills/gate-protocol/SKILL.md:20` › `gate-protocol`, layer: grep); E-25 (`plugins/architect/commands/revise.md:11` › `revise`, layer: grep); E-65 (`plugins/architect/targets/copilot/wiring/gate-protocol.md:1` › `gate-protocol`, wiring variant, layer: grep)

### C004-COMP-012 — Critic and critique rubrics
- **Name:** `plugins/architect/agents/sdd-critic.md`; section "Re-review of a revision" of skill `critique-rubrics`
- **Status:** modified
- **Responsibility:** as before, plus: every re-review, after a fix round or in revision, reviews the changed and linked IDs
  of the input pack its brief names and writes that set in `reviewed_ids`; a first critique reviews the whole phase; the
  critic may open any file (C001-REQ-711 to C001-REQ-713 unchanged)
- **Realizes:** C004-REQ-206, C004-NFR-302
- **Interfaces:** C004-IF-004
- **Depends on:** none (reads the pack by path)
- **Owned data:** critic reports (as before)
- **Evidence:** E-15 (`plugins/architect/skills/critique-rubrics/SKILL.md:188` › `Re-review of a revision`, layer: grep); E-17 (`plugins/architect/agents/sdd-critic.md:20` › `sdd-critic`, layer: grep)

### C004-COMP-013 — Author agents and sdd-conventions
- **Name:** agents `sdd-spec-writer`, `sdd-test-designer`, `sdd-architect`, `sdd-planner`; skill `sdd-conventions` and each
  skill that states one `sdd id next` call per ID or a lint between writes
- **Status:** modified
- **Responsibility:** as before, plus: allocate the IDs of one type and block for a step in one `sdd id next --count` call;
  run the phase lint only after the last write and again after fixing its findings (the post-write hook stays, E-106); act as
  the one author of a later fix round, an alignment or a correction, with leave to edit every file the brief names
- **Realizes:** C004-REQ-209, C004-REQ-305, C004-REQ-503, C004-REQ-504
- **Interfaces:** C004-IF-001, C004-IF-004
- **Depends on:** C004-COMP-001
- **Owned data:** the spec and plan files they author (as before)
- **Evidence:** E-28 (`plugins/architect/agents/sdd-planner.md:14` › `sdd-planner`, layer: grep); E-106 (`src/hooks/post-write.ts:15` › `postWriteFeedback`, layer: grep)

### C004-COMP-014 — Auditor agent
- **Name:** `plugins/architect/agents/sdd-auditor.md`
- **Status:** modified
- **Responsibility:** run `sdd check` in place of the four commands and return the error, warning and info counts, the TR
  coverage and the stale phases; stays in the package and the host packages, dispatched by no phase (C004-CON-06)
- **Realizes:** C004-REQ-213
- **Interfaces:** C004-IF-001
- **Depends on:** C004-COMP-001
- **Owned data:** none
- **Evidence:** E-14 (`plugins/architect/agents/sdd-auditor.md:11` › `sdd-auditor`, layer: grep); E-125 (`evals/cap07/TS-715.eval.mjs:23` › `TS-715`, order pinned, layer: grep)

### C004-COMP-015 — Constitution template
- **Name:** `plugins/architect/templates/constitution/constitution.md`
- **Status:** modified
- **Responsibility:** the section `## Usage` with the row `Read session usage | no` and its comment, after Version control
  (C004-IF-003 §1 item 4)
- **Realizes:** C004-REQ-101
- **Interfaces:** C004-IF-003
- **Depends on:** none
- **Owned data:** template text
- **Evidence:** E-115 (`plugins/architect/templates/constitution/constitution.md:46` › `Version control` section, layer: grep)

### C004-COMP-016 — User documentation and release notes
- **Name:** `README.md`, `CHANGELOG.md`, `docs/dogfood.md`, `docs/nfr-results.md`
- **Status:** modified
- **Responsibility:** README sections on usage reading (what it reads and writes, local files only, off until `yes`), on the
  sourced comparison with a plain session and on the measured pair as one example; the next release notes with those of
  CHG-004, CHG-006 and CHG-007; the docs that cite C001-NFR-106 as in force name C004-NFR-101 (the 0.1.0 entry stays)
- **Realizes:** C004-REQ-103, C004-REQ-119, C004-REQ-120, C004-REQ-122
- **Interfaces:** C004-IF-003
- **Depends on:** none
- **Owned data:** documentation text
- **Evidence:** E-84 (`docs/dogfood.md:104` › `C001-NFR-106` citation, layer: grep); E-85 (`docs/nfr-results.md:28` › `NFR-106` row, layer: grep); E-86 (`CHANGELOG.md:93` › `Known limitations`, layer: grep); architect check (`README.md:33` › `Quickstart` section, layer: grep)

### C004-COMP-017 — Critic evals and cap exceptions
- **Name:** critic cases of `evals/cap07/` with the planted-defect pair cases beside them; `evals/harness/caps.mjs` › `CAP_EXCEPTIONS`
- **Status:** modified
- **Responsibility:** one planted-defect pair on one fixture in which a fix round changed IDs, scoped brief (input pack)
  against whole-phase brief, three runs per brief in one plan task, graded as `evals/cap07/calibration.eval.mjs` grades;
  the exception rows and the spend rule of C004-IF-007 (session cap 1.50 USD, 8 USD for the plan task of the pair, a 2 of 3
  result proposed to P-01 as a waiver at the gate)
- **Realizes:** C004-NFR-104, C004-NFR-302
- **Interfaces:** C004-IF-007
- **Depends on:** C004-COMP-012, C004-COMP-003
- **Owned data:** eval fixtures and result files under `evals/`
- **Evidence:** E-116 (`evals/cap07/critic.mjs:52` › `SEEDED`, layer: grep); E-117 (`evals/cap07/TS-714.eval.mjs:43` › `BRIEF`, layer: grep); E-119 (`evals/harness/caps.mjs:111` › `CAP_EXCEPTIONS`, layer: grep)

## 3. Runtime flows

| Flow | Steps | Realizes |
|---|---|---|
| F1 | The conductor runs `sdd estimate` before the first dispatch of a phase or revision; the estimator reads the range from the record alone, and with usage reading on the open window from the transcripts; the conductor states the range, its basis label, the Claude Code mark on other hosts and the README section; at the end of each step it runs `sdd estimate` again and tells P-01 once per window when the measured total passes the top | C004-REQ-112, C004-REQ-113, C004-REQ-114, C004-REQ-115, C004-REQ-116, C004-REQ-121; C004-TS-128, C004-TS-129, C004-TS-130, C004-TS-131, C004-TS-132, C004-TS-133, C004-TS-134, C004-TS-135, C004-TS-136, C004-TS-137, C004-TS-147, C004-TS-154 |
| F2 | A gate event (`gate approve`, `gate record`, `change revise`, `change stop`): refusal checks; the usage engine reads the setting; off: no transcript path resolved; on: folder, transcripts of the period read, windows of every change with the suspended ones, assignment rule, figures; `change.md` with the Usage cell and the revision kind; entry appended; transcript faults counted, a missing folder or a failed append a warning | C004-REQ-102, C004-REQ-104, C004-REQ-105, C004-REQ-106, C004-REQ-107, C004-REQ-108, C004-REQ-109, C004-REQ-110, C004-REQ-310, C004-REQ-312, C004-NFR-201; C004-TS-102, C004-TS-103, C004-TS-104, C004-TS-106, C004-TS-107, C004-TS-108, C004-TS-109, C004-TS-110, C004-TS-111, C004-TS-112, C004-TS-113, C004-TS-114, C004-TS-115, C004-TS-116, C004-TS-117, C004-TS-118, C004-TS-119, C004-TS-120, C004-TS-122, C004-TS-123, C004-TS-124, C004-TS-125, C004-TS-150, C004-TS-156, C004-TS-157, C004-TS-158, C004-TS-160, C004-TS-322, C004-TS-323, C004-TS-324, C004-TS-325 |
| F3 | `sdd usage <NNN>` for a change with no entry: setting checked, gate commit times from git, Revise and Stop times from main-session sdd shell calls and revise prompts, checked against the order of the Gate log; entries computed by the same rule and appended as baseline entries, all or none; nothing appended, with a warning, when the folder, a gate commit, a row's time or every request of the change is missing; a second run appends nothing | C004-REQ-111, C004-NFR-201; C004-TS-121, C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159 |
| F4 | `sdd gate show`: the lines of C001-IF-13 §1, then under their conditions the impact of a stale phase, the correction check while a correction is open, the range and measured lines, at `20-plan` the target and quality lines against the baseline changes held as constants, from the record and the `change.md` files | C004-REQ-117, C004-REQ-118, C004-REQ-303, C004-REQ-311, C004-REQ-313, C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301; C004-TS-138, C004-TS-139, C004-TS-140, C004-TS-141, C004-TS-142, C004-TS-143, C004-TS-152, C004-TS-154, C004-TS-303, C004-TS-304, C004-TS-305, C004-TS-306, C004-TS-326, C004-TS-327, C004-TS-328, C004-TS-329, C004-TS-330 |
| F5 | Critique and fix round: review baseline recorded, critique dispatched, one input pack per fix dispatch against the review baseline, the fix round in one turn (first: file owners in parallel; later and alignments: one author), minors in at most one round, the round's questions asked together | C004-REQ-204, C004-REQ-207, C004-REQ-208, C004-REQ-209, C004-REQ-403, C004-REQ-404, C004-REQ-405, C004-REQ-406, C004-REQ-501, C004-REQ-502; C004-TS-205, C004-TS-210, C004-TS-211, C004-TS-212, C004-TS-213, C004-TS-214, C004-TS-410, C004-TS-411, C004-TS-412, C004-TS-413, C004-TS-414, C004-TS-415, C004-TS-417, C004-TS-418, C004-TS-419, C004-TS-420, C004-TS-421, C004-TS-501, C004-TS-502, C004-TS-503 |
| F6 | After a fix round the conductor applies the round budget; a re-review gets a pack of the IDs changed since the last critique, then a new review baseline, then the critic reviews the pack's changed and linked IDs and lists them; at the gate the open findings are listed | C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-205, C004-REQ-206, C004-REQ-402, C004-NFR-302; C004-TS-201, C004-TS-202, C004-TS-203, C004-TS-204, C004-TS-206, C004-TS-207, C004-TS-208, C004-TS-209, C004-TS-405, C004-TS-406, C004-TS-407, C004-TS-408, C004-TS-409 |
| F7 | An audit: the conductor runs `sdd check` (lint, trace write, stale check, status write) and reads the counts; the auditor, used directly outside the phases, runs the same command | C004-REQ-210, C004-REQ-211, C004-REQ-212, C004-REQ-213; C004-TS-215, C004-TS-216, C004-TS-217, C004-TS-218, C004-TS-219, C004-TS-220, C004-TS-221, C004-TS-222, C004-TS-223 |
| F8 | Correction path: revise with kind `correction` on the earliest phase that states the old value (a later phase whose gate was open keeps `in-review` and its window is suspended), one author replaces it, no critic, remaining places shown, `sdd check`, the correction check in `gate show`; on a failed check, the switch by a revise with kind `revision`, which ends the correction, and F9 with its critic; else `sdd changes --since approval`, one gate with the whole diff, and one approval per phase in revision or stale and for the phase whose gate was open, in phase order | C004-REQ-301, C004-REQ-302, C004-REQ-303, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309, C004-REQ-310, C004-REQ-311; C004-TS-301, C004-TS-302, C004-TS-307, C004-TS-308, C004-TS-309, C004-TS-310, C004-TS-311, C004-TS-312, C004-TS-313, C004-TS-314, C004-TS-320, C004-TS-321, C004-TS-330, C004-TS-331, C004-TS-332, C004-TS-333 |
| F9 | Full revision path: revise with kind `revision`, authors rework with a pack against the last approval, re-review with that pack, `sdd check`, the gate of each phase with its impact list | C004-REQ-206, C004-REQ-302, C004-REQ-310, C004-REQ-311, C004-REQ-501; C004-TS-315, C004-TS-316, C004-TS-317, C004-TS-318, C004-TS-319, C004-TS-416 |
| F10 | An author allocates the IDs of one type and block with `sdd id next --count`, writes its files (the post-write hook lints each), and runs the phase lint once after the last write and again after its fixes | C004-REQ-401, C004-REQ-503, C004-REQ-504; C004-TS-401, C004-TS-402, C004-TS-403, C004-TS-404, C004-TS-504, C004-TS-505, C004-TS-506 |

No runtime flow: C004-REQ-101 (template text, C004-COMP-015; C004-TS-101), C004-REQ-103, C004-REQ-119, C004-REQ-120,
C004-REQ-122 (documentation, C004-COMP-016; C004-TS-105, C004-TS-144, C004-TS-145, C004-TS-146, C004-TS-148,
C004-TS-149), C004-NFR-104 (eval spend, C004-COMP-017; checked in C004-TS-209).

## 4. Data view

| Entity | Owner | Store | Written by | Read by | Retention |
|---|---|---|---|---|---|
| Usage record, usage entries | C004-COMP-006 | `.sdd/usage.jsonl` (C004-IF-002, C004-IF-003 §7) | gate events, `sdd usage` (baseline entries) | C004-COMP-007, `sdd usage` | append only, for the life of the workspace; extracted statistics only; not archived, in no hash, not in the `--commit` set; in this repository the baseline entries of CHG-005 to CHG-007 are committed once by a plan task (C004-IF-003 §9) |
| Review baseline | C004-COMP-003 | `<change>/review-baseline.json` (C004-IF-004 §1) | `sdd review-baseline` | `sdd changes`, `sdd pack` | one record per phase, replaced; moves with the change at archive |
| Input pack | C004-COMP-003 | `<change>/packs/<label>.md` (C004-IF-004 §4) | `sdd pack` | the agents whose brief names it | replaced by label; ignored by git; moves with the change at archive |
| Gate log rows (Usage cell, Revise kind) | C004-COMP-002 | `change.md` (C004-IF-005 §2) | gate events | P-01, C004-COMP-007 (Revise rows and defects) | as the Gate log |
| Per-ID approval hashes | C004-COMP-002 | `approvals.json` | `gate approve` | C004-COMP-003 | unchanged: last approval of each phase only (E-91) |
| ID ledger | C004-COMP-004 | `ids.json` | `id next` | `id next` | unchanged |
| Session transcripts | Claude Code (outside) | `<config>/projects/<slug>/` (C004-IF-003 §2) | Claude Code | C004-COMP-006, read-only, for the period read | not the CLI's; never written or copied; Claude Code may delete them (`cleanupPeriodDays`, R-001), so a change's figures must reach the record while they exist (C004-IF-003 §9) |

## 5. Deployment view

Unchanged shape. Each `sdd` call is one Node.js process (C001-CON-12): the bundle `plugins/architect/scripts/sdd.mjs` on
Claude Code, its copy in the Copilot package, and the `architect-sdd` package on OpenCode and VS Code. The usage engine
reads the transcript folder of the machine that runs the call; only Claude Code writes such a folder. The agent, skill,
command and template texts reach Claude Code as plugin files and the other hosts through `npm run generate` with no
mapping change. Evals run on REF-WIN under the runner of C002-IF-010 with the exception of C004-IF-007.

This repository's gates run the installed release CLI, which ignores the `## Usage` row until a release with this change
is installed; until then its gate events record no entry. The baseline entries of CHG-005 to CHG-007 are appended by the
CLI built in the implementation, early, while their transcripts exist (Q-stats-01), and that CLI opens no transcript while
the constitution's row is off (C004-REQ-102). So the G0 amendment that sets usage reading on comes when that plan task
runs, before the release, and stays a gate of its own (Q-stats-02, which amends Q-optin-01 and settles the architect's
Q-optin-02). Until the release, only the CLI built in the implementation reads transcripts; the installed 0.1.1 CLI
ignores the row.

## 6. Cross-cutting concerns

| Concern | Approach |
|---|---|
| Privacy and security | Setting read first, transcripts opened only when it reads `yes` (C004-CON-08); figures only, no text (C004-CON-09); prompts and the commands of shell calls are read in memory only, to assign turns, count sdd calls and time past Revise and Stop events (C004-IF-003 §3); the record keeps extracted statistics, never a transcript; the C004-NFR-201 test plants markers in sample transcripts and searches every file written, and the output printed, by `sdd usage`, `sdd gate show` and the gate commands (C004-TS-113, C004-TS-329); no network, no daemon (C004-CON-02); `--since` values starting with `-` refused before git (C004-CON-10, C004-TS-414) |
| Gate primacy | Usage never refuses or undoes a gate event: refusal checks come first, a transcript fault is counted, a missing folder gives WARN-CLI-002 and an entry with null figures, a failed append after the gate write gives WARN-CLI-003 (C004-CON-01, C004-TS-157, C004-TS-158) |
| Integrity | The record is append-only by atomic rewrite (C004-INV-02, C001-REQ-126); packs and the review baseline lie outside every phase folder (C004-CON-11); `generated: true` and backticked IDs keep a pack out of the ID graph |
| Error handling | ERR-CLI-023 for a missing baseline, ERR-CLI-003 naming the option and value for invalid input, WARN-CLI-002 to WARN-CLI-004 where usage cannot be measured; baseline entries all or none, so a failed `sdd usage` run leaves nothing to repair (C004-IF-003 §9); exit codes of C004-IF-001; `check` runs all four steps and exits 1 on an error finding |
| Concurrency | No lock is added (E-99): `id next --count` is one read-modify-write, and authors do not allocate in parallel calls (C004-REQ-401 rationale); gate events of a change are serial in the conductor's session |
| Performance | Each command reads only its period read (C004-IF-003 §2): a gate event, the windows it closes and its interval since the previous entry; `estimate` and `gate show`, the open window only; files last modified before the start of that period are skipped unread, one streaming pass per file. Main-session files are read whatever their age only to find a `00-ideation` opening that the record does not give: of the change measured before its G1 entry, or of a change without entries that a prompt of the period names. Ranges, profile baselines, thresholds and pass lines come from the record and the `change.md` files alone; one `git log` call gives the gate commit times. Lint and hook times stay within C001-NFR-101 to C001-NFR-103; a time limit for the gate commands with usage reading on is not set here |
| Hosts | Ranges come from the record on every host; measured figures only where Claude Code transcripts exist; a Usage cell only for a closed window with at least one request, so a gate on OpenCode or Copilot VS Code writes `unavailable` even on a machine with Claude Code transcripts of the repository; the conductor marks the range (C004-REQ-115, DEC-003) |
| Portability | Transcript folder resolution in `src/io/paths.ts` only (C004-CON-07); `/` in pack paths; one text per host (C004-CON-03) |
| Observability | `SDD_DEBUG` events (E-108): `usage.read` (files, lines, unreadable, ms), `usage.append`, `pack.write`, `check.step` |
| Configuration | The constitution's Usage row; `CLAUDE_CONFIG_DIR`; constants of the estimator: the thresholds of C004-NFR-101 to C004-NFR-103, the counting rule of C004-NFR-301 and, beside them, the baseline changes per profile (full `CHG-007`; lite `CHG-005`, `CHG-006`; C004-IF-005 §1). They name this repository's changes; a baseline change counts only with baseline entries, so another workspace whose changes of those numbers were measured live shows no target and no quality line |
| Compatibility | `--kind` defaults to `revision`; older Revise rows read as `revision`; `id next` without `--count` prints one ID; the Gate log keeps six columns; `gate show` adds lines only under their conditions; `scripts/measure/session-usage.mjs` stays |
| Size | Conductor rules go into existing steps (C004-CON-03); edited texts stay within C001-NFR-105 and pass `PLG-DUP-001` (C004-CON-04) |
| Cost | One `sdd check` per audit in place of an auditor dispatch (about 17,500 tokens each, OA-002); one `sdd estimate` call per phase step by the conductor; specialists' calls drop with `--count` and one lint at the end (C004-NFR-103); the planted-defect pair: six sessions at a 1.50 USD cap in one plan task of at most 8 USD (C004-IF-007) |

## 7. Constraints

See `constraints.md` (C004-CON-07 to C004-CON-11) and `../10-context/scope.md` §4 (C004-CON-01 to C004-CON-06).

## 8. Diagrams

### 8.1 Component view

Edges follow `Depends on`; dotted edges reach data outside the CLI.

```mermaid
flowchart LR
  P01(["P-01"]) --> C004_COMP_010["Conductor and phase skills"]
  C004_COMP_010 --> C004_COMP_001["CLI front-end"]
  C004_COMP_010 --> C004_COMP_011["Gate protocol and revise command"]
  C004_COMP_010 --> C004_COMP_012["Critic and critique rubrics"]
  C004_COMP_010 --> C004_COMP_013["Author agents and sdd-conventions"]
  C004_COMP_011 --> C004_COMP_001
  C004_COMP_011 --> C004_COMP_013
  C004_COMP_013 --> C004_COMP_001
  C004_COMP_014["Auditor agent"] --> C004_COMP_001
  C004_COMP_001 --> C004_COMP_002["Gate engine"]
  C004_COMP_001 --> C004_COMP_003["Change-set engine"]
  C004_COMP_001 --> C004_COMP_004["ID ledger"]
  C004_COMP_001 --> C004_COMP_005["Check command (new)"]
  C004_COMP_001 --> C004_COMP_006["Usage engine (new)"]
  C004_COMP_001 --> C004_COMP_007["Estimator (new)"]
  C004_COMP_002 --> C004_COMP_003
  C004_COMP_002 --> C004_COMP_006
  C004_COMP_002 --> C004_COMP_007
  C004_COMP_002 --> C004_COMP_008["Workspace model and engines"]
  C004_COMP_003 --> C004_COMP_008
  C004_COMP_003 --> C004_COMP_009["Platform paths"]
  C004_COMP_004 --> C004_COMP_008
  C004_COMP_005 --> C004_COMP_008
  C004_COMP_006 --> C004_COMP_008
  C004_COMP_006 --> C004_COMP_009
  C004_COMP_007 --> C004_COMP_006
  C004_COMP_007 --> C004_COMP_008
  C004_COMP_017["Critic evals and cap exceptions"] --> C004_COMP_012
  C004_COMP_017 --> C004_COMP_003
  C004_COMP_015["Constitution template"]
  C004_COMP_016["User documentation and release notes"]
  C004_COMP_006 -.->|read-only, setting yes| TR[("Claude Code transcripts")]
  C004_COMP_006 -.-> REC[(".sdd/usage.jsonl")]
  C004_COMP_003 -.->|read-only| GIT[["git"]]
  C004_COMP_006 -.->|read-only| GIT
```

### 8.2 F1 — Range at the start of a phase, notice at the end of a step

```mermaid
sequenceDiagram
  %% F1 realizes C004-REQ-112 to C004-REQ-116, C004-REQ-121, C004-TS-128 to C004-TS-137, C004-TS-147, C004-TS-154
  actor P01 as P-01
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_007 as Estimator
  participant C004_COMP_006 as Usage engine
  C004_COMP_010->>C004_COMP_001: sdd estimate NNN phase
  C004_COMP_001->>C004_COMP_007: range for profile, phase, kind
  C004_COMP_007->>C004_COMP_006: entries of the other changes
  C004_COMP_006-->>C004_COMP_007: entries from .sdd/usage.jsonl, no transcript read
  opt usage reading on and a window open
    C004_COMP_007->>C004_COMP_006: figures of the open window
    C004_COMP_006-->>C004_COMP_007: measured figures from the transcripts of that window only, or not measured (WARN-CLI-002)
  end
  C004_COMP_007-->>C004_COMP_010: Range line with n changes, few data or no recorded change, and the Measured line
  C004_COMP_010->>P01: range, README comparison section, measured on Claude Code when on OpenCode or Copilot
  C004_COMP_010->>C004_COMP_010: first dispatch of the phase
  loop end of each phase step
    C004_COMP_010->>C004_COMP_001: sdd estimate NNN phase
    C004_COMP_001-->>C004_COMP_010: Measured line, above the top of the range when passed
    opt first time above the top in this window
      C004_COMP_010->>P01: notice, once
    end
  end
```

### 8.3 F2 — Gate event with usage reading

```mermaid
sequenceDiagram
  %% F2 realizes C004-REQ-102, C004-REQ-104 to C004-REQ-110, C004-REQ-310, C004-REQ-312, C004-NFR-201, C004-TS-102 to C004-TS-120, C004-TS-122 to C004-TS-125, C004-TS-150, C004-TS-156 to C004-TS-158, C004-TS-160, C004-TS-322 to C004-TS-325
  actor P01 as P-01
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_002 as Gate engine
  participant C004_COMP_006 as Usage engine
  participant C004_COMP_009 as Platform paths
  participant TR as Claude Code transcripts
  P01->>C004_COMP_010: Approve, Revise or Stop
  C004_COMP_010->>C004_COMP_002: sdd gate approve NNN phase --note words (or gate record, change revise --kind, change stop)
  C004_COMP_002->>C004_COMP_002: refusal checks, nothing written on a refusal
  C004_COMP_002->>C004_COMP_006: entry for this event
  C004_COMP_006->>C004_COMP_006: Usage row of the constitution
  alt usage reading off
    C004_COMP_006-->>C004_COMP_002: no entry, no transcript path resolved
  else usage reading on
    C004_COMP_006->>C004_COMP_009: transcript folder
    C004_COMP_009-->>C004_COMP_006: config/projects/slug, or missing (WARN-CLI-002, null figures)
    C004_COMP_006->>TR: read-only, files of the period read
    TR-->>C004_COMP_006: lines, unreadable files and lines counted
    C004_COMP_006->>C004_COMP_006: windows of every change, active or suspended, turns by named change with a window open at the prompt or opened by the turn
    C004_COMP_006->>C004_COMP_006: requests, dispatches, figures over active intervals, unassigned counted once
    C004_COMP_006-->>C004_COMP_002: entry of numbers, IDs, kinds, times
  end
  C004_COMP_002->>C004_COMP_002: approvals.json and change.md, Usage cell from the entry when its window holds a request, else the usage option text, else unavailable, Revise row with its kind
  opt an entry exists
    C004_COMP_002->>C004_COMP_006: append
    C004_COMP_006->>C004_COMP_006: atomic rewrite of .sdd/usage.jsonl, earlier lines unchanged
    C004_COMP_006-->>C004_COMP_002: done, or WARN-CLI-003 with the gate event standing
  end
  Note over C004_COMP_002,C004_COMP_006: a Revise opens a window and closes an open one of its phase, an approval or Stop closes one, a window of an earlier phase suspends a later one
```

### 8.4 F3 — Baseline entries

```mermaid
sequenceDiagram
  %% F3 realizes C004-REQ-111, C004-NFR-201, C004-TS-121, C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159
  actor U as P-01 or a plan task
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_006 as Usage engine
  participant GIT as git, read-only
  participant TR as Claude Code transcripts
  U->>C004_COMP_001: sdd usage 007
  C004_COMP_001->>C004_COMP_006: usage of CHG-007
  alt usage reading off
    C004_COMP_006-->>C004_COMP_001: record lines only, no transcript opened, nothing appended
  else usage reading on and no entry of CHG-007 yet
    C004_COMP_006->>GIT: commits with subject CHG-007 G-n approved by name, committer times
    GIT-->>C004_COMP_006: approval times, or none (WARN-CLI-004, nothing appended)
    C004_COMP_006->>TR: main sessions for prompts and sdd shell calls, then the files of the period read
    TR-->>C004_COMP_006: ideation opening, revise and stop calls or prompts, requests, or no folder (WARN-CLI-002, nothing appended)
    C004_COMP_006->>C004_COMP_006: time each Gate log row in its order, a row without a time gives WARN-CLI-004 and nothing appended
    C004_COMP_006->>C004_COMP_006: windows, assignment rule, figures, baseline true
    alt every window holds no request
      C004_COMP_006-->>C004_COMP_001: WARN-CLI-004 no request of it found, nothing appended
    else requests found
      C004_COMP_006->>C004_COMP_006: append all entries in time order
      C004_COMP_006-->>C004_COMP_001: appended baseline entries and the entry lines
    end
  else usage reading on and entries exist
    C004_COMP_006-->>C004_COMP_001: entry lines, open window, unassigned, nothing appended
  end
```

### 8.5 F4 — Gate summary

```mermaid
sequenceDiagram
  %% F4 realizes C004-REQ-117, C004-REQ-118, C004-REQ-303, C004-REQ-311, C004-REQ-313, C004-NFR-101 to C004-NFR-103, C004-NFR-301, C004-TS-138 to C004-TS-143, C004-TS-152, C004-TS-154, C004-TS-303 to C004-TS-306, C004-TS-326 to C004-TS-330
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_002 as Gate engine
  participant C004_COMP_003 as Change-set engine
  participant C004_COMP_007 as Estimator
  participant C004_COMP_006 as Usage engine
  C004_COMP_010->>C004_COMP_002: sdd gate show NNN phase
  C004_COMP_002->>C004_COMP_002: lines of C001-IF-13 section 1
  opt phase in revision or stale
    C004_COMP_002->>C004_COMP_003: changes since approval, referrers
    C004_COMP_003-->>C004_COMP_002: Impact and Downstream lines
  end
  opt correction open on the change, last Revise row of an in-revision phase of kind correction
    C004_COMP_002->>C004_COMP_003: IDs added or removed in each phase since its last approval
    C004_COMP_003-->>C004_COMP_002: Correction check, pass or the IDs
  end
  opt usage reading on
    C004_COMP_002->>C004_COMP_007: range and open window
    C004_COMP_007->>C004_COMP_006: entries, open-window figures
    C004_COMP_007-->>C004_COMP_002: Range and Measured lines
  end
  opt phase 20-plan and entries of a baseline change of the profile, constants CHG-007 or CHG-005 and CHG-006
    C004_COMP_002->>C004_COMP_007: targets (reading on) and quality
    C004_COMP_007->>C004_COMP_006: entries of the change and of the baseline changes, from the record only
    C004_COMP_007->>C004_COMP_007: value plus the Measured figures, thresholds 80, 90 and 50 percent, post-gate errors and pass line from the change.md files
    C004_COMP_007-->>C004_COMP_002: Target lines, Quality line, naming the baseline changes that count
  end
  C004_COMP_002-->>C004_COMP_010: summary
```

### 8.6 F5 — Critique and fix round

```mermaid
sequenceDiagram
  %% F5 realizes C004-REQ-204, C004-REQ-207 to C004-REQ-209, C004-REQ-403 to C004-REQ-406, C004-REQ-501, C004-REQ-502, C004-TS-205, C004-TS-210 to C004-TS-214, C004-TS-410 to C004-TS-415, C004-TS-417 to C004-TS-421, C004-TS-501 to C004-TS-503
  actor P01 as P-01
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_003 as Change-set engine
  participant C004_COMP_012 as Critic and critique rubrics
  participant C004_COMP_013 as Author agents and sdd-conventions
  C004_COMP_010->>C004_COMP_001: sdd review-baseline NNN phase
  C004_COMP_001->>C004_COMP_003: store per-ID hashes of the phase
  C004_COMP_003-->>C004_COMP_010: review baseline phase, n IDs
  C004_COMP_010->>C004_COMP_012: critique, the first one reviews the whole phase
  C004_COMP_012-->>C004_COMP_010: report with findings
  loop each dispatch of the fix round
    C004_COMP_010->>C004_COMP_001: sdd pack NNN --phase phase --since review, --ids of the dispatch
    C004_COMP_001->>C004_COMP_003: pack
    alt baseline missing
      C004_COMP_003-->>C004_COMP_010: ERR-CLI-023
    else baseline found
      C004_COMP_003-->>C004_COMP_010: path of packs/label.md, outside every hash
    end
  end
  Note over C004_COMP_010,C004_COMP_013: one turn, first round file owners in parallel, later rounds and alignments one author, each minor in at most one round
  C004_COMP_010->>C004_COMP_013: briefs naming the pack
  C004_COMP_013-->>C004_COMP_010: hand-backs, some with questions
  C004_COMP_010->>P01: the round's questions together, after the last hand-back
```

### 8.7 F6 — Re-review and open findings at the gate

```mermaid
sequenceDiagram
  %% F6 realizes C004-REQ-201 to C004-REQ-203, C004-REQ-205, C004-REQ-206, C004-REQ-402, C004-NFR-302, C004-TS-201 to C004-TS-204, C004-TS-206 to C004-TS-209, C004-TS-405 to C004-TS-409
  actor P01 as P-01
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_003 as Change-set engine
  participant C004_COMP_012 as Critic and critique rubrics
  C004_COMP_010->>C004_COMP_010: fix round ended, blocker or major fixed, re-reviews so far
  alt no blocker or major fixed, or two re-reviews done and no blocker fixed
    C004_COMP_010->>C004_COMP_010: no re-review
  else re-review within the round budget
    C004_COMP_010->>C004_COMP_001: sdd pack NNN --phase phase --since review
    C004_COMP_001->>C004_COMP_003: IDs changed since the last critique, linked IDs, open findings
    C004_COMP_003-->>C004_COMP_010: pack path
    C004_COMP_010->>C004_COMP_001: sdd review-baseline NNN phase, the baseline of the next round
    C004_COMP_010->>C004_COMP_012: re-review, brief naming the pack
    C004_COMP_012->>C004_COMP_012: review the changed and linked IDs, any file may be opened
    C004_COMP_012-->>C004_COMP_010: report, reviewed_ids is that set
  end
  C004_COMP_010->>P01: at the gate, each open finding with ID and severity
```

### 8.8 F7 — Audit by the check command

```mermaid
sequenceDiagram
  %% F7 realizes C004-REQ-210 to C004-REQ-213, C004-TS-215 to C004-TS-223
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_014 as Auditor agent
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_005 as Check command
  participant C004_COMP_008 as Workspace model and engines
  C004_COMP_010->>C004_COMP_001: sdd check NNN, no auditor dispatch in a phase step
  C004_COMP_001->>C004_COMP_005: check
  C004_COMP_005->>C004_COMP_008: 1 lint NNN
  C004_COMP_005->>C004_COMP_008: 2 trace NNN --write
  C004_COMP_005->>C004_COMP_008: 3 stale check NNN
  C004_COMP_005->>C004_COMP_008: 4 status --write
  C004_COMP_005-->>C004_COMP_010: lint counts and error lines, coverage, stale phases, exit 1 on an error finding
  opt the auditor, used directly outside a phase
    C004_COMP_014->>C004_COMP_001: sdd check NNN
    C004_COMP_001-->>C004_COMP_014: the same output
    C004_COMP_014->>C004_COMP_014: reply with counts, coverage, stale phases
  end
```

### 8.9 F8 — Correction path

```mermaid
sequenceDiagram
  %% F8 realizes C004-REQ-301 to C004-REQ-311, C004-TS-301, C004-TS-302, C004-TS-307 to C004-TS-314, C004-TS-320, C004-TS-321, C004-TS-330 to C004-TS-333
  actor P01 as P-01
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_011 as Gate protocol and revise command
  participant C004_COMP_002 as Gate engine
  participant C004_COMP_003 as Change-set engine
  participant C004_COMP_013 as Author agents and sdd-conventions
  P01->>C004_COMP_010: replace old value V by W, at a gate or in an approved phase
  C004_COMP_010->>C004_COMP_011: correction criteria met
  C004_COMP_010->>C004_COMP_002: sdd change revise NNN earliest phase stating V --kind correction
  C004_COMP_002->>C004_COMP_002: in-revision, later approved phases stale, a later phase in review keeps its status, Revise row with kind, usage entry
  Note over C004_COMP_002: the window of the phase whose gate was open is suspended until the revised phase is re-approved
  C004_COMP_010->>C004_COMP_013: one author replaces V everywhere, questions logs and critic reports kept, the conductor when only ideation states V
  C004_COMP_013-->>C004_COMP_010: hand-back
  Note over C004_COMP_010,C004_COMP_013: no critic while the correction is open
  C004_COMP_010->>C004_COMP_010: search the change for V, remaining places or none, then sdd check NNN
  C004_COMP_010->>C004_COMP_002: sdd gate show NNN phase
  C004_COMP_002->>C004_COMP_003: IDs added or removed since each last approval
  C004_COMP_002-->>C004_COMP_010: Correction check
  alt IDs listed, a behaviour changed, or a value P-01 did not give
    C004_COMP_010->>C004_COMP_002: sdd change revise NNN phase --kind revision, the switch
    C004_COMP_002->>C004_COMP_002: status kept, Revise row of kind revision, correction window closed, revision window opened
    Note over C004_COMP_010,C004_COMP_002: the correction has ended, no correction check, full revision path F9 with its critic
  else pass
    C004_COMP_010->>C004_COMP_003: sdd changes NNN --since approval
    C004_COMP_003-->>C004_COMP_010: modified IDs of each phase in revision or stale, with linked IDs
    C004_COMP_010->>P01: one gate, each modified ID with V and W, impact lists, remaining places, and the phase whose gate was open
    P01->>C004_COMP_010: Approve
    loop each phase in revision or stale, and the phase whose gate was open, in phase order
      C004_COMP_010->>C004_COMP_002: sdd gate approve NNN phase --note with P-01's answer
    end
  end
```

### 8.10 F9 — Full revision path

```mermaid
sequenceDiagram
  %% F9 realizes C004-REQ-206, C004-REQ-302, C004-REQ-310, C004-REQ-311, C004-REQ-501, C004-TS-315 to C004-TS-319, C004-TS-416
  actor P01 as P-01
  participant C004_COMP_010 as Conductor and phase skills
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_003 as Change-set engine
  participant C004_COMP_013 as Author agents and sdd-conventions
  participant C004_COMP_012 as Critic and critique rubrics
  C004_COMP_010->>C004_COMP_001: sdd change revise NNN phase --kind revision
  C004_COMP_010->>C004_COMP_001: sdd pack NNN --phase phase --since approval
  C004_COMP_003-->>C004_COMP_010: pack path
  C004_COMP_010->>C004_COMP_013: authors rework the affected files, briefs naming the pack
  C004_COMP_013-->>C004_COMP_010: hand-backs
  C004_COMP_010->>C004_COMP_001: sdd pack NNN --phase phase --since approval, then sdd review-baseline NNN phase
  C004_COMP_003-->>C004_COMP_010: pack of the IDs changed since the last approval
  C004_COMP_010->>C004_COMP_012: re-review with the pack
  C004_COMP_012-->>C004_COMP_010: report, reviewed_ids
  C004_COMP_010->>C004_COMP_001: sdd check NNN, sdd gate show NNN phase, sdd changes NNN --since approval
  C004_COMP_010->>P01: the gate of each phase with its impact list
```

### 8.11 F10 — Author allocation and lint

```mermaid
sequenceDiagram
  %% F10 realizes C004-REQ-401, C004-REQ-503, C004-REQ-504, C004-TS-401 to C004-TS-404, C004-TS-504 to C004-TS-506
  participant C004_COMP_013 as Author agents and sdd-conventions
  participant C004_COMP_001 as CLI front-end
  participant C004_COMP_004 as ID ledger
  participant C004_COMP_008 as Workspace model and engines
  C004_COMP_013->>C004_COMP_001: sdd id next REQ --change NNN --block CAP-02 --count 5
  C004_COMP_001->>C004_COMP_004: nextId with count 5
  C004_COMP_004->>C004_COMP_008: numbers defined in the change
  C004_COMP_004->>C004_COMP_004: 5 free numbers, ids.json written atomically before printing
  alt the block lacks room
    C004_COMP_004-->>C004_COMP_013: ERR-CLI-003, none allocated
  else room for all
    C004_COMP_004-->>C004_COMP_013: 5 IDs, one per line, ascending
  end
  loop each file of the dispatch
    C004_COMP_013->>C004_COMP_013: write, the post-write hook quick-lints the file as before
  end
  C004_COMP_013->>C004_COMP_001: sdd lint NNN --phase phase, once after the last write
  C004_COMP_013->>C004_COMP_001: the same after fixing its findings
```

## 9. As-is to to-be delta

### 9.1 Behaviour

| Subject | As-is | To-be | Component |
|---|---|---|---|
| Usage at gates | Usage cell from `--usage` or `unavailable`; nothing reads transcripts (E-98, E-113) | opt-in reading; one entry per gate event in `.sdd/usage.jsonl`, extracted statistics only; measured Usage cell for a window with requests; baseline entries of past changes, all or none | C004-COMP-002, C004-COMP-006 |
| Expectations | none | `sdd estimate` ranges from the record, stated before a phase; one notice past the top | C004-COMP-007, C004-COMP-010 |
| G3 checks | none | target lines and quality line against the baseline changes held as constants (full CHG-007; lite CHG-005, CHG-006) | C004-COMP-002, C004-COMP-007 |
| Revise | reason only; every later approved phase stale (E-95) | plus the revision kind; correction path; one gate for every affected phase and the phase whose gate was open; the switch by a revise of kind `revision` | C004-COMP-002, C004-COMP-011 |
| Impact list | `gate show` of an `in-revision` phase only, reverse edges, last approval (E-93, E-94) | also stale phases; `sdd changes` against approval, review baseline or commit, both edge directions | C004-COMP-002, C004-COMP-003 |
| Re-review scope | a revision only, IDs named in the brief (E-123) | every re-review, by input pack | C004-COMP-003, C004-COMP-012 |
| Review rounds | re-run until ready (E-21, E-23, E-24) | round budget; one fix round per critique; later rounds one author | C004-COMP-010 |
| Audit | auditor dispatched for four commands (E-14, E-21) | conductor runs `sdd check` | C004-COMP-005, C004-COMP-010, C004-COMP-014 |
| ID allocation | one ID per call (E-99) | `--count` | C004-COMP-004, C004-COMP-013 |
| Workspace files | — | `usage.jsonl`, `review-baseline.json`, `packs/` (C004-IF-004 §5) | C004-COMP-003, C004-COMP-006 |
| Constitution template | Version control section (E-115) | plus the Usage section | C004-COMP-015 |
| Documentation | C001-NFR-106 cited as in force (E-84, E-85) | C004-NFR-101 named; README usage and comparison sections | C004-COMP-016 |
| Critic evals | no scoped against whole-phase pair (E-117); default cap 0.50 USD (E-119) | one planted-defect pair, three runs per brief at a 1.50 USD session cap, one plan task of at most 8 USD | C004-COMP-017 |

### 9.2 Unchanged on purpose

The approval hash algorithm (C001-IF-13 §2) and the stale rule (C001-REQ-810); the agent list, tools and preloaded skills
(C001-IF-09, C001-REQ-217); the Step 1 to Step 8 headings and the conductor's preload list (C004-CON-03); the post-write
hook (C001-REQ-705); the bash guard code and allowlist (C004-IF-006); the Gate log columns; `scripts/measure/session-usage.mjs`,
which the CLI does not import.

### 9.3 Tests and evals that the change reaches

| Place | Why | Source |
|---|---|---|
| `tests/guards/writing-commands.test.ts` (C002-TC-636) | reads only the table of C002-IF-008 §1.2; must read C004-IF-006 too; corpus cases for the four rows | E-100 |
| comparison test of `src/cli/errors.ts` with the catalogues | must read `../50-interfaces/errors.md` too | architect check (`src/cli/errors.ts:1` › `CATALOGUE`, layer: grep) |
| `evals/cap07/TS-715.eval.mjs` | pins the auditor's four commands in order; becomes one `sdd check` | E-125 |
| `evals/cap07/TS-714.eval.mjs` | its brief names the changed ID; becomes a brief with a pack | E-117 |
| `tests/integration/cap03/ideation-skill.test.ts`, `tests/integration/cap02/TS-219.test.ts` | pin the step headings and the preload list; must keep passing unchanged | E-121, E-122 |
| wiring, portability, size and duplicate checks | edited conductor, gate-protocol, interview-protocol and their host variants | E-61, E-126, E-127 |
| Gate log tests and `LINT-GATE-001` | Usage cell and Revise row text | E-54, E-57 |
| `evals/cap08/revise.mjs`, `tests/integration/cap08/TS-814.test.ts` | revise path; `--kind` defaults to `revision` | E-68, E-124 |
| `tests/unit/workspace/ledger.test.ts` | one ID per call; batch cases added | E-99 |
| `evals/harness/caps.mjs` and the test that pins its list | the two exception rows of C004-IF-007 | E-119 |
