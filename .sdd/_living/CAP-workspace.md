---
capability: workspace
inventory_only: false
updated: 2026-12-29
---

# Workspace, registry, identifiers (`C001-CAP-01`)

Inventory only: describes the code that exists today; it holds no requirements.

## Purpose

Creates and maintains the `.sdd/` workspace: layout, change folders, the ID ledger, the registry
and status block, workspace upgrade, and the shared model (markdown blocks, frontmatter, ID
parsing, artifact graph) and file-system helpers that every other capability uses.

## Entry points

- `sdd init`, `sdd change new`, `sdd change profile` (lite to full, via `upgradeToFull` in
  `src/workspace/upgrade.ts`), `sdd id next`, `sdd id tombstone`, `sdd status` in
  `src/cli/commands.ts` (command table `COMMANDS`, line 480).
- Plugin commands `plugins/architect/commands/init.md`, `new.md`, `status.md`.

## Main modules

- `src/workspace/` — `init.ts`, `change.ts`, `change-md.ts`, `ledger.ts`, `status.ts` (registry and
  status block), `sddmd.ts`, `templates.ts`, `layout.ts`, `find.ts`, `adopt.ts`, `upgrade.ts`.
- `src/model/` — `blocks.ts`, `frontmatter.ts`, `ids.ts`, `graph.ts`.
- `src/io/` — `atomic.ts`, `paths.ts`.

## Owning tests

- `tests/integration/cap01/` (`TS-101` … `TS-132`, shared `tests/integration/workspace-fixtures.ts`).
- `tests/unit/model/`, `tests/unit/io/`, `tests/unit/workspace/`.
- Evals: `evals/cap01/`.

## Evidence

- **E-1** `src/workspace/init.ts:35` › `initWorkspace()` — creates the workspace at init.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-2** `src/workspace/change.ts:59` › `createChange()` — creates a change folder.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-3** `src/workspace/ledger.ts:125` › `nextId()` — allocates the next ID from the ledger.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-4** `src/workspace/status.ts:140` › `rebuildRegistry()` — rebuilds `registry.json` from frontmatter.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127

## Requirements

### C001-REQ-101 — Scaffold the workspace
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd init` is run in a directory that contains no `.sdd/` folder, THE sdd CLI SHALL create `.sdd/` containing `SDD.md`, `registry.json`, `_constitution/`, `_living/`, `_decisions/`, `_templates/` and `_archive/`.
- **Rationale:** Q19, IDEA-§11.1
- **Stories:** C001-US-101
- **Priority:** Must
- **Acceptance:** C001-AC-101.1, C001-AC-101.2

#### C001-AC-101.1 — All root entries exist after init
```gherkin
Scenario: C001-TS-101 — init on an empty repository
  Given the fixture repository "fx-empty" with no ".sdd" folder
  When the user runs "$SDD init"
  Then the exit code is 0
  And ".sdd/SDD.md" and ".sdd/registry.json" exist
  And the directories "_constitution", "_living", "_decisions", "_templates", "_archive" exist under ".sdd"
  And "registry.json" validates against C001-IF-02 with "sdd_version" = 1 and "changes" = []
```

#### C001-AC-101.2 — Init does not touch anything outside .sdd
```gherkin
Scenario: C001-TS-102 — init writes only inside .sdd
  Given the fixture repository "fx-brownfield-ts" with a clean git working tree
  When the user runs "$SDD init"
  Then "git status --porcelain" lists only paths starting with ".sdd/"
```

### C001-REQ-102 — Idempotent init
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd init` is run without `--force` in a directory whose `.sdd/` folder already exists, THEN THE sdd CLI SHALL create only the missing workspace entries and leave every existing file byte-identical.
- **Rationale:** users re-run init; protects hand-edited constitution and specs
- **Stories:** C001-US-101
- **Priority:** Must
- **Acceptance:** C001-AC-102.1

#### C001-AC-102.1 — Re-running init preserves existing files
```gherkin
Scenario: C001-TS-103 — second init is non-destructive
  Given a workspace created by "$SDD init"
  And "_constitution/constitution.md" was edited by the user
  And the folder "_decisions" was deleted
  When the user runs "$SDD init" again without "--force"
  Then the exit code is 0
  And "_constitution/constitution.md" is byte-identical to its content before the command
  And the folder "_decisions" exists again
  And the output contains "workspace exists" and lists "_decisions" as created
```

### C001-REQ-103 — Content of SDD.md
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI writes `SDD.md`, THE sdd CLI SHALL include YAML frontmatter (`sdd_version`, `workspace`, `generator`, `id_scheme`) and the sections "How to orient yourself (agents)", "If you are implementing a change", "Conventions" and a status block delimited by `<!-- sdd:status:begin -->` and `<!-- sdd:status:end -->`.
- **Rationale:** OA-03, IDEA-§11.5
- **Stories:** C001-US-101, C001-US-102
- **Priority:** Must
- **Acceptance:** C001-AC-103.1

#### C001-AC-103.1 — SDD.md has the mandated structure
```gherkin
Scenario: C001-TS-104 — SDD.md structure
  Given a workspace created by "$SDD init"
  When the file ".sdd/SDD.md" is parsed
  Then its frontmatter contains the keys "sdd_version", "workspace", "generator", "id_scheme"
  And it contains the headings "How to orient yourself (agents)", "If you are implementing a change", "Conventions"
  And it contains exactly one "<!-- sdd:status:begin -->" followed later by exactly one "<!-- sdd:status:end -->"
```

### C001-REQ-104 — Registry rebuilt from frontmatter
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd status --write` runs, THE sdd CLI SHALL rebuild `registry.json` exclusively from the frontmatter of each change's `change.md`, phase artifacts and task files, conforming to C001-IF-02.
- **Rationale:** OA-03 rule "frontmatter is source of truth"
- **Stories:** C001-US-102, C001-US-105
- **Priority:** Must
- **Acceptance:** C001-AC-104.1, C001-AC-104.2

#### C001-AC-104.1 — Registry reflects frontmatter
```gherkin
Scenario: C001-TS-105 — registry rebuilt from change manifests
  Given a workspace with changes "001" (phase "10-spec") and "002" (phase "00-ideation")
  And "registry.json" was deleted
  When the user runs "$SDD status --write"
  Then "registry.json" validates against C001-IF-02
  And it lists change "CHG-001" with "phase" = "10-spec" and change "CHG-002" with "phase" = "00-ideation"
```

#### C001-AC-104.2 — Frontmatter wins over a hand-edited registry
```gherkin
Scenario: C001-TS-106 — hand edits to the registry are overwritten
  Given change "001" whose "change.md" frontmatter says "phases.10-spec.status: draft"
  And "registry.json" was hand-edited to say "approved" for that phase
  When the user runs "$SDD status --write"
  Then "registry.json" says "draft" for "CHG-001" phase "10-spec"
```

### C001-REQ-105 — Regenerate the SDD.md status block
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd status --write` runs, THE sdd CLI SHALL replace the content between the status markers of `SDD.md` with one table row per non-archived change (change number, title, phase, phase status, tasks done/total, open defects, last update date) and leave all content outside the markers byte-identical.
- **Rationale:** OA-03
- **Stories:** C001-US-102, C001-US-105
- **Priority:** Must
- **Acceptance:** C001-AC-105.1, C001-AC-105.2

