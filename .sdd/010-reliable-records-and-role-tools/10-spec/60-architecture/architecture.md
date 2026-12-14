---
id: "C010-SPEC-ARCH"
artifact: spec/architecture
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Architecture

Delta architecture on the finished CHG-004 and CHG-013 (C010-CON-01). Evidence: E-nnn is `../evidence/spec-evidence.md`, "survey E-nn" is
`../../00-ideation/evidence/baseline-survey.md`. "Architect check" marks a fact that the architect read in the working tree at commit
`55e3d0a`. Serena and ripwire were not available, so every check is of the layer grep. Contracts: `../50-interfaces/`.

*Revised 2026-12-14 (D-002 to D-005, CHG-020).* Two changes reach the same modules first: CHG-018, archived, with the refusal texts and
the summary after `Allowed:` of the bash guard (C018-IF-001) and the walk before a gate commit (C018-IF-003); and CHG-020, built before
this change, with the text check of the gate commands (C020-IF-005), row A0 of the conductor and its reader (C020-IF-001) and the
answer per host (C020-IF-006). Their parts stay as they are; the components below that meet them say what they add. "Architect check
f5e0fe85" marks a fact read in the working tree at that commit.

## 1. Context and scope

CHG-010 adds one store (the state log with its page), one kind of file (the review file), a reader for text files and a committer of
records to the sdd CLI; it changes the gate, hash, tracking and guard parts and the texts of the agents.

| Outside the boundary | Relation |
|---|---|
| P-01 spec owner | reads the gate summary, the overview page and the review files; gives words that entries and rows keep; approves the constitution rule at G0 |
| The implementer's session | runs the same CLI in the same working tree, bound by no guard; writes task and defect records; may add entries at the same time as the conductor |
| git | read for the content of HEAD, the index, the hooks and the state of the work tree; written only by the two commits of C010-COMP-009 |
| GitHub CLI `gh` | started by the shell of Claude Code after the bash guard allowed the command; never by a process of the CLI or of the sdd MCP server (C010-CON-03) |
| OpenCode, Copilot VS Code | get the same texts and the same CLI; no pull request view (C010-IF-011 §6) |

Trust boundary: the CLI cannot tell who calls it, so the author of an entry is a claim (C010-NG-07). What it can hold is that no entry
stands in P-01's name without words and a logged answer, that a change of an entry is noticed, and that only named kinds of edit
reach a commit.

## 2. Component catalogue

### C010-COMP-001 — CLI front-end
- **Name:** `src/cli/commands.ts` (`COMMANDS`), `src/cli/run.ts`, `src/cli/writing-commands.ts`, `src/cli/errors.ts`
- **Status:** modified
- **Responsibility:** as before, plus: parse and route the commands and options of C010-IF-001, a positional that repeats
  (`commit`) and paired repeated options among them; accept the file form of every free-text option through C010-COMP-002;
  print the clock; carry the codes of `../50-interfaces/errors.md`; run the text check of C020-IF-005, which CHG-020 puts into
  `checkOptions()`, on every option that C010-IF-009 §4 marks, after the text files and the required options (*revised 2026-12-14*)
- **Realizes:** C010-REQ-401, C010-REQ-405
- **Interfaces:** C010-IF-001
- **Depends on:** C010-COMP-002, C010-COMP-003, C010-COMP-004, C010-COMP-006, C010-COMP-007, C010-COMP-008, C010-COMP-009, C010-COMP-010, C010-COMP-011
- **Owned data:** none (command table, writing list, error catalogue)
- **Evidence:** survey E-25 (`src/cli/commands.ts:568` › `ROWS`, the free-text options, layer: grep); survey E-26 (`src/cli/run.ts:156` › `execute`, options from argv only, layer: grep); E-137 (`src/cli/errors.ts:16` › `CATALOGUE`, layer: grep); architect check f5e0fe85 (`src/cli/commands.ts:796` › `checkOptions`, called by `src/cli/run.ts:149` › `execute` before the workspace lookup, the place of the text check of CHG-020, layer: grep)

### C010-COMP-002 — Text input
- **Name:** new modules `src/cli/text-options.ts` (data) and `src/cli/text-input.ts` (reader)
- **Status:** new
- **Responsibility:** hold the list of free-text options as data for the parser and the guard, with the mark of those that the text check
  of C020-IF-005 reads (*revised 2026-12-14*); read, decode and check a text file before the command writes anything; keep `.sdd/_texts/`
  out of git
- **Realizes:** C010-REQ-401, C010-REQ-402, C010-REQ-403, C010-NFR-301
- **Interfaces:** C010-IF-009
- **Depends on:** C010-COMP-011
- **Owned data:** none (the folder `.sdd/_texts/` holds files of the agents and the implementer)

### C010-COMP-003 — State log engine
- **Name:** new module `src/records/`: log store, log check, lock, item states, sources, overview page
- **Status:** new
- **Responsibility:** the only writer of the state log: lock, check, add all entries of a call or none, write the head and the page
  (C010-IF-003); give the present state, the severity, the first date and the standing waivers of the items of a phase to every reader;
  refuse a state change by the wrong author or from the wrong state, and an entry of P-01 without words or source, the change questions
  log among the sources
- **Realizes:** C010-REQ-103, C010-REQ-105, C010-REQ-107, C010-REQ-109, C010-REQ-110, C010-REQ-111, C010-REQ-112, C010-REQ-113
- **Interfaces:** C010-IF-002, C010-IF-003
- **Depends on:** C010-COMP-005, C010-COMP-011
- **Owned data:** State log, Entry, Overview page, state of an Item

### C010-COMP-004 — Review registrar
- **Name:** new module `src/records/review.ts`
- **Status:** new
- **Responsibility:** tell the review files in `reviews/` from other files by their name; check a review file against the rules F1 to F13 and
  name every departure, a secret among them; hand the entries of a registration to C010-COMP-003; compare the review files of a phase
  with what was registered (not registered, changed, missing); count the reviews of a phase and give the next name
- **Realizes:** C010-REQ-103, C010-REQ-104, C010-REQ-106
- **Interfaces:** C010-IF-004
- **Depends on:** C010-COMP-003, C010-COMP-005, C010-COMP-011
- **Owned data:** none (the critic owns the files)

### C010-COMP-005 — Old reader
- **Name:** `src/gate/critic-parse.ts` › `criticFindings()`, with a new function that names what it cannot read
- **Status:** modified
- **Responsibility:** read the findings of an old report by the rules of before CHG-010, unchanged; tell whether a change is an
  old-report change; name each entry that the rules do not read as written, and say when tables repeat open findings (C010-IF-004 §7)
- **Realizes:** C010-REQ-114, C010-REQ-116
- **Interfaces:** C010-IF-004
- **Depends on:** C010-COMP-011
- **Owned data:** none
- **Evidence:** survey E-01 (`src/gate/critic-parse.ts:35` › `criticFindings`, headings only, layer: grep); survey E-06 (`src/gate/critic-parse.ts:27` › `criticFindings`, two callers, layer: serena)

### C010-COMP-006 — Gate engine
- **Name:** `src/gate/gate.ts` › `gateSummary()`, `approvalBlockers()`, `approve()`, `record()`
- **Status:** modified
- **Responsibility:** run the approval checks one after the other for an approval and all of them for the summary, the blockers of earlier
  phases among them, and mark those that stop only the gate commit, the entry that the walk of C018-IF-003 finds listed among the causes of
  the summary (*revised 2026-12-14, D-004*); resolve the items of a waiver and what one by path covers; take a gate
  as source of a revision or a stop only while it is open, its phase in review or in an open correction; print the summary of C010-IF-006 §4 on top of the lines of CHG-004; write waivers and the decision of every gate event through
  C010-COMP-003 and the row with the two labelled texts; check the defects that a revision names; record gate G0 with the
  hash of the approved text
