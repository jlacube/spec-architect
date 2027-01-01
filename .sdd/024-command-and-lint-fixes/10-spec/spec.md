---
id: "C024-SPEC"
artifact: spec/lite
change: "CHG-024"
phase: 10-spec
status: draft
---
# CHG-024 — Specification (lite)

## Context

Problem, goals G-1 to G-7, non-goals NG-1 to NG-5, scope, known limits and design direction: `../00-ideation/ideation.md` §2, §4, §5 and §8,
approved at G1. P-01's answers: `../00-ideation/questions-log.md` and, for Q-archived-01, `questions-log.md`. "E-nn" is an entry of
`../00-ideation/evidence/baseline-survey.md`, read at commit `3a8ce8ad`. Since then CHG-021 has built its stop and revise results
(C021-IF-001, "Gate events"); the survey shows the state before them.

### C024-CAP-01 — Command and lint fixes
The only capability of this lite change, ID block 01: the `sdd` CLI reports only real faults, keeps new work out of a change that rests or
is finished, and accepts the command forms its users expect.

| Goal (ideation §4.1) | Story | Requirements |
|---|---|---|
| G-1, G-2 | C024-US-101 | C024-REQ-101, C024-REQ-102, C024-REQ-103 |
| G-3 | C024-US-102 | C024-REQ-104 |
| G-4 | C024-US-103 | C024-REQ-105, C024-REQ-106 |
| G-5 | C024-US-103 | C024-REQ-107 |
| G-6 | C024-US-102 | C024-REQ-108, C024-REQ-109 |
| G-7 | C024-US-103 | C024-REQ-110, C024-REQ-111 |

### Personas
Numbers and meaning as in `../../_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`.

#### P-01 — Spec owner
Starts, stops and archives changes, and works through the conductor, which runs most `sdd` commands.

#### P-02 — Implementer
Runs `sdd` commands from a session or a terminal while carrying out a plan.

### What stays as it is
These behaviours get no requirement, because they do not change. The acceptance checks them under the requirement named.

| Behaviour | Source | Checked under |
|---|---|---|
| A file that differs from its template is judged in every phase; `C001-TS-124` and `C005-TS-175` pass unchanged | G-2; E-13, E-14 | C024-REQ-101 |
| `sdd gate show` and `sdd gate approve` judge an untouched template like any other file | G-2; E-08, E-15 | C024-REQ-101, C024-REQ-102 |
| `defect close`, `check`, `trace`, `pack`, `stale check` and `status` work on a stopped change | G-3; C010-IF-001, "Stopped and archived changes" | C024-REQ-104 |
| `change revise`, `change stop` and `gate record` follow C021-IF-001; `gate approve`, `review-baseline` and `archive` keep their refusals | G-3; E-24 | C024-REQ-104 |
| The output of `sdd status` without a change number | G-4 | C024-REQ-105 |
| The exit codes of `lint`, `trace` and `check` without the report option | G-7; E-34 | C024-REQ-110 |

## Stories

### C024-US-101 — A new lite change shows no faults of its empty templates
- **As a** P-01 spec owner who starts a lite change
- **I want** the lint, the trace and the task count to pass over a template that nobody has touched, while its phase has not started
- **So that** each finding points at something that was written, and the full check of the repository does not fail after G1
- **Value / outcome:** the 13 errors, the two coverage gaps and the placeholder task of a new lite change disappear (E-04, E-05, E-07)
- **Priority:** Must · **Size hint:** M · **Capability:** C024-CAP-01
- **Context & notes:** Q-template-01 is decided. "Untouched template" is defined in Domain notes. The exception holds per file and ends with the first difference in its text or with the start of its phase, whichever comes first. The gates do not use it.
- **Out of scope:** the files that a lite change gets at its creation (NG-4); older template texts, the numbers that `sdd id next` starts from, and the errors after `sdd change profile <NNN> full` (ideation §5, "Known limits that stay").
- **Requirements:** C024-REQ-101, C024-REQ-102, C024-REQ-103
- **Traces to:** ideation §2, §4.1 G-1 and G-2, §8 "Untouched templates"; Q-template-01

### C024-US-102 — New work goes only to an open change, and to the one that is named
- **As a** P-01 spec owner who stops and archives changes
- **I want** the `sdd` CLI to refuse new work on a change that is stopped or archived, and to take the change number for a new defect
- **So that** a change at rest keeps its records as they were, and a defect lands on the change that I mean
- **Value / outcome:** C001-INV-06 holds for task updates, and the same refusal covers IDs, the profile and defects (survey §4)
- **Priority:** Must · **Size hint:** S · **Capability:** C024-CAP-01
- **Context & notes:** Q-stopped-01 and Q-archived-01 are decided. Closing a defect is no new work and stays possible on a stopped change.
- **Out of scope:** a way to resume a stopped change (NG-5); every other writing command ("What stays as it is").
- **Requirements:** C024-REQ-104, C024-REQ-108, C024-REQ-109
- **Traces to:** ideation §2, §4.1 G-3 and G-6, §8 "Stopped changes" and "Command forms"; Q-stopped-01; Q-archived-01 (`questions-log.md`)

### C024-US-103 — Plain command forms work, and findings need not look like a failed call
- **As a** P-02 implementer who runs `sdd` commands from a session
- **I want** the status of one change, help after a command group, and a run of `lint`, `trace` or `check` that ends normally although it has findings
- **So that** I get what I ask for at the first call, and the host shows a command as failed only when it did not do its work
- **Value / outcome:** the refused forms of survey §5 work, except the short phase names (NG-2)
- **Priority:** Must · **Size hint:** M · **Capability:** C024-CAP-01
- **Context & notes:** Q-report-01 and Q-phase-01 are decided. The report option is for a caller that reads the output; scripts and `npm run check` keep the exit codes (ideation §8, "Command forms").
- **Out of scope:** short phase names (NG-2); the gates, which refuse on errors as before (NG-3).
- **Requirements:** C024-REQ-105, C024-REQ-106, C024-REQ-107, C024-REQ-110, C024-REQ-111
- **Traces to:** ideation §2, §4.1 G-4, G-5 and G-7, §8 "Command forms"; Q-report-01

## Requirements

Terms: Domain notes. Output forms, messages and the order of a refusal among the other errors of a command: Interfaces.

**Count:** 11 requirements, one above the limit of Q-size-01; P-01 accepted this in Q-size-02 (`questions-log.md`).

**Living requirements touched by this change.** The archive replaces the entry that a MODIFIED requirement cites, its scenarios included, so
the acceptance carries over C001-TS-124, C001-TS-906 and C001-TS-704.

| Living requirement | In this change |
|---|---|
| C001-REQ-118 | MODIFIED by C024-REQ-101 |
| C001-REQ-905 | MODIFIED by C024-REQ-103 |
| C001-REQ-704 | MODIFIED by C024-REQ-110 |
| C001-REQ-708 | Keeps its text: what is no item under C024-REQ-102 enters neither of its two numbers |
| C001-REQ-901, C001-REQ-907, C001-REQ-923, C001-REQ-119, C004-REQ-401 | Keep their text: C024-REQ-104 refuses before they act, as C005-REQ-117 does for an archived change |
| C001-REQ-908 | Keeps its text: it judges the full ID that C024-REQ-108 gives. For a change marked `archived` that still lies directly under `.sdd/`, C024-REQ-104 refuses first |
| C001-REQ-910 | Keeps its text and still holds on a stopped change |
| C004-REQ-210 | Keeps its text: it states the steps and the output of `check`, not its exit code |
| C004-REQ-211, C004-REQ-213, C004-REQ-307 | Keep their text: the calls of `sdd check` that C004-TS-220, C004-TS-223 and C004-TS-310 quote now carry `--report` (C024-IF-003), and their tests follow |
| C005-REQ-126 | Keeps its text: the exception holds per file, so a questions log beside a template changes nothing |

### C024-REQ-101 — Lint rules of a lite change, untouched templates left out
- **Delta:** MODIFIED C001-REQ-118
- **Pattern:** optional-feature
- **Statement:** WHERE a change has profile `lite`, THE lint SHALL apply the same ID, EARS, traceability and marker rules as for profile `full`, leaving out the file-presence rules for files absent from the lite file set and, except in `sdd gate show` and `sdd gate approve`, every finding in an untouched template whose phase is `not-started`.
- **Rationale:** G-1, G-2; Q-template-01. No rule looks at the status of `10-spec` today (E-02, E-03). References to the IDs of such a file still resolve, so no new `TR-12` appears (ideation §8). `sdd check` and the quick mode use the same lint.
- **Stories:** C024-US-101
- **Priority:** Must
- **Acceptance:** C024-AC-101.1, C024-AC-101.2, C024-AC-101.3
- **Evidence:** E-03 — `src/lint/engine.ts:214` › `lintWorkspace` (every rule runs, no step reads a phase status; layer: grep); E-04 (13 errors and 1 warning, all in the untouched `spec.md`); E-12 (references of the plan template); E-13 (`C001-TS-124`)