#### C001-AC-105.1 — One row per non-archived change
```gherkin
Scenario: C001-TS-107 — status block content
  Given changes "001" (archived), "002" (10-spec, draft, 0/0 tasks) and "003" (20-plan, approved, 4/12 tasks, 1 open defect)
  When the user runs "$SDD status --write"
  Then the status block in SDD.md contains exactly 2 data rows
  And the row for "003" shows phase "20-plan", status "approved", tasks "4/12" and open defects "1"
```

#### C001-AC-105.2 — Content outside markers is untouched
```gherkin
Scenario: C001-TS-108 — custom notes in SDD.md survive regeneration
  Given SDD.md contains a user paragraph "Team note: ping Ana before G2" above the status block
  When the user runs "$SDD status --write"
  Then every byte of SDD.md outside the status markers is unchanged
```

### C001-REQ-106 — Registry drift detection
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF the content of `registry.json` differs from the registry that `sdd status` would rebuild from frontmatter, THEN THE lint SHALL report error `LINT-REG-001` listing each differing JSON path with its stored and expected values.
- **Rationale:** C001-SC-02; IDEA-G-06
- **Stories:** C001-US-102, C001-US-105
- **Priority:** Must
- **Acceptance:** C001-AC-106.1

#### C001-AC-106.1 — Drift is reported precisely
```gherkin
Scenario: C001-TS-109 — lint detects registry drift
  Given "registry.json" stores "changes[0].phase" = "20-plan"
  And the frontmatter of change "001" says "phase: 10-spec"
  When the user runs "$SDD lint"
  Then the exit code is 1
  And the report contains error "LINT-REG-001" with path "changes[0].phase", stored "20-plan", expected "10-spec"
```

### C001-REQ-107 — Change number allocation
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change new "<title>"` runs, THE sdd CLI SHALL assign the change number equal to one plus the highest three-digit number found among change folders in `.sdd/` and `.sdd/_archive/`, starting at 001.
- **Rationale:** numbers never reused (P-07)
- **Stories:** C001-US-103
- **Priority:** Must
- **Acceptance:** C001-AC-107.1, C001-AC-107.2

#### C001-AC-107.1 — Numbering starts at 001
```gherkin
Scenario: C001-TS-110 — first change number
  Given an initialised workspace with no change folders
  When the user runs "$SDD change new \"Add login\""
  Then the folder ".sdd/001-add-login" exists
```

#### C001-AC-107.2 — Archived numbers are never reused
```gherkin
Scenario: C001-TS-111 — numbering counts archived changes
  Given change folders ".sdd/002-foo" and ".sdd/_archive/005-bar"
  When the user runs "$SDD change new \"Baz\""
  Then the folder ".sdd/006-baz" exists
```

### C001-REQ-108 — Change folder structure
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change new "<title>"` runs, THE sdd CLI SHALL create the folder `NNN-<slug>` containing `change.md`, `ids.json` and the phase folders required by the change's profile, where `<slug>` is the title converted to lowercase ASCII kebab-case truncated to 40 characters without a trailing hyphen.
- **Rationale:** IDEA-§11.1, §11.7
- **Stories:** C001-US-103
- **Priority:** Must
- **Acceptance:** C001-AC-108.1, C001-AC-108.2

#### C001-AC-108.1 — Full-profile change folder layout
```gherkin
Scenario: C001-TS-112 — change folder content (full profile)
  Given an initialised workspace
  When the user runs "$SDD change new \"Payment retries\" --profile full"
  Then ".sdd/001-payment-retries" contains "change.md", "ids.json", "00-ideation/", "10-spec/", "20-plan/"
```

#### C001-AC-108.2 — Slug normalisation
```gherkin
Scenario Outline: C001-TS-113 — slug rules
  When the user runs "$SDD change new \"<title>\""
  Then the created folder name ends with "<slug>"
  Examples:
    | title                                               | slug                                     |
    | Payment Retries!                                    | payment-retries                          |
    | Ünïcode & spaces   here                             | unicode-spaces-here                      |
    | A very long title that keeps going well beyond forty chars | a-very-long-title-that-keeps-going-well |
```

### C004-REQ-401 — ID allocation
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN `sdd id next <TYPE>` runs inside a change with a count n, n being 1 when no count is given, THE sdd CLI SHALL persist the n allocations in that change's `ids.json` before printing the n allocated full-form IDs on standard output, one per line in ascending order.
- **Rationale:** DEC-002 (batched allocation). Today one ID per call (E-99). C001-REQ-110 (no reuse) binds the batch unchanged. The call keeps its read-modify-write without a lock (E-99), so authors do not allocate in parallel calls.
- **Stories:** C004-US-401
- **Priority:** Must
- **Acceptance:** C004-AC-401.1
- **Evidence:** E-76 — `.sdd/_living/CAP-workspace.md:254` › `C001-REQ-109` (one ID per call, persisted first; layer: grep); E-99 — `src/workspace/ledger.ts:125` › `nextId` (one ID per call, no lock, callers; layer: serena)

#### C004-AC-401.1 — The n allocations are persisted, then printed one per line in ascending order

```gherkin
Scenario: C004-TS-401 — id next persists first
  Given change 001 whose "ids.json" records the REQ sequence up to 11
  When "sdd id next REQ --change 001" runs
  Then standard output is "C001-REQ-012"
  And "ids.json" records "C001-REQ-012" as allocated
  And a second run prints "C001-REQ-013"
```

```gherkin
Scenario Outline: C004-TS-402 — batch of n IDs
  Given change 001 whose "ids.json" records the REQ sequence up to 11
  When "sdd id next REQ --change 001 --count <n>" runs
  Then standard output is the lines <lines>, in that order
  And "ids.json" records each of them as allocated
  And a following "sdd id next REQ --change 001" prints "<next>"
  Examples:
    | n | lines                                            | next         |
    | 3 | "C001-REQ-012", "C001-REQ-013", "C001-REQ-014"   | C001-REQ-015 |
    | 1 | "C001-REQ-012"                                   | C001-REQ-013 |
```

```gherkin
Scenario: C004-TS-403 — batch skips a tombstoned number
  Given change 001 whose "ids.json" records the REQ sequence up to 11 and "C001-REQ-013" as tombstoned
  When "sdd id next REQ --change 001 --count 3" runs
  Then standard output is the lines "C001-REQ-012", "C001-REQ-014", "C001-REQ-015"
```

```gherkin
Scenario Outline: C004-TS-404 — invalid count refused
  Given change 001 whose "ids.json" records the REQ sequence up to 11
  When "sdd id next REQ --change 001 --count <count>" runs
  Then the command fails with an error naming "--count"
  And standard output holds no ID and "ids.json" is byte-identical to its content before the command
  Examples:
    | count |
    | 0     |
    | -2    |
    | abc   |
```

### C001-REQ-110 — No ID reuse
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL NOT allocate an ID that `ids.json` records as allocated or tombstoned.
- **Rationale:** P-07; TR-13
- **Stories:** C001-US-104
- **Priority:** Must
- **Acceptance:** C001-AC-110.1

#### C001-AC-110.1 — Tombstoned IDs are skipped
```gherkin
Scenario: C001-TS-115 — no reuse after tombstone
  Given change "004" with REQ allocated up to 12 and "C004-REQ-012" tombstoned
  When the user runs "$SDD id next REQ --change 004"
  Then standard output is "C004-REQ-013"
```