- **Realizes:** C010-REQ-106, C010-REQ-110, C010-REQ-205, C010-REQ-206, C010-REQ-208, C010-REQ-209, C010-REQ-210, C010-REQ-212, C010-REQ-213, C010-REQ-215, C010-REQ-306, C010-REQ-307, C010-REQ-308
- **Interfaces:** C010-IF-001, C010-IF-006, C010-IF-008
- **Depends on:** C010-COMP-003, C010-COMP-004, C010-COMP-005, C010-COMP-007, C010-COMP-008, C010-COMP-009, C010-COMP-010, C010-COMP-011
- **Owned data:** approval fields and Gate log of `change.md`; status and Approval section of the constitution
- **Evidence:** E-101 (`src/gate/gate.ts:138` › `approvalBlockers`, only open blockers, any waived text, layer: grep); E-102 (`src/gate/gate.ts:161` › `approve`, one shared note, layer: grep); E-109 (`src/gate/gate.ts:184` › `record`, layer: grep); survey E-17 (`src/gate/gate.ts:99` › `gateSummary`, constant waiver line, layer: grep)

### C010-COMP-007 — Approval hash engine
- **Name:** `src/gate/hash.ts` › `phaseHash()`, `idHashes()`, `recordApproval()`; `src/gate/stale.ts` › `staleCheck()`
- **Status:** modified
- **Responsibility:** compute rule 1 and rule 2 side by side; store rule, file hashes and ID hashes at an approval; tell for each
  comparison which rule it takes, and refuse an unknown one; tell whether a phase is approved as it stands; name the phases whose links are
  not protected
- **Realizes:** C010-REQ-201, C010-REQ-202, C010-REQ-203, C010-REQ-204, C010-REQ-218
- **Interfaces:** C010-IF-005
- **Depends on:** C010-COMP-011
- **Owned data:** `approvals.json`
- **Evidence:** E-142 (`src/gate/hash.ts:74` › `phaseHash`, every file but the generated ones, no rule number, layer: grep); survey E-10 (`src/model/graph.ts:169` › `parseFile`, ID hash of the body only, layer: grep); architect check (`src/gate/stale.ts:21` › `staleCheck`, compares with `approved_hash` of `change.md`, layer: grep)

### C010-COMP-008 — Change-set engine
- **Name:** `src/gate/revise.ts` and the modules that CHG-004 adds for changed IDs, review baselines and packs (C004-COMP-003)
- **Status:** modified
- **Responsibility:** as before, plus: compare by the rule of the stored record; store the rule with a review baseline; put the fixed
  findings, the next review name and the next finding ID into the pack
- **Realizes:** C010-REQ-115, C010-REQ-202, C010-REQ-203
- **Interfaces:** C010-IF-004, C010-IF-005
- **Depends on:** C010-COMP-003, C010-COMP-005, C010-COMP-007, C010-COMP-011
- **Owned data:** `review-baseline.json`, `packs/` (as before)
- **Evidence:** E-141 (`.sdd/004-cost-and-token-efficiency/10-spec/50-interfaces/input-pack.md:30` › `§1`, baselines without a rule number, open findings by the old words, layer: grep); architect check (`src/gate/revise.ts:19` › `impact`, layer: grep)

### C010-COMP-009 — Record committer
- **Name:** `src/gate/commit.ts` › `commitPreconditions()`, `commitApproval()`, extended to both kinds of commit; `walkChange()` of CHG-018
  unchanged
- **Status:** modified
- **Responsibility:** judge the open edits of a named file by its class, or take it as part of a phase that is approved as it stands; read
  the two commit settings of the constitution; build a commit from the checked bytes on an index of its own, with the `pre-commit` hook as a
  veto, also as the first commit of a repository, and again when the branch moved; choose the files of a gate commit, those that a revision
  removed among them, and name what it removes, leaves out or could not commit; name before the approval what stops a gate commit: first
  the walk of C018-IF-003, which ends the call alone, then every other cause in one refusal (*revised 2026-12-14, D-004*)
- **Realizes:** C010-REQ-406, C010-REQ-407, C010-REQ-408, C010-REQ-410, C010-REQ-411, C010-NFR-202
- **Interfaces:** C010-IF-010
- **Depends on:** C010-COMP-003, C010-COMP-004, C010-COMP-007, C010-COMP-011
- **Owned data:** none
- **Evidence:** E-105 (`src/gate/commit.ts:25` › `commitPreconditions`, layer: grep); E-106 (`src/gate/commit.ts:34` › `commitApproval`, the whole change folder, layer: grep); architect check f5e0fe85 (`src/gate/commit.ts:61` › `commitPreconditions`, the walk of `:30` › `walkChange` before the first git call, then one reason per refusal; `src/cli/commands.ts:187` › `gateApprove`, these preconditions before `approvalBlockers()`, layer: grep)

### C010-COMP-010 — Tracking engine
- **Name:** `src/tracking/task.ts` › `setTask()`, `src/tracking/defect.ts`
- **Status:** modified
- **Responsibility:** replace single values of a task report without a status; keep the blocked reason and the failing run in fields of
  their own, also in a lite plan; add evidence and a cause to an open defect; require the role of a reporter
- **Realizes:** C010-REQ-301, C010-REQ-302, C010-REQ-303, C010-REQ-304, C010-REQ-305, C010-REQ-309, C010-REQ-310
- **Interfaces:** C010-IF-007, C010-IF-008
- **Depends on:** C010-COMP-011
- **Owned data:** task reports; Defect with evidence and cause
- **Evidence:** E-111 (`src/tracking/task.ts:113` › `setTask`, layer: grep); E-110 (`src/tracking/defect.ts:20` › `write`, one flow map per defect, layer: grep); survey E-33 (`src/tracking/defect.ts:39` › `closeDefect`, layer: grep)

### C010-COMP-011 — Workspace model and lint engine
- **Name:** `src/model/`, `src/lint/engine.ts`, `src/trace/`, `src/workspace/` (`layout.ts`, `status.ts`, `change-md.ts`, `init.ts`)
- **Status:** modified
- **Responsibility:** as before, plus: keep the folder `reviews/` and the change questions log out of the graph, so out of lint and trace, and
  hand the review files, that log and `state-log.jsonl` to LINT-SEC-001 alone; keep with `--phase` the findings of the rules of that phase; know the root folder
  `_texts/`; copy the new defect keys into the registry; keep the date of a marker in `85-open-items.md`
- **Realizes:** C010-REQ-205, C010-REQ-209, C010-REQ-302, C010-REQ-403
- **Interfaces:** C010-IF-003, C010-IF-005, C010-IF-006, C010-IF-007
- **Depends on:** none
- **Owned data:** `registry.json`, status block of `SDD.md`, trace files (as before); date of a Marker
- **Evidence:** survey E-14 (`src/lint/engine.ts:217` › `lintWorkspace`, a finding counts by its path, layer: grep); E-103 (`src/workspace/status.ts:117` › `changeEntry`, fixed list of defect fields, layer: grep); E-135 (`src/workspace/layout.ts:2` › `ROOT_FILES`, layer: grep); architect check (`src/model/graph.ts:269` › `buildChangeGraph`, parses every Markdown file of a change folder, layer: grep)

### C010-COMP-012 — Guard cores
- **Name:** `src/hooks/guard-bash.ts` › `decideBash()`, `src/hooks/guard-path.ts` › `decidePath()`
- **Status:** modified
- **Responsibility:** as before, the bash guard core as C013-COMP-001 and C018-COMP-002 leave it, plus: decide the added git shapes, version
  probes and pull request rows per caller; name the file form where a free text holds a form that the shell could alter, and refuse a free
  text that Git Bash would turn into a path; name the cause of a refusal where no refusal text of CHG-018 gives it, and build the text after
  `Allowed:` per caller from the text of CHG-018 (*revised 2026-12-14, D-002, D-003*); close the files of the state log to every agent and
  the review files to every agent but the critic
- **Realizes:** C010-REQ-501, C010-REQ-502, C010-REQ-505, C010-REQ-506, C010-REQ-507, C010-NFR-201
- **Interfaces:** C010-IF-011
- **Depends on:** C010-COMP-002
- **Owned data:** none (exported rows)
- **Evidence:** E-117 (`src/hooks/guard-bash.ts:400` › `decideBash`, three callers, one option, layer: grep); E-118 (`src/hooks/guard-bash.ts:292` › `VERSION_PROBES`, exported rows, layer: grep); E-115 (`src/hooks/guard-path.ts:56` › `decidePath`, folder rule only, layer: grep); architect check f5e0fe85 (`src/hooks/guard-bash.ts:40` › `ALLOWED`, the text of C018-IF-001 with `not install or serena-launch`; `:852` › `decideBash`, row 5 of CHG-018 before the entries and rows 6 to 11 after them, layer: grep)