### C024-REQ-102 — Trace coverage without untouched templates
- **Delta:** ADDED
- **Pattern:** state-driven
- **Statement:** WHILE a phase of a lite change is `not-started`, THE sdd CLI SHALL count no entry of an untouched template of that phase as an item or as a gap of the trace coverage, except in the coverage that `sdd gate show` prints.
- **Rationale:** G-1. The coverage is computed from the template whenever the folder exists (E-05), and `sdd trace` and `sdd check` end with an error code on a gap (E-06, E-34), so the lint exception alone would not clear them.
- **Stories:** C024-US-101
- **Priority:** Must
- **Acceptance:** C024-AC-102.1, C024-AC-102.2

### C024-REQ-103 — Implementation status without placeholder tasks
- **Delta:** MODIFIED C001-REQ-905
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL derive each change's `implementation.status` and task counts from its task statuses according to the rules of C001-IF-03 §2.3, whether the statuses were set by command or by editing frontmatter, leaving out the tasks of an untouched template whose phase is `not-started`.
- **Rationale:** G-1. The registry, the status block of `SDD.md`, `sdd status` and the session-start brief share this one count (E-07).
- **Stories:** C024-US-101
- **Priority:** Must
- **Acceptance:** C024-AC-103.1, C024-AC-103.2
- **Evidence:** E-07 — `src/workspace/status.ts:74` › `taskStates` (the task sections of a lite `plan.md` count whatever the plan status; layer: grep)
- **Open items:** a `registry.json` that an older CLI wrote still counts the placeholder task, so `sdd lint` without a change number reports `LINT-REG-001` (`src/lint/rules/reg-001.ts`) until `sdd status --write` or `sdd check` has run once.

### C024-REQ-104 — New work refused on a stopped or archived change
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd task set`, `sdd id next`, `sdd id tombstone`, `sdd change profile`, `sdd defect add` or `sdd defect reopen` addresses a change whose status in `change.md` is `stopped`, or is `archived` while its folder still lies directly under `.sdd/`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-014`, ahead of `ERR-CLI-008`, and write no file.
- **Rationale:** G-3; Q-stopped-01; Q-archived-01 (`questions-log.md`). Today these commands write on a stopped change (E-22, E-24). `defect add` already refuses the second state, with `ERR-CLI-008` (`src/cli/commands.ts:355`); it changes to the error of the other five. A change under `.sdd/_archive/` keeps the results of C005-REQ-117, `ERR-CLI-008` of `defect add` included.
- **Stories:** C024-US-102
- **Priority:** Must
- **Acceptance:** C024-AC-104.1, C024-AC-104.2

### C024-REQ-105 — Status of one change
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `sdd status <NNN>` runs without `--write`, THE sdd CLI SHALL print the status of that change and of no other, in the form that `--brief`, `--json` or neither selects, with the status `archived` for an archived change.
- **Rationale:** G-4. `status` takes no change number today (E-28). Without `--write` it is a read-only subcommand, so C005-REQ-116 lets it read a change under `.sdd/_archive/`. The status table and the brief list no archived change today (`src/workspace/status.ts:160`, `src/cli/commands.ts:553`), so the two forms need a way to name that state.
- **Stories:** C024-US-103
- **Priority:** Must
- **Acceptance:** C024-AC-105.1, C024-AC-105.2

### C024-REQ-106 — Status write refused for one change
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd status` is given a change number together with `--write`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-003` and write no file.
- **Rationale:** G-4: `--write` always covers the whole workspace, so a number beside it would promise a partial write. `ERR-CLI-003` is the usage error that the call gives today (E-28).
- **Stories:** C024-US-103
- **Priority:** Must
- **Acceptance:** C024-AC-106.1

### C024-REQ-107 — Help after a command group
- **Delta:** ADDED
- **Pattern:** event-driven
- **Statement:** WHEN `--help` or `-h` follows a command group, THE sdd CLI SHALL print the usage of every command of that group and end with exit code 0.
- **Rationale:** G-5. Today the option is read as the second word of a command, and the call is refused as an unknown command (E-32).
- **Stories:** C024-US-103
- **Priority:** Must
- **Acceptance:** C024-AC-107.1

### C024-REQ-108 — Change number for a new defect
- **Delta:** ADDED
- **Pattern:** optional-feature
- **Statement:** WHERE `sdd defect add` is given `--change <NNN>`, THE sdd CLI SHALL record the defect on that change under the full ID of the item that `--ref` names in full or in short form.
- **Rationale:** G-6. `defect close` and `defect reopen` already take `--change`; `defect add` takes the change only from a full ID in `--ref` (E-33). The rest of the record follows C001-REQ-907, which CHG-010 modifies (C010-REQ-304); this requirement leaves that entry alone.
- **Stories:** C024-US-102
- **Priority:** Must
- **Acceptance:** C024-AC-108.1

### C024-REQ-109 — Contradicting change number refused
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF the number given with `--change` to `sdd defect add` differs from the change number of a full ID in `--ref`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-003`, naming both numbers and writing no file.
- **Rationale:** G-6. The message of `ERR-CLI-008` says that the ID is not defined in an active change, which would be false here: the ID can exist in the other change.
- **Stories:** C024-US-102
- **Priority:** Must
- **Acceptance:** C024-AC-109.1

### C024-REQ-110 — Exit codes with and without the report option
- **Delta:** MODIFIED C001-REQ-704
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL end a run of `sdd lint`, `sdd trace <NNN>` or `sdd check` with exit code 2 or 3 when the command cannot do its work, else with 1 when the run reports an error-severity finding, a coverage gap or a broken task graph and the report option is not given, and else with 0.
- **Rationale:** G-7; Q-report-01. The living entry covers the lint only; `trace` and `check` already follow the same rule (E-06, E-34), so one entry now holds it for the three. Codes 2 and 3 are those of C001-IF-01, "Exit codes"; the living entry gave 2 for an internal failure, where that contract and the CLI give 3.
- **Stories:** C024-US-103
- **Priority:** Must
- **Acceptance:** C024-AC-110.1, C024-AC-110.2
- **Evidence:** E-34 — `src/cli/commands.ts:134` › `lint` (exit 1 on an error finding, `traceCmd` alike; layer: grep); E-06 — `src/cli/check.ts:63` › `checkExit` (exit 1 on a lint error or a coverage gap; layer: grep)

### C024-REQ-111 — Shipped texts use the report option
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE source plugin SHALL give the report option for every run of `sdd lint`, `sdd trace` and `sdd check` that the skills `phase-ideation`, `phase-spec`, `phase-plan` and `gate-protocol`, the agent `sdd-auditor`, the command `/architect:lint` and the exit-code sentence of the skill `sdd-conventions` instruct.
- **Rationale:** G-7; Q-report-01; Q-size-02 (`questions-log.md`). Without these texts the option exists, but the conductor's calls still show as failed on findings (E-35, E-38). Through the sentence of `sdd-conventions` the other specialists use the option too; their agent files do not change (ideation §5). Scripts and `npm run check` never use it (ideation §8).
- **Stories:** C024-US-103
- **Priority:** Must
- **Acceptance:** C024-AC-111.1, C024-AC-111.2

## Acceptance

**Level.** Every scenario is an integration test (`node:test`, no cost) that runs the built CLI in a workspace in a temporary folder, or reads
the repository. None is an eval or a manual check.

**Fixtures.**

- "After G1": a workspace whose only change is the lite change `024`, made by `sdd change new "Small fix" --profile lite` with the running CLI and
  the shipped templates. An empty folder `.sdd/023-x`, removed after that call, gives it the number. `00-ideation` is approved, `10-spec` and `20-plan` are `not-started`, and the four files of the term "Untouched
  template" are as the CLI wrote them. Every other file of the workspace is lint clean.
- "After G2": as "after G1", but `spec.md` and `dod.md` are written, lint clean and approved. They define one story, one requirement
  `C024-REQ-201`, one criterion, one scenario, one DoD item that covers the requirement, and no NFR; `C024-REQ-101`, `C024-AC-101.1` and
  `C024-TS-101`, to which the plan template refers, are not defined. `20-plan` is `not-started` and its two files are untouched.
- "The planned change": lite change `024` in the folder `024-small-fix`, all three phases approved, lint clean and without a coverage gap. It
  defines `C024-REQ-101`, `C024-AC-101.1` and the task `C024-T-001` (`todo`), and has the open defect `D-001` and the closed defect `D-002`.
- "Stopped": `status` in `change.md` is `stopped`. "Archived in place": it is `archived` and the folder still lies directly under `.sdd/`.

"No file changes" means that every file of the workspace has the same bytes before and after the call. "The error `<code>`" means the line of
that code in the form of C024-IF-001, "Codes", as the only line on standard error, with nothing on standard output.

#### C024-AC-101.1 — An untouched template raises no finding before its phase starts
```gherkin
Scenario Outline: C024-TS-101 — lint of a lite change with untouched templates: <fixture>
  Given the workspace "<fixture>"
  When "sdd lint 024" runs
  Then standard output is the one line "lint: 0 errors, 0 warnings, 0 info"
  And the exit code is 0
  Examples:
    | fixture  |
    | after G1 |
    | after G2 |
```

```gherkin
Scenario Outline: C024-TS-102 — every form of the lint leaves the untouched template out: <form>
  Given the workspace "after G1"
  When <form> runs
  Then it reports no finding at "10-spec/spec.md" and ends with exit code 0
  Examples:
    | form                                                             |
    | "sdd lint"                                                       |
    | "sdd lint 024 --phase 10-spec"                                   |
    | "sdd lint 024 --json"                                            |
    | "sdd lint --quick --file .sdd/024-small-fix/10-spec/spec.md"     |
    | "sdd hook post-write" for a write of that "spec.md"              |