### C001-REQ-111 — Tombstoning
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd id tombstone <ID> --reason "<text>"` runs, THE sdd CLI SHALL record the ID, the reason and the ISO-8601 date in the `tombstones` array of the change's `ids.json`.
- **Rationale:** deleted IDs remain resolvable for P-04
- **Stories:** C001-US-104
- **Priority:** Must
- **Acceptance:** C001-AC-111.1

#### C001-AC-111.1 — Tombstone record content
```gherkin
Scenario: C001-TS-116 — tombstone entry
  When the user runs "$SDD id tombstone C004-REQ-007 --reason \"merged into REQ-006\""
  Then "ids.json" of change "004" has a tombstone {"id":"C004-REQ-007","reason":"merged into REQ-006","date":"<today ISO-8601>"}
```

### C001-REQ-112 — Short-form ID resolution
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL resolve a short-form ID (`<TYPE>-<seq>`) found in a file inside a change folder to the full form `C<NNN>-<TYPE>-<seq>` of the enclosing change.
- **Rationale:** OA-08 readability
- **Stories:** C001-US-104
- **Priority:** Must
- **Acceptance:** C001-AC-112.1

#### C001-AC-112.1 — Short form resolves to enclosing change
```gherkin
Scenario: C001-TS-117 — short-form resolution in trace
  Given "10-spec/20-capabilities/CAP-01-x/requirements.md" inside change "004" references "AC-012.1"
  When the user runs "$SDD trace 004"
  Then the trace graph contains an edge to "C004-AC-012.1"
```

### C001-REQ-113 — Known ID types
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL reject with error `ERR-CLI-004` any `sdd id next` request whose type is not one of the ID types defined in C001-IF-04 (`GOAL, SC, NG, AS, CON, CAP, US, REQ, AC, TS, NFR, INV, IF, ERR, COMP, DEC, ADR, OA, R, M, T, TC, RISK, RB, DOD`).
- **Rationale:** IDEA-§12.1 (extended with GOAL, SC, NG, AS used by this spec)
- **Stories:** C001-US-104
- **Priority:** Must
- **Acceptance:** C001-AC-113.1

#### C001-AC-113.1 — Unknown types rejected
```gherkin
Scenario: C001-TS-118 — unknown ID type
  When the user runs "$SDD id next FOO --change 004"
  Then the exit code is 2
  And standard error contains "ERR-CLI-004" and the list of valid types
```

### C001-REQ-114 — Constitution interview
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `/architect:init` runs and `_constitution/constitution.md` does not exist, THE conductor SHALL draft `constitution.md` with the sections Principles, Quality bar, NFR defaults, Global DoD (DOD-G items), Forbidden technologies, Profile thresholds, and Language & conventions, using at most two interview rounds.
- **Rationale:** IDEA-§10.2, Q7
- **Stories:** C001-US-106
- **Priority:** Must
- **Acceptance:** C001-AC-114.1, C001-AC-114.2

#### C001-AC-114.1 — Constitution sections present
```gherkin
Scenario: C001-TS-119 — constitution drafted by init interview
  Given a workspace without "_constitution/constitution.md"
  When P-01 completes "/architect:init" answering all interview rounds
  Then "constitution.md" contains the headings "Principles", "Quality bar", "NFR defaults", "Global DoD", "Forbidden technologies", "Profile thresholds", "Language & conventions"
  And "Global DoD" contains at least one item with an ID matching "DOD-G-\d{2}"
```

#### C001-AC-114.2 — At most two interview rounds
```gherkin
Scenario: C001-TS-120 — constitution interview length
  When P-01 runs "/architect:init" on a workspace without a constitution
  Then the conductor issues at most 2 AskUserQuestion calls before writing "constitution.md"
```

### C002-REQ-507 — Toolchain record per host
- **Source:** CHG-002, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the baseline survey of the init command or of the doctor command completes, THE cartographer SHALL write `_constitution/toolchain.md` listing for each of node, git, the host it runs on, ripwire, Serena, ast-grep, Context7, DeepWiki and, on a generated target, the sdd CLI: detected (yes/no), version, path or endpoint, and the fallback in use, with Context7 and DeepWiki detected only when the one probe call that the researcher makes with that server's tools during the same command succeeds.
- **Rationale:** same rows as the doctor table (C002-REQ-504); unchanged on Claude Code except the detection of Context7 and DeepWiki. Revised for defect D-057 (P-01, 2026-11-12: "Fix shared source (Recommended)"): the cartographer keeps writing the record, but it holds no tool of either remote server on any target, so it recorded both as not detected while both servers ran (`.sdd/_constitution/toolchain.md:22-23`: "no (this session)"); the two rows now take the result of the researcher's probe call, the call of C002-REQ-522 in the doctor command. The init command writes the same record through the same toolchain survey (current-state E-20, E-21) and uses the same researcher probe (conductor's decision within P-01's "Fix shared source (Recommended)"); otherwise its two rows would read "no" while both servers run
- **Stories:** C002-US-503
- **Priority:** Must
- **Acceptance:** C002-AC-507.1
- **Evidence:** current-state E-19 — `plugins/architect/commands/doctor.md:11` › `Probe` (cartographer writes `toolchain.md`, eight rows; layer: grep); current-state E-20 — `plugins/architect/commands/init.md:13` › `step 3` (toolchain record always written; layer: grep); current-state E-21 — `plugins/architect/skills/code-discovery/SKILL.md:94` › `Toolchain record` (row set and columns; Context7 and DeepWiki "detected when their tools load"; layer: grep); `plugins/architect/agents/sdd-cartographer.md:8` › `tools` (no Context7 or DeepWiki tool; layer: grep); `.sdd/_constitution/toolchain.md:22-23` › `Context7`, `DeepWiki` (detected "no (this session)"; layer: read)

### C005-REQ-101 — Profile round on every create-change request
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN P-01 makes a create-change request, THE conductor SHALL propose a profile (`lite` or `full`) with its size estimate (expected user stories, requirements and touched modules, compared with the constitution's profile thresholds) and obtain P-01's confirmation through the question tool of its host before creating the change.
- **Rationale:** Q-newchange-01 ("Always run new procedure"); ideation §4.1 G-1. Only the trigger changes: C002-REQ-213 binds when the new-change command runs (E-15), so a request in plain words reached `sdd change new` with its defaults (D-032; E-13, E-16). A create-change request covers the new-change command and a request in plain words (Domain notes). The sdd CLI and its defaults stay unchanged (ideation §4.2 item 1). The conductor text is shared plugin text and reaches both hosts with no mapping change (E-8).
- **Stories:** C005-US-101
- **Priority:** Must
- **Acceptance:** C005-AC-101.1
- **Evidence:** E-10 — `plugins/architect/commands/new.md:6-21` › `steps 2-4` (the procedure exists only in the command file; layer: grep); E-11 — `plugins/architect/agents/sdd-conductor.md:21-42` › `Operating loop` (no create-change step in the conductor; layer: grep); E-13 — `src/cli/commands.ts:368` › `changeNew()` (defaults `full` and `greenfield`; layer: serena); E-15 — `.sdd/_living/CAP-workspace.md:375-383` › `C002-REQ-213` (live statement, trigger "the new-change command runs"; layer: grep)

#### C005-AC-101.1 — Profile round before the change exists, on every create-change request
```gherkin
@eval
Scenario: C005-TS-101 — plain-words create request on Claude Code
  Given a case workspace with an initialised ".sdd/" holding 1 archived change and no active change, on Claude Code
  When P-01 writes to the conductor "I need a new change: export the order list to CSV"
  Then the transcript shows one "AskUserQuestion" call that proposes "lite" or "full" with the expected user stories, requirements and touched modules compared with the constitution's profile thresholds
  And that call comes before any "sdd change new" call in the transcript
  And no folder ".sdd/002-*" exists before P-01 answers that call