### C010-COMP-013 — Guard callers
- **Name:** `sdd guard-bash` and `sdd guard-path` (`src/cli/commands.ts`), `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`, `src/mcp/tools/files.ts`
- **Status:** modified
- **Responsibility:** pass their name to the bash guard core, as the Claude Code hook does since CHG-013 (C013-COMP-002), and from the sdd MCP
  server to the path guard core that the agent is not known; nothing else changes
- **Realizes:** C010-REQ-502, C010-REQ-507, C010-NFR-201
- **Interfaces:** C010-IF-011
- **Depends on:** C010-COMP-012
- **Owned data:** none
- **Evidence:** E-117 (`src/mcp/tools/shell.ts:235` › `run`, the server starts what the guard allows, layer: grep); architect check (`src/hooks/copilot.ts:207` › `decideArchitect`, no caller mark, layer: grep)

### C010-COMP-014 — OpenCode rule generator
- **Name:** `scripts/generate/emit/opencode-permissions.ts` › `editRules()`, `bashRules()`, `GLOB_GAPS`; `plugins/architect/targets/opencode.json`
- **Status:** modified
- **Responsibility:** generate the rules of C010-IF-011 §7 from the exported rows of the guard, without those for hook callers only
- **Realizes:** C010-REQ-501, C010-REQ-502, C010-REQ-507
- **Interfaces:** C010-IF-011
- **Depends on:** C010-COMP-012
- **Owned data:** the permission lists of the mapping table
- **Evidence:** E-119 (`scripts/generate/emit/opencode-permissions.ts:58` › `bashRules`, layer: grep)

### C010-COMP-015 — Conductor and its skills
- **Name:** `plugins/architect/agents/sdd-conductor.md`; skills `gate-protocol` with its host variants, `interview-protocol`, `phase-ideation`, `phase-spec`, `phase-plan`; commands `gate.md`, `revise.md`, `decide.md`, `init.md`
- **Status:** modified
- **Responsibility:** as before, plus, inside the existing steps (C004-CON-03): record fixes, waivers and decisions at once, with P-01's answer
  in the questions log that the state of the change gives (the rule of `interview-protocol` §5 that no round follows G3 goes); show one
  acceptance list, take the step for each point that P-01 does not accept, and ask the gate question when no cause is left that holds it
  back; pass P-01's whole answer as his words, by file, also when he orders a revision with `revise.md`; commit records of a change that
  awaits no gate, a missing gate commit included; write no review; answer on pull requests from a read of the same turn; read the time
  with the clock verb and give date and IDs in the briefs of agents without a shell. *Revised 2026-12-14 (CHG-020, D-004):* the texts start
  from those of CHG-020 (C020-IF-006); on a scheduling host an answer to the acceptance list counts only where C020-IF-006 §2 says, and
  P-01's confirmation of a revision request goes to `--note` of `change revise` (C010-IF-009 §4); no gate question while the walk of
  C018-IF-003 finds an entry in the change folder (C010-IF-006 §3)
- **Realizes:** C010-REQ-108, C010-REQ-207, C010-REQ-211, C010-REQ-214, C010-REQ-217, C010-REQ-219, C010-REQ-409, C010-REQ-503, C010-REQ-602
- **Interfaces:** C010-IF-001, C010-IF-006, C010-IF-009, C010-IF-010, C010-IF-012
- **Depends on:** C010-COMP-001, C010-COMP-012, C010-COMP-016, C010-COMP-017
- **Owned data:** questions logs (as before), the change questions log
- **Evidence:** E-127 (`plugins/architect/agents/sdd-conductor.md:63` › `Hard rules`, Bash for `sdd`, git and versions only, layer: grep); E-143 (`plugins/architect/skills/gate-protocol/SKILL.md:63` › `Record`, one note per decision, layer: grep); C020-IF-006 §2 and §4 (the host wiring and the confirmation of a revision that CHG-020 writes into these texts, CHG-020 spec)

### C010-COMP-016 — Critic and critique rubrics
- **Name:** `plugins/architect/agents/sdd-critic.md`, skill `critique-rubrics`
- **Status:** modified
- **Responsibility:** write each review as one new file in the strict form, register it and correct what the registration names; give results
  for the findings of the pack, in a fix check only for those of the brief; in an old-report change go on with the old report
- **Realizes:** C010-REQ-101, C010-REQ-102, C010-REQ-601, C010-REQ-602
- **Interfaces:** C010-IF-004, C010-IF-012
- **Depends on:** C010-COMP-001
- **Owned data:** Review file
- **Evidence:** E-128 (`plugins/architect/skills/critique-rubrics/SKILL.md:33` › `Findings`, six fields with a Status, layer: grep); survey E-48 (`plugins/architect/agents/sdd-critic.md:7` › `tools`, no Edit, layer: grep)

### C010-COMP-017 — Other agents and sdd-conventions
- **Name:** `plugins/architect/agents/sdd-auditor.md`, `sdd-researcher.md`, `sdd-options-analyst.md` and the other author agents; skills `sdd-conventions`, `research-protocol`, `options-analysis`
- **Status:** modified
- **Responsibility:** ask of each agent only what its tools allow; carry the rule on times and dates to all; list the new files and commands in
  the layout and in the files that only the CLI writes
- **Realizes:** C010-REQ-601, C010-REQ-602
- **Interfaces:** C010-IF-012
- **Depends on:** C010-COMP-001
- **Owned data:** none
- **Evidence:** survey E-49 (`plugins/architect/agents/sdd-auditor.md:7` › `tools`, Write without a use, layer: grep); E-123 (`scripts/check/tools.mjs:7` › `if09Rows`, reads the archived table, layer: grep)

### C010-COMP-018 — Templates and constitution
- **Name:** `plugins/architect/templates/{full,lite}/20-plan/handoff.md`, the hand-off part of skill `planning`, `plugins/architect/templates/constitution/constitution.md`, `.sdd/_constitution/constitution.md`
- **Status:** modified
- **Responsibility:** the reporting commands in the file form; the row on record commits, the sentence below it and the Quality bar on
  rejected blockers, in the words that P-01 approves at G0
- **Realizes:** C010-REQ-216, C010-REQ-219, C010-REQ-404
- **Interfaces:** C010-IF-008, C010-IF-010
- **Depends on:** none
- **Owned data:** template text
- **Evidence:** E-145 (`.sdd/_constitution/constitution.md:86` › `Version control`, one row, read by no source line, layer: grep); architect check (`plugins/architect/templates/full/20-plan/handoff.md:24` › `Reporting protocol`, note as an argument, layer: grep)

### C010-COMP-019 — User documentation and doctor text
- **Name:** `plugins/architect/README.md`, `README.md`, `CHANGELOG.md`, `SAFETY.md`, `plugins/architect/commands/doctor.md`
- **Status:** modified
- **Responsibility:** recommend a GitHub token that can only read, without a check; describe review files, overview page, text files, the two
  commits, that the `pre-commit` hook can stop them and that hooks on the message do not run; the release notes of C010-DOD-012; one
  sentence in `SAFETY.md` beside those of C013-REQ-107: for free text of an `sdd` command the message names the file form, and in Bash on
  Windows a text that Git Bash takes for a path is refused in quotes too
- **Realizes:** C010-REQ-407, C010-REQ-504, C010-REQ-506
- **Interfaces:** C010-IF-011
- **Depends on:** none
- **Owned data:** documentation text
- **Evidence:** architect check (`plugins/architect/README.md:51` › `Optional tools`, the section that gains the text, layer: grep); architect check (`plugins/architect/commands/doctor.md:1` › `doctor`, no word on GitHub, layer: grep)

## 3. Runtime flows