```

```gherkin
Scenario: C024-TS-103 — references to the IDs of an untouched template resolve
  Given the workspace "after G1", whose approved "00-ideation/questions-log.md" refers to "C024-REQ-101" in plain text
  When "sdd lint 024" runs
  Then the output holds no error "TR-12"
  And the exit code is 0
```

#### C024-AC-101.2 — The first difference or the start of the phase ends the exception, for that file alone
```gherkin
Scenario Outline: C024-TS-104 — the file is judged as before: <state>
  Given the workspace "<fixture>", with this difference: <state>
  When "sdd lint 024" runs
  Then the output holds the error "<code>" at "<file>"
  And the exit code is 1
  Examples:
    | fixture  | file               | code        | state                                                                                         |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | another name in the heading of the requirement                                                |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | one space added at the end of a line                                                          |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | the last line end removed                                                                     |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | the file has the text of an older template, without the guidance comment of the present one   |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | the title in "change.md" was changed after the creation                                       |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | the phase "10-spec" is "draft" in "change.md", the file is untouched                          |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | the change was made today from a template under ".sdd/_templates/lite/" that holds "{{DATE}}" |
    | after G1 | 10-spec/spec.md    | LINT-US-002 | the running CLI finds no template for the file                                                |
    | after G2 | 20-plan/plan.md    | TR-12       | another name in the heading of the task                                                       |
    | after G2 | 20-plan/handoff.md | TR-12       | the workspace template of the hand-off also refers to "{{P}}-REQ-999", and the install line of the file reads "architect-sdd@latest" |
```

```gherkin
Scenario Outline: C024-TS-105 — the file stays an untouched template: <state>
  Given the workspace "<fixture>", with this state: <state>
  When "sdd lint 024" runs
  Then the output holds no finding at "<file>"
  And the exit code is 0
  Examples:
    | fixture  | file               | state                                                                                             |
    | after G1 | 10-spec/spec.md    | the file has CRLF line ends, the template has LF                                                  |
    | after G1 | 10-spec/spec.md    | the file has LF line ends, the template under ".sdd/_templates/lite/" has CRLF                     |
    | after G1 | 10-spec/spec.md    | the change was made from a template with other text under ".sdd/_templates/lite/", still in force   |
    | after G1 | 10-spec/spec.md    | "change.md" gives no status for the phase "10-spec"                                               |
    | after G2 | 20-plan/handoff.md | the workspace template of the hand-off also refers to "{{P}}-REQ-999", and the install line of the file names another version "<major>.<minor>.<patch>" than that of the running CLI |
```
Note: the shipped hand-off raises no finding of its own, so the two hand-off rows use a workspace template with a reference that does not resolve;
otherwise the version rule could not be seen.

```gherkin
Scenario: C024-TS-106 — a changed file does not end the exception of the file beside it
  Given the workspace "after G1", in which "10-spec/dod.md" has one more line of text
  When "sdd lint 024" runs
  Then the output holds no finding at "10-spec/spec.md"
```

```gherkin
Scenario: C024-TS-107 — EARS violation in a lite spec
  Given a lite change whose "10-spec/spec.md" contains a requirement without an acceptance criterion, while the phase "10-spec" is "not-started"
  When the user runs "sdd lint"
  Then the report contains the error "TR-02" for that requirement
  And the report contains no file-presence error for "10-spec/30-nfr/"
```

#### C024-AC-101.3 — The gates judge an untouched template like any other file
```gherkin
Scenario: C024-TS-108 — the gate summary counts the findings of the untouched specification
  Given the workspace "after G1"
  When "sdd gate show 024 10-spec" runs
  Then the output holds the line "Lint: 13 error · 1 warn · 0 info"
```

```gherkin
Scenario Outline: C024-TS-109 — the approval of an untouched <phase> is refused
  Given the workspace "<fixture>"
  When "sdd gate approve 024 <phase> --note x" runs
  Then it ends with exit code 2 and the error "ERR-CLI-010", whose list names "<code>" at "<file>"
  And no file changes
  Examples:
    | fixture  | phase   | code        | file            |
    | after G1 | 10-spec | LINT-US-002 | 10-spec/spec.md |
    | after G2 | 20-plan | TR-12       | 20-plan/plan.md |
```

#### C024-AC-102.1 — An untouched template gives no item and no gap
```gherkin
Scenario Outline: C024-TS-110 — trace of a lite change with untouched templates: <fixture>
  Given the workspace "<fixture>"
  When "sdd trace 024" runs
  Then the lines of "TR-01", "TR-02", "TR-03" and the first line of "TR-05" end with "<count> (100%)"
  And the line of "TR-04" and the second line of "TR-05" end with "0 / 0 (100%)"
  And the last line is "open items: 0", and no line holds "missing" or "TR-11"
  And the exit code is 0
  Examples:
    | fixture  | count |
    | after G1 | 0 / 0 |
    | after G2 | 1 / 1 |
```

```gherkin
Scenario Outline: C024-TS-111 — check of a lite change with untouched templates: <fixture>
  Given the workspace "<fixture>"
  When "sdd check 024" runs
  Then standard output is the line "Lint: 0 error · 0 warn · 0 info", the line "Coverage: <coverage>" and the line "Stale: none"
  And the exit code is 0
  Examples:
    | fixture  | coverage                                                                  |
    | after G1 | TR-01 0/0 · TR-02 0/0 · TR-03 0/0 · TR-04 0/0 · TR-05 0/0 · TR-05 0/0     |
    | after G2 | TR-01 1/1 · TR-02 1/1 · TR-03 1/1 · TR-04 0/0 · TR-05 1/1 · TR-05 0/0     |
```

```gherkin
Scenario: C024-TS-112 — the written matrix counts nothing and still lists the IDs
  Given the workspace "after G1"
  When "sdd trace 024 --write" runs
  Then each row of the coverage table of "10-spec/80-traceability.md" gives "0 / 0 (100%)"
  And its forward table and "trace.json" hold "C024-REQ-101"
```

#### C024-AC-102.2 — Written entries and the gate keep the full count
```gherkin
Scenario: C024-TS-113 — a written requirement beside an untouched definition of done stays a gap
  Given the workspace "after G1", in which "10-spec/spec.md" now holds the text of the fixture "after G2" and "10-spec/dod.md" is untouched
  When "sdd trace 024" runs
  Then the output holds the line "TR-05 Every REQ covered by a DoD item: 0 / 1 (0%) — missing C024-REQ-201"
  And the exit code is 1
```

```gherkin
Scenario: C024-TS-114 — the gate summary counts the entries of the untouched specification
  Given the workspace "after G1"
  When "sdd gate show 024 10-spec" runs
  Then the output holds the line "Coverage: TR-01 0/1 · TR-02 1/1 · TR-03 1/1 · TR-04 0/0 · TR-05 0/1 · TR-05 0/0"
```

```gherkin
Scenario: C024-TS-143 — an untouched specification counts again once its phase has started
  Given the workspace "after G1", in which the phase "10-spec" is "draft" in "change.md" and its files are untouched
  When "sdd trace 024" runs
  Then the output holds the line "TR-01 Every US lists ≥ 1 REQ: 0 / 1 (0%) — missing C024-US-101"
  And the exit code is 1
```

#### C024-AC-103.1 — The status follows the task statuses
```gherkin
Scenario Outline: C024-TS-115 — implementation status rules
  Given change "004" with task statuses "<statuses>" edited by hand
  When the user runs "sdd status --write"
  Then "implementation.status" of "CHG-004" is "<derived>"
  Examples:
    | statuses                | derived     |
    | todo, todo, todo        | not-started |
    | done, in-progress, todo | in-progress |
    | done, blocked, todo     | blocked     |
    | done, done, dropped     | done        |
```

#### C024-AC-103.2 — The placeholder task of an untouched plan does not count
```gherkin
Scenario Outline: C024-TS-116 — no placeholder task in <form>, <fixture>
  Given the workspace "<fixture>"
  When <form> runs
  Then <place> gives <count> for change "024"
  Examples:
    | fixture  | form                       | place                                                    | count       |
    | after G1 | "sdd status"               | the column "Tasks done"                                  | "0/0"       |
    | after G2 | "sdd status"               | the column "Tasks done"                                  | "0/0"       |
    | after G1 | "sdd status --brief"       | the brief line                                           | "tasks 0/0" |
    | after G1 | "sdd status --json"        | "implementation.tasks.total"                             | 0           |
    | after G1 | "sdd status --write"       | "implementation.tasks.total" in "registry.json"          | 0           |
    | after G1 | "sdd status --write"       | the column "Tasks done" in the status block of "SDD.md"  | "0/0"       |
    | after G1 | "sdd hook session-start"   | the brief line                                           | "tasks 0/0" |
```

```gherkin
Scenario Outline: C024-TS-117 — the task counts again: <state>
  Given the workspace "after G2", with this difference: <state>
  When "sdd status" runs
  Then the column "Tasks done" of change "024" gives "0/1"
  Examples:
    | state                                                                    |
    | another name in the heading of the task in "20-plan/plan.md"             |
    | the phase "20-plan" is "draft" in "change.md", "plan.md" is untouched    |