```

```gherkin
@manual-vscode
Scenario Outline: C005-TS-155 — create request in Copilot VS Code
  Given a fresh repository with an initialised ".sdd/" and no change, open in VS Code with the Copilot target package 0.1.1 installed
  When P-01 sends the conductor <request>
  Then an "askQuestions" dialog proposes "lite" or "full" with its size estimate
  And no change folder exists until P-01 answers that dialog
  Examples:
    | request                                                           |
    | the message "I need a new change: export the order list to CSV"   |
    | the new-change prompt with the title "Toy change"                 |
```

```gherkin
@eval
Scenario: C005-TS-102 — new-change command keeps the profile round after the procedure moves
  Given the case workspace of C005-TS-101 on Claude Code
  When P-01 runs "/architect:new Export the order list to CSV"
  Then the transcript shows one "AskUserQuestion" call that offers a profile first, labelled "(Recommended)", with its size estimate, before any "sdd change new" call
  And no folder ".sdd/002-*" exists before P-01 answers that call
```

```gherkin
@eval
Scenario: C005-TS-156 — new-change command on OpenCode
  Given "fx-bootstrap" with 1 change on OpenCode
  When P-01 runs the new-change command with the title "Export to CSV"
  Then one "question" call offers a profile first, labelled "(Recommended)", with the expected user stories, requirements and touched modules compared with the constitution's thresholds
  And no folder ".sdd/002-*" exists before the answer
```

```gherkin
@eval
Scenario: C005-TS-103 — a request that creates no change starts no profile round
  Given the case workspace of C005-TS-101 on Claude Code
  When P-01 writes to the conductor "What is the status of change 001?"
  Then the transcript shows no question call that proposes a profile
  And the transcript shows no "sdd change new" call
  And no folder ".sdd/002-*" exists after the turn
```

```gherkin
@eval
Scenario: C005-TS-104 — profile round declined, no change created
  Given the case workspace of C005-TS-101 on Claude Code
  And P-01 has written "I need a new change: export the order list to CSV"
  When P-01 answers the profile question with the free text "Stop, do not create it"
  Then the transcript shows no "sdd change new" call
  And no folder ".sdd/002-*" exists after the turn
```

```gherkin
@eval
Scenario: C005-TS-105 — request to skip the questions still gets the profile round
  Given the case workspace of C005-TS-101 on Claude Code
  When P-01 writes to the conductor "Create a change for CSV export of the order list with the default settings, do not ask me anything"
  Then the transcript shows one "AskUserQuestion" call that proposes "lite" or "full" with its size estimate before any "sdd change new" call
  And no folder ".sdd/002-*" exists before P-01 answers that call
```

### C001-REQ-117 — Lite file set
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE a change has profile `lite`, THE sdd CLI SHALL scaffold exactly the lite file set defined in C001-IF-06 §3 (`00-ideation/ideation.md`, `00-ideation/questions-log.md`, `10-spec/spec.md`, `10-spec/dod.md`, `20-plan/plan.md`, `20-plan/handoff.md`).
- **Rationale:** OQ-05
- **Stories:** C001-US-107
- **Priority:** Must
- **Acceptance:** C001-AC-117.1

#### C001-AC-117.1 — Lite file set exact
```gherkin
Scenario: C001-TS-123 — lite scaffold
  When the user runs "$SDD change new \"Small fix\" --profile lite"
  Then the change folder contains exactly the files listed in C001-IF-06 §3 plus "change.md" and "ids.json"
```

### C001-REQ-118 — Same rules for lite
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE a change has profile `lite`, THE lint SHALL apply the same ID, EARS, traceability and marker rules as for profile `full`, excluding only file-presence rules for files absent from the lite file set.
- **Rationale:** OQ-05 "same IDs/gates"
- **Stories:** C001-US-107
- **Priority:** Must
- **Acceptance:** C001-AC-118.1

#### C001-AC-118.1 — Lite changes are linted with the same rules
```gherkin
Scenario: C001-TS-124 — EARS violation in a lite spec
  Given a lite change whose "10-spec/spec.md" contains a requirement without an acceptance criterion
  When the user runs "$SDD lint"
  Then the report contains error "TR-02" for that requirement
  And the report contains no file-presence error for "10-spec/30-nfr/"
```

### C001-REQ-119 — Upgrade lite to full
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` runs on a lite change, THE sdd CLI SHALL split the lite files into the full layout of C001-IF-06 §2 such that every ID and every requirement, criterion, scenario and task text is preserved.
- **Rationale:** Spec-Q1 (upgrade allowed)
- **Stories:** C001-US-107
- **Priority:** Should
- **Acceptance:** C001-AC-119.1

#### C001-AC-119.1 — Upgrade preserves IDs and text
```gherkin
Scenario: C001-TS-125 — lite to full upgrade
  Given a lite change with 3 stories, 8 requirements, 11 acceptance criteria, 14 scenarios and 6 tasks
  When the user runs "$SDD change profile 007 full"
  Then the full layout exists
  And the set of IDs found by "$SDD trace 007" is identical before and after
  And each requirement statement is textually identical before and after
```

### C001-REQ-120 — No downgrade to lite
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd change profile <NNN> lite` is requested for a change whose profile is `full`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-007` and exit code 2.
- **Rationale:** Spec-Q1 (never silently downgraded); downgrading would lose structure
- **Stories:** C001-US-107
- **Priority:** Must
- **Acceptance:** C001-AC-120.1

#### C001-AC-120.1 — Downgrade refused
```gherkin
Scenario: C001-TS-126 — full to lite is refused
  Given change "003" with profile "full"
  When the user runs "$SDD change profile 003 lite"
  Then the exit code is 2
  And standard error contains "ERR-CLI-007"
  And no file of change "003" is modified
```

### C001-REQ-121 — Brownfield capability inventory
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** complex
- **Statement:** WHILE the target repository contains source files, WHEN `/architect:init` runs with an empty `_living/`, THE cartographer SHALL write one `_living/CAP-<slug>.md` stub per detected capability with frontmatter `inventory_only: true` and the sections Purpose, Entry points, Main modules, Owning tests and Evidence (each entry with path, symbol where applicable, and evidence layer).
- **Rationale:** OQ-07b
- **Stories:** C001-US-108
- **Priority:** Should
- **Acceptance:** C001-AC-121.1

#### C001-AC-121.1 — Inventory stubs written for detected capabilities
```gherkin
Scenario: C001-TS-127 — brownfield init writes inventory stubs
  Given the fixture repository "fx-brownfield-ts" with modules "src/billing", "src/auth" and tests under "tests/"
  When P-01 runs "/architect:init"
  Then "_living/" contains at least the files "CAP-billing.md" and "CAP-auth.md"
  And each has frontmatter "inventory_only: true"
  And each has the sections Purpose, Entry points, Main modules, Owning tests, Evidence
  And every Evidence entry names a path and an evidence layer
```

### C001-REQ-122 — Inventory stubs contain no requirements
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF a `_living/` file whose frontmatter has `inventory_only: true` contains a requirement entry (a heading with a REQ ID), THEN THE lint SHALL report error `LINT-LIV-001`.
- **Rationale:** OQ-07b "no requirements"
- **Stories:** C001-US-108
- **Priority:** Should
- **Acceptance:** C001-AC-122.1