| Flow | Steps | Realizes |
|---|---|---|
| F1 | The critic writes a review file, registers it, corrects what is named and registers again; after a fix round the pack names the fixed findings, and the re-review gives results that set the states | C010-REQ-101, C010-REQ-102, C010-REQ-103, C010-REQ-104, C010-REQ-105, C010-REQ-115; C010-TS-101 to C010-TS-117, C010-TS-152 to C010-TS-154, C010-TS-157, C010-TS-160, C010-TS-161, C010-TS-166 |
| F2 | The conductor records a fix, a waiver or a decision between gates: answer logged, command, lock, log check, entries, head, page | C010-REQ-105, C010-REQ-107, C010-REQ-108, C010-REQ-109, C010-REQ-110, C010-REQ-111, C010-REQ-112, C010-REQ-113, C010-REQ-212; C010-TS-120 to C010-TS-124, C010-TS-126 to C010-TS-145, C010-TS-155, C010-TS-156, C010-TS-158, C010-TS-162 to C010-TS-164, C010-TS-241, C010-TS-258 |
| F3 | `sdd gate show`: changed files and IDs, figures of the phase, reviews and earlier phases, states from the log or the old report, open items with dates, proposals, every cause of refusal | C010-REQ-106, C010-REQ-114, C010-REQ-116, C010-REQ-205, C010-REQ-206, C010-REQ-208, C010-REQ-209, C010-REQ-212; C010-TS-146 to C010-TS-151, C010-TS-159, C010-TS-222 to C010-TS-233, C010-TS-259, C010-TS-264 to C010-TS-266 |
| F4 | A gate: causes settled, acceptance list, a step for each point not accepted, gate question, approval with waivers and decision, gate commit with the files left out | C010-REQ-106, C010-REQ-205, C010-REQ-206, C010-REQ-207, C010-REQ-210, C010-REQ-211, C010-REQ-213, C010-REQ-214, C010-REQ-217, C010-REQ-410, C010-REQ-411, C010-NFR-202; C010-TS-118, C010-TS-119, C010-TS-125, C010-TS-165, C010-TS-215 to C010-TS-221, C010-TS-234 to C010-TS-248, C010-TS-260, C010-TS-261, C010-TS-263, C010-TS-268, C010-TS-269, C010-TS-437 to C010-TS-441, C010-TS-445 to C010-TS-447 |
| F5 | `sdd stale check` and the change lists compare by the rule of the stored hash | C010-REQ-201, C010-REQ-202, C010-REQ-203, C010-REQ-204, C010-REQ-218; C010-TS-201 to C010-TS-214, C010-TS-256 |
| F6 | A defect gets evidence and a cause; a revision names it, with P-01's words where the cause is not confirmed | C010-REQ-302, C010-REQ-305, C010-REQ-306, C010-REQ-307, C010-REQ-308, C010-REQ-310; C010-TS-305 to C010-TS-307, C010-TS-314 to C010-TS-327, C010-TS-329, C010-TS-330, C010-TS-332 |
| F7 | Gate G0 recorded with the hash of the text; then records committed under its rule, a missing gate commit among them | C010-REQ-215, C010-REQ-216, C010-REQ-219, C010-REQ-406, C010-REQ-407, C010-REQ-408, C010-REQ-409, C010-NFR-202; C010-TS-249 to C010-TS-255, C010-TS-257, C010-TS-262, C010-TS-417 to C010-TS-436, C010-TS-442 to C010-TS-444, C010-TS-447 to C010-TS-451 |
| F8 | A text with shell characters: refused as an argument with the file form as the way out, written to a file, read by the CLI, recorded unchanged | C010-REQ-401, C010-REQ-402, C010-REQ-403, C010-REQ-506, C010-NFR-301; C010-TS-401 to C010-TS-412, C010-TS-519 to C010-TS-522 |
| F9 | The guards decide a command or a write by caller; the conductor answers on a pull request from the output | C010-REQ-501, C010-REQ-502, C010-REQ-503, C010-REQ-505, C010-REQ-507, C010-NFR-201; C010-TS-501 to C010-TS-513, C010-TS-517, C010-TS-518, C010-TS-523 to C010-TS-525 |

No runtime flow of their own: C010-REQ-301, C010-REQ-303, C010-REQ-304 and C010-REQ-309 (one write by C010-COMP-010; C010-TS-301 to C010-TS-304, C010-TS-308
to C010-TS-313, C010-TS-328, C010-TS-331), C010-REQ-405 (C010-TS-415, C010-TS-416), and the texts of C010-REQ-404, C010-REQ-504, C010-REQ-601 and C010-REQ-602 (C010-TS-413,
C010-TS-414, C010-TS-514 to C010-TS-516, C010-TS-601 to C010-TS-608).

## 4. Data view

| Entity | Owner | Store | Written by | Read by | Retention |
|---|---|---|---|---|---|
| State log | C010-COMP-003 | `<change>/state-log.jsonl`, `state-log.head` | registration, `item set`, `decision add`, gate events | C010-COMP-006, C010-COMP-008, C010-COMP-009 | entries are only added; moves with the change at archive |
| Overview page | C010-COMP-003 | `<change>/state-overview.md` | the same calls | P-01 | rewritten with each entry |
| Change questions log | C010-COMP-015 | `<change>/questions-log.md` | the conductor, while no phase is open | C010-COMP-003, P-01 | rounds are only added; moves with the change at archive |
| Review file | C010-COMP-016 | `<change>/reviews/` | the critic, once | P-01, the authors, C010-COMP-004, C010-COMP-008 | never changed after registration |
| Approval record | C010-COMP-007 | `approvals.json` | `gate approve` | C010-COMP-006, C010-COMP-008, C010-COMP-009 | last approval per phase, with rule and file hashes |
| Review baseline | C010-COMP-008 | `review-baseline.json` | `review-baseline` | C010-COMP-008 | as before, with the rule |
| Defect | C010-COMP-010 | `defects` of `change.md`, copy in `registry.json` | `defect` commands | C010-COMP-006, P-01 | evidence is added, a cause replaced |
| Task report | C010-COMP-010 | task file or lite `plan.md` | `task set` | C010-COMP-011 | each value replaced |
| Approval of the constitution | C010-COMP-006 | a row of `_constitution/constitution.md` | `gate constitution` | C010-COMP-009 | rows are only added |
| Date of a marker | C010-COMP-011 | `85-open-items.md` | `trace --write`, `check` | C010-COMP-006 | as long as the marker stands |
| Text file | its author | `.sdd/_texts/` | agents, implementer | C010-COMP-002 | not the CLI's; outside git |
| Waivers recorded before CHG-010 | C010-COMP-006 | `waivers` of `change.md` and `registry.json` | nobody any more | P-01 | kept |

## 5. Deployment view

Unchanged shape: one Node.js process per call (C001-CON-12), the bundle `plugins/architect/scripts/sdd.mjs` on Claude Code, its copy in the
Copilot package, `architect-sdd` on OpenCode and VS Code. Nothing new is installed; git is needed for commits only. All sessions of one
workspace must run a CLI that knows hash rule 2 and the state log: an older one marks phases approved by rule 2 as stale and
adds no entry (release notes, C010-DOD-012).

This repository's gates run the installed release. CHG-010 itself and CHG-004 and CHG-008 hold old reports, so they stay old-report changes to
their end; the first change with review files is one that starts after the release is installed. From the day of the update their
waivers and decisions are recorded with P-01's answers in the change questions log when no phase is open, so that the approvals by hash
rule 1 stay valid (C010-REQ-108; C010-TS-162).

## 6. Cross-cutting concerns