```

#### C024-AC-104.1 — Six commands refuse a change at rest and write nothing
```gherkin
Scenario Outline: C024-TS-118 — "<command>" on a change that is <state>
  Given the planned change, <state>
  When "sdd <command>" runs
  Then standard error is the line "ERR-CLI-014: Change `024` is `<status>`. Fix: Create a new change", and standard output is empty
  And the exit code is 2
  And no file changes
  Examples:
    | command                                       | state             | status   |
    | task set C024-T-001 --status in-progress      | stopped           | stopped  |
    | id next REQ --change 024                      | stopped           | stopped  |
    | id tombstone C024-REQ-101 --reason x          | stopped           | stopped  |
    | change profile 024 full                       | stopped           | stopped  |
    | defect add --ref C024-REQ-101 --summary x     | stopped           | stopped  |
    | defect reopen D-002 --change 024              | stopped           | stopped  |
    | task set C024-T-001 --status in-progress      | archived in place | archived |
    | id next REQ --change 024                      | archived in place | archived |
    | id tombstone C024-REQ-101 --reason x          | archived in place | archived |
    | change profile 024 full                       | archived in place | archived |
    | defect add --ref C024-REQ-101 --summary x     | archived in place | archived |
    | defect reopen D-002 --change 024              | archived in place | archived |
```

```gherkin
Scenario Outline: C024-TS-119 — the refusal does not depend on how the change is found: <way>
  Given the planned change, stopped, found through <way>
  When "sdd <command>" runs
  Then it ends with exit code 2 and the error "ERR-CLI-014"
  And no file changes
  Examples:
    | way                                                         | command                                           |
    | the working folder ".sdd/024-small-fix", beside change "021" | task set T-001 --status in-progress              |
    | being the only change of the workspace                      | id next REQ                                       |
    | the option "--change" beside a short ID                     | defect add --change 024 --ref REQ-101 --summary x |
```

```gherkin
Scenario Outline: C024-TS-120 — only the first refusal that applies is printed: "<command>", <state>
  Given the planned change, <state>
  When "sdd <command>" runs
  Then it ends with exit code 2 and the error "<code>"
  And no file changes
  Examples:
    | state                            | command                                   | code        |
    | stopped, with the profile "full" | change profile 024 full                   | ERR-CLI-014 |
    | stopped                          | id next FOO --change 024                  | ERR-CLI-014 |
    | stopped                          | id next REQ --change 024 --count 0        | ERR-CLI-014 |
    | stopped                          | defect add --ref C024-REQ-999 --summary x | ERR-CLI-014 |
    | stopped                          | id next REQ --change 24                   | ERR-CLI-003 |
    | moved to ".sdd/_archive/"        | id next REQ --change 024                  | ERR-CLI-014 |
    | moved to ".sdd/_archive/"        | defect add --ref C024-REQ-101 --summary x | ERR-CLI-008 |
```

#### C024-AC-104.2 — Every other command treats a change at rest as before
```gherkin
Scenario Outline: C024-TS-121 — "<command>" works on a change that is <state>
  Given the planned change, <state>
  When "sdd <command>" runs
  Then it ends with exit code 0 and standard output holds "<output>"
  Examples:
    | state                                  | command                                                | output                                   |
    | stopped                                | defect close D-001 --change 024 --resolution x         | D-001: closed                            |
    | archived in place                      | defect close D-001 --change 024 --resolution x         | D-001: closed                            |
    | stopped                                | check 024                                              | Lint: 0 error · 0 warn · 0 info          |
    | stopped                                | trace 024 --write                                      | written: trace.json                      |
    | stopped                                | pack 024 --phase 10-spec --since approval --name rest  | .sdd/024-small-fix/packs/rest.md         |
    | stopped                                | stale check 024                                        | CHG-024 10-spec: approved (hash matches) |
    | stopped                                | status                                                 | stopped                                  |
    | active, without "status" in "change.md" | id next REQ --change 024                              | C024-REQ-                                |
```

```gherkin
Scenario Outline: C024-TS-122 — "<command>" keeps its own rule on a change that is <state>
  Given the planned change, <state>
  When "sdd <command>" runs
  Then it ends with exit code <exit> and prints "<output>"
  Examples:
    | state             | command                                              | exit | output                                         |
    | stopped           | change revise 024 20-plan --reason x                 | 2    | ERR-CLI-014                                    |
    | stopped           | gate record 024 20-plan --decision revise --note x   | 2    | ERR-CLI-014                                    |
    | stopped           | change stop 024 --reason x                           | 0    | already stopped: CHG-024, nothing recorded     |
    | stopped           | gate record 024 20-plan --decision stop --note x     | 0    | already stopped: CHG-024, nothing recorded     |
    | archived in place | change stop 024 --reason x                           | 2    | ERR-CLI-014                                    |
    | stopped           | gate approve 024 20-plan --note x                    | 2    | ERR-CLI-014                                    |
    | stopped           | review-baseline 024 20-plan                          | 2    | ERR-CLI-014                                    |
    | stopped           | archive 024                                          | 2    | ERR-CLI-014                                    |
```

#### C024-AC-105.1 — One change in three forms
```gherkin
Scenario Outline: C024-TS-123 — status table of change "<number>", <state>
  Given a workspace with change "022" active in phase "10-spec" with status "draft", change "023" archived in place, change "024" stopped, and change "021" under ".sdd/_archive/"
  When "sdd status <number>" runs
  Then standard output is the two header lines of the status table and one row, which begins with "| <number> |" and has "<status>" in the column "Status"
  And the exit code is 0
  And no file changes
  Examples:
    | number | state                   | status   |
    | 022    | active                  | draft    |
    | 024    | stopped                 | stopped  |
    | 023    | archived in place       | archived |
    | 021    | under ".sdd/_archive/"  | archived |
```

```gherkin
Scenario Outline: C024-TS-124 — brief line of one change, <state>
  Given change "<number>" in phase "<phase>", <state>, with <done> of <total> tasks done and no open defect, beside one other change
  When "sdd status <number> --brief" runs
  Then standard output is the one line "CHG-<number> <phase> <status> · tasks <done>/<total> · 0 open defects"
  And the exit code is 0
  Examples:
    | number | phase   | state                                 | status   | done | total |
    | 022    | 10-spec | active, that phase with status "draft" | draft   | 0    | 0     |
    | 024    | 20-plan | stopped                               | stopped  | 2    | 5     |
    | 021    | 20-plan | under ".sdd/_archive/"                | archived | 13   | 13    |
```

```gherkin
Scenario Outline: C024-TS-125 — registry document of one change with "<options>"
  Given a workspace with change "024" and with change "021" under ".sdd/_archive/"
  When "sdd status 021 <options>" runs
  Then standard output is one JSON document with "sdd_version", "generated_at" and "changes"
  And "changes" has exactly one entry, with "id" "CHG-021" and "status" "archived"
  And the exit code is 0
  Examples:
    | options        |
    | --json         |
    | --brief --json |
```

```gherkin
Scenario Outline: C024-TS-126 — no status for "<number>": <state>
  Given a workspace in which <state>
  When "sdd status <number>" runs
  Then it ends with exit code 2 and the error "<code>"
  Examples:
    | number | state                                       | code        |
    | 999    | no folder has the number "999"              | ERR-CLI-002 |
    | 024    | two folders under ".sdd/" begin with "024-" | ERR-CLI-002 |
    | 024    | the folder of change "024" has no "change.md" | ERR-CLI-002 |
    | 24     | change "024" exists                         | ERR-CLI-003 |
```

#### C024-AC-105.2 — Without a number the output stays
```gherkin
Scenario Outline: C024-TS-127 — "<command>" covers the workspace as before
  Given a workspace with change "022" active, change "024" stopped in phase "10-spec" with the phase status "draft", and change "021" under ".sdd/_archive/"
  When "<command>" runs
  Then it lists <listed>, and for change "024" it gives the status "<status>"
  Examples:
    | command             | listed                                  | status  |
    | sdd status          | the changes "022" and "024" only        | stopped |
    | sdd status --brief  | the changes "022" and "024" only        | draft   |
    | sdd status --json   | the changes "021", "022" and "024"      | stopped |
```

#### C024-AC-106.1 — A number beside the write option is refused
```gherkin
Scenario Outline: C024-TS-128 — "sdd status <arguments>" writes nothing: <state>
  Given <state>
  When "sdd status <arguments>" runs
  Then standard error is the line "ERR-CLI-003: Usage error: `--write rebuilds the status of every change and takes no <NNN>: <number>`. Fix: See `sdd status --help`", in which "<NNN>" stands as written
  And standard output is empty and the exit code is 2
  And no file changes
  Examples:
    | arguments          | number | state                                                          |
    | 024 --write        | 024    | a workspace with change "024" and an out-of-date "registry.json" |
    | 024 --write --json | 024    | a workspace with change "024" and an out-of-date "registry.json" |
    | 999 --write        | 999    | a workspace without a change "999"                             |
    | 024 --write        | 024    | a folder without a workspace                                   |