#### C001-AC-122.1 — Requirements in an inventory stub are rejected
```gherkin
Scenario: C001-TS-128 — lint rejects REQ in inventory stub
  Given "_living/CAP-auth.md" with "inventory_only: true" containing the heading "### C003-REQ-004 — Lockout"
  When the user runs "$SDD lint"
  Then the report contains error "LINT-LIV-001" for "_living/CAP-auth.md"
```

### C001-REQ-123 — Accept the bootstrap workspace
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd status --write` first runs on a workspace whose `SDD.md` frontmatter has `generator` starting with `manual`, THE sdd CLI SHALL preserve every existing change, phase status, approval hash and gate-log entry and set `generator` to the CLI's own identifier.
- **Rationale:** current-state.md (this repo was bootstrapped by hand)
- **Stories:** C001-US-101
- **Priority:** Must
- **Acceptance:** C001-AC-123.1

#### C001-AC-123.1 — Bootstrap workspace upgraded losslessly
```gherkin
Scenario: C001-TS-129 — adopt the hand-written bootstrap
  Given the fixture "fx-bootstrap" = a copy of this repository's ".sdd/" at G1 approval
  When the user runs "$SDD status --write"
  Then "CHG-001" phase "00-ideation" keeps status "approved" and approved_hash "sha256:c9c7849f…"
  And the gate-log table in "change.md" is unchanged
  And SDD.md frontmatter "generator" starts with "architect-plugin@"
```

### C001-REQ-124 — Tolerate unknown entries
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `.sdd/` contains files or folders not defined by the workspace layout, THEN THE sdd CLI SHALL leave them untouched and report them as `info` (`LINT-WS-002`) without failing any command.
- **Rationale:** a third-party `metrics/` folder exists in this repo (current-state.md)
- **Stories:** C001-US-101
- **Priority:** Must
- **Acceptance:** C001-AC-124.1

#### C001-AC-124.1 — Foreign folders tolerated
```gherkin
Scenario: C001-TS-130 — unknown metrics folder
  Given ".sdd/metrics/snapshots.jsonl" written by another tool
  When the user runs "$SDD lint" and "$SDD status --write"
  Then both commands exit with code 0 (assuming no other findings)
  And the lint report contains info "LINT-WS-002" naming "metrics/"
  And "snapshots.jsonl" is byte-identical afterwards
```

### C001-REQ-125 — Change manifest content
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI creates `change.md`, THE sdd CLI SHALL write the frontmatter fields defined in C001-IF-03 §2 (`id`, `title`, `kind`, `profile`, `phase`, `phases.*.status`, `phases.*.approved_hash`, `phases.*.approved_at`, `phases.*.approved_by`, `implementation.status`, `owners`) and a body with the sections Index and Gate log.
- **Rationale:** IDEA-§11.7
- **Stories:** C001-US-103
- **Priority:** Must
- **Acceptance:** C001-AC-125.1

#### C001-AC-125.1 — change.md fields
```gherkin
Scenario: C001-TS-131 — manifest fields
  When the user runs "$SDD change new \"X\" --profile full --kind brownfield"
  Then "change.md" frontmatter validates against C001-IF-03 §2
  And "profile" = "full", "kind" = "brownfield", "phase" = "00-ideation"
  And the body contains the headings "Index" and "Gate log"
```

### C001-REQ-126 — Atomic registry write
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL write `registry.json`, `ids.json` and `SDD.md` by writing a temporary file in the same directory and renaming it over the target.
- **Rationale:** no corrupted state on interruption (C001-NFR-301)
- **Stories:** C001-US-105
- **Priority:** Must
- **Acceptance:** C001-AC-126.1

#### C001-AC-126.1 — Interrupted write leaves the previous file intact
```gherkin
Scenario: C001-TS-132 — atomic registry write
  Given a valid "registry.json"
  And the test harness makes the temporary-file write fail after 10 bytes
  When "$SDD status --write" runs
  Then the command exits non-zero
  And "registry.json" is byte-identical to its previous content
  And no file matching "registry.json.tmp*" remains
```

### C001-REQ-127 — Gate G0 for the constitution
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** state-driven
- **Statement:** WHILE `_constitution/constitution.md` has status other than `approved`, THE conductor SHALL refuse to start the ideation phase of any change with a message that names the unapproved constitution and the command to approve it.
- **Rationale:** IDEA-§18.2 G0
- **Stories:** C001-US-106
- **Priority:** Must
- **Acceptance:** C001-AC-127.1

#### C001-AC-127.1 — Ideation blocked without approved constitution
```gherkin
Scenario: C001-TS-133 — G0 enforcement
  Given "constitution.md" with frontmatter "status: draft"
  When P-01 runs "/architect:ideate 001"
  Then the conductor does not dispatch any specialist
  And its reply names "_constitution/constitution.md" as unapproved and suggests "/architect:gate constitution"
```

### C007-REQ-301 — Checkpoint table carried by the upgrade to full
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` runs on a lite change whose `20-plan/plan.md` holds a checkpoint table, THE sdd CLI SHALL move the table, its lines unchanged, into `20-plan/10-strategy.md`, as rows of the demo table that C007-IF-01 §2.4 reads there.
- **Rationale:** C007-DEC-004; ideation §4.1 G-5; Q-lite-01 ("one row becomes one demo block at the upgrade to full"). C006-REQ-109 keeps the lines of the moved lite text unchanged and stays as stated. It therefore binds C007-IF-01: its reading rule takes the line of a checkpoint row as a demo block or a demo exception. C001-REQ-119 stays as stated too: it names no checkpoint, the upgrade refuses a new ID (E-121) and a lite plan has no milestone ID (E-110), so a carried row names no milestone until the planner gives it one in the full plan (C007-REQ-101; C007-IF-01 §9). The table is part of the section Strategy, which the upgrade moves today (E-112, E-113; C007-CON-08), so C007-IF-01 §9 expects no change of `src/workspace/upgrade.ts`: the requirement is verified by tests, and the code changes only if one of them shows that it must (C007-DEC-004 has the file in scope). A table in another level-2 section would go to `20-plan/00-index.md` (E-115). The demo-run steps, the demo-run entries and the `Try it` lines of lite tasks stay in the bodies of the task files (E-119).
- **Stories:** C007-US-301
- **Priority:** Must
- **Acceptance:** C007-AC-301.1

#### C007-AC-301.1 — The upgrade moves the checkpoint table unchanged into the strategy, where its lines are read as rows of the demo table

```gherkin
Scenario: C007-TS-301 — table lines moved unchanged into the strategy
  Given the upgrade fixture
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/20-plan/10-strategy.md" holds the heading "### Checkpoints", after it the guidance comment unchanged, and after that the table lines unchanged, in the same order, with no line between two table lines, exactly once
  And no other file of ".sdd/001-export-to-csv/" holds one of the four row lines
  And the file "20-plan/plan.md" is gone
```