| Concern | Approach |
|---|---|
| Integrity of records | One writer module under one lock (C010-CON-09); a chain of hashes inside the log and the head beside it; every reader checks first; a failed check stops approvals and entries, never guesses |
| Attribution | Author, source and words in each entry; the schema refuses pairs that the state machine excludes, so a line written by hand fails the same way. A text that starts with the mark of a prompt that P-01 did not type is refused in every option that holds his words or the reason beside them (C010-IF-009 §4; C020-IF-005; *revised 2026-12-14*) |
| Security, commands | Exact rows per caller; a caller without a name gets less (C010-IF-011 §6); `gh` rows in a list that neither the generator nor the server reads (C010-CON-11); the shell starts `gh`, never an sdd process (C010-CON-03) |
| Security, content | Output of `gh`, review files, text files and questions logs are data (C010-CON-08); a text file comes only from below `.sdd/`. LINT-SEC-001 reads review files, the change questions log and the state log: a secret in a quote is reported by the write hook, and the registration refuses the file while it can still be corrected; one in the state log or the change questions log refuses every gate of the change. An entry cannot be taken back, so a secret in P-01's words needs a rewrite of the git history, as in the Gate log |
| Error handling | Refusals before the first write; all entries of a call or none; after the entries stand, a failed head or page is a warning, so nobody repeats the call; a failed write of `change.md` after the entries is ERR-CLI-017, and the call can be repeated |
| Concurrency | The lock covers the state log and, in a gate event, the write of `change.md`. C001-CON-11 stays for the other files. A commit checks that HEAD did not move and is made again on the new HEAD when it did; staged work of another session is neither taken nor a reason to refuse (C010-IF-010 §4, §5) |
| Compatibility | Rule 1 stays for stored hashes without a number; the old reader stays for old reports; old defects and task reports stay valid; rows, waivers and reports written before are not touched (C010-CON-05); a minor release of the CLI in SemVer terms, apart from `defect add`, which needs `--by` |
| Performance | The log check reads one file of some hundred lines per change; hashing by two rules reads each file once; the bash guard gains list lookups and the path guard two comparisons; limits as in `30-nfr/nfr.md` |
| Portability | Link and path tests through `src/io/paths.ts`; shell rules by dialect, the one on a `/` in free text by platform; git and its hook started through the executable lookup of C002-IF-007 |
| Observability | `SDD_DEBUG` events: `state-log.lock` (waited ms), `state-log.append` (entries), `review.check` (departures), `text.read` (encoding, bytes), `commit.build` (files), `guard.rule` (row or rule) |
| Configuration | Two rows of the constitution (C010-IF-010 §1); no other setting |
| Size | Rules go into existing steps (C010-CON-06); the strict form takes the place of the old form in `critique-rubrics`, which keeps two lines on old-report changes |

## 7. Constraints

`constraints.md` (C010-CON-09 to C010-CON-14) and `../10-context/scope.md` §4 (C010-CON-01 to C010-CON-08).

## 8. Diagrams

### 8.1 Component view

Edges follow `Depends on`; dotted edges reach stores and programs outside the components.

```mermaid
flowchart LR
  P01(["P-01"]) --> C010_COMP_015["Conductor and its skills"]
  C010_COMP_015 --> C010_COMP_001["CLI front-end"]
  C010_COMP_015 --> C010_COMP_012["Guard cores"]
  C010_COMP_015 --> C010_COMP_016["Critic and critique rubrics"]
  C010_COMP_015 --> C010_COMP_017["Other agents and sdd-conventions"]
  C010_COMP_016 --> C010_COMP_001
  C010_COMP_017 --> C010_COMP_001
  C010_COMP_001 --> C010_COMP_002["Text input (new)"]
  C010_COMP_001 --> C010_COMP_003["State log engine (new)"]
  C010_COMP_001 --> C010_COMP_004["Review registrar (new)"]
  C010_COMP_001 --> C010_COMP_006["Gate engine"]
  C010_COMP_001 --> C010_COMP_007["Approval hash engine"]
  C010_COMP_001 --> C010_COMP_008["Change-set engine"]
  C010_COMP_001 --> C010_COMP_009["Record committer"]
  C010_COMP_001 --> C010_COMP_010["Tracking engine"]
  C010_COMP_001 --> C010_COMP_011["Workspace model and lint engine"]
  C010_COMP_002 --> C010_COMP_011
  C010_COMP_003 --> C010_COMP_005["Old reader"]
  C010_COMP_003 --> C010_COMP_011
  C010_COMP_004 --> C010_COMP_003
  C010_COMP_004 --> C010_COMP_005
  C010_COMP_004 --> C010_COMP_011
  C010_COMP_005 --> C010_COMP_011
  C010_COMP_006 --> C010_COMP_003
  C010_COMP_006 --> C010_COMP_004
  C010_COMP_006 --> C010_COMP_005
  C010_COMP_006 --> C010_COMP_007
  C010_COMP_006 --> C010_COMP_008
  C010_COMP_006 --> C010_COMP_009
  C010_COMP_006 --> C010_COMP_010
  C010_COMP_006 --> C010_COMP_011
  C010_COMP_007 --> C010_COMP_011
  C010_COMP_008 --> C010_COMP_003
  C010_COMP_008 --> C010_COMP_005
  C010_COMP_008 --> C010_COMP_007
  C010_COMP_008 --> C010_COMP_011
  C010_COMP_009 --> C010_COMP_003
  C010_COMP_009 --> C010_COMP_004
  C010_COMP_009 --> C010_COMP_007
  C010_COMP_009 --> C010_COMP_011
  C010_COMP_010 --> C010_COMP_011
  C010_COMP_012 --> C010_COMP_002
  C010_COMP_013["Guard callers"] --> C010_COMP_012
  C010_COMP_014["OpenCode rule generator"] --> C010_COMP_012
  C010_COMP_018["Templates and constitution"]
  C010_COMP_019["User documentation and doctor text"]
  C010_COMP_003 -.-> LOG[("state-log.jsonl, state-log.head, state-overview.md")]
  C010_COMP_016 -.->|writes once| REV[("reviews/")]
  C010_COMP_004 -.->|reads| REV
  C010_COMP_002 -.->|reads| TXT[(".sdd/_texts/")]
  C010_COMP_009 -.-> GIT[["git"]]
```

### 8.2 F1 — Review, registration and re-review

```mermaid
sequenceDiagram
  %% F1 realizes C010-REQ-101 to C010-REQ-105, C010-REQ-115, C010-TS-101 to C010-TS-117, C010-TS-152 to C010-TS-154, C010-TS-157, C010-TS-160, C010-TS-161, C010-TS-166
  participant C010_COMP_015 as Conductor and its skills
  participant C010_COMP_016 as Critic and critique rubrics
  participant C010_COMP_004 as Review registrar
  participant C010_COMP_003 as State log engine
  participant C010_COMP_008 as Change-set engine
  C010_COMP_015->>C010_COMP_016: brief, first critique of a phase
  C010_COMP_016->>C010_COMP_016: write reviews/10-spec-r1.md as a whole
  C010_COMP_016->>C010_COMP_004: sdd review register NNN file
  alt departures from the strict form, or a secret
    C010_COMP_004-->>C010_COMP_016: ERR-CLI-024, every departure with line and rule, nothing recorded
    C010_COMP_016->>C010_COMP_016: write the file again
    C010_COMP_016->>C010_COMP_004: sdd review register NNN file
  end
  C010_COMP_004->>C010_COMP_003: review entry, one open entry per finding
  C010_COMP_003-->>C010_COMP_016: registered
  C010_COMP_016-->>C010_COMP_015: digest and path
  Note over C010_COMP_015,C010_COMP_003: fix round, each fixed finding recorded as in F2
  C010_COMP_015->>C010_COMP_008: sdd pack NNN --phase 10-spec --since review
  C010_COMP_008->>C010_COMP_003: open and fixed findings of the phase
  C010_COMP_008-->>C010_COMP_015: pack with what was changed and where, next review name, next finding ID
  C010_COMP_015->>C010_COMP_016: re-review, brief naming the pack
  C010_COMP_016->>C010_COMP_016: write reviews/10-spec-r2.md with new findings and results
  C010_COMP_016->>C010_COMP_004: sdd review register NNN file
  C010_COMP_004->>C010_COMP_003: review, new findings open, results resolved or open
  Note over C010_COMP_003: a finding without a result keeps its state
```

### 8.3 F2 — An entry between gates