```

#### C024-AC-107.1 — A group explains its commands
```gherkin
Scenario Outline: C024-TS-129 — help of the group "defect" with "<arguments>"
  Given a folder without a workspace
  When "sdd defect <arguments>" runs
  Then standard output is the text of C024-IF-001, "Help after a command group", word for word
  And standard error is empty and the exit code is 0
  Examples:
    | arguments  |
    | --help     |
    | -h         |
    | --help add |
```

```gherkin
Scenario Outline: C024-TS-130 — help of the group "<group>"
  Given a folder without a workspace
  When "sdd <group> --help" runs
  Then standard output begins with "Usage: sdd <group> <subcommand> [arguments] [options]", in which "<subcommand>" stands as written
  And it gives the usage line and the summary of every command of the command table whose first word is "<group>", in the order of the table, and of no other command
  And the exit code is 0
  Examples:
    | group    |
    | change   |
    | id       |
    | gate     |
    | stale    |
    | task     |
    | defect   |
    | hook     |
    | template |
    | install  |
```

```gherkin
Scenario Outline: C024-TS-131 — "<command>" answers as before
  Given a folder without a workspace
  When "<command>" runs
  Then it ends with exit code <exit> and prints "<output>"
  Examples:
    | command               | exit | output                                                                                     |
    | sdd defect            | 2    | ERR-CLI-003: Usage error: `unknown command defect`. Fix: See `sdd defect --help`           |
    | sdd defect foo        | 2    | ERR-CLI-003: Usage error: `unknown command defect foo`. Fix: See `sdd defect --help`       |
    | sdd defect add --help | 0    | Usage: sdd defect add --ref                                                                |
    | sdd help              | 0    | Usage: sdd <command> [<subcommand>] [arguments] [options]                                  |
```

#### C024-AC-108.1 — The change number completes a short ID
```gherkin
Scenario Outline: C024-TS-132 — defect with "<options>"
  Given the planned change, active and without a defect, beside change "021"
  When "sdd defect add <options> --summary x" runs
  Then standard output is the line "D-001: open on <item> (CHG-024)" and the exit code is 0
  And "change.md" of change "024" holds the defect "D-001" with "ref" "<item>"
  Examples:
    | options                         | item          |
    | --ref C024-REQ-101              | C024-REQ-101  |
    | --change 024 --ref C024-REQ-101 | C024-REQ-101  |
    | --change 024 --ref REQ-101      | C024-REQ-101  |
    | --change 024 --ref AC-101.1     | C024-AC-101.1 |
```

```gherkin
Scenario Outline: C024-TS-133 — no defect with "<options>"
  Given the planned change, active, change "020" under ".sdd/_archive/", which defines "C020-REQ-101", two folders under ".sdd/" that begin with "019-", and no change "999"
  When "sdd defect add <options> --summary x" runs
  Then it ends with exit code 2 and the error "<code>", whose message holds "<text>"
  And no file changes
  Examples:
    | options                    | code        | text                                              |
    | --ref REQ-101              | ERR-CLI-008 | `REQ-101` is not defined in an active change      |
    | --ref foo                  | ERR-CLI-008 | `foo` is not defined in an active change          |
    | --change 024 --ref REQ-999 | ERR-CLI-008 | `C024-REQ-999` is not defined in an active change |
    | --change 024 --ref foo     | ERR-CLI-008 | `C024-foo` is not defined in an active change     |
    | --change 999 --ref REQ-101 | ERR-CLI-008 | `C999-REQ-101` is not defined in an active change |
    | --change 020 --ref REQ-101 | ERR-CLI-008 | `C020-REQ-101` is not defined in an active change |
    | --change 24 --ref REQ-101  | ERR-CLI-003 | --change must have three digits: 24               |
    | --change 019 --ref REQ-101 | ERR-CLI-002 | Change `019` not found                            |
```

#### C024-AC-109.1 — Two different change numbers are refused
```gherkin
Scenario Outline: C024-TS-134 — "--change <number>" beside "C021-REQ-101", <state>
  Given change "021", which defines "C021-REQ-101", and <state>
  When "sdd defect add --change <number> --ref C021-REQ-101 --summary x" runs
  Then standard error is the line "ERR-CLI-003: Usage error: `--change <number> does not match change 021 of --ref C021-REQ-101`. Fix: See `sdd defect add --help`"
  And standard output is empty and the exit code is 2
  And no file changes
  Examples:
    | number | state                       |
    | 024    | the planned change, active  |
    | 024    | the planned change, stopped |
    | 999    | no change "999"             |
```

#### C024-AC-110.1 — Without the report option findings end the run with 1
```gherkin
Scenario Outline: C024-TS-135 — "<command>" with <result>
  Given a workspace in which the run gives <result>
  When the user runs "<command>"
  Then the exit code is <code>
  Examples:
    | command                 | result                                                        | code |
    | sdd lint                | 0 errors and 0 warnings                                       | 0    |
    | sdd lint                | 0 errors and 5 warnings                                       | 0    |
    | sdd lint                | 1 error and 0 warnings                                        | 1    |
    | sdd lint --bogus-flag   | a refused call                                                | 2    |
    | sdd trace 024           | no gap and a task graph in order                              | 0    |
    | sdd trace 024           | a coverage gap                                                | 1    |
    | sdd trace 024           | full coverage and a cycle in the task graph                   | 1    |
    | sdd check 024           | no error finding, no gap, a task graph in order and a stale phase | 0 |
    | sdd check 024           | 1 error finding and no coverage gap                           | 1    |
    | sdd check 024           | a coverage gap                                                | 1    |
    | sdd trace 024 --write   | a "trace.json" that cannot be written                         | 3    |
```

#### C024-AC-110.2 — The report option changes only the exit code of findings
```gherkin
Scenario Outline: C024-TS-136 — "<command> --report" with <result>
  Given two equal workspaces in which the run gives <result>, and "<command>" has run in the first
  When "<command> --report" runs in the second
  Then the exit code is 0
  And standard output, standard error and the files written are the same as in the first, apart from the time in "generated_at"
  Examples:
    | command                                                      | result                                      |
    | sdd lint                                                     | 0 errors and 5 warnings                     |
    | sdd lint 024                                                 | 1 error                                     |
    | sdd lint 024 --phase 10-spec --json                          | 1 error                                     |
    | sdd lint 024 --quiet                                         | 1 error                                     |
    | sdd lint --quick --file .sdd/024-small-fix/10-spec/spec.md   | 1 error                                     |
    | sdd trace 024                                                | a coverage gap                              |
    | sdd trace 024 --write                                        | full coverage and a cycle in the task graph |
    | sdd trace 024 --json                                         | a coverage gap                              |
    | sdd trace --active                                           | a coverage gap                              |
    | sdd check 024                                                | 1 error finding                             |
    | sdd check 024 --json                                         | a coverage gap                              |
```

```gherkin
Scenario Outline: C024-TS-137 — "<command>" does not do its work: <state>
  Given <state>
  When "<command>" runs
  Then it ends with exit code <exit> and the error "<code>"
  Examples:
    | command                       | state                                                        | exit | code        |
    | sdd lint --bogus-flag --report | a workspace with change "024"                               | 2    | ERR-CLI-003 |
    | sdd trace 999 --report        | a workspace without a change "999"                           | 2    | ERR-CLI-002 |
    | sdd check 024 --report        | a folder without a workspace                                 | 2    | ERR-CLI-001 |
    | sdd trace 024 --write --report | a workspace in which "trace.json" of "024" cannot be written | 3   | ERR-CLI-017 |
    | sdd check 024 --report        | a workspace in which "ids.json" of "024" holds "not json"    | 3    | ERR-CLI-016 |
```

```gherkin
Scenario Outline: C024-TS-138 — "<command>" has no report option
  Given the planned change, active
  When "<command>" runs
  Then it ends with exit code 2 and the error "ERR-CLI-003"
  Examples:
    | command                            |
    | sdd status --report                |
    | sdd gate show 024 10-spec --report |
    | sdd stale check 024 --report       |
```

#### C024-AC-111.1 — The seven texts give the option for every run
```gherkin
Scenario Outline: C024-TS-139 — "<text>" instructs "<call>"
  Given the file "<text>" under "plugins/architect/"
  When the runs of "sdd lint", "sdd trace" and "sdd check" that it instructs are read
  Then "<call>" is among them, in <places>
  And each of them has "--report"
  Examples:
    | text                           | call                                            | places                                             |
    | commands/lint.md               | sdd lint --report $ARGUMENTS                    | one place                                          |
    | commands/lint.md               | sdd trace <NNN> --write --report                | one place                                          |
    | agents/sdd-auditor.md          | sdd check <NNN> --report                        | one place                                          |
    | skills/gate-protocol/SKILL.md  | sdd check <NNN> --report                        | §2 step 1 and the gate of a correction             |
    | skills/phase-ideation/SKILL.md | sdd lint <NNN> --phase 00-ideation --report     | the exit of step 6                                 |
    | skills/phase-ideation/SKILL.md | sdd check <NNN> --report                        | step 7                                             |
    | skills/phase-spec/SKILL.md     | sdd check <NNN> --report                        | step 6                                             |
    | skills/phase-spec/SKILL.md     | sdd trace <NNN> --write --report                | the trace before the gate                          |
    | skills/phase-plan/SKILL.md     | sdd check <NNN> --report                        | two places of step 7                               |