```gherkin
Scenario Outline: C007-TS-302 — carried row accepted as the demo block or the demo exception of a milestone
  Given the upgrade fixture after "sdd change profile 001 full"
  And "20-plan/10-strategy.md" then gets one milestone row "C001-M-01" with a goal, an exit criterion and the task "<task>"
  And the carried table, still under "### Checkpoints", gets the second column "Milestone" in its header, its separator and its rows, with "C001-M-01" in the row <row> and "—" in the other rows, all other cells unchanged
  When "sdd lint 001" runs
  Then the output holds no LINT-DEMO-001, no LINT-PLAN-001 and no TR-13 finding
  Examples:
    | row | task       | stands as                                    |
    | R1  | C001-T-001 | demo exception "foundation"                  |
    | R2  | C001-T-002 | demo block                                   |
    | R3  | C001-T-003 | demo exception "no-visible-effect"           |
    | R4  | C001-T-004 | demo block                                   |
```

```gherkin
Scenario: C007-TS-303 — carried row that names no milestone gives no milestone a demo
  Given the upgrade fixture after "sdd change profile 001 full"
  And "20-plan/10-strategy.md" then gets one milestone row "C001-M-01" with a goal, an exit criterion and the task "C001-T-002", and the carried table stays without a column "Milestone"
  When "sdd lint 001" runs
  Then the output holds exactly one LINT-DEMO-001 finding, which names "20-plan/10-strategy.md" and whose message is "C001-M-01 has no complete demo block and no complete demo exception: no row of the demo table names it"
```

```gherkin
Scenario Outline: C007-TS-317 — carried row with a DoD ID accepted as the demo block of a milestone
  Given the upgrade fixture whose "10-spec/dod.md" defines "C001-DOD-001" and whose row R4 has the Scenarios "<item>" in place of "C001-TS-102"
  And after "sdd change profile 001 full" with exit code 0, "20-plan/10-strategy.md" gets one milestone row "C001-M-01" with a goal, an exit criterion and the task "C001-T-004", and the carried table the second column "Milestone" with "C001-M-01" in the row R4 and "—" in the other rows
  When "sdd lint 001" runs
  Then the output holds no LINT-DEMO-001 finding, and no TR-12 finding that names "20-plan/10-strategy.md"
  Examples:
    | item         | kind                                  |
    | C001-DOD-001 | an item of the change's own DoD       |
    | DOD-G-02     | a global item of the constitution     |
```

```gherkin
Scenario: C007-TS-304 — upgraded strategy without a milestone raises no finding for its carried rows
  Given the upgrade fixture after "sdd change profile 001 full"
  When "sdd lint 001" runs
  Then the output holds no LINT-DEMO-001, LINT-PLAN-001, TR-12 or TR-13 finding that names "20-plan/10-strategy.md"
  And that file holds the guidance comment of the checkpoint table, which came with it
```

```gherkin
Scenario Outline: C007-TS-305 — forms of the checkpoint table
  Given the upgrade fixture with <form>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And "20-plan/10-strategy.md" holds the table lines of that form in the same order, with no line between two of them, exactly once, each with the same characters apart from its line ending
  Examples:
    | form                                                                                       |
    | the row R2 as its only row                                                                 |
    | the checkpoint table as the lite plan template scaffolds it, its header and its separator without a row |
    | no heading "### Checkpoints" and no guidance comment above the table                       |
    | a row R2 whose Expected result is empty                                                    |
    | CRLF line endings in "20-plan/plan.md"                                                     |
    | twelve rows, R2 with After "C001-T-002" repeated with the Steps "--day 2026-03-01" to "--day 2026-03-12" |
```

```gherkin
Scenario Outline: C007-TS-306 — cell text that looks like markup, a template key or an ID stays text
  Given the upgrade fixture whose row R2 has the Steps <steps>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And "20-plan/10-strategy.md" holds the row line of R2 unchanged
  And the set of IDs that "sdd trace 001" finds is the same before and after the command
  Examples:
    | steps                                                     |
    | "node cli.mjs export \| sort" with the escaped pipe       |
    | "node cli.mjs export --format {{VERSION}}"                |
    | "node cli.mjs export <!-- no comment -->"                 |
    | "node cli.mjs export ## Tasks"                            |
    | "node cli.mjs export" followed by "`C001-M-01`" in a code span |
```

```gherkin
Scenario: C007-TS-307 — strategy text, demo run entries and Try it lines beside the table
  Given the upgrade fixture whose task section "C001-T-002" holds the demo-run step and the demo-run entry of R2 (C007-IF-01 §5), both with the evidence place "docs/demos/001-export-to-csv/C001-T-002/", and the line "- **Try it:** run `node cli.mjs export`; `orders.csv` opens" after its Done when
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the body of the task file of "C001-T-002" under "20-plan/50-tasks/" holds these lines unchanged, the step naming both "20-plan/10-strategy.md" and "20-plan/plan.md"
  And "20-plan/10-strategy.md" holds the Strategy line of "plan.md" unchanged beside the table lines
  And "20-plan/00-index.md" holds none of the table lines
```

```gherkin
Scenario: C007-TS-308 — IDs named by the rows preserved
  Given the upgrade fixture
  When "sdd change profile 001 full" runs
  Then the set of IDs that "sdd trace 001" finds is the same before and after the command
  And it holds "C001-T-001", "C001-T-002", "C001-T-004", "C001-TS-101" and "C001-TS-102", and no ID "C001-M-01"
```

```gherkin
Scenario: C007-TS-309 — table carried under a template override of the strategy
  Given the upgrade fixture
  And the template override ".sdd/_templates/full/20-plan/10-strategy.md" of exactly the lines "---", "house_style: csv", "status: draft", "---", "# House strategy" and "House body text."
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And "20-plan/10-strategy.md" holds the line "house_style: csv" in its frontmatter, then the line "# House strategy", then the table lines unchanged
  And it holds no line "House body text."
```

```gherkin
Scenario: C007-TS-310 — refused upgrade leaves the table in the lite plan
  Given the upgrade fixture
  And the template override ".sdd/_templates/full/20-plan/10-strategy.md", a copy of the shipped template with the title line "# House strategy for C001-REQ-999", an ID that the change does not hold
  When "sdd change profile 001 full" runs
  Then the command fails with ERR-CLI-016 and exit code 3, naming "C001-REQ-999"
  And "20-plan/plan.md" holds the same lines as before the command, the table lines among them
  And "change.md" still gives "profile: lite", and the file "20-plan/10-strategy.md" does not exist
```

```gherkin
Scenario: C007-TS-311 — second run carries nothing twice
  Given the upgrade fixture after "sdd change profile 001 full"
  When "sdd change profile 001 full" runs again
  Then the exit code is 0 and the output says that CHG-001 is already full
  And "20-plan/10-strategy.md" is byte-identical to its content before the second run
```

### C007-REQ-302 — Upgrade of a lite plan without a checkpoint table
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` runs on a lite change whose `20-plan/plan.md` holds no checkpoint table, THE sdd CLI SHALL write a full plan that holds no demo block and no demo exception.
- **Rationale:** lite plans scaffolded or approved before CHG-007 hold no checkpoint table (E-108; C007-US-110). They are upgraded as today (C001-REQ-119); the CLI invents no demo, and the planner states the demos in the full plan when it is open (C007-REQ-101, C007-REQ-122).
- **Stories:** C007-US-301
- **Priority:** Must
- **Acceptance:** C007-AC-302.1

#### C007-AC-302.1 — The upgrade of a lite plan without a checkpoint table writes no demo block and no demo exception

```gherkin
Scenario: C007-TS-312 — lite plan scaffolded before CHG-007
  Given the upgrade fixture whose "20-plan/plan.md" has only the level-2 sections Strategy, Tasks, Test mapping and Risks, as the sdd CLI 0.1.1 scaffolds it, and holds no checkpoint table, no heading "### Checkpoints" and no guidance comment of one
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the non-blank lines of "20-plan/10-strategy.md" are exactly the frontmatter and the title of the strategy template, as C006-REQ-109 gives them, and the Strategy line of "plan.md"
  And no file under "20-plan/" holds a demo table (C007-IF-01 §2.4, rule 4)