```mermaid
sequenceDiagram
  %% F2 realizes C010-REQ-105, C010-REQ-107 to C010-REQ-113, C010-REQ-212, C010-TS-120 to C010-TS-124, C010-TS-126 to C010-TS-145, C010-TS-155, C010-TS-156, C010-TS-158, C010-TS-162 to C010-TS-164, C010-TS-241, C010-TS-258
  actor P01 as P-01
  participant C010_COMP_015 as Conductor and its skills
  participant C010_COMP_001 as CLI front-end
  participant C010_COMP_003 as State log engine
  P01->>C010_COMP_015: I accept CR-2, we fix it in the plan
  C010_COMP_015->>C010_COMP_015: answer into the log of the open phase, or the change questions log, with a question ID
  C010_COMP_015->>C010_COMP_001: sdd item set NNN 10-spec --item CR-2 --state waived --by P-01 --note-file path --source Q-id
  C010_COMP_001->>C010_COMP_003: state change with words and source
  C010_COMP_003->>C010_COMP_003: create state-log.lock, wait up to 10 s
  C010_COMP_003->>C010_COMP_003: read log and head, log check
  alt another call holds the lock, or the log was changed
    C010_COMP_003-->>C010_COMP_015: ERR-CLI-029 or ERR-CLI-028 with the place, nothing written
  else author, state, item or source does not fit
    C010_COMP_003-->>C010_COMP_015: ERR-CLI-026, ERR-CLI-030 or ERR-CLI-027, nothing written
  else all checks pass
    C010_COMP_003->>C010_COMP_003: log with the new lines, one atomic rewrite
    C010_COMP_003->>C010_COMP_003: head, then overview page, release the lock
    C010_COMP_003-->>C010_COMP_015: CR-2 open to waived, or WARN-CLI-005 when head or page failed
  end
```

### 8.4 F3 — Gate summary

```mermaid
sequenceDiagram
  %% F3 realizes C010-REQ-106, C010-REQ-114, C010-REQ-116, C010-REQ-205, C010-REQ-206, C010-REQ-208, C010-REQ-209, C010-REQ-212, C010-TS-146 to C010-TS-151, C010-TS-159, C010-TS-222 to C010-TS-233, C010-TS-259, C010-TS-264 to C010-TS-266
  participant C010_COMP_015 as Conductor and its skills
  participant C010_COMP_006 as Gate engine
  participant C010_COMP_007 as Approval hash engine
  participant C010_COMP_011 as Workspace model and lint engine
  participant C010_COMP_003 as State log engine
  participant C010_COMP_004 as Review registrar
  participant C010_COMP_005 as Old reader
  participant C010_COMP_009 as Record committer
  C010_COMP_015->>C010_COMP_006: sdd gate show NNN 10-spec --propose item --propose-reason text
  C010_COMP_006->>C010_COMP_007: files and IDs changed since the approval, by its rule
  C010_COMP_006->>C010_COMP_011: lint of the rules of the phase, coverage, markers with dates
  alt old-report change
    C010_COMP_006->>C010_COMP_005: findings, and the entries not read as written
  else review files
    C010_COMP_006->>C010_COMP_003: log check, states, first dates, standing waivers
    C010_COMP_006->>C010_COMP_004: review files not registered, changed or missing, other files in the folder
  end
  C010_COMP_006->>C010_COMP_006: reviews per phase, open and fixed blockers and majors of earlier phases
  opt constitution says yes to gate commits
    C010_COMP_006->>C010_COMP_009: what stops a gate commit, each cause marked when it stops only the commit
    C010_COMP_009->>C010_COMP_009: walk of C018-IF-003 over the change folder, its entry one cause line (revised D-004)
    C010_COMP_009->>C010_COMP_007: earlier approved phases, present content against the approved hash
  end
  C010_COMP_006->>C010_COMP_006: run every approval check, collect every cause
  C010_COMP_006-->>C010_COMP_015: summary, open items, proposals, causes of refusal or none
```

### 8.5 F4 — Gate with the acceptance list and gate commit

```mermaid
sequenceDiagram
  %% F4 realizes C010-REQ-106, C010-REQ-205 to C010-REQ-207, C010-REQ-210, C010-REQ-211, C010-REQ-213, C010-REQ-214, C010-REQ-217, C010-REQ-410, C010-REQ-411, C010-NFR-202, C010-TS-118, C010-TS-119, C010-TS-125, C010-TS-165, C010-TS-215 to C010-TS-221, C010-TS-234 to C010-TS-248, C010-TS-260, C010-TS-261, C010-TS-263, C010-TS-268, C010-TS-269, C010-TS-437 to C010-TS-441, C010-TS-445 to C010-TS-447
  actor P01 as P-01
  participant C010_COMP_015 as Conductor and its skills
  participant C010_COMP_016 as Critic and critique rubrics
  participant C010_COMP_006 as Gate engine
  participant C010_COMP_003 as State log engine
  participant C010_COMP_007 as Approval hash engine
  participant C010_COMP_009 as Record committer
  participant GIT as git
  C010_COMP_015->>C010_COMP_006: sdd gate show, with each proposed waiver and its reason
  C010_COMP_006-->>C010_COMP_015: causes, only points to confirm left
  loop until he gives a choice, a rejection in his own words is recorded as his, a question or a remark records nothing
    C010_COMP_015->>P01: acceptance list, open majors, the fixed ones as a group, proposed waivers, and go on, Revise or Stop
    P01->>C010_COMP_015: ticks and choice, a rejection, or a question
    Note over C010_COMP_015,P01: on a scheduling host only an answer through the question tool counts (C020-IF-006, revised)
  end
  C010_COMP_015->>C010_COMP_003: log the answer, then one sdd item set with a text per item (F2)
  alt Revise or Stop
    C010_COMP_015->>C010_COMP_006: sdd gate record, his answer as his words
  else fixed majors not accepted, no fix check at this gate yet
    C010_COMP_015->>C010_COMP_016: fix check of these findings only, with a pack against the baseline that stands
    C010_COMP_016->>C010_COMP_003: registered results, resolved or open (F1)
    C010_COMP_015->>C010_COMP_015: gate summary again, then the list with what is left
  else open major or proposed waiver not accepted
    C010_COMP_015->>C010_COMP_015: fix round or cause removed, then the gate again
  else no cause left that holds the question back
    C010_COMP_015->>P01: gate question with the summary
    P01->>C010_COMP_015: Approve, with more words
    C010_COMP_015->>C010_COMP_006: sdd gate approve NNN 10-spec --note-file path --commit
    Note over C010_COMP_015,C010_COMP_006: before the gate engine, the CLI front-end refuses a marked text with ERR-CLI-037 (revised)
    C010_COMP_006->>C010_COMP_006: checks in order, the first that fails refuses and writes nothing
    C010_COMP_006->>C010_COMP_009: check 3, the walk of C018-IF-003 alone, then every other cause in one ERR-CLI-018 (revised D-004)
    C010_COMP_006->>C010_COMP_003: under the lock, waivers of the call and the decision with both texts
    C010_COMP_006->>C010_COMP_007: approvals.json with rule 2, file hashes and ID hashes
    C010_COMP_006->>C010_COMP_006: change.md, status and Gate log row with labelled texts
    C010_COMP_006->>C010_COMP_009: gate commit
    C010_COMP_009->>C010_COMP_009: bytes of the approved phases, same hash as approved
    C010_COMP_009->>GIT: index of its own, pre-commit hook as a veto, commit
    C010_COMP_009->>GIT: branch moves if HEAD is the same, else checks and commit again on the new HEAD
    alt committed
      C010_COMP_009-->>C010_COMP_015: committed sha, and one line per file left out
    else the hook refuses, or a file changed since the approval
      C010_COMP_009-->>C010_COMP_015: ERR-CLI-018, approval recorded, one line per file not committed
      C010_COMP_015->>C010_COMP_009: later, sdd commit on these files (F7)
    end
  end
```

### 8.6 F5 — Comparison by the rule of the stored hash

```mermaid
sequenceDiagram
  %% F5 realizes C010-REQ-201 to C010-REQ-204, C010-REQ-218, C010-TS-201 to C010-TS-214, C010-TS-256
  participant U as P-01 or the conductor
  participant C010_COMP_001 as CLI front-end
  participant C010_COMP_007 as Approval hash engine
  participant C010_COMP_008 as Change-set engine
  U->>C010_COMP_001: sdd stale check NNN
  loop each approved phase
    C010_COMP_001->>C010_COMP_007: compare with approved_hash
    C010_COMP_007->>C010_COMP_007: rule of the record whose hash is approved_hash, else rule 1
    alt rule 1
      C010_COMP_007-->>U: status as before, links not protected
    else rule 2
      C010_COMP_007-->>U: text and links compared, process logs left out
    end
  end
  U->>C010_COMP_001: sdd changes NNN --since approval
  C010_COMP_001->>C010_COMP_008: changed IDs
  C010_COMP_008->>C010_COMP_007: hashes of the present IDs, by the rule of the record
  C010_COMP_008-->>U: a task whose links changed is modified under rule 2
```