```

```gherkin
Scenario: C024-TS-140 — the conventions explain the exit codes with the option
  Given the file "plugins/architect/skills/sdd-conventions/SKILL.md"
  When its section "The CLI" is read
  Then it holds the sentence of C024-IF-003 word for word
  And it no longer holds "A non-zero exit of `lint` or `trace` means findings, not a broken command."
```

```gherkin
Scenario Outline: C024-TS-141 — the <target> package carries the same calls
  Given the source plugin with the seven texts of C024-IF-003
  When the generator writes the <target> package
  Then the package's counterpart of each of the seven texts holds the calls, or the sentence, that C024-IF-003 gives for it, in the form that C024-IF-003 gives for the <target> package
  Examples:
    | target   |
    | Copilot  |
    | OpenCode |
```

#### C024-AC-111.2 — Scripts keep the exit codes
```gherkin
Scenario: C024-TS-142 — no script or hook of the project uses the option
  Given the "scripts" of "package.json", the files under "scripts/" and ".github/workflows/", and "plugins/architect/hooks/hooks.json"
  When their calls of "lint", "trace" and "check" of the sdd CLI are read
  Then none of them has "--report"
```

### Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C024-REQ-101 | TS-101 | TS-102, TS-103, TS-107 | TS-104, TS-105, TS-106 | TS-108, TS-109 | n/a: no roles in the CLI | n/a: read only, nothing stored between runs | TS-104 (a half-filled file passed off as untouched) |
| C024-REQ-102 | TS-110, TS-111 | TS-112 | TS-113, TS-143 | TS-114 | n/a: no roles in the CLI | n/a: each run counts anew from the files | TS-113 (a gap hidden behind an untouched file) |
| C024-REQ-103 | TS-115, TS-116 | TS-116 | TS-117 | n/a: the count refuses nothing | n/a: no roles in the CLI | n/a: each run counts anew from the files | n/a: an edited task or a started phase counts, TS-117 |
| C024-REQ-104 | TS-118 | TS-119, TS-121, TS-122 | TS-120, TS-121 | TS-118, TS-120 | n/a: the refusal holds for every caller | n/a: a refused call writes nothing, so a repeat meets the same state | TS-119 (another way to address the change) |
| C024-REQ-105 | TS-123 | TS-124, TS-125 | TS-123, TS-127 | TS-126 | n/a: no roles in the CLI | n/a: read only | n/a: three digits are the only input, TS-126 |
| C024-REQ-106 | TS-128 | n/a: one form of refusal | TS-128 | TS-128 | n/a: no roles in the CLI | n/a: a refused call writes nothing | n/a: the refusal is the protection |
| C024-REQ-107 | TS-129 | TS-130 | TS-129, TS-131 | TS-131 | n/a: no roles in the CLI | n/a: fixed text, no state | n/a: later words are ignored, TS-129 |
| C024-REQ-108 | TS-132 | TS-132 | TS-133 | TS-133 | n/a: no roles in the CLI | n/a: numbering and writing stay as in C001-REQ-907 | TS-133 (text that is no ID) |
| C024-REQ-109 | TS-134 | n/a: one form of refusal | TS-134 | TS-134 | n/a: no roles in the CLI | n/a: a refused call writes nothing | n/a: the refusal is the protection |
| C024-REQ-110 | TS-135, TS-136 | TS-136 | TS-135 | TS-137, TS-138 | n/a: no roles in the CLI | n/a: the option stores nothing | TS-142 (findings hidden in a script) |
| C024-REQ-111 | TS-139, TS-140 | TS-141 | n/a: fixed texts | n/a: a text has no error path | n/a: no roles in a text | n/a: fixed texts | TS-142 |

## NFRs

None beyond the constitution defaults (`../../_constitution/constitution.md`, NFR defaults). The comparison with the template runs inside the
lint, the quick lint and the session-start brief, whose limits stay as they are: C001-NFR-101, C001-NFR-102 and C001-NFR-104.

## Domain notes

No new entity and no new state. C001-INV-06, "A stopped or archived change accepts no phase start, gate or task update", keeps its text
(E-21). System names of the statements: `../../_constitution/glossary.md` (sdd CLI, lint).

**IDs of an untouched template** stay defined. References to them resolve, `trace.json` and the tables of the matrix list them (C001-REQ-706,
C001-REQ-707, C001-REQ-709), and `sdd id next` continues after them.

**Glossary.** The archive carries no glossary rows of a lite change (`src/archive/plan.ts:399`), so an item of `dod.md` has to bring the rows
below into `_constitution/glossary.md`.

### Domain terms

| Term | Definition |
|---|---|
| Untouched template | One of the files `10-spec/spec.md`, `10-spec/dod.md`, `20-plan/plan.md` and `20-plan/handoff.md` of a lite change, as long as it equals what `sdd change new` would write for that change from the template in force now: the one under `.sdd/_templates/lite/`, else the shipped one. Only the line endings and the CLI version in the install line of the hand-off may differ. Every other difference ends it, for that file alone; the text of an older template is no untouched template (Q-template-01; ideation §8). A template in force that contains `{{DATE}}` gives no untouched template, because `change.md` does not hold the creation date. The two files of `00-ideation` are not among them: they carry the creation date, and untouched they raise no finding and no gap (`sdd lint 014` and `sdd trace 014`, run on 2027-01-01) |
| Command group | The first word that `sdd` commands of two words share, such as `defect` in `defect add`, `defect close` and `defect reopen`; the groups are those of the command table (`src/cli/commands.ts`) |
| Report option | The option `--report` of `sdd lint`, `sdd trace` and `sdd check`. A run with it prints and writes the same as a run without it; only the exit code can differ (G-7; C024-REQ-110) |

## Interfaces

Each interface is a delta: what it does not name stays as it is. `024` and `021` stand for any change number. A refused call prints one line on
standard error and nothing on standard output, and it writes no file.

### C024-IF-001 — Command forms of the sdd CLI
- **Changes:** C001-IF-01 (commands, exit codes), C004-IF-001 (`check`), C005-IF-001 (change lookup)
- **Provider:** C024-COMP-005, with the status forms of C024-COMP-004 · **Consumers:** P-01, P-02, the agents, scripts
- **Requirements:** C024-REQ-104 to C024-REQ-110

#### Usage lines
The text after `Usage: sdd ` in the help of each command. In its `Options:` line, `--report` comes last and `--change` stands before `--by`. The
summaries stay.

```text
status [<NNN>] [--write] [--brief] [--json]
lint [<NNN>] [--phase <phase>] [--json] [--quick --file <path>] [--report]
trace <NNN> [--write] [--json] [--report]
check <NNN> [--json] [--report]
defect add --ref <ID> --summary "<t>" [--change <NNN>] [--by <name>]
```

#### Codes
No new code; messages and fixes stay as in `src/cli/errors.ts`. Form: `<code>: <message>. Fix: <fix>`. All five end with exit code 2.

| Code | Used in this change for |
|---|---|
| `ERR-CLI-001` | no workspace, as today; `defect --help` and the other group helps need none |
| `ERR-CLI-002` | `status <NNN>` without exactly one folder for the number, or with a folder that has no `change.md`; `defect add --change <NNN>` with a number that more than one folder carries (C006-REQ-105) |
| `ERR-CLI-003` | `status <NNN> --write`; `defect add` with two different change numbers; malformed numbers |
| `ERR-CLI-008` | `defect add` with an item that no change outside `_archive/` defines |
| `ERR-CLI-014` | the six commands of C024-REQ-104 on a change at rest |

The lines with a new detail, or from a command that did not give them before:

```text
ERR-CLI-003: Usage error: `--write rebuilds the status of every change and takes no <NNN>: 024`. Fix: See `sdd status --help`
ERR-CLI-003: Usage error: `--change must have three digits: 24`. Fix: See `sdd defect add --help`
ERR-CLI-003: Usage error: `--change 024 does not match change 021 of --ref C021-REQ-101`. Fix: See `sdd defect add --help`
ERR-CLI-014: Change `024` is `stopped`. Fix: Create a new change
ERR-CLI-014: Change `024` is `archived`. Fix: Create a new change
```

#### Order of refusals
The first that applies is the only one printed.

1. `ERR-CLI-003` for what the command line alone shows: unknown option, malformed, missing or extra argument, missing required option, then
   `status <NNN> --write`. So `status 999 --write` gives this error although no change 999 exists. A malformed value of the option `--change` is
   no such error: every command checks it after `ERR-CLI-001`, as today.
2. `ERR-CLI-001`.
3. The change lookup of C005-IF-001: `ERR-CLI-002`; `ERR-CLI-014` for a writing command on a change under `.sdd/_archive/`; `ERR-CLI-003` when
   no number is given and several changes exist. `defect add` has its own order, below.
4. `ERR-CLI-014` for a change at rest (C024-REQ-104).
5. The checks of the command itself. So on a stopped change `change profile 024 full` is refused also when the profile is already `full`, and
   `id next` also with an unknown type or a wrong `--count`.

#### Change at rest (C024-REQ-104)
A change is at rest when `status` in its `change.md` is `stopped`, or is `archived` while its folder lies directly under `.sdd/`. A missing
`status` counts as active. It makes no difference whether the change comes from a number, from a full ID, from the working folder or from being
the only one. Each row of the list of writing commands states how the command treats such a change:

| Treatment | Commands |
|---|---|
| refuses | `task set`, `id next`, `id tombstone`, `change profile`, `defect add`, `defect reopen` |
| follows its own rule, unchanged | `change revise`, `change stop`, `gate approve`, `gate record`, `review-baseline`, `archive`, `stale check`, `hook subagent-stop` |
| works, unchanged | `defect close`, `check`, `trace`, `pack`, `usage` |
| addresses no single change | `init`, `change new`, `status`, `serena-config`, `serena-launch`, `install copilot` |
| is not built yet (`ERR-CLI-003`, as today) | `extract-features` |

#### `sdd status <NNN>` (C024-REQ-105, C024-REQ-106)
Exit code 0. The change may lie under `.sdd/` or `.sdd/_archive/`.

| Form | Standard output |
|---|---|
| no option | the two header lines of the status table and one row. Column Status: `archived` or `stopped` for such a change, else the status of its current phase |
| `--brief` | one line, without the line `SDD workspace: …`. `archived` or `stopped` stands in the place of the phase status |
| `--json` | the registry document of C001-IF-02 (`sdd_version`, `generated_at`, `changes`) with exactly one entry in `changes`. With `--brief` too, `--json` wins, as today |

```text
| Change | Title | Phase | Status | Tasks done | Open defects | Updated |
|---|---|---|---|---|---|---|
| 021 | 0.2.1: fixes | 20-plan | archived | 13/13 | 0 | 2027-01-04 |
```
```text
CHG-021 20-plan archived · tasks 13/13 · 0 open defects
```

Without a number all three forms stay: the table and the brief leave out archived changes, and the brief still shows the phase status of a stopped one.

#### Help after a command group (C024-REQ-107)
It applies when the word after the group is `--help` or `-h`; later words are ignored. Standard output, exit code 0, no workspace needed. Groups and
commands come from the command table, in its order: `change`, `id`, `gate`, `stale`, `task`, `defect`, `hook`, `template`, `install`. Each command
has its usage line and, below it, its summary with a full stop.

```text
Usage: sdd defect <subcommand> [arguments] [options]