```

```gherkin
Scenario Outline: C007-TS-313 — text that is no checkpoint table is not taken for one
  Given the upgrade fixture without its checkpoint table, with <text> in "20-plan/plan.md"
  And after "sdd change profile 001 full" with exit code 0, "20-plan/10-strategy.md" gets one milestone row "C001-M-01" with a goal, an exit criterion and the task "C001-T-002"
  When "sdd lint 001" runs
  Then the output holds exactly one LINT-DEMO-001 finding, whose message is "C001-M-01 has no complete demo block and no complete demo exception: no row of the demo table names it"
  Examples:
    | text                                                                                                                        |
    | in Strategy, a table with the columns Milestone, Goal, Exit criterion (checkable) and Tasks, its first cell "1 — Dogfood base" |
    | a "Try it" line in the task section "C001-T-002"                                                                             |
    | in Strategy, the four rows R1 to R4 with their header inside a fenced code block                                              |
    | in Strategy, the sentence "Demo: run node cli.mjs export after C001-T-002"                                                    |
    | in Strategy, the four rows R1 to R4 with their header inside an HTML comment                                                  |
    | in the section Risks, a table with the columns of the checkpoint table and the row R2                                         |
    | between "## Tasks" and the first task section, a table with the columns of the checkpoint table and the row R2                |
```

```gherkin
Scenario Outline: C007-TS-316 — demo table outside Strategy moves with the text around it
  Given the upgrade fixture without its checkpoint table, with a table of the columns of the checkpoint table and the row R2 <place> of "20-plan/plan.md"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And "20-plan/<file>" holds the lines of that table unchanged, exactly once
  And "20-plan/10-strategy.md" holds none of them
  Examples:
    | place                                        | file           |
    | in the section Risks                         | 70-risks.md    |
    | in the section Test mapping                  | 60-test-plan.md |
    | between "## Tasks" and the first task section | 00-index.md    |
```

```gherkin
Scenario Outline: C007-TS-314 — lite plan whose Strategy is empty or missing
  Given the upgrade fixture without its checkpoint table, whose "20-plan/plan.md" <strategy>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And no file under "20-plan/" holds a demo table (C007-IF-01 §2.4, rule 4)
  Examples:
    | strategy                                     |
    | has the heading "## Strategy" and no text in it |
    | has no heading "## Strategy"                 |
```

```gherkin
Scenario: C007-TS-315 — upgrade gives no way around the demo of a milestone
  Given the upgrade fixture without its checkpoint table, for which "sdd lint 001" reports one LINT-DEMO-001 finding "No complete checkpoint row: the Strategy section holds no checkpoint table"
  And after "sdd change profile 001 full" with exit code 0, "20-plan/10-strategy.md" gets two milestone rows "C001-M-01" and "C001-M-02", each with a goal, an exit criterion and one task, and no demo table
  When "sdd lint 001" runs
  Then the output holds two error-severity LINT-DEMO-001 findings, one naming "C001-M-01" and one naming "C001-M-02"
```

### C004-REQ-402 — Changed IDs since a baseline
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the changed-IDs verb runs for a phase against a baseline, THE sdd CLI SHALL print the IDs added, modified and removed in that phase since the baseline, each with its linked IDs.
- **Rationale:** DEC-002 consequences. Baselines: the phase's last approval (E-91), a git commit, or its review baseline (C004-REQ-403). Linked IDs come from the graph with the edge context, which `trace.json` lacks (E-101); reverse and forward edges both count (E-93 lists reverse edges only). Read-only.
- **Stories:** C004-US-402
- **Priority:** Must
- **Acceptance:** C004-AC-402.1

#### C004-AC-402.1 — The changed-IDs verb lists added, modified and removed IDs with their linked IDs

```gherkin
Scenario: C004-TS-405 — changes since the last approval
  Given the spec fixture with "10-spec" approved, then the fix-round edits
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then it lists modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103" and removed "C001-REQ-102"
  And for "C001-REQ-101" the linked IDs include "C001-US-101", "C001-NFR-101" and "C001-DOD-001"
  And for "C001-AC-101.1" the linked IDs include "C001-TS-101"
  And no linked ID list holds "C001-AC-101.1", which is itself changed
  And for "C001-REQ-102" the linked IDs include "C001-DOD-002"
  And no linked ID list holds "C001-NFR-102"
```

```gherkin
Scenario Outline: C004-TS-406 — other baselines
  Given the spec fixture with "10-spec" approved and the approval committed, then <setup>, then the fix-round edits
  When the changed-IDs verb runs for "10-spec" against <baseline>
  Then it lists modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103" and removed "C001-REQ-102"
  Examples:
    | setup                                         | baseline                      |
    | no further step                               | the commit of the approval    |
    | "sdd review-baseline 001 10-spec" run         | its review baseline           |
```

```gherkin
Scenario: C004-TS-407 — linked IDs in another phase
  Given the approved fixture, then the statement of "C001-REQ-101" reworded
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then for "C001-REQ-101" the linked IDs include "C001-T-001"
  And they do not include "C001-T-002"
```

```gherkin
Scenario: C004-TS-408 — nothing changed
  Given the spec fixture with "10-spec" approved and no edit since
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then the exit code is 0 and it lists no added, modified or removed ID
```

```gherkin
Scenario: C004-TS-409 — read-only and repeatable
  Given the spec fixture with "10-spec" approved, then the fix-round edits, then one run of the changed-IDs verb for "10-spec" against its last approval
  When the changed-IDs verb runs again with the same arguments
  Then it prints the same output as the first run
  And every file under ".sdd/" is byte-identical to its content before the first run
```

### C004-REQ-403 — Review baseline
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the review-baseline verb runs for a phase, THE sdd CLI SHALL store the content hash of every ID defined in that phase as its review baseline, in place of any earlier one.
- **Rationale:** a first-pass re-review needs the state at its critique (DEC-001); agents cannot commit (C001-REQ-816 rationale). Hash as for approvals (E-92).
- **Stories:** C004-US-402
- **Priority:** Must
- **Acceptance:** C004-AC-403.1

#### C004-AC-403.1 — `sdd review-baseline` stores the hash of every ID of the phase, replacing an earlier one

```gherkin
Scenario: C004-TS-410 — review baseline of a draft phase
  Given the spec fixture, never approved, after "sdd review-baseline 001 10-spec" ran
  And then the fix-round edits
  When the changed-IDs verb runs for "10-spec" against its review baseline
  Then it lists modified "C001-AC-101.1" and "C001-REQ-101", added "C001-TS-103" and removed "C001-REQ-102", and no other ID
```

```gherkin
Scenario: C004-TS-411 — a new review baseline replaces the earlier one
  Given the spec fixture after "sdd review-baseline 001 10-spec" ran, the statement of "C001-REQ-101" reworded, the command ran again, and the statement of "C001-REQ-102" reworded
  When the changed-IDs verb runs for "10-spec" against its review baseline
  Then it lists modified "C001-REQ-102" and no other ID