### 8.7 F6 — Defect, cause and revision

```mermaid
sequenceDiagram
  %% F6 realizes C010-REQ-302, C010-REQ-305 to C010-REQ-308, C010-REQ-310, C010-TS-305 to C010-TS-307, C010-TS-314 to C010-TS-327, C010-TS-329, C010-TS-330, C010-TS-332
  actor P01 as P-01
  participant I as Implementer or conductor
  participant C010_COMP_010 as Tracking engine
  participant C010_COMP_006 as Gate engine
  participant C010_COMP_003 as State log engine
  I->>C010_COMP_010: sdd defect update D-001 --by role --evidence reading --at place --cause text --cause-state confirmed --shown-by 1
  alt confirmed without evidence of the record
    C010_COMP_010-->>I: ERR-CLI-033, nothing written
  else
    C010_COMP_010-->>I: evidence 1, cause confirmed, the defect stays open
  end
  I->>C010_COMP_006: sdd change revise NNN 10-spec --reason-file path --defect D-001
  C010_COMP_006->>C010_COMP_010: open defects and the state of their causes
  alt open defects and no word on them
    C010_COMP_006-->>I: ERR-CLI-032 with the list
  else cause not confirmed and no words of P-01
    C010_COMP_006-->>I: ERR-CLI-031
    I->>P01: revise on a suspected cause?
    P01->>I: answer, logged with a question ID
    I->>C010_COMP_006: the same call with --note-file path --source Q-id
  end
  C010_COMP_006->>C010_COMP_003: decision entry with phase, kind, defects and both texts
  C010_COMP_006->>C010_COMP_006: in-revision, later phases stale, row that names D-001
```

### 8.8 F7 — Gate G0 and record commit

```mermaid
sequenceDiagram
  %% F7 realizes C010-REQ-215, C010-REQ-216, C010-REQ-219, C010-REQ-406 to C010-REQ-409, C010-NFR-202, C010-TS-249 to C010-TS-255, C010-TS-257, C010-TS-262, C010-TS-417 to C010-TS-436, C010-TS-442 to C010-TS-444, C010-TS-447 to C010-TS-451
  actor P01 as P-01
  participant C010_COMP_015 as Conductor and its skills
  participant C010_COMP_006 as Gate engine
  participant C010_COMP_009 as Record committer
  participant GIT as git
  C010_COMP_015->>P01: gate G0, constitution with the rule on record commits
  P01->>C010_COMP_015: Approve
  C010_COMP_015->>C010_COMP_006: sdd gate constitution --decision approve --note-file path
  C010_COMP_006->>C010_COMP_006: status approved, row with words, approver and hash of the text
  C010_COMP_015->>C010_COMP_009: sdd commit .sdd/_constitution/constitution.md
  Note over C010_COMP_015,C010_COMP_009: later, a defect is closed in a change that awaits no gate
  C010_COMP_015->>C010_COMP_009: sdd commit change.md registry.json SDD.md
  C010_COMP_009->>C010_COMP_009: present constitution is the approved text and says yes
  C010_COMP_009->>GIT: content in HEAD and staged content of each file
  C010_COMP_009->>C010_COMP_009: judge the open edits of each file by its class, or take it with a phase approved as it stands
  alt rule missing, or a file with a cause
    C010_COMP_009-->>C010_COMP_015: ERR-CLI-036 or ERR-CLI-035 with every file and cause, no commit
    C010_COMP_015->>P01: the file and the cause
  else
    C010_COMP_009->>GIT: checked bytes as objects, index of its own, pre-commit hook as a veto
    C010_COMP_009->>GIT: commit, branch moves if HEAD is the same, else again on the new HEAD, no push
    C010_COMP_009-->>C010_COMP_015: committed sha, staged work of the other session untouched
  end
```

### 8.9 F8 — Free text by file

```mermaid
sequenceDiagram
  %% F8 realizes C010-REQ-401 to C010-REQ-403, C010-REQ-506, C010-NFR-301, C010-TS-401 to C010-TS-412, C010-TS-519 to C010-TS-522
  participant A as Architect agent
  participant C010_COMP_012 as Guard cores
  participant C010_COMP_001 as CLI front-end
  participant C010_COMP_002 as Text input
  Note over C010_COMP_012: step n is a row of the order of the checks in C013-IF-001
  A->>C010_COMP_012: sdd task set T-ID --status done --note with a variable in double quotes
  C010_COMP_012->>C010_COMP_012: steps 1 to 5, no refusal
  C010_COMP_012->>C010_COMP_002: free-text options of task set
  C010_COMP_012->>C010_COMP_012: before step 6, the text of --note holds a form
  C010_COMP_012-->>A: GUARD-BASH-001, names the form and --note-file
  A->>A: write the text to .sdd/_texts/name.txt
  A->>C010_COMP_012: sdd task set T-ID --status done --note-file path
  C010_COMP_012->>C010_COMP_012: steps 1 to 5, no free text, step 6 finds no form in any word
  C010_COMP_012-->>C010_COMP_001: allowed, the shell starts the CLI
  C010_COMP_001->>C010_COMP_002: read the text file
  alt outside .sdd/, encoding, empty, too many lines or both forms
    C010_COMP_002-->>A: ERR-CLI-034 with file and cause, nothing written
  else
    C010_COMP_002-->>C010_COMP_001: the text, mark and last line end dropped, LF
    C010_COMP_001-->>A: recorded, the file stays as it is
  end
```

### 8.10 F9 — Guard decision by caller

```mermaid
sequenceDiagram
  %% F9 realizes C010-REQ-501 to C010-REQ-503, C010-REQ-505, C010-REQ-507, C010-NFR-201, C010-TS-501 to C010-TS-513, C010-TS-517, C010-TS-518, C010-TS-523 to C010-TS-525
  actor P01 as P-01
  participant C010_COMP_015 as Conductor and its skills
  participant C010_COMP_013 as Guard callers
  participant C010_COMP_012 as Guard cores
  participant SH as Shell of the host
  P01->>C010_COMP_015: can I merge pull request 12?
  C010_COMP_015->>C010_COMP_013: gh pr checks 12 --required
  C010_COMP_013->>C010_COMP_012: command, dialect, agent, caller claude-hook
  alt the row holds for this caller, agent and dialect
    C010_COMP_012-->>SH: allowed
    SH-->>C010_COMP_015: output of gh, data
    C010_COMP_015->>P01: the state just read
  else another caller, agent or option
    C010_COMP_012-->>C010_COMP_015: GUARD-BASH-001 naming the word, Allowed list of this caller
    C010_COMP_015->>P01: pull requests cannot be read in this session
  end
  C010_COMP_015->>C010_COMP_013: Write on state-log.jsonl
  C010_COMP_013->>C010_COMP_012: path, any caller
  C010_COMP_012-->>C010_COMP_015: GUARD-PATH-001, only the sdd CLI writes this file
  C010_COMP_015->>C010_COMP_013: Write below reviews/
  C010_COMP_013->>C010_COMP_012: path, agent where the host names it
  C010_COMP_012-->>C010_COMP_015: GUARD-PATH-001, only the critic writes review files
```

## 9. As-is to to-be delta

### 9.1 Behaviour