Commands:
  sdd defect add --ref <ID> --summary "<t>" [--change <NNN>] [--by <name>]
    Open a spec defect.
  sdd defect close <D-id> --change <NNN> --resolution "<t>"
    Close a defect.
  sdd defect reopen <D-id> --change <NNN>
    Reopen a defect.
```

Unchanged: `sdd defect` alone and `sdd defect <unknown word>` (`ERR-CLI-003`, unknown command), `sdd help` and `sdd defect add --help`.

#### `sdd defect add` (C024-REQ-108, C024-REQ-109)
`--change <NNN>` only supplies the change number. A `--ref` value that does not start with `C`, three digits and `-` is a short form and gets
`C<NNN>-` in front. From there the call is judged, recorded and answered as if that full ID had been given.

| `--change` | `--ref` | Result |
|---|---|---|
| none | `C024-REQ-101` | as today |
| none | `REQ-101`, or no ID at all | `ERR-CLI-008` with the value as given, as today |
| `024` | `C024-REQ-101` or `REQ-101` | `D-001: open on C024-REQ-101 (CHG-024)`, exit code 0 |
| `024` | `C021-REQ-101` | `ERR-CLI-003`, two different numbers |
| `24` | any | `ERR-CLI-003`, three digits |
| `024` | `REQ-999`, not defined there | `ERR-CLI-008` naming `C024-REQ-999` |
| `024` | `foo`, no ID | `ERR-CLI-008` naming `C024-foo` |
| `999`, no such change | `REQ-101` | `ERR-CLI-008` naming `C999-REQ-101` |
| `020`, under `_archive/` | `REQ-101` | `ERR-CLI-008` naming `C020-REQ-101` |

Order after `ERR-CLI-001`: three digits; two different numbers; number carried by more than one folder (`ERR-CLI-002`, only with `--change`); no
folder directly under `.sdd/` (`ERR-CLI-008`); change at rest (`ERR-CLI-014`); item not defined (`ERR-CLI-008`).

#### Report option (C024-REQ-110)

| Result of the run | Without `--report` | With `--report` |
|---|---|---|
| no error finding, no coverage gap, task graph in order (warnings, infos and stale phases do not count) | 0 | 0 |
| an error finding (`lint`, `check`), a coverage gap or a broken task graph (`trace`, `check`) | 1 | 0 |
| refused call | 2 | 2 |
| internal error or failed write | 3 | 3 |

Standard output, standard error and the files written are the same in both columns, also with `--json`, `--quiet`, `--phase`, `--quick --file` and
`--write`; no line tells that the option was given. `trace --active` accepts the option without effect, because it always ends with 0. Every other
command refuses `--report` as an unknown option.

### C024-IF-002 — Untouched-template rule
- **Provider:** C024-COMP-001 · **Consumers:** C024-COMP-002, C024-COMP-003, C024-COMP-004
- **Requirements:** C024-REQ-101, C024-REQ-102, C024-REQ-103
- **Question answered:** is this file of this change an untouched template (Domain terms) whose phase has not started? A file for which one row below fails is judged as today.

| Point | Rule |
|---|---|
| Files | the four files of the Domain term, in a change with profile `lite` whose phase status in `change.md` is `not-started`; a missing phase status counts as `not-started`, as in the registry |
| Template | `.sdd/_templates/lite/<path>`, else the one shipped with the running CLI, also for a change under `_archive/`. None found or not readable: the file is judged as today, without an error |
| Values filled in | change number and slug from the folder name; title, kind and profile from `change.md`; the fixed first numbers that `sdd change new` writes (`001`, `01`, `1`). So a title changed later in `change.md` ends the exception for the files that hold it |
| Line endings | CRLF and LF are equal, in the file and in the template. Nothing else is evened out: a space at a line end, a missing last line end or a byte order mark is a difference |
| CLI version | in `20-plan/handoff.md`, where the template has `architect-sdd@{{VERSION}}`, every `<major>.<minor>.<patch>` and the running CLI's own version match. Any other `{{VERSION}}` is the running CLI's version |
| Date | a template in force that contains `{{DATE}}` gives no untouched template, on no day, because `change.md` does not hold the creation date. The shipped four contain none |

**Effect**

| Where | Effect |
|---|---|
| `lint` in every form, `check`, the quick lint of the post-write hook and of the MCP write tools | no finding whose path is the file, whatever its severity; the counts follow. A finding at another file stays, also when the template is its cause |
| `trace`, `check`, the coverage tables of `80-traceability.md` | stories, requirements, criteria, scenarios and NFRs of the file are no item and no gap. A requirement in a written `spec.md` stays a gap when only the untouched `dod.md` is beside it |
| `status` in every form, `registry.json`, the status block of `SDD.md`, the session-start brief | the tasks of `plan.md` do not count |
| `gate show`, `gate approve` | none: lint and coverage judge the file as today |

A lite change that nobody has touched since `sdd change new` gives, with exit code 0, tasks `0/0` in every status form, and:

```text
$ sdd lint 024
lint: 0 errors, 0 warnings, 0 info
$ sdd trace 024
TR-01 Every US lists ≥ 1 REQ: 0 / 0 (100%)
TR-02 Every REQ has ≥ 1 AC: 0 / 0 (100%)
TR-03 Every AC has ≥ 1 TS: 0 / 0 (100%)
TR-04 Every NFR has metric, threshold, method: 0 / 0 (100%)
TR-05 Every REQ covered by a DoD item: 0 / 0 (100%)
TR-05 Every NFR covered by a DoD item: 0 / 0 (100%)
open items: 0
$ sdd check 024
Lint: 0 error · 0 warn · 0 info
Coverage: TR-01 0/0 · TR-02 0/0 · TR-03 0/0 · TR-04 0/0 · TR-05 0/0 · TR-05 0/0
Stale: none
```

### C024-IF-003 — Report option in the shipped texts
- **Provider:** C024-COMP-007 · **Consumers:** the conductor and the specialists, on all three hosts
- **Requirements:** C024-REQ-111

| Text under `plugins/architect/` | Call as written there afterwards |
|---|---|
| `commands/lint.md` | `sdd lint --report $ARGUMENTS`, then `sdd trace <NNN> --write --report` |
| `agents/sdd-auditor.md`, the one command it runs | `sdd check <NNN> --report` |
| `skills/gate-protocol/SKILL.md`, §2 step 1 and the gate of a correction | `sdd check <NNN> --report` |
| `skills/phase-ideation/SKILL.md`, exit of step 6 and step 7 | `sdd lint <NNN> --phase 00-ideation --report`; `sdd check <NNN> --report` |
| `skills/phase-spec/SKILL.md`, step 6 and the trace before the gate | `sdd check <NNN> --report`; `sdd trace <NNN> --write --report` |
| `skills/phase-plan/SKILL.md`, step 7, two places | `sdd check <NNN> --report` |
| `skills/sdd-conventions/SKILL.md`, last sentence on exit codes in "The CLI" | the sentence below |

Sentence, in place of "A non-zero exit of `lint` or `trace` means findings, not a broken command.":

```text
Run `lint`, `trace` and `check` with `--report`: findings then end them with exit code 0, and a non-zero exit means that the command did not do its work.
```

In a generated package each call stands in the form that the mapping table of its target gives. The Copilot table replaces `$ARGUMENTS`
(`plugins/architect/targets/copilot.json:97`), so its package holds `sdd lint --report the text P-01 typed after the command`. The option stands
before the variable so that it stays apart from this text.

Places that only name a command, such as "as `sdd check` prints them" in the auditor's text, stay.

## Architecture notes

The change stays inside the sdd CLI and seven shipped texts. It adds one module; no command, store, dependency, hook or MCP tool is new. No ADR
and no constraint: P-01's answers and ideation §8 settle the choices, and those left to this phase are contract details that stand above.

### Components

#### C024-COMP-001 — Template comparison
- **Name:** new module in `src/workspace/`
- **Status:** new
- **Responsibility:** answer the question of C024-IF-002 for one file of one change; read only
- **Realizes:** C024-REQ-101, C024-REQ-102, C024-REQ-103
- **Interfaces:** C024-IF-002 (provider)
- **Depends on:** `src/workspace/templates.ts` (template lookup and filling), unchanged
- **Owned data:** none

#### C024-COMP-002 — Lint engine
- **Name:** `src/lint/engine.ts`
- **Status:** modified
- **Responsibility:** run every rule as before, then leave out the findings of untouched templates, unless the caller asks for the full judgement
- **Realizes:** C024-REQ-101
- **Interfaces:** C024-IF-002 (consumer)
- **Depends on:** C024-COMP-001
- **Owned data:** none
- **Evidence:** E-03 (`src/lint/engine.ts:106` › `lintWorkspace()`, every rule runs and no step reads a phase status, layer: grep)

#### C024-COMP-003 — Trace coverage
- **Name:** `src/trace/matrix.ts`, `src/trace/write.ts`
- **Status:** modified
- **Responsibility:** count coverage without the entries of untouched templates, unless the caller asks for the full judgement; the graph and the ID tables keep them
- **Realizes:** C024-REQ-102
- **Interfaces:** C024-IF-002 (consumer)
- **Depends on:** C024-COMP-001
- **Owned data:** `80-traceability.md`, `trace.json` (forms unchanged)
- **Evidence:** E-05 (`src/trace/matrix.ts:50` › `specCoverage()`, counts every entry of `10-spec`, layer: grep)

#### C024-COMP-004 — Change status
- **Name:** `src/workspace/status.ts`, `changeLine()` in `src/hooks/session-start.ts`
- **Status:** modified
- **Responsibility:** count tasks without those of an untouched `plan.md`; give the table row and the brief line of one change, at rest or not
- **Realizes:** C024-REQ-103, C024-REQ-105
- **Interfaces:** C024-IF-002 (consumer); C024-IF-001 (the status forms)
- **Depends on:** C024-COMP-001
- **Owned data:** `registry.json`, the status block of `SDD.md` (forms unchanged)
- **Evidence:** E-07 (`src/workspace/status.ts:64` › `taskStates()`, layer: grep); `src/workspace/status.ts:158` › `renderStatusBlock()` (leaves out archived changes, layer: grep); `src/hooks/session-start.ts:15` › `changeLine()` (shows the phase status only, layer: grep)

#### C024-COMP-005 — CLI front-end
- **Name:** `src/cli/run.ts`, `src/cli/commands.ts`, `src/cli/check.ts`, `src/cli/writing-commands.ts`
- **Status:** modified
- **Responsibility:** the command forms, refusals and exit codes of C024-IF-001; one check of a change at rest, directly after the change lookup, fed by the list of writing commands, where every row must state its treatment
- **Realizes:** C024-REQ-104, C024-REQ-105, C024-REQ-106, C024-REQ-107, C024-REQ-108, C024-REQ-109, C024-REQ-110
- **Interfaces:** C024-IF-001 (provider)
- **Depends on:** C024-COMP-002, C024-COMP-003, C024-COMP-004
- **Owned data:** the command table, the list of writing commands
- **Evidence:** E-22 (`src/cli/commands.ts:310` › `lookupChange()`, `stopped` is not read, layer: grep); E-23 (`src/cli/writing-commands.ts:25` › `WRITING_COMMANDS`, layer: grep); E-32 (`src/cli/run.ts:34` › `findCommand()`, layer: grep); E-33 (`src/cli/commands.ts:351` › `defectAdd()`, layer: grep); E-34 (`src/cli/check.ts:63` › `checkExit()`, layer: grep)

#### C024-COMP-006 — Gate engine
- **Name:** `src/gate/gate.ts`
- **Status:** modified
- **Responsibility:** ask lint and coverage for the full judgement, so that `gate show` and `gate approve` give the same results as today
- **Realizes:** C024-REQ-101, C024-REQ-102
- **Interfaces:** none of this change
- **Depends on:** C024-COMP-002, C024-COMP-003
- **Owned data:** none changed
- **Evidence:** E-15 (`src/gate/gate.ts:213` › `approvalBlockers()`, layer: grep); `src/gate/gate.ts:50` › `lintPhase()` and `src/gate/gate.ts:54` › `coverageFor()` (the two calls, layer: grep)

#### C024-COMP-007 — Shipped texts
- **Name:** the seven texts of C024-IF-003
- **Status:** modified
- **Responsibility:** instruct every run of `lint`, `trace` and `check` with the report option
- **Realizes:** C024-REQ-111
- **Interfaces:** C024-IF-003 (provider); C024-IF-001 (consumer)
- **Depends on:** C024-COMP-005
- **Owned data:** none
- **Evidence:** E-35 (`plugins/architect/skills/gate-protocol/SKILL.md:20` › `sdd check`, layer: grep); E-38 (`plugins/architect/commands/lint.md:10` › `sdd lint`, layer: grep)

### Component view
An arrow means "uses"; its label says what is asked.

```mermaid
flowchart LR
  C024_COMP_007["C024-COMP-007 Shipped texts"] -->|"--report"| C024_COMP_005["C024-COMP-005 CLI front-end"]
  C024_COMP_005 --> C024_COMP_002["C024-COMP-002 Lint engine"]
  C024_COMP_005 --> C024_COMP_003["C024-COMP-003 Trace coverage"]
  C024_COMP_005 --> C024_COMP_004["C024-COMP-004 Change status"]
  C024_COMP_006["C024-COMP-006 Gate engine"] -->|"full judgement"| C024_COMP_002
  C024_COMP_006 -->|"full judgement"| C024_COMP_003
  C024_COMP_002 -->|"untouched?"| C024_COMP_001["C024-COMP-001 Template comparison"]
  C024_COMP_003 -->|"untouched?"| C024_COMP_001
  C024_COMP_004 -->|"untouched?"| C024_COMP_001