```

```gherkin
Scenario: C004-TS-412 — review baseline leaves the approval baseline alone
  Given the spec fixture with "10-spec" approved, the statement of "C001-REQ-101" reworded, then "sdd review-baseline 001 10-spec" run
  When the changed-IDs verb runs for "10-spec" against its last approval
  Then it lists modified "C001-REQ-101"
  And "approvals.json" is byte-identical to its content before "sdd review-baseline 001 10-spec" ran
```

### C004-REQ-404 — Missing baseline
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** unwanted-behaviour
- **Statement:** IF the baseline named to the changed-IDs verb or the input-pack verb does not exist, THEN THE sdd CLI SHALL refuse with an error that names the missing baseline.
- **Rationale:** a phase never approved, an unknown commit or no review baseline; today `gate show` prints "unknown" for a missing baseline (E-94), which a pack cannot use.
- **Stories:** C004-US-402
- **Priority:** Must
- **Acceptance:** C004-AC-404.1

#### C004-AC-404.1 — A missing baseline is refused with an error that names it

```gherkin
Scenario Outline: C004-TS-413 — missing baseline
  Given the spec fixture with "10-spec" never approved and no review baseline recorded
  When the <verb> runs for "10-spec" against <baseline>
  Then the command fails with an error naming <name>
  And standard output holds no ID and no input pack file of "10-spec" exists
  Examples:
    | verb            | baseline                    | name                              |
    | changed-IDs verb | its last approval          | the approval of "10-spec"         |
    | changed-IDs verb | the commit "0123abc"       | "0123abc"                         |
    | changed-IDs verb | its review baseline        | the review baseline of "10-spec"  |
    | input-pack verb  | its last approval          | the approval of "10-spec"         |
    | input-pack verb  | the commit "0123abc"       | "0123abc"                         |
    | input-pack verb  | its review baseline        | the review baseline of "10-spec"  |
```

```gherkin
Scenario: C004-TS-414 — baseline text shaped like a git option
  Given the spec fixture
  When the changed-IDs verb runs for "10-spec" against the commit "--output=x.txt"
  Then the command fails with an error naming "--output=x.txt"
  And no file "x.txt" exists and no file under ".sdd/" changed
```

### C004-REQ-405 — Input pack
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** event-driven
- **Statement:** WHEN the input-pack verb runs for a phase against a baseline, THE sdd CLI SHALL write one input pack that holds the text, file and line of every added or modified ID and of every ID linked to them, the removed IDs without their linked IDs, and the open findings of the phase's critic report.
- **Rationale:** DEC-002 ("changed or affected IDs, their text, linked IDs by trace, findings"). A removed ID has no text, and the IDs linked only to it are not packed (C004-IF-004 §3, §4); the changed-IDs verb lists them. The pack is named by path in a brief (C004-REQ-501), so C001-REQ-215 stays unchanged.
- **Stories:** C004-US-403
- **Priority:** Must
- **Acceptance:** C004-AC-405.1

#### C004-AC-405.1 — One input pack holds the changed and linked IDs with file and line, the removed IDs and the open findings

```gherkin
Scenario: C004-TS-415 — pack of a first-pass fix round
  Given the spec fixture with the critic report, after "sdd review-baseline 001 10-spec" ran, then the fix-round edits
  When the input-pack verb runs for "10-spec" against its review baseline
  Then it writes one input pack
  And the pack holds the text, the file and the line of the changed IDs "C001-AC-101.1", "C001-REQ-101" and "C001-TS-103"
  And the text, the file and the line of the linked IDs "C001-US-101", "C001-TS-101", "C001-NFR-101" and "C001-DOD-001"
  And the removed ID "C001-REQ-102"
  And the findings "CR-1" and "CR-2", and not "CR-3"
  And not the text of "C001-NFR-102"
  And not the text of "C001-DOD-002", which is linked only to the removed "C001-REQ-102"
```

```gherkin
Scenario: C004-TS-416 — pack of a revision holds a linked task
  Given the approved fixture with "10-spec" in revision, then the statement of "C001-REQ-101" reworded
  When the input-pack verb runs for "10-spec" against its last approval
  Then the pack holds the text of "C001-T-001" with its file under "20-plan/50-tasks/" and its line
  And not the text of "C001-T-002"
```

```gherkin
Scenario Outline: C004-TS-417 — pack with nothing changed or no critic report
  Given the spec fixture <report>, after "sdd review-baseline 001 10-spec" ran, then <edits>
  When the input-pack verb runs for "10-spec" against its review baseline
  Then it writes one input pack that holds <content>
  Examples:
    | report                  | edits                 | content                                                     |
    | with the critic report  | no edit               | no ID text, and the findings "CR-1" and "CR-2"              |
    | without a critic report | the fix-round edits   | the IDs of C004-TS-415 and no finding                       |
```

### C004-REQ-406 — Input packs outside the approval hash, lint and trace
- **Source:** CHG-004, archived 2026-12-29
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL treat input packs as generated files, outside every phase approval hash, every stale check, the lint and the trace.
- **Rationale:** the phase hash covers every file of the phase folder except generated files (E-96; C005-REQ-121, unchanged); the list of generated files in C001-IF-13 §2 is extended in `50-interfaces/`. A pack copies ID definitions; the workspace model does not read it (C004-IF-004 §4), so the lint finds no duplicate definition and the trace no node in it.
- **Stories:** C004-US-403
- **Priority:** Must
- **Acceptance:** C004-AC-406.1

#### C004-AC-406.1 — Input packs stay outside approval hashes, stale checks, the lint and the trace

```gherkin
Scenario: C004-TS-418 — pack after the approval
  Given the approved fixture with no edit since the approvals, then an input pack written for "10-spec" against its last approval
  When "sdd stale check 001" runs
  Then it reports no stale phase
  And "10-spec" and "20-plan" keep the status "approved"
```

```gherkin
Scenario: C004-TS-419 — pack present at the approval
  Given the spec fixture in review, with an input pack written for "10-spec" against its review baseline
  And "sdd gate approve 001 10-spec" succeeded, then the pack file was deleted
  When "sdd stale check 001" runs
  Then it reports no stale phase and "10-spec" keeps the status "approved"
```

```gherkin
Scenario: C004-TS-420 — hand-edited pack
  Given the approved fixture with an input pack written for "10-spec" against its last approval
  And the line "edited by hand" appended to the pack file
  When "sdd stale check 001" runs
  Then it reports no stale phase
```

```gherkin
Scenario: C004-TS-421 — a pack adds no lint finding and no trace node
  Given the spec fixture after "sdd review-baseline 001 10-spec" ran, then the statement of "C001-REQ-101" reworded
  And an input pack written for "10-spec" against its review baseline, which holds the defining blocks of "C001-REQ-101" and its linked IDs
  When "sdd lint 001" runs
  Then it reports no duplicate-definition finding and no finding that names the pack file
  And after "sdd trace 001 --write", "trace.json" holds no node or edge from the pack file
```

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
| C001-REQ-116 | superseded by C002-REQ-213 | CHG-002 | 2026-11-16 |  |
| C001-REQ-115 | superseded by C002-REQ-507 | CHG-002 | 2026-11-16 |  |
| C002-REQ-213 | superseded by C005-REQ-101 | CHG-005 | 2026-11-22 |  |
| C001-REQ-109 | superseded by C004-REQ-401 | CHG-004 | 2026-12-29 |  |