| Subject | As-is | To-be | Component |
|---|---|---|---|
| Findings | one report per phase, edited in place; state guessed from its words (survey E-01 to E-05) | one file per review; states in the state log; the old way stays for changes with an old report | C010-COMP-003, C010-COMP-004, C010-COMP-005, C010-COMP-016 |
| Waivers and decisions | at an approval only, any text, one note (E-101, E-102) | entries with author, words and source, at and between gates; unknown items refused | C010-COMP-003, C010-COMP-006 |
| What an approval covers | text with the process logs, without links; no rule number (E-142) | text and links without process logs, rule 2, file hashes; rule 1 for what was approved before | C010-COMP-007, C010-COMP-008 |
| Approval checks | open blockers, lint by path (E-101, survey E-14) | also majors, fixed findings, blockers of earlier phases, review files, the log; lint by the phase of the rule; shown before the gate | C010-COMP-006, C010-COMP-011 |
| Before the gate question | nothing between the summary and the question; a cause shows only as a refusal afterwards | one list of the points that need P-01's word, with Revise and Stop; a step for each point that he does not accept, one fix check among them | C010-COMP-015 |
| P-01's answers after G3 | no rule; every log lies in an approved phase | the change questions log at the change root | C010-COMP-015, C010-COMP-003 |
| Gate summary | constant waiver line, every file, two labels TR-05 (survey E-17, E-18) | changes since the approval, reviews per phase, earlier phases, open items with dates, proposals, causes | C010-COMP-006 |
| Gate log | one cell for two voices (survey E-21, E-22) | two labelled texts; full texts in the log | C010-COMP-006 |
| Gate G0 | edited by hand (survey E-50) | `sdd gate constitution` with a hash of the text | C010-COMP-006 |
| Task and defect records | a note only with a status; text on a defect only at closing (survey E-31, E-33) | single values replaced; evidence, cause, failing run, role | C010-COMP-010 |
| Free text | arguments only (survey E-25); since CHG-013 one that the shell rewrites is refused to agents with advice on its spelling (C013-REQ-105) | a file for every option, and the refusal names it; a text that Git Bash takes for a path is refused too, in Bash on Windows | C010-COMP-002, C010-COMP-012 |
| Commits | gate commit of the whole change folder through `git add` (E-106), refused while anything is staged (E-105) | gate commit of approved folders and records, record commit of named files, both from checked bytes and beside the staged work of others; a missing gate commit made later | C010-COMP-009 |
| Guards | one allowlist for all callers, no file rule in the path guard (E-115, E-117) | rows per caller, causes named, state log closed, review files open to the critic only | C010-COMP-012, C010-COMP-013, C010-COMP-014 |
| Clock | none | `sdd now` | C010-COMP-001 |

### 9.2 Unchanged on purpose

The six columns of the Gate log and its rows; the subject of a gate commit; the stale rule (C001-REQ-810); the four gate choices; the
round budget and the correction path of CHG-004, the fix check of C010-REQ-217 apart; the critic's rubrics; the refusal of `git -C`; `tokenise()`; the protection of the other CLI files by rule only; the
commit of the result of `sdd archive` by whoever runs it (Q-archivecommit-01). *Revised 2026-12-14:* also the walk of C018-IF-003 with its
place and its reasons, the refusal texts of CHG-018, and the message, fix and code of the text check of CHG-020 (ERR-CLI-037).

### 9.3 Tests that the change reaches

| Place | Why | Source |
|---|---|---|
| `tests/integration/cli/frontend.test.ts` | reads `errors.md` and the CLI delta of CHG-010 too; takes the texts of `errors.md` §3; its test on this repository's waivers reads the state log as well | E-138 |
| `tests/guards/writing-commands.test.ts`, `tests/guards/bash-corpus.json`, `tests/guards/path-corpus.json` | rows of C010-IF-011 §1.2; new cases per row and caller, those of §4 there with the fields of C013-IF-002; the case `git grep -o x` of CHG-013 becomes an allowed one | E-120, E-138 |
| `tests/integration/cli/guard-message.test.ts`, `tests/integration/cap02/permissions.test.ts` | the `Allowed:` text per caller; the reason for `npm install`; generated rules | E-120, E-121 |
| `tests/guards/shell-forms.test.ts`, `tests/guards/shell-reasons.test.ts` with their list `tests/guards/open-rows.ts`; `tests/integration/cap03/hook-adapter.test.ts` | the rows of C013-TS-101, C013-TS-114 and C013-TS-120 that `../10-context/current-state.md` lists as no longer true (C010-IF-011 §1, §5). The first two files pass over a row that stands in the list; the third, for C013-TS-120, does not read it. C013-TS-117 needs no edit there: its test compares the list of allowed commands with the one for `npm install` | plan of CHG-013, "How the rows are tested" and its Test mapping |
| `tests/integration/contracts/claude-behaviour.test.ts` | edits of `decideBash()` keep `if (entry) {` and `const dialect = dialectOf(tool);` in `guard-bash.ts` exactly once each | architect check (`tests/integration/contracts/claude-behaviour.test.ts:55` › `plant`, counts the anchor, layer: grep) |
| `scripts/check/tools.mjs`, `tests/integration/cap02/agents-if09.test.ts` | read C010-IF-012 after C001-IF-09 and row A0 of C020-IF-001, through the delta reader of C020-COMP-005 (*revised 2026-12-14*) | E-123 |
| `tests/integration/chg018/C018-TS-121.test.ts` | pins, as `guard-message.test.ts` does, the text after `Allowed:` of CHG-018 for every caller; it takes the text of C010-IF-011 §5 per caller (*revised 2026-12-14, D-002*) | architect check f5e0fe85 (`src/hooks/guard-bash.ts:40` › `ALLOWED`, layer: grep) |
| `tests/integration/chg020/C020-TS-122.test.ts` to `C020-TS-124.test.ts` | the text check of CHG-020 reads more options and the text of the file form (C010-IF-009 §4); their rows keep their codes under its order (*revised 2026-12-14*) | C020-AC-107.1 |
| `tests/integration/chg020/C020-TS-125.test.ts` | it compares the cell "Words of approver" of the new Gate log row with the text in quotes; CHG-010 writes that cell as `P-01's words: "<words>"` (C010-IF-006 §5), so the test adds the label in the commit that writes it. `../10-context/current-state.md` names the scenario (*revised 2026-12-14, CR-51*) | C020-AC-107.1 |
| `tests/integration/chg020/C020-TS-126.test.ts` | its rows 3 and 4 run from the commit that gives the four commands their file form. Their `text.txt` lies in a temporary folder outside the workspace, which C010-IF-009 §2 refuses first with ERR-CLI-034 "outside .sdd/" (C010-TS-407). In that commit CHG-010 moves the file in the test below `.sdd/_texts/` of the fixture, written before the workspace is noted and named by its path from the fixture root, so that the rows keep expecting ERR-CLI-037 and an unchanged workspace; a refused call writes no `.gitignore` there either (C010-IF-009 §4, "Order"). `../10-context/current-state.md` names the scenario (*revised 2026-12-14, CR-51*) | C020-AC-107.2 |
| `tests/integration/cap01/TS-101.test.ts` to `TS-105.test.ts` | registry schema with the defect of C010-IF-007 | E-104 |
| `tests/integration/cap08/TS-801`, `TS-805`, `TS-808`, `TS-809`, `TS-810`, `TS-813`, `TS-814`, `TS-818`, `TS-819` | summary lines, required words, item forms (`TR-03:<ID>` in place of the ID alone, no waiver of a code that the lint does not report), waivers in the log, row texts, files of the commit, a staged `README.md` that refuses no more (C001-TS-819) | architect check (`tests/integration/cap08/TS-808.test.ts:24` › `test`, waives an ID alone, layer: grep) |
| `tests/integration/gate/record.test.ts` | both tests give `--note` to `gate record` while the gate is not open, a Revise on an approved phase and a Stop on a draft: C010-REQ-110 refuses both, so the phase goes to `in-review` first, or the text becomes `--reason` | author check (`tests/integration/gate/record.test.ts:11` › `test`, `:23` › `test`, layer: grep) |
| `tests/integration/cap08/TS-806`, `tests/integration/chg005/C005-TS-169` | golden values of rule 1 must keep passing | survey, Pins |
| `tests/integration/cap07/TS-716.test.ts` | the column `Since` of `85-open-items.md` | architect check (`tests/integration/cap07/TS-716.test.ts:20` › `test`, exact rows, layer: grep) |
| `tests/integration/cap01/wiring.test.ts`, anchors of `targets/*.json` | edited lines of critic, auditor, conductor, gate protocol and conventions | E-125, E-126 |