```

### As-is to to-be

| Component | As-is | To-be |
|---|---|---|
| C024-COMP-001 | none | one answer for lint, coverage and task count |
| C024-COMP-002 | 13 errors and 1 warning in the untouched `spec.md` of a new lite change (E-04) | none of them, except for the gate |
| C024-COMP-003 | two gaps from the same file (E-05) | `0 / 0 (100%)` on the six lines |
| C024-COMP-004 | placeholder task counted (E-07); no form for an archived change | `0/0`; one change in three forms |
| C024-COMP-005 | writes on a stopped change (E-22); `status` takes no number (E-28), a group no `--help` (E-32), `defect add` no `--change` (E-33); findings always end with 1 (E-34) | C024-IF-001 |
| C024-COMP-006 | judges every file | the same, now by asking for it |
| C024-COMP-007 | calls without the option (E-35, E-38) | C024-IF-003 |

### Hooks, MCP server and guards
- The post-write hook and the MCP write tools run the quick lint inside the process, so the rule of C024-IF-002 reaches them. Their output forms stay.
- The session-start brief shows the new task count, and the subagent-stop hook writes the new coverage numbers. Their forms, exit codes and choice
  of changes stay.
- None of them uses `--report`. The bash guard, the OpenCode permission rules and the command tool of the MCP server need no change: the new forms are
  forms of commands they already judge, and `status <NNN> --write` stays a writing command for the guard. The guard does not read the new
  statement in the list of writing commands. `sdd install --help` stays denied for agents.

### What the plan must know
- **Order.** CHG-021 is changing `src/cli/commands.ts` now (C021-T-005, C021-T-006), so the line numbers above move. Start after it (ideation §5).
- **Templates.** This change must not edit the four lite templates: files made before the edit would differ from the template in force and lose the
  exception. For the same reason two CLI versions with different template texts can count different tasks in one `registry.json` (known limit).
- **Option check.** `status <NNN> --write` is refused before the workspace lookup, where `checkOptions()` sees only the options today.
- **Tests that quote the old calls.** `tests/integration/chg004/conductor-texts.ts:35`, `tests/integration/chg004/correction-texts.ts:26` and
  `tests/integration/chg004/C004-TS-223.test.ts:14` follow C024-IF-003. The anchors of the host tables on `sdd-conventions` and `sdd-auditor` lie on
  other lines than the edited ones (`plugins/architect/targets/copilot.json:120-128`, `:256-277`; E-39).
- **CHG-010.** Its synopsis of `defect add` (`.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/sdd-cli-delta.md:35`) lacks `--change`; its
  revision carries the option over and states the treatment of a change at rest for each of its new writing commands.
