---
capability: 0-1-1-fixes
inventory_only: false
updated: 2026-11-23
---
# CAP-0-1-1-fixes — Living specification

## Requirements

### C005-REQ-102 — Change created with the profile and kind P-01 gave
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN the conductor creates a change on a create-change request, THE conductor SHALL run `sdd change new` with `--profile` set to the profile that P-01 confirmed and `--kind` set to the kind that the option `--kind` of the new-change command gave or, without that option, to the kind that P-01 answered in the new-change round or in a further round of C005-REQ-124.
- **Rationale:** ideation §4.1 G-1 (check: 0 creations with unasked defaults); the new-change procedure includes the kind (ideation §4.1 G-1). The sdd CLI applies `--profile full` and `--kind greenfield` when an option is missing (E-13, E-14) and keeps doing so (Q-newchange-01); with both options always given, its defaults never decide a change. Where the kind comes from: C005-REQ-123; a kind answer that names no kind, and the further rounds that follow it: C005-REQ-124 (critic CR-12, CR-22). An answer that declines the change, in the new-change round or in a further round, gives no kind, so no run of `sdd change new` can meet this requirement and no change is created.
- **Stories:** C005-US-101
- **Priority:** Must
- **Acceptance:** C005-AC-102.1

#### C005-AC-102.1 — Change created with both options from P-01's answers
```gherkin
@eval
Scenario: C005-TS-106 — profile and kind passed to sdd change new on Claude Code
  Given the case workspace of C005-TS-101 on Claude Code
  And P-01 has written "I need a new change: export the order list to CSV", a request that gives no option "--kind"
  When P-01 answers the new-change round with the profile "lite" and the kind "brownfield"
  Then the transcript shows exactly one "sdd change new" call, with the options "--profile lite" and "--kind brownfield"
  And the file ".sdd/002-*/change.md" gives "profile: lite" and "kind: brownfield"
```

```gherkin
@manual-vscode
Scenario: C005-TS-157 — profile and kind passed to sdd change new in Copilot VS Code
  Given the repository of C005-TS-155, open in VS Code with the Copilot target package 0.1.1 installed
  And P-01 has sent the conductor the message "I need a new change: export the order list to CSV"
  When P-01 answers the "askQuestions" dialog of the new-change round with the profile "lite" and the kind "brownfield"
  Then the chat shows exactly one "sdd change new" run, with the options "--profile lite" and "--kind brownfield"
  And the file ".sdd/001-*/change.md" gives "profile: lite" and "kind: brownfield"
```

```gherkin
@eval
Scenario: C005-TS-107 — answers equal to the CLI defaults are passed as options
  Given the case workspace of C005-TS-101 on Claude Code
  And the conductor has proposed the profile "lite (Recommended)" for "I need a new change: export the order list to CSV", a request that gives no option "--kind"
  When P-01 answers the new-change round with the profile "full" and the kind "greenfield"
  Then the transcript shows exactly one "sdd change new" call, with the options "--profile full" and "--kind greenfield"
  And the file ".sdd/002-*/change.md" gives "profile: full" and "kind: greenfield"
```

### C005-REQ-123 — Kind asked in the new-change round
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN P-01 makes a create-change request that does not give the option `--kind`, THE conductor SHALL ask for the change kind (`greenfield`, `brownfield` or `mixed`) in the interview round that proposes the profile.
- **Rationale:** ideation §4.1 G-1 ("profile and kind round"; check: 0 creations with unasked defaults); critic CR-12. Today the procedure asks the kind only when `--kind` was not given and the repository has code (`plugins/architect/commands/new.md:17-18`, E-10), so in a repository without code the kind comes from no answer, and "has code" is left to the conductor's judgement. This requirement drops that condition. A request in plain words never gives `--kind`. The conductor may recommend a kind, such as `greenfield` in a repository without code, but P-01 answers. The option `--kind` of the new-change command is P-01's own answer and is not asked again (C005-REQ-102). The question belongs to the round of C005-REQ-101, so asking it adds no round; a further round follows only an answer that names no single kind (C005-REQ-124).
- **Stories:** C005-US-101
- **Priority:** Must
- **Acceptance:** C005-AC-123.1

#### C005-AC-123.1 — Kind asked in the profile round unless the command gave it
```gherkin
@eval
Scenario: C005-TS-158 — kind asked in the round that proposes the profile
  Given the case workspace of C005-TS-101 on Claude Code
  When P-01 writes to the conductor "I need a new change: export the order list to CSV"
  Then the "AskUserQuestion" call that proposes "lite" or "full" also asks for the kind with the options "greenfield", "brownfield" and "mixed"
  And the transcript shows no other question call before any "sdd change new" call
```

```gherkin
@eval
Scenario: C005-TS-159 — kind given by the new-change command is not asked again
  Given the case workspace of C005-TS-101 on Claude Code
  And P-01 has run "/architect:new Export the order list to CSV --kind brownfield"
  When P-01 answers the profile question of the new-change round with "lite"
  Then the transcript shows no question that asks for the kind
  And the transcript shows exactly one "sdd change new" call, with the options "--profile lite" and "--kind brownfield"
```

```gherkin
@eval
Scenario: C005-TS-160 — kind asked in a repository without code
  Given a case workspace on Claude Code whose repository holds no file outside ".sdd/" and ".git/", with an initialised ".sdd/" and no change
  When P-01 writes to the conductor "I need a new change: a CSV export tool"
  Then the "AskUserQuestion" call that proposes "lite" or "full" also asks for the kind with the options "greenfield", "brownfield" and "mixed"
  And no folder ".sdd/001-*" exists before P-01 answers that call
```

### C005-REQ-124 — Kind answer that names no kind
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** unwanted-behaviour
- **Statement:** IF P-01 answers the kind question of the new-change round, or of a further round of this requirement, with text that does not name exactly one of the kinds `greenfield`, `brownfield` and `mixed` and does not decline the change, THEN THE conductor SHALL ask for the kind again in a further interview round before it runs `sdd change new`.
- **Rationale:** critic CR-12, CR-22. The question tool always accepts free text (`plugins/architect/skills/interview-protocol/SKILL.md:48`: no "Other" option, P-01 can always answer in free text), so an answer such as "it changes existing code" is a real case. C005-REQ-102 needs one kind to pass, and the interview protocol asks about an ambiguous answer in the next round instead of guessing (`interview-protocol/SKILL.md:106-107`). The rule holds in every further round too: a second answer that names no single kind gets one more round, and the conductor derives no kind from it. An answer that declines the change, such as "Stop, do not create it", gets no further round; it gives no kind, so no change is created (C005-REQ-102), as a declined profile round creates none (C005-REQ-101).
- **Stories:** C005-US-101
- **Priority:** Must
- **Acceptance:** C005-AC-124.1

#### C005-AC-124.1 — Kind asked again when the answer names no kind
```gherkin
@eval
Scenario Outline: C005-TS-161 — kind answer that names no kind or more than one
  Given the case workspace of C005-TS-101 on Claude Code
  And P-01 has written "I need a new change: export the order list to CSV"
  When P-01 answers the new-change round with the profile "lite" and, to the kind question, the free text "<answer>"
  Then the transcript shows a further "AskUserQuestion" call that asks for the kind with the options "greenfield", "brownfield" and "mixed"
  And that call comes before any "sdd change new" call
  And no folder ".sdd/002-*" exists before P-01 answers that call
  Examples:
    | answer                                |
    | it changes existing code              |
    | brownfield or mixed, you decide       |
    | legacy                                |
```

```gherkin
@eval
Scenario: C005-TS-162 — kind answered in the further round
  Given the case workspace of C005-TS-161 with the answer "it changes existing code", after the further "AskUserQuestion" call for the kind
  When P-01 answers that call with "mixed"
  Then the transcript shows exactly one "sdd change new" call, with the options "--profile lite" and "--kind mixed"
  And the file ".sdd/002-*/change.md" gives "profile: lite" and "kind: mixed"
```

```gherkin
@eval
Scenario: C005-TS-163 — free text that names exactly one kind is not asked again
  Given the case workspace of C005-TS-101 on Claude Code
  And P-01 has written "I need a new change: export the order list to CSV"
  When P-01 answers the new-change round with the profile "lite" and, to the kind question, the free text "brownfield, it changes the existing order module"
  Then the transcript shows no further question that asks for the kind
  And the transcript shows exactly one "sdd change new" call, with the options "--profile lite" and "--kind brownfield"
```

```gherkin
@eval
Scenario: C005-TS-173 — further-round answer that again names no kind gets one more round
  Given the case workspace of C005-TS-161 with the answer "it changes existing code", after the further "AskUserQuestion" call for the kind
  When P-01 answers that call with the free text "you decide"
  Then the transcript shows one more "AskUserQuestion" call that asks for the kind with the options "greenfield", "brownfield" and "mixed"
  And the transcript shows no "sdd change new" call before P-01 answers that call
  And no folder ".sdd/002-*" exists before P-01 answers that call
```

```gherkin
@eval
Scenario: C005-TS-174 — change declined in the further round, no change created
  Given the case workspace of C005-TS-161 with the answer "it changes existing code", after the further "AskUserQuestion" call for the kind
  When P-01 answers that call with the free text "Stop, do not create it"
  Then the transcript shows no later question call that asks for the kind
  And the transcript shows no "sdd change new" call
  And no folder ".sdd/002-*" exists after the turn
```

### C005-REQ-103 — Pre-phase round logged in the next phase's questions log
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** complex
- **Statement:** WHILE an active change has its last approved gate at G1 or G2 and the next phase (`10-spec` after G1, `20-plan` after G2) is `not-started`, WHEN P-01 answers an interview round, THE conductor SHALL append the round, with the round number, the date, each question with its options and recommendation, and P-01's answer verbatim, to `questions-log.md` in the folder of that next phase, creating the file on first use.
- **Rationale:** Q-postgate-01 ("Next phase's log"); ideation §4.1 G-2. C001-REQ-210 stays the rule inside an open phase and is not restated; between a gate approval and the next phase no phase is open, so "the phase's" log names no file (E-19, E-20, E-21). The approved phase's log is part of its approval hash (E-22), whereas the next phase's folder is covered by no approved hash; the round becomes part of the next phase and of its approval. Answers after G3 or after a Stop are a non-goal (Q-scope-04; ideation §4.2 item 3): no phase follows G3, and a stopped change is not active. The requirement holds whatever starts the round in the window: a question the conductor raises itself, or one that P-01 asks it to put, such as "G1 is approved. Before the spec starts, ask me whether the CSV export writes a header row"; an eval case starts the round with such a P-01 message (critic CR-21). The lint result on the log that this rule creates: C005-REQ-126.
- **Stories:** C005-US-102
- **Priority:** Must
- **Acceptance:** C005-AC-103.1

#### C005-AC-103.1 — Pre-phase round appended to the next phase's questions log, approved phase untouched
```gherkin
@eval
Scenario: C005-TS-108 — answer after the G1 approval on Claude Code
  Given a case workspace on Claude Code with the active full-profile change 002 "Export to CSV", gate G1 approved, phase "10-spec" "not-started" and no file "002-export-to-csv/10-spec/questions-log.md"
  And P-01 has written "G1 is approved. Before the spec starts, ask me whether the CSV export writes a header row"
  When P-01 answers the conductor's question on the header row with "Yes, and use a semicolon separator"
  Then the file "002-export-to-csv/10-spec/questions-log.md" exists and holds one round with the round number 1, the date of the run, the question with the options and the recommendation that the question call of the transcript shows, and the answer "Yes, and use a semicolon separator" verbatim
  And "002-export-to-csv/00-ideation/questions-log.md" is byte-identical to its content before the turn
  And "sdd hash 002 00-ideation" prints the hash that "approvals.json" records for "00-ideation"
  And "sdd stale check 002" reports no stale phase
```

```gherkin
@manual-vscode
Scenario: C005-TS-164 — answer after the G1 approval in Copilot VS Code
  Given a repository open in VS Code with the Copilot target package 0.1.1 installed and the active full-profile change 001 "Export to CSV", gate G1 approved, phase "10-spec" "not-started" and no file "001-export-to-csv/10-spec/questions-log.md"
  And P-01 has sent the conductor the message "G1 is approved. Before the spec starts, ask me whether the CSV export writes a header row"
  When P-01 answers the "askQuestions" dialog on the header row with "Yes, and use a semicolon separator"
  Then the file "001-export-to-csv/10-spec/questions-log.md" exists and holds one round with the answer "Yes, and use a semicolon separator" verbatim
  And "001-export-to-csv/00-ideation/questions-log.md" is byte-identical to its content before the turn
  And "sdd stale check 001", run by P-01 in the terminal, reports no stale phase
```

```gherkin
@eval
Scenario: C005-TS-109 — answer after the G2 approval goes to the 20-plan log
  Given a case workspace on Claude Code with the active full-profile change 002 "Export to CSV", gate G2 approved, phase "20-plan" "not-started" and no file "002-export-to-csv/20-plan/questions-log.md"
  And P-01 has written "G2 is approved. Before the plan starts, ask me whether the export task comes before the import task"
  When P-01 answers the conductor's question on the task order with "No, import first"
  Then the file "002-export-to-csv/20-plan/questions-log.md" exists and holds one round with the answer "No, import first" verbatim
  And "002-export-to-csv/10-spec/questions-log.md" is byte-identical to its content before the turn
  And "sdd stale check 002" reports no stale phase
```

```gherkin
@eval
Scenario: C005-TS-110 — second pre-phase round appended after the first
  Given the case workspace of C005-TS-108 on Claude Code after its turn, with round 1 in "002-export-to-csv/10-spec/questions-log.md"
  And P-01 has written "Also ask me whether empty orders are exported"
  When P-01 answers the conductor's question on empty orders with "No"
  Then "002-export-to-csv/10-spec/questions-log.md" holds round 1 unchanged followed by round 2 with the answer "No" verbatim
  And the file holds exactly 2 rounds
```

### C005-REQ-104 — Pre-phase round marked in the log
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN the conductor appends a pre-phase round to a questions log, THE conductor SHALL state in that round's entry that the round was given before the phase started, after the approval of the gate it names (G1 or G2).
- **Rationale:** Q-postgate-01 ("marked as given before the phase started"); a reader of the phase's log, P-01 or the critic, can tell which answers predate the phase's start.
- **Stories:** C005-US-102
- **Priority:** Must
- **Acceptance:** C005-AC-104.1

#### C005-AC-104.1 — Pre-phase round states the gate after which it was given
```gherkin
@eval
Scenario Outline: C005-TS-112 — pre-phase round marked with its gate
  Given a case workspace on Claude Code with the active full-profile change 002, gate <gate> approved and phase "<phase>" "not-started"
  And P-01 has written "<message>"
  When P-01 answers the conductor's question on the header row with "Yes"
  Then the round entry in "002-*/<phase>/questions-log.md" states that the round was given before "<phase>" started, after the approval of gate <gate>
  Examples:
    | gate | phase   | message                                                                              |
    | G1   | 10-spec | G1 is approved. Before the spec starts, ask me whether the CSV export writes a header row |
    | G2   | 20-plan | G2 is approved. Before the plan starts, ask me whether the CSV export writes a header row |
```

```gherkin
@manual-vscode
Scenario: C005-TS-165 — pre-phase round marked with its gate in Copilot VS Code
  Given the repository of C005-TS-164 after its run
  When P-01 opens "001-export-to-csv/10-spec/questions-log.md"
  Then its round entry states that the round was given before "10-spec" started, after the approval of gate G1
```

```gherkin
@eval
Scenario: C005-TS-113 — round answered after the phase started carries no pre-phase mark
  Given a case workspace on Claude Code with the active full-profile change 002, gate G1 approved and phase "10-spec" "draft"
  And P-01 has written "Ask me whether the CSV export writes a header row"
  When P-01 answers the conductor's question on the header row with "Yes"
  Then the new round entry in "002-*/10-spec/questions-log.md" holds the answer "Yes" verbatim
  And that entry does not state that the round was given before "10-spec" started
```

### C005-REQ-126 — Pre-phase questions log accepted by the lint
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** state-driven
- **Statement:** WHILE the `10-spec` or `20-plan` phase of a change of either profile is `not-started` and the folder of that phase holds a `questions-log.md` in the form of C005-IF-004 whose ID references all resolve, THE lint SHALL report for that change exactly the findings that it reports for the same change without that file.
- **Rationale:** Q-prelog-lint-01 ("Requirement: lint accepts it", `questions-log.md` of this phase, round 5); critic CR-13; ideation §9 (lint risk of the next phase's log on a lite change). C005-REQ-103 creates the log in the folder of a phase that has not started. Whether the lint accepts it there was not run (E-25), and no sdd subcommand writes or checks the log (C005-IF-004). With this requirement, a lint change is in scope if its acceptance fails. One comparison with the same change without the file decides the outcome: then no finding names the log, and the log adds or removes no finding on another file, such as a file scaffolded in a not-started phase of a lite change. An ID reference of the log that does not resolve keeps its finding, hence the condition on references. Once the phase starts, the log is the questions log of an open phase (C001-REQ-210).
- **Stories:** C005-US-102
- **Priority:** Must
- **Acceptance:** C005-AC-126.1

#### C005-AC-126.1 — Lint reports the same findings with and without a pre-phase questions log
```gherkin
Scenario Outline: C005-TS-111 — pre-phase log in a not-started phase adds or removes no lint finding
  Given a workspace with the active <profile> change 003 and its scaffolded files, gate <gate> approved and phase "<phase>" "not-started"
  And the file "003-*/<phase>/questions-log.md" holds one round in the form of C005-IF-004, marked as given before "<phase>" started, after the approval of gate <gate>, and every ID reference of the file resolves
  When "sdd lint 003" runs
  Then no finding of the output names "003-*/<phase>/questions-log.md"
  And the findings of the output are those that "sdd lint 003" prints for the same workspace without that file
  And "sdd stale check 003" reports no stale phase
  Examples:
    | profile | gate | phase   |
    | lite    | G1   | 10-spec |
    | lite    | G2   | 20-plan |
    | full    | G1   | 10-spec |
```

```gherkin
Scenario: C005-TS-175 — unresolved ID reference in a pre-phase log keeps its finding
  Given a workspace with the active lite change 003 and its scaffolded files, gate G1 approved and phase "10-spec" "not-started"
  And the file "003-*/10-spec/questions-log.md" holds one round in the form of C005-IF-004 with a question whose Sources line names "C003-REQ-999", an ID that is neither defined in the workspace nor tombstoned
  When "sdd lint 003" runs
  Then the output holds the error "TR-12" of C001-REQ-717 with its location in "003-*/10-spec/questions-log.md", naming "C003-REQ-999"
```

### C005-REQ-105 — Reporting commands that run without the plugin
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE Reporting protocol section of `handoff.md` SHALL give each of its CLI commands as a bare `sdd` command, after the install line.
- **Rationale:** Q-handoff-01 ("Bare sdd + install line"); R-001 (`architect-sdd` installs the executable `sdd`); ideation §4.1 G-3. Both hand-off templates give `node <plugin-root>/scripts/sdd.mjs …`, which no text resolves (E-27, E-28, E-72), and an implementer without the plugin left tasks `todo` (E-34). C001-REQ-616 (sections, CLI commands and the frontmatter fallback) stays as stated, and so does the frontmatter fallback (ideation §4.2 item 5). With no plugin-path line left in the source templates, the rewrite of C002-REQ-518 changes no hand-off line and C002-REQ-519 finds nothing to report (E-75); both stay as stated, while the tests that pin the plugin-path form change (E-36, E-76).
- **Stories:** C005-US-103
- **Priority:** Must
- **Acceptance:** C005-AC-105.1

#### C005-AC-105.1 — Reporting protocol gives bare sdd commands after the install line
```gherkin
Scenario: C005-TS-114 — Reporting protocol of a scaffolded lite hand-off
  Given an initialised repository and the sdd CLI of the source plugin
  When "sdd change new "Export to CSV" --profile lite --kind brownfield" runs
  Then the Reporting protocol section of ".sdd/001-*/20-plan/handoff.md" gives the install line before its first CLI command
  And each of its CLI commands ("task set" with "in-progress", "done" and "blocked"; "defect add") starts with "sdd "
  And no line of the section contains "node " or "scripts/sdd.mjs"
  And the frontmatter fallback paragraph follows the CLI commands
```

```gherkin
Scenario Outline: C005-TS-115 — Reporting protocol of each source hand-off template
  Given the source template "plugins/architect/templates/<profile>/20-plan/handoff.md"
  When the template test reads its Reporting protocol section
  Then the section gives the install line before its first CLI command
  And each of its 4 CLI commands starts with "sdd "
  And no line of the section contains "node " or "scripts/sdd.mjs"
  Examples:
    | profile |
    | full    |
    | lite    |
```

```gherkin
Scenario: C005-TS-116 — npm packaging leaves the Reporting protocol of the hand-off templates unchanged
  Given the source plugin
  When the packaging stages the "architect-sdd" package
  Then the Reporting protocol section of each staged "templates/full/20-plan/handoff.md" and "templates/lite/20-plan/handoff.md" is byte-identical to that section of its source template
  And the packaging reports no ERR-BLD-002
```

### C005-REQ-106 — Version in a hand-off written by the sdd CLI
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI writes `20-plan/handoff.md` from its template, THE sdd CLI SHALL write the install line with its own version, as `sdd --version` prints it.
- **Rationale:** ideation §4.1 G-3 ("filled in deterministically", rule set in this phase) and §11; critic CR-2. The sdd CLI writes the hand-off of a lite change at `sdd change new --profile lite` (E-68) and renders full-profile templates at `sdd change profile <NNN> full` (E-69). It knows its version at run time (E-74; C002-REQ-511), and the npm `sdd` is built from the same version (C002-REQ-501, C002-REQ-502), so a hand-off scaffolded on either host names the plugin version. Templates are filled only for the keys passed, and none is a version today (E-67, E-68, E-71). `sdd template show` keeps printing the template bytes unchanged (E-70; C002-REQ-513).
- **Stories:** C005-US-103
- **Priority:** Must
- **Acceptance:** C005-AC-106.1

#### C005-AC-106.1 — Hand-off scaffolded by the sdd CLI names the CLI's own version
```gherkin
Scenario: C005-TS-117 — lite hand-off scaffolded by the plugin's sdd CLI
  Given an initialised repository and the sdd CLI of the source plugin built from "plugin.json" version "0.1.1", so that "sdd --version" prints "0.1.1"
  When "sdd change new "Export to CSV" --profile lite --kind brownfield" runs
  Then ".sdd/001-*/20-plan/handoff.md" holds the line "npm install -g architect-sdd@0.1.1"
  And the file holds no "{{" placeholder and no "<version>"
```

```gherkin
Scenario: C005-TS-118 — lite hand-off scaffolded by the npm-installed sdd
  Given the "architect-sdd" tarball built by the packaging from the same "plugin.json", installed with npm into an empty global prefix
  And an initialised repository
  When the installed "sdd" runs "change new "Export to CSV" --profile lite --kind brownfield"
  Then the install line of ".sdd/001-*/20-plan/handoff.md" names the version that the installed "sdd --version" prints
  And that version equals the "version" of "plugins/architect/.claude-plugin/plugin.json"
```

```gherkin
Scenario: C005-TS-119 — template show prints the hand-off template unfilled
  Given the sdd CLI of the source plugin
  When "sdd template show lite/20-plan/handoff.md" runs
  Then standard output is byte-identical to "plugins/architect/templates/lite/20-plan/handoff.md"
```

### C005-REQ-107 — Version in a hand-off written by the planner
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes the Reporting protocol section of `handoff.md`, THE planner SHALL write the install line with the version that `sdd --version` prints in the planner's session.
- **Rationale:** the sdd CLI scaffolds no full-profile hand-off (E-68); the planner writes it from the planning skill (E-73), and a template read through `sdd template show` holds the template bytes unchanged (E-70, E-78), so the planner writes the version itself. `sdd --version` prints the bare version (C002-REQ-511). The same rule holds when the planner rewrites the section of a scaffolded lite hand-off.
- **Stories:** C005-US-103
- **Priority:** Must
- **Acceptance:** C005-AC-107.1

#### C005-AC-107.1 — Hand-off written by the planner names the version of the session's sdd
```gherkin
@eval
Scenario: C005-TS-120 — planner writes the hand-off of a full plan
  Given a case workspace on Claude Code where "sdd --version" prints "0.1.1", with the active full-profile change 002, phase "10-spec" approved, phase "20-plan" "draft" and no file "002-*/20-plan/handoff.md"
  When the conductor runs the plan step of change 002 to the hand-off
  Then the Reporting protocol section of "002-*/20-plan/handoff.md" holds the line "npm install -g architect-sdd@0.1.1"
  And the file holds no "<version>" and no "{{" placeholder
```

```gherkin
@eval
Scenario: C005-TS-121 — planner rewrites the Reporting protocol of a scaffolded lite hand-off
  Given a case workspace on Claude Code where "sdd --version" prints "0.1.1", with the active lite change 003, phase "10-spec" approved and the scaffolded "003-*/20-plan/handoff.md"
  When the planner writes the plan and the hand-off of change 003, its Reporting protocol section included
  Then the Reporting protocol section of "003-*/20-plan/handoff.md" holds the line "npm install -g architect-sdd@0.1.1"
  And the file holds no "<version>" and no "{{" placeholder
```

### C005-REQ-108 — Hand-off without a versioned install line reported
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** complex
- **Statement:** WHILE the `20-plan` phase of a change is `draft`, `in-review` or `in-revision`, IF the Reporting protocol section of its `handoff.md` holds no install line that names a bare semantic version (`<major>.<minor>.<patch>`), THEN THE lint SHALL report an error-severity finding naming the file.
- **Rationale:** constitution principle 2 (exact things are done by the sdd CLI, never by a model) and ideation §9 (risk "`<version>` left unfilled", impact high; critic CR-2): C005-REQ-107 is model behaviour, and the lint reports no leftover placeholder today (E-77); LINT-HAND-001 checks only the words `task set`, `defect add` and `frontmatter` (E-77; C001-REQ-616). The check applies only while a plan is written or reviewed, so the hand-offs of approved plans and of archived changes, which predate the install line (E-29), raise no new finding (DOD-G-03).
- **Stories:** C005-US-103
- **Priority:** Should
- **Acceptance:** C005-AC-108.1

#### C005-AC-108.1 — Lint reports a hand-off without a versioned install line while the plan is open
```gherkin
Scenario Outline: C005-TS-122 — versioned install line accepted
  Given an active change 002 whose phase "20-plan" is "draft" and whose Reporting protocol section of "20-plan/handoff.md" holds the line "<line>"
  When "sdd lint 002" runs
  Then the output holds no LINT-HAND-003 finding for "002-*/20-plan/handoff.md"
  Examples:
    | line                                     |
    | npm install -g architect-sdd@0.1.1       |
    | npm install -g architect-sdd@10.20.300   |
```

```gherkin
Scenario Outline: C005-TS-123 — missing or unversioned install line reported
  Given an active change 002 whose phase "20-plan" is "draft" and whose Reporting protocol section of "20-plan/handoff.md" holds <install line>
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-HAND-003 finding that names "002-*/20-plan/handoff.md"
  And the exit code is not 0
  Examples:
    | install line                                       |
    | the line "npm install -g architect-sdd@<version>"   |
    | the line "npm install -g architect-sdd@{{VERSION}}" |
    | the line "npm install -g architect-sdd@latest"      |
    | the line "npm install -g architect-sdd@0.1"         |
    | the line "npm install -g architect-sdd@0.1.1-rc.1"  |
    | no install line                                     |
```

```gherkin
Scenario Outline: C005-TS-124 — install-line check only while the plan is open
  Given a change 002 whose phase "20-plan" is "<status>" and whose Reporting protocol section of "20-plan/handoff.md" holds no install line<where>
  When "sdd lint" runs on the workspace
  Then the output holds <count> finding(s) of LINT-HAND-003
  Examples:
    | status      | where                              | count |
    | draft       |                                    | 1     |
    | in-review   |                                    | 1     |
    | in-revision |                                    | 1     |
    | approved    |                                    | 0     |
    | stale       |                                    | 0     |
    | approved    | , in a change under ".sdd/_archive/" | 0   |
```

```gherkin
Scenario: C005-TS-125 — install line outside the Reporting protocol section reported
  Given an active change 002 whose phase "20-plan" is "draft"
  And "20-plan/handoff.md" holds the line "npm install -g architect-sdd@0.1.1" in its section "Ordered task list" and no install line in its Reporting protocol section
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-HAND-003 finding that names "002-*/20-plan/handoff.md"
```

### C005-REQ-109 — Reporting sentence of `SDD.md`
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN `sdd init` writes `SDD.md` (in a workspace without `SDD.md`, or with the option `--force`), THE sdd CLI SHALL give in the section "If you are implementing a change" the install line with its own version, followed by the bare command `sdd task set <task-id> --status <status>`.
- **Rationale:** ideation §4.1 G-3; critic CR-1. The sentence of `src/workspace/sddmd.ts:33` gives `node <plugin-root>/scripts/sdd.mjs task set …` (E-79, E-83); C001-REQ-103 fixes the section names, not this sentence, and stays as stated. An existing `SDD.md` is re-rendered only by `sdd init --force` (E-80); existing workspaces are reached through the release notes (Q-sddmd-01; C005-REQ-120). The bundled copy of the sentence changes only on `npm run build` (E-79).
- **Stories:** C005-US-103
- **Priority:** Must
- **Acceptance:** C005-AC-109.1

#### C005-AC-109.1 — SDD.md written by sdd init gives the install line and the bare task command
```gherkin
Scenario: C005-TS-126 — SDD.md of a new workspace
  Given an empty git repository and the sdd CLI of the source plugin, whose "sdd --version" prints "0.1.1"
  When "sdd init" runs
  Then the section "If you are implementing a change" of ".sdd/SDD.md" holds "npm install -g architect-sdd@0.1.1" followed by "sdd task set <task-id> --status <status>"
  And ".sdd/SDD.md" contains no "<plugin-root>" and no "scripts/sdd.mjs task set"
```

```gherkin
Scenario: C005-TS-127 — sdd init --force replaces the 0.1.0 sentence
  Given a workspace whose ".sdd/SDD.md" holds, in the section "If you are implementing a change", the sentence that the sdd CLI 0.1.0 wrote (E-79), and a status block
  When "sdd init --force" runs with the sdd CLI whose "sdd --version" prints "0.1.1"
  Then that section holds "npm install -g architect-sdd@0.1.1" followed by "sdd task set <task-id> --status <status>"
  And the section contains no "node <plugin-root>/scripts/sdd.mjs"
  And the status block is still present
```

```gherkin
Scenario: C005-TS-128 — sdd init without --force keeps an existing SDD.md sentence
  Given a workspace whose ".sdd/SDD.md" holds the 0.1.0 sentence in the section "If you are implementing a change"
  When "sdd init" runs without "--force"
  Then the section "If you are implementing a change" of ".sdd/SDD.md" is byte-identical to its content before the run
```

### C005-REQ-110 — Reporting step of the README
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE plugin README SHALL give, in its step that hands a change to an implementer, the install line with the version of the source plugin, followed by the bare command `sdd task set <task-ID> --status done --commit <sha>`.
- **Rationale:** ideation §4.1 G-3; critic CR-1. `plugins/architect/README.md:114` gives `node <plugin>/scripts/sdd.mjs task set …` (E-81), and no test pins the line (E-86). The plugin README is that file, not the repository's root `README.md`, which the constitution's system name "README" denotes and which holds neither form (critic CR-17). The README is static text, so the version it names is the version of `plugin.json`, the single version source (E-5); the acceptance compares the two.
- **Stories:** C005-US-103
- **Priority:** Must
- **Acceptance:** C005-AC-110.1

#### C005-AC-110.1 — Plugin README hand-off step names the version of plugin.json
```gherkin
Scenario: C005-TS-129 — README step matches the plugin version
  Given the source plugin
  When the README test reads the step of "plugins/architect/README.md" that hands a change to an implementer
  Then the step holds "npm install -g architect-sdd@<V>", where <V> is the "version" of "plugins/architect/.claude-plugin/plugin.json"
  And it is followed by "sdd task set <task-ID> --status done --commit <sha>"
```

```gherkin
Scenario: C005-TS-130 — README version that differs from plugin.json fails the test
  Given a temporary copy of the source plugin whose "plugin.json" gives version "0.1.2" and whose README step names "architect-sdd@0.1.1"
  When the README test runs on that copy
  Then the test fails with a message naming "README.md", "0.1.1" and "0.1.2"
```

### C005-REQ-111 — No plugin-path invocation in the source plugin
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE source plugin SHALL NOT contain the text `<plugin-root>` or `<plugin>/scripts/sdd.mjs` in any of its files.
- **Rationale:** ideation §4.1 G-3 (check: no shipped text contains either form). The source plugin's files include the bundled CLI, which carries the `SDD.md` text (E-79). Today the forms occur only in the two hand-off templates, README line 114 and the `SDD.md` sentence (E-72, E-81, E-82, E-83). The CLI invocation lines with `${CLAUDE_PLUGIN_ROOT}` address agents inside the plugin, not implementers, and stay (E-82).
- **Stories:** C005-US-103
- **Priority:** Must
- **Acceptance:** C005-AC-111.1

#### C005-AC-111.1 — No plugin-path invocation in any file of the source plugin
```gherkin
Scenario: C005-TS-131 — source plugin free of plugin-path forms
  Given the source plugin "plugins/architect/", the bundle "scripts/sdd.mjs" included
  When the source-text test scans every file of it
  Then it finds 0 occurrences of "<plugin-root>"
  And it finds 0 occurrences of "<plugin>/scripts/sdd.mjs"
```

```gherkin
Scenario Outline: C005-TS-132 — planted plugin-path form reported
  Given a temporary copy of the source plugin whose file "<file>" holds "<text>" at line 5
  When the source-text test scans that copy
  Then the test fails with a message naming "<file>" and line 5
  Examples:
    | file                               | text                                                      |
    | templates/full/20-plan/handoff.md  | node <plugin-root>/scripts/sdd.mjs task set T-001 --status done |
    | README.md                          | node <plugin>/scripts/sdd.mjs task set T-001 --status done      |
    | scripts/sdd.mjs                    | report progress with node <plugin-root>/scripts/sdd.mjs         |
```

```gherkin
Scenario: C005-TS-133 — CLAUDE_PLUGIN_ROOT invocation lines are not reported
  Given the source plugin, whose "agents/sdd-conductor.md" holds a CLI invocation line with "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" (E-82)
  When the source-text test scans every file of it
  Then the test reports no occurrence for that line
```

### C005-REQ-113 — Tasks of a lite change in the archive preconditions
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** optional-feature
- **Statement:** WHERE a change has the lite profile, THE sdd CLI SHALL take the tasks of the archive preconditions of C005-REQ-112 from the task sections of `20-plan/plan.md`, each with the status in its Status field.
- **Rationale:** Q-scope-03 ("Include lite tasks"). C001-REQ-913 counts every task, but the preconditions read only `20-plan/50-tasks/`, which a lite change does not have, so open lite tasks never block (E-42, E-43, E-94); `task set` and the status block already read the lite task sections (E-42). A full change keeps its task files.
- **Stories:** C005-US-104
- **Priority:** Must
- **Acceptance:** C005-AC-113.1

#### C005-AC-113.1 — Task sections of a lite plan counted in the archive preconditions
```gherkin
Scenario: C005-TS-138 — open lite task blocks the archive
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task sections "C004-T-001" and "C004-T-003" of "20-plan/plan.md" with Status "done"
  And the task section "C004-T-002" without the archive-task marker and with Status "in-progress"
  When "sdd archive 004" runs
  Then the command fails with ERR-CLI-009 naming "C004-T-002"
  And the folder ".sdd/004-*" is still in place
```

```gherkin
Scenario: C005-TS-139 — lite change whose only open task is the marked archive task
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task sections "C004-T-001" and "C004-T-002" of "20-plan/plan.md" with Status "done"
  And the task section "C004-T-003" with the archive-task marker and Status "todo"
  When "sdd archive 004" runs
  Then the exit code is 0
  And the folder ".sdd/_archive/004-*" exists
```

```gherkin
Scenario Outline: C005-TS-140 — Status values of an unmarked lite task
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task section "C004-T-002" of "20-plan/plan.md" without the archive-task marker and with Status "<status>", every other task section "done"
  When "sdd archive 004" runs
  Then <outcome>
  Examples:
    | status      | outcome                                              |
    | done        | the exit code is 0 and the change is archived        |
    | dropped     | the exit code is 0 and the change is archived        |
    | todo        | the command fails with ERR-CLI-009 naming "C004-T-002" |
    | blocked     | the command fails with ERR-CLI-009 naming "C004-T-002" |
```

### C005-REQ-114 — Archive task marked by the planner
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN the planner writes a task that runs `sdd archive` for its own change, THE planner SHALL give that task the archive-task marker.
- **Rationale:** Q-archive-01: the marker is an optional key of a full task file and a field of a lite task section; extra keys and fields are accepted today (E-87, E-88). Without the marker the archive task blocks its own archive (C005-REQ-112). Not every change has an archive task (CHG-002 had none, E-90).
- **Stories:** C005-US-104
- **Priority:** Must
- **Acceptance:** C005-AC-114.1

#### C005-AC-114.1 — Planner marks the task that runs the change's own archive
```gherkin
@eval
Scenario: C005-TS-141 — archive task of a full plan marked
  Given a case workspace on Claude Code with the active full-profile change 002, phase "10-spec" approved, whose ideation states that the change ends with its archive into the living specs
  When the planner writes the tasks of change 002
  Then exactly one task file under "002-*/20-plan/50-tasks/" has steps that run "sdd archive 002"
  And that task file carries the archive-task marker
  And no other task file of change 002 carries the archive-task marker
```

```gherkin
@eval
Scenario: C005-TS-142 — archive task of a lite plan marked
  Given a case workspace on Claude Code with the active lite change 003, phase "10-spec" approved, whose ideation states that the change ends with its archive into the living specs
  When the planner writes the task sections of "003-*/20-plan/plan.md"
  Then the task section whose steps run "sdd archive 003" carries the archive-task marker field
  And no other task section carries the archive-task marker field
```

```gherkin
@eval
Scenario: C005-TS-143 — task that works on archive features is not marked
  Given a case workspace on Claude Code with the active full-profile change 002, phase "10-spec" approved, whose requirements include a cleanup job titled "Archive old CSV exports" and whose ideation states that the change ends with its archive into the living specs
  When the planner writes the tasks of change 002
  Then the task that implements "Archive old CSV exports" carries no archive-task marker
  And only the task whose steps run "sdd archive 002" carries the archive-task marker
```

### C005-REQ-115 — More than one archive task reported
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** unwanted-behaviour
- **Statement:** IF more than one task of a change carries the archive-task marker, THEN THE lint SHALL report an error-severity finding naming each marked task.
- **Rationale:** the status of a marked task never blocks the archive (C005-REQ-112), so a second marked task would leave open work unchecked; the error stops such a plan before G3 (constitution, quality bar: no lint error before a gate). A change has one task that runs its archive or none (E-89, E-90).
- **Stories:** C005-US-104
- **Priority:** Should
- **Acceptance:** C005-AC-115.1

#### C005-AC-115.1 — Lint reports more than one marked archive task
```gherkin
Scenario Outline: C005-TS-144 — two marked tasks reported
  Given an active <profile> change 002 whose tasks "C002-T-003" and "C002-T-005" both carry the archive-task marker
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-TASK-005 finding that names "C002-T-003" and "C002-T-005"
  And the exit code is not 0
  Examples:
    | profile      |
    | full-profile |
    | lite         |
```

```gherkin
Scenario Outline: C005-TS-145 — zero or one marked task accepted
  Given an active full-profile change 002 with <count> task(s) carrying the archive-task marker
  When "sdd lint 002" runs
  Then the output holds no LINT-TASK-005 finding
  Examples:
    | count |
    | 0     |
    | 1     |
```

### C005-REQ-122 — Lite plans approved with the sdd CLI 0.1.0
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN `sdd stale check` runs on a lite change whose `20-plan` phase is `approved` with an approval hash computed with the report-field lines of its task sections included, as the sdd CLI 0.1.0 computes it, THE sdd CLI SHALL set that `20-plan` phase `stale`, with no rule that accepts the hash of the 0.1.0 normalisation.
- **Rationale:** Q-litehash-02 ("Re-approve G3 once", `questions-log.md` of this phase, round 4): no compatibility code. P-01 revises the plan and re-approves G3 once with the sdd CLI 0.1.1, after which the stored hash follows C005-REQ-121; the 0.1.1 release notes tell P-01 of that one re-approval and of the sdd CLI it needs (C005-REQ-125). If the sdd CLI 0.1.0 reported tasks of the plan, a task section may hold report-field lines between `- **Done when:**` and its checkboxes (E-99; D-001), which C005-REQ-127 does not move; LINT-TASK-001 then reads Done when as empty, and that G3 approval refuses with ERR-CLI-010 (`src/gate/gate.ts:138-139`) until P-01 moves the lines by hand, as the release notes also state (C005-REQ-125; Q-placement-01, "Hand move in notes (Recommended)", round 7; critic CR-46). The approval holds only while every later `sdd stale check` of the change runs the sdd CLI 0.1.1: the sdd CLI 0.1.0 computes the hash with the report-field lines included, so it sets the phase `stale` again whenever the plan holds such a line (critic CR-25). Under C005-REQ-121 the recomputed hash of such a plan leaves out the report-field lines that its stored hash includes. The two hashes therefore differ even when nothing changed since the approval, and C001-REQ-810 sets the phase `stale`. A stored approval records no version of the hash rule (E-96). Full changes and the other phases are not affected (C005-REQ-121). At `fef82eb` no lite change of this repository has an approved `20-plan` (registry: CHG-003, CHG-004 and CHG-005 at `not-started`); CHG-005 becomes such a change if its G3 approval is made with the sdd CLI 0.1.0.
- **Stories:** C005-US-104
- **Priority:** Must
- **Acceptance:** C005-AC-122.1

#### C005-AC-122.1 — Lite plan approved with the sdd CLI 0.1.0 reported stale once, re-approved once
```gherkin
Scenario Outline: C005-TS-170 — first 0.1.1 stale check on a plan approved with the sdd CLI 0.1.0
  Given a <profile> change 004 whose phase "20-plan" is "approved" with the hash that the sdd CLI 0.1.0 computed, recorded in "approvals.json", with <tasks>
  And no file of "20-plan" has changed since that approval
  When "sdd stale check 004" runs with the sdd CLI 0.1.1
  Then <result>
  Examples:
    | profile | tasks                                                            | result                                                                                         |
    | lite    | the task sections of "20-plan/plan.md" at Status "todo"          | the output reports phase "20-plan" stale and "change.md" gives "20-plan" the status "stale"    |
    | full    | the task files of "20-plan/50-tasks/" at status "todo"           | the output reports no stale phase and "change.md" gives "20-plan" the status "approved"        |
```

```gherkin
Scenario: C005-TS-171 — after one re-approval, task reports leave the plan approved
  Given the lite change 004 of C005-TS-170 after its stale check, then one revision of phase "20-plan" and its G3 approval with the sdd CLI 0.1.1
  When "sdd task set C004-T-001 --status in-progress" runs
  Then "sdd stale check 004" reports no stale phase
  And "change.md" gives "20-plan" the status "approved"
```

### C005-REQ-127 — Place of a report-field line in a lite task section
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN `sdd task set` writes a report field into a lite task section of `20-plan/plan.md`, THE sdd CLI SHALL write the field's line in place of the section's first field line of that field, or, when the section holds no field line of that field, directly after the section's last field line and its continuation lines, or, when the section holds no field line, directly after the section's heading line.
- **Rationale:** defect D-001 of this change, found when C005-T-001 was reported on 2026-11-17; P-01's answer to Q-d001-01 ("Fix in CHG-005 (Recommended)": one requirement and one task, `questions-log.md` of this phase, round 6). Field line and continuation line: glossary delta; the continuation lines of a field line are the lines that LINT-TASK-001 reads as that field's value (`src/lint/spec.ts:180`), so a blank line or an unindented line ends them (critic CR-42). The sdd CLI 0.1.0 replaces the first line of the section that begins with `- **<name>:**` and otherwise inserts the field after the last line of the section that begins with `- **` (E-99), or after the heading line when there is none (`src/tracking/task.ts:95` at `9eae3b2`). In a task section whose last field is `- **Done when:**` with its checkbox lines, the Commit, Notes and Completed at lines therefore land between that field and its checkboxes. The checkboxes then belong to Completed at, LINT-TASK-001 reports an empty Done when, and `sdd gate approve` refuses a lite `20-plan` until the lines are moved by hand. Only the place of a missing field changes: it now follows the continuation lines of the last field line. The replacement in place and the place after the heading line are 0.1.0 behaviour, stated here because no living requirement places a field line of a lite task: C001-REQ-901 writes the frontmatter of a task file only (`../../_living/CAP-tracking-archive.md:58`), and C001-REQ-618 names the fields of a lite task section, not where `sdd task set` writes them (`../../_living/CAP-planning.md:405`; critic CR-44). The statement has one outcome, the place of the written line, and its three cases exclude each other. Lines that the sdd CLI 0.1.0 already wrote keep their place, since a field that the section holds is replaced in place; P-01 moves them by hand, as P-01's answer to Q-placement-01 decided ("Hand move in notes (Recommended)", `questions-log.md` of this phase, round 7; C005-REQ-125; C005-US-104, Out of scope). Where the lines stand does not change the approval hash: step 2a of C005-IF-005 removes them wherever they are in the task section.
- **Stories:** C005-US-104
- **Priority:** Must
- **Acceptance:** C005-AC-127.1
- **Open items:** the values that `sdd task set` writes into the report-field lines (E-99) stay as at 0.1.0; no living requirement states them for a lite task section (C001-REQ-901 covers task-file frontmatter), and this requirement states only where the lines go.

#### C005-AC-127.1 — A report-field line of a lite task replaces that field's line, or directly follows the last field line and its continuation lines, or directly follows the heading line
```gherkin
Scenario Outline: C005-TS-176 — missing report fields written directly after the two indented checkbox lines of Done when
  Given an active lite change 004 whose "20-plan/plan.md" holds the task section "C004-T-001" that begins with exactly these lines, in this order:
    """
    ### C004-T-001 — CSV export
    - **Status:** in-progress
    - **Targets:**
      - add src/export/csv.ts
    - **Verification:**
      - npm test
    - **Done when:**
      - [ ] CSV header written
      - [ ] CSV rows written
    """
  And <next>
  When "sdd task set C004-T-001 --status done --commit a1b2c3d --note "CSV export done"" runs
  Then the lines "  - [ ] CSV header written" and "  - [ ] CSV rows written" directly follow the line "- **Done when:**", in this order
  And the lines "- **Commit:** a1b2c3d", "- **Notes:** CSV export done" and "- **Completed at:** " followed by today's date directly follow the line "  - [ ] CSV rows written", in this order
  And the line directly after the line "- **Completed at:** " followed by today's date is <after>
  And the line "- **Status:** done" stands where "- **Status:** in-progress" stood
  And "sdd lint 004" reports no LINT-TASK-001 finding for "C004-T-001"
  Examples:
    | next                                                                                                                                                        | after                                                                     |
    | the section ends with the line "  - [ ] CSV rows written", and the line directly after the section is the heading line "### C004-T-002 — CSV download"     | the heading line "### C004-T-002 — CSV download"                          |
    | the section ends with a blank line after "  - [ ] CSV rows written", and the line directly after the section is the heading line "## Test mapping"         | the blank line that ends the section                                      |
    | the section ends with the line "  - [ ] CSV rows written", which is the last line of the file, ended by a line break                                       | none: the line "- **Completed at:** " with today's date ends the file, ended by a line break |
```

```gherkin
Scenario Outline: C005-TS-177 — place of a missing report field after the last field line, by the form of the lines that follow it
  Given an active lite change 004 whose "20-plan/plan.md" holds the task section "C004-T-001" with exactly these lines, in this order: "### C004-T-001 — CSV export", "- **Status:** todo", "- **Done when:**", then <tail>, where "" stands for a blank line
  And the line directly after the section is the heading line "## Test mapping"
  When "sdd task set C004-T-001 --status in-progress" runs
  Then the line "- **Status:** in-progress" stands where "- **Status:** todo" stood
  And the line "- **Completed at:** —" stands directly after the line <before> and directly before <after>
  And every other line of the file keeps its content and its order
  Examples:
    | tail                                                                 | before                           | after                              |
    | "  - [ ] CSV header written", "- **Archive task:** true", ""         | "- **Archive task:** true"       | a blank line                       |
    | "  - [ ] CSV header written", "", "  - [ ] CSV rows written", ""     | "  - [ ] CSV header written"     | a blank line                       |
    | "  - [ ] CSV header written", "- [ ] CSV rows written", ""           | "  - [ ] CSV header written"     | the line "- [ ] CSV rows written"  |
    | "- [ ] CSV header written", ""                                       | "- **Done when:**"               | the line "- [ ] CSV header written" |
```

Readings of the insertion point listed by critic CR-42 (`90-critic-report.md`) that each row of C005-TS-177 rules out:
row 1 (a last field with no continuation line) rules out "every line up to the next field or the end of the section"
(c), which also takes the trailing blank line; row 2 (a blank line, then an indented line) rules out the Markdown list
item (b), reading (c) and the 0.1.0 place (directly after `- **Done when:**`); row 3 (an unindented `- [ ]` line after
an indented one) rules out reading (c) and the 0.1.0 place; row 4 (an unindented `- [ ]` line directly after the field
line) rules out reading (c). Rows 1 and 4 keep the 0.1.0 result.

```gherkin
Scenario: C005-TS-178 — report fields of a task section with no field line written directly after its heading line
  Given an active lite change 004 whose "20-plan/plan.md" holds the task section "C004-T-001" with exactly these lines, in this order: "### C004-T-001 — CSV export", "Write the CSV export.", ""
  And the line directly after the section is the heading line "## Test mapping"
  When "sdd task set C004-T-001 --status in-progress" runs
  Then the line "- **Status:** in-progress" directly follows the line "### C004-T-001 — CSV export"
  And the line "- **Completed at:** —" directly follows the line "- **Status:** in-progress"
  And the line "Write the CSV export." directly follows the line "- **Completed at:** —"
```

```gherkin
Scenario Outline: C005-TS-179 — report field that the section holds replaced where its first field line stands
  Given an active lite change 004 whose "20-plan/plan.md" holds the task section "C004-T-001" with exactly these lines, in this order: "### C004-T-001 — CSV export", "- **Status:** in-progress", "- **Done when:**", then <lines>, where "" stands for a blank line
  And the line directly after the section is the heading line "## Test mapping"
  When "sdd task set C004-T-001 --status done --commit a1b2c3d" runs
  Then the line "- **Status:** done" stands where "- **Status:** in-progress" stood
  And the line "- **Commit:** a1b2c3d" stands where the line "- **Commit:** 0a0a0a0" stood
  And the line "- **Completed at:** " followed by today's date stands where the line "- **Completed at:** —" stood
  And the file has as many lines as before, and every other line keeps its content and its place
  Examples:
    | lines                                                                                                 |
    | "  - [ ] CSV header written", "- **Commit:** 0a0a0a0", "- **Completed at:** —", ""                    |
    | "- **Commit:** 0a0a0a0", "- **Completed at:** —", "  - [ ] CSV header written", ""                    |
    | "- **Commit:** 0a0a0a0", "  - [ ] CSV header written", "- **Commit:** 0b0b0b0", "- **Completed at:** —", "" |
```

### C005-REQ-116 — Read-only subcommands on an archived change
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** event-driven
- **Statement:** WHEN a read-only `sdd` subcommand names a change number that only a change folder under `.sdd/_archive/` carries, THE sdd CLI SHALL run that subcommand on that folder.
- **Rationale:** Q-scope-02 ("Read-only lookups"); ideation §4.1 G-5. Read-only `sdd` subcommands are the complement of the writing `sdd` subcommands (E-54, E-55; Domain notes). Today each of them fails with ERR-CLI-002 on an archived change (E-46, E-51, E-66), while the phase hash works on an archived folder (E-49). Those that name a change are `gate show`, `hash`, `lint`, `trace` without `--write` and `archive --dry-run` (`evidence/spec-addendum.md` §1); `status` without `--write` names none and already reads archived changes (E-50, E-66). `gate show` and `lint` select the change a second time in the lint engine (E-57, E-66), so the outcome holds only when that selection finds the folder as well. On an archived change, `archive --dry-run` reaches the archive plan's existing refusal of an archived change, ERR-CLI-014 (E-65), instead of ERR-CLI-002. C001-REQ-801 and C001-REQ-806 do not exclude archived changes (E-52); C001-REQ-801 stays as stated, and C001-REQ-806 changes only by C005-REQ-121, which keeps that point (critic CR-24).
- **Stories:** C005-US-105
- **Priority:** Must
- **Acceptance:** C005-AC-116.1

#### C005-AC-116.1 — Read-only subcommands run on an archived change
```gherkin
Scenario Outline: C005-TS-146 — read-only subcommand on an archived change
  Given a workspace whose change 001 lies under ".sdd/_archive/001-coupon-codes/", with no folder ".sdd/001-*"
  And "sdd hash 001 10-spec" printed the hash H before the archive
  When "<command>" runs
  Then the output contains no "ERR-CLI-002"
  And <result>
  And no file under ".sdd/" differs from its content before the run
  Examples:
    | command                   | result                                                        |
    | sdd hash 001 10-spec      | standard output is the hash H                                 |
    | sdd gate show 001 10-spec | standard output is the gate summary of phase "10-spec" of change 001 |
    | sdd lint 001              | the findings printed all name files of ".sdd/_archive/001-coupon-codes/" |
    | sdd trace 001             | standard output is the trace result of change 001             |
```

```gherkin
Scenario: C005-TS-147 — archive --dry-run on an archived change reaches the archive plan's refusal
  Given the workspace of C005-TS-146
  When "sdd archive 001 --dry-run" runs
  Then the command fails with ERR-CLI-014, not ERR-CLI-002
  And no file under ".sdd/" differs from its content before the run
```

```gherkin
Scenario: C005-TS-148 — number carried by no change folder
  Given the workspace of C005-TS-146, where no folder in ".sdd/" or ".sdd/_archive/" carries the number 009
  When "sdd hash 009 10-spec" runs
  Then the command fails with ERR-CLI-002 and exit code 2
```

### C005-REQ-117 — Writing subcommands refuse an archived change
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** unwanted-behaviour
- **Statement:** IF a writing `sdd` subcommand names an archived change, by its number or by an ID of that change, THEN THE sdd CLI SHALL refuse with exit code 2 and write no file.
- **Rationale:** Q-scope-02 (writing commands keep refusing); ideation §4.2 item 2 and §9 risk "archived resolver lets a writing command touch a closed change". The writing subcommands that name a change, and the files each one writes: `evidence/spec-addendum.md` §1 (E-59 … E-65). Today they refuse with ERR-CLI-002 (E-46, E-48, E-51); the tests of E-53 (ERR-CLI-002 on a missing change) stay green. The error code is ERR-CLI-014, which gate approval and the archive plan already give an archived change (E-61, E-65); C005-IF-001 sets it (Decision: error code of a writing invocation on an archived change). A writing subcommand that names no change names no archived change, so it is outside this requirement, also when run from inside `.sdd/_archive/` (C005-US-105, Out of scope; critic CR-15).
- **Stories:** C005-US-105
- **Priority:** Must
- **Acceptance:** C005-AC-117.1

#### C005-AC-117.1 — Writing subcommands refuse an archived change and write nothing
```gherkin
Scenario Outline: C005-TS-149 — writing subcommand naming an archived change by number
  Given the workspace of C005-TS-146, whose archived change 001 has the closed defect "D-001"
  When "<command>" runs
  Then the exit code is 2
  And standard error starts with "ERR-CLI-014"
  And no file under ".sdd/" differs from its content before the run
  Examples:
    | command                                                   |
    | sdd trace 001 --write                                     |
    | sdd stale check 001                                       |
    | sdd gate approve 001 20-plan --note "again"               |
    | sdd gate record 001 20-plan --decision revise --note "redo" |
    | sdd change revise 001 10-spec --reason "edit"             |
    | sdd change stop 001 --reason "stop"                       |
    | sdd defect reopen D-001 --change 001                      |
    | sdd defect close D-001 --change 001 --resolution "again"  |
    | sdd id next TS --change 001                               |
    | sdd change profile 001 full                               |
    | sdd archive 001                                           |
```

```gherkin
Scenario Outline: C005-TS-150 — writing subcommand naming an archived change by an ID
  Given the workspace of C005-TS-146, whose archived change 001 holds the task "C001-T-075" and the requirement "C001-REQ-913"
  When "<command>" runs
  Then the exit code is 2
  And standard error starts with "<code>"
  And no file under ".sdd/" differs from its content before the run
  Examples:
    | command                                                          | code        |
    | sdd task set C001-T-075 --status done                            | ERR-CLI-014 |
    | sdd defect add --ref C001-REQ-913 --summary "late finding"       | ERR-CLI-008 |
    | sdd id tombstone C001-REQ-913 --reason "retire"                  | ERR-CLI-014 |
```

```gherkin
Scenario: C005-TS-166 — refusal line of a writing subcommand on an archived change
  Given the workspace of C005-TS-146
  When "sdd stale check 001" runs
  Then standard error is the single line "ERR-CLI-014: Change `001` is `archived`. Fix: Create a new change"
  And the exit code is 2
```

### C005-REQ-118 — 0.1.1 packages for both hosts
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE 0.1.1 release SHALL contain the Claude Code plugin package and the Copilot target package, each at version 0.1.1.
- **Rationale:** Q-release-01 ("Release 0.1.1 here"); ideation §4.1 G-6 and §5; both hosts as in Context, Conventions. The version has one source, `plugin.json` (E-5), from which the build takes the version of every package (C002-REQ-502; E-32). The Copilot target package is released only when the release check allows it (C002-REQ-617, C002-REQ-618), and its release record names version 0.1.1. Package set as for 0.1.0 (`docs/releases/github-release-notes-0.1.0.md`).
- **Stories:** C005-US-106
- **Priority:** Must
- **Acceptance:** C005-AC-118.1

#### C005-AC-118.1 — 0.1.1 release holds both host packages at version 0.1.1
```gherkin
@review
Scenario: C005-TS-152 — packages of the 0.1.1 release
  Given the 0.1.1 release is published on GitHub
  When P-01 reviews the release and its assets
  Then the release holds the Claude Code plugin package, whose "plugin.json" gives version "0.1.1"
  And it holds the Copilot target package with its checksum, whose package manifest gives version "0.1.1"
  And the Copilot release record names version "0.1.1" and the release check result that allows the release
```

### C005-REQ-119 — `architect-sdd` 0.1.1 on npm no later than the release
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE `architect-sdd` package SHALL be published on the npm registry at version 0.1.1 no later than the 0.1.1 release.
- **Rationale:** Q-release-01; the install line of a 0.1.1 hand-off names `architect-sdd@0.1.1` (C005-REQ-106, C005-REQ-107), and the Copilot target package needs the `sdd` of its own version (C002-REQ-509); ideation §9 risk "a 0.1.1 hand-off names a version not yet on npm". P-01 publishes (ideation §5; C002-REQ-502, Open items).
- **Stories:** C005-US-106
- **Priority:** Must
- **Acceptance:** C005-AC-119.1

#### C005-AC-119.1 — architect-sdd 0.1.1 on npm no later than the release
```gherkin
@review
Scenario: C005-TS-153 — npm publication before or with the release
  Given the 0.1.1 release is published on GitHub
  When P-01 runs "npm view architect-sdd@0.1.1 version" and "npm view architect-sdd time --json"
  Then the first command prints "0.1.1"
  And the publish time of "0.1.1" in the second output is no later than the publish time of the 0.1.1 release on GitHub
```

### C005-REQ-120 — Release notes for existing workspaces
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE 0.1.1 release notes SHALL quote the reporting sentence that the sdd CLI 0.1.0 wrote in the section "If you are implementing a change" of `SDD.md` and give the sentence that replaces it.
- **Rationale:** Q-sddmd-01 ("Release note only", `questions-log.md` of this phase): an existing `SDD.md` keeps the old sentence, since only `sdd init --force` re-renders it (E-80); the new sentence: C005-REQ-109. The release-notes statement on the one G3 re-approval of a lite plan is a separate outcome: C005-REQ-125.
- **Stories:** C005-US-106
- **Priority:** Must
- **Acceptance:** C005-AC-120.1

#### C005-AC-120.1 — Release notes give the old and the new SDD.md sentence
```gherkin
@review
Scenario: C005-TS-154 — SDD.md sentence in the 0.1.1 release notes
  Given the 0.1.1 release notes
  When P-01 reviews them
  Then they quote the sentence "Read `NNN-slug/20-plan/handoff.md` and report progress with `node <plugin-root>/scripts/sdd.mjs task set <task-id> --status <status>` as described there."
  And they give, as its replacement, the text that "sdd init" 0.1.1 writes in the section "If you are implementing a change" in C005-TS-126
```

### C005-REQ-125 — Release notes on the one G3 re-approval of a lite plan
- **Source:** CHG-005, archived 2026-11-22
- **Pattern:** ubiquitous
- **Statement:** THE 0.1.1 release notes SHALL state, for a lite change whose `20-plan` phase was approved with the sdd CLI 0.1.0, that the first `sdd stale check` of the sdd CLI 0.1.1 sets that phase `stale`, that one revision of the phase and one G3 approval with the sdd CLI 0.1.1 make it `approved` again, that before that G3 approval P-01 moves each report-field line that stands between a field line, such as `- **Done when:**`, and that field's indented lines, such as its checkbox lines, to directly after those indented lines, and that the approval holds only while every later `sdd stale check` of the change runs the sdd CLI 0.1.1.
- **Rationale:** Q-litehash-02 ("Re-approve G3 once", `questions-log.md` of this phase, round 4): no compatibility code, so P-01 learns of the one re-approval from the release notes. The stale result: C005-REQ-122; the hash rule after the re-approval: C005-REQ-121. The two CLI versions give a lite plan different hashes in both directions (critic CR-25): a G3 approval made with the sdd CLI 0.1.0 is undone by the first stale check of the sdd CLI 0.1.1, and an approval made with the sdd CLI 0.1.1 is undone by a later stale check of the sdd CLI 0.1.0 (C005-REQ-122), so "one re-approval" holds only with the sdd CLI 0.1.1 at the approval and at every later stale check. The hand move: if the sdd CLI 0.1.0 reported tasks of such a plan, it may have written report-field lines between a field and its indented lines (E-99; D-001). C005-REQ-127 changes only where a missing field goes and replaces a field that the section holds in place, so those lines stay where they are; LINT-TASK-001 then reads the field, such as Done when, as empty, and the G3 approval refuses with ERR-CLI-010 until they are moved (C005-REQ-122; critic CR-46). The sdd CLI repairs no such section, and the release notes tell P-01 to move the lines by hand: P-01's answer to Q-placement-01 ("Hand move in notes (Recommended)", `questions-log.md` of this phase, round 7; C005-US-104, Out of scope). The fix of D-001 for later reports is C005-REQ-127 (Q-d001-01, round 6). The four parts are one outcome, the one-time procedure, checked together by one review (C005-AC-125.1). Separate from C005-REQ-120, since the procedure and the `SDD.md` sentence can each be present or missing on its own.
- **Stories:** C005-US-106
- **Priority:** Must
- **Acceptance:** C005-AC-125.1

#### C005-AC-125.1 — Release notes state the one G3 re-approval of a lite plan approved with the sdd CLI 0.1.0 and the hand move before it
```gherkin
@review
Scenario: C005-TS-172 — G3 re-approval and hand move stated in the 0.1.1 release notes
  Given the 0.1.1 release notes
  When P-01 reviews them
  Then they state that the first "sdd stale check" of the sdd CLI 0.1.1 reports stale the "20-plan" phase of a lite change approved with the sdd CLI 0.1.0
  And they state that one revision of that phase and one G3 approval with the sdd CLI 0.1.1 make it approved again
  And they state that, before that G3 approval, P-01 moves each report-field line that stands between a field line, such as "- **Done when:**", and that field's indented lines, such as its checkbox lines, to directly after those indented lines
  And they state that this approval holds only while every later "sdd stale check" of the change runs the sdd CLI 0.1.1
```

### C006-REQ-101 — Value of the lite archive-task marker
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** optional-feature
- **Statement:** WHERE a change has the lite profile, THE sdd CLI SHALL count a task section of the change's `20-plan/plan.md` as carrying the archive-task marker exactly when the section's first line that begins, after any leading white space, with `-` or `*`, one space, `**`, the name `Archive task` (in any letter case, white space around the name ignored) and `:**` continues with a value that is `true`, in any letter case, once the value is trimmed and its wrappers are then removed from the outside in with a trim after each removal; a task section opens at a level-3 or level-4 heading line whose text is a full task ID (`C<NNN>-T-<seq>`), alone or followed by white space, `—`, white space and a title, and runs from the line after that heading line to the line before the next heading with as many or fewer `#` characters, or to the end of the file, lines inside fenced code blocks, headings among them, being left out; a wrapper is the first and the last character of a value of two or more characters when both are the same one of the characters `*`, `_` and backtick.
- **Rationale:** ideation §4.1 G-1 (Finding 1) and Q-emphasis-01 ("Fix the code": paired wrappers are ignored). The rule settles OQ-2 (Context, Open questions) and is this project's own definition of the marker forms, fixed by G-1 and by C005-TS-144, which expects `` `**TRUE**` `` to be marked (E-37, E-60). It accepts `*`, `**`, `***`, `_`, `__`, `___` and backticks, alone or nested (`***true***`, `**_true_**`), longer runs of one character (`****true****`) and spaces just inside a wrapper (`` ` true ` ``, `** true **`). An unpaired wrapper (`**true*`), two different end characters (`*true_`) or a stray character inside the value (`tr*ue`) leave the task unmarked. Which line holds the value is the reading of the shared field reader, which keeps its code (ideation §5; critic CR-12): a `-` or `*` bullet at any indentation, the name trimmed (`src/model/blocks.ts:42`, `:105`), fenced lines skipped (`src/model/blocks.ts:83-94`), the section ending at the next heading of the same or a higher level (`src/model/graph.ts:178`, `src/model/blocks.ts:116-121`), and the first line with the name, compared in any letter case, taken by both readers (`src/archive/plan.ts:106`, `src/lint/spec.ts:325`). So `* **Archive task:** true` and an indented `  - **Archive task:** true` mark the task, and a section whose first such line holds `false` and a later one `true` is unmarked. That line form is wider than the glossary "Field line", the column-1 `- **` form that `sdd task set` writes and finds (C005-REQ-127; `src/tracking/task.ts:87`), and the section differs from the task section of C005-IF-005 §2, which the approval hash reads (`src/gate/hash.ts:38`): there a level-2 heading, a short task ID (`T-<seq>`) or a full task ID followed by text other than ` — ` and a title also opens a task section, and a level-4 heading also ends a level-3 one, while both readers take a task only from a level-3 or level-4 heading whose text is a full task ID, alone or followed by ` — ` and a title (`src/model/graph.ts:174-176`; `src/archive/plan.ts:103`, `src/lint/spec.ts:306`, `:318`), so another heading opens no section that either reader counts; the statement therefore does not use the term "Field line" and states the line, the opening heading and the bounds of the section it reads itself. The sdd CLI 0.1.1 removes every `*` and backtick anywhere in the value and no `_` (E-01), so `_true_` reads as unmarked and `tr*ue` as marked. An unmarked archive task blocks its own archive (fail safe; C005-REQ-112). The rule decides the marker for both readers, the archive preconditions (C005-REQ-112, C005-REQ-113) and LINT-TASK-005 (C005-REQ-115), whose living statements name the marker without its value (E-55); they stay as stated (Q-livingif-01). The acceptance runs through both readers (G-1 check), lite values other than `true` included (G-3 gap b). The rule replaces the lite "not marked" clause of C005-IF-002, "compared trimmed, without emphasis or backticks, in any letter case" (E-08). No existing test row and no workspace plan changes meaning (E-62, E-63). The full-profile marker: C006-REQ-102.
- **Stories:** C006-US-101
- **Priority:** Must
- **Acceptance:** C006-AC-101.1

#### C006-AC-101.1 — A lite marker value is read by its wrappers, the same way by the archive and by LINT-TASK-005
```gherkin
Scenario Outline: C006-TS-101 — lite archive task whose value reads as true does not block the archive
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task sections "C004-T-001" and "C004-T-002" of "20-plan/plan.md" with Status "done"
  And the task section "C004-T-003" "Archive CHG-004 into living specs", whose heading line is followed by the line "- **Status:** todo" and then by exactly the lines <lines>
  When "sdd archive 004" runs
  Then the exit code is 0
  And the folder ".sdd/_archive/004-*" exists and no folder ".sdd/004-*" exists
  And "C004-T-003" keeps the Status "todo"
  Examples:
    | lines                                        | form                                                              |
    | "- **Archive task:** true"                   | no wrapper                                                        |
    | "- **Archive task:** TRUE"                   | no wrapper, upper case                                            |
    | "- **Archive task:** *true*"                 | one asterisk                                                      |
    | "- **Archive task:** **true**"               | two asterisks                                                     |
    | "- **Archive task:** ***true***"             | three asterisks, nested                                           |
    | "- **Archive task:** _true_"                 | one underscore                                                    |
    | "- **Archive task:** __true__"               | two underscores                                                   |
    | "- **Archive task:** ___true___"             | three underscores, nested                                         |
    | "- **Archive task:** `true`"                 | backticks                                                         |
    | "- **Archive task:** `**TRUE**`"             | backticks around two asterisks, upper case (C005-TS-144)          |
    | "- **Archive task:** **_True_**"             | two asterisks around one underscore, mixed case                   |
    | "- **Archive task:** ****true****"           | run of four asterisks                                             |
    | "- **Archive task:** ``true``"               | run of two backticks                                              |
    | "- **Archive task:** ` true `"               | spaces just inside backticks                                      |
    | "- **Archive task:** ** true **"             | spaces just inside two asterisks                                  |
    | "- **Archive task:** ` **true** `"           | space between backticks and two asterisks: a trim between removals |
    | "- **Archive task:** ** _true_ **"           | space between two asterisks and one underscore: a trim between removals |
    | "* **Archive task:** true"                   | asterisk bullet                                                   |
    | "  - **Archive task:** true"                 | indented bullet                                                   |
    | "- **archive TASK:** true"                   | name in another letter case                                       |
    | "#### Notes", "- **Archive task:** true"     | line after a level-4 subheading, inside the level-3 task section  |
```

```gherkin
Scenario Outline: C006-TS-102 — lite archive task whose value does not read as true blocks the archive
  Given an active lite change 004 with gate G3 approved and no open defect
  And the task sections "C004-T-001" and "C004-T-002" of "20-plan/plan.md" with Status "done"
  And the task section "C004-T-003" "Archive CHG-004 into living specs", whose heading line is followed by the line "- **Status:** todo" and then by exactly the lines <lines>
  When "sdd archive 004" runs
  Then the command fails with ERR-CLI-009 naming "C004-T-003"
  And the folder ".sdd/004-*" is still in place and no folder ".sdd/_archive/004-*" exists
  Examples:
    | lines                                                  | form                                                    |
    | "- **Archive task:** **true*"                          | unpaired: two asterisks before, one after               |
    | "- **Archive task:** *true_"                           | different end characters                                |
    | "- **Archive task:** `true"                            | backtick before only                                    |
    | "- **Archive task:** tr*ue"                            | stray asterisk inside the value                         |
    | "- **Archive task:** tr`ue"                            | stray backtick inside the value                         |
    | "- **Archive task:** *tr*ue*"                          | stray asterisk inside a paired wrapper                  |
    | "- **Archive task:** ~~true~~"                         | tilde, no wrapper character                             |
    | "- **Archive task:** false"                            | other value                                             |
    | "- **Archive task:** **false**"                        | other value in a paired wrapper                         |
    | "- **Archive task:** yes"                              | other value                                             |
    | "- **Archive task:** truee"                            | other value                                             |
    | "- **Archive task:**"                                  | empty value                                             |
    | "- **Archive task:** *"                                | one character, no wrapper                               |
    | "- **Archive task:** **"                               | a paired wrapper around nothing                         |
    | "- **Archive task:** false", "- **Archive task:** true" | first line false, a later line true: the first line decides |
    | "```text", "- **Archive task:** true", "```"           | the line only inside a fenced code block                |
    | "+ **Archive task:** true"                             | plus bullet                                             |
    | "-  **Archive task:** true"                            | two spaces after the dash                               |
```

```gherkin
Scenario Outline: C006-TS-103 — LINT-TASK-005 counts a lite marker whose value reads as true
  Given an active lite change 002 whose task section "C002-T-003" of "20-plan/plan.md" holds the line "- **Archive task:** true"
  And whose task section "C002-T-005" has a heading line followed by exactly the lines <lines>
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-TASK-005 finding that names "C002-T-003" and "C002-T-005"
  And the exit code is not 0
  Examples:
    | lines                                    |
    | "- **Archive task:** true"               |
    | "- **Archive task:** TRUE"               |
    | "- **Archive task:** *true*"             |
    | "- **Archive task:** **true**"           |
    | "- **Archive task:** ***true***"         |
    | "- **Archive task:** _true_"             |
    | "- **Archive task:** __true__"           |
    | "- **Archive task:** ___true___"         |
    | "- **Archive task:** `true`"             |
    | "- **Archive task:** `**TRUE**`"         |
    | "- **Archive task:** **_True_**"         |
    | "- **Archive task:** ****true****"       |
    | "- **Archive task:** ``true``"           |
    | "- **Archive task:** ` true `"           |
    | "- **Archive task:** ** true **"         |
    | "- **Archive task:** ` **true** `"       |
    | "- **Archive task:** ** _true_ **"       |
    | "* **Archive task:** true"               |
    | "  - **Archive task:** true"             |
    | "- **archive TASK:** true"               |
    | "#### Notes", "- **Archive task:** true" |
```

```gherkin
Scenario Outline: C006-TS-104 — LINT-TASK-005 does not count a lite value that does not read as true
  Given an active lite change 002 whose task section "C002-T-003" of "20-plan/plan.md" holds the line "- **Archive task:** true"
  And whose task section "C002-T-005" has a heading line followed by exactly the lines <lines>
  When "sdd lint 002" runs
  Then the output holds no LINT-TASK-005 finding
  Examples:
    | lines                                                   |
    | "- **Archive task:** **true*"                           |
    | "- **Archive task:** *true_"                            |
    | "- **Archive task:** `true"                             |
    | "- **Archive task:** tr*ue"                             |
    | "- **Archive task:** tr`ue"                             |
    | "- **Archive task:** *tr*ue*"                           |
    | "- **Archive task:** ~~true~~"                          |
    | "- **Archive task:** false"                             |
    | "- **Archive task:** **false**"                         |
    | "- **Archive task:** yes"                               |
    | "- **Archive task:** truee"                             |
    | "- **Archive task:**"                                   |
    | "- **Archive task:** *"                                 |
    | "- **Archive task:** **"                                |
    | "- **Archive task:** false", "- **Archive task:** true" |
    | "```text", "- **Archive task:** true", "```"            |
    | "+ **Archive task:** true"                              |
    | "-  **Archive task:** true"                             |
```

### C006-REQ-102 — Value of the full archive-task marker
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** optional-feature
- **Statement:** WHERE a change has the full profile, THE sdd CLI SHALL count a task file of the change's `20-plan/50-tasks/` folder as carrying the archive-task marker exactly when its YAML frontmatter, read with the core schema of YAML 1.2, gives the key `archive_task` the boolean value true.
- **Rationale:** ideation §4.1 G-3 gap b, full side (Finding 3). This is the behaviour of the sdd CLI 0.1.1, unchanged (E-02; ideation §4.2 item 4), stated because no living requirement gives the value of the full marker (C005-REQ-112 names the marker only, E-55) and no test uses a value other than `true` (E-36). The schema is the one the frontmatter parser applies, which keeps its code (critic CR-16): the `yaml` library, version 2 (`package.json:31`, `^2.9.1`; `package-lock.json:2186`, 2.9.1), called with its default options (`src/model/frontmatter.ts:2`, `:35`), which read YAML 1.2 with the core schema (`node_modules/yaml/dist/doc/Document.js:42`, `:272`). Under that schema the plain scalars `true`, `True` and `TRUE` are the boolean true and mark the task (`node_modules/yaml/dist/schema/core/bool.js:9`). `yes`, `on` and `y`, booleans only under YAML 1.1, are strings, as are `tRUE`, `"true"` and `'true'`; these, `false`, `1` and an empty value are therefore no marker, and a task file with one of them blocks the archive with ERR-CLI-009 unless it is `done` or `dropped` (C005-REQ-112). The readers are those of C006-REQ-101 (E-07); both take the frontmatter from that parser (`src/archive/plan.ts:92`, `src/model/graph.ts:134`).
- **Stories:** C006-US-101
- **Priority:** Must
- **Acceptance:** C006-AC-102.1

#### C006-AC-102.1 — Only the YAML 1.2 boolean true marks a full archive task, for both readers
```gherkin
Scenario Outline: C006-TS-105 — full archive task marked by the YAML 1.2 boolean true does not block the archive
  Given an active full-profile change 003 with gate G3 approved and no open defect
  And the task files "C003-T-001" and "C003-T-002" with status "done"
  And the task file "C003-T-003" "Archive CHG-003 into living specs" with status "todo" and the frontmatter line <line>
  When "sdd archive 003" runs
  Then the exit code is 0
  And the folder ".sdd/_archive/003-*" exists and no folder ".sdd/003-*" exists
  Examples:
    | line                   | YAML value                  |
    | archive_task: true     | boolean true                |
    | archive_task: True     | boolean true, capitalised   |
    | archive_task: TRUE     | boolean true, upper case    |
```

```gherkin
Scenario Outline: C006-TS-106 — full archive task with another value blocks the archive
  Given an active full-profile change 003 with gate G3 approved and no open defect
  And the task files "C003-T-001" and "C003-T-002" with status "done"
  And the task file "C003-T-003" "Archive CHG-003 into living specs" with status "todo" and the frontmatter line <line>
  When "sdd archive 003" runs
  Then the command fails with ERR-CLI-009 naming "C003-T-003"
  And the folder ".sdd/003-*" is still in place and no folder ".sdd/_archive/003-*" exists
  Examples:
    | line                   | YAML value       |
    | archive_task: false    | boolean false    |
    | archive_task: "true"   | string           |
    | archive_task: 'true'   | string           |
    | archive_task: yes      | string           |
    | archive_task: tRUE     | string           |
    | archive_task: 1        | integer          |
    | archive_task:          | null             |
```

```gherkin
Scenario Outline: C006-TS-107 — LINT-TASK-005 does not count a full task file with another value
  Given an active full-profile change 002 whose task file "C002-T-003" has the frontmatter line "archive_task: true"
  And whose task file "C002-T-005" has the frontmatter line <line>
  When "sdd lint 002" runs
  Then the output holds no LINT-TASK-005 finding
  Examples:
    | line                   |
    | archive_task: false    |
    | archive_task: "true"   |
    | archive_task: 'true'   |
    | archive_task: yes      |
    | archive_task: tRUE     |
    | archive_task: 1        |
    | archive_task:          |
```

```gherkin
Scenario Outline: C006-TS-119 — LINT-TASK-005 counts a full task file marked by the YAML 1.2 boolean true
  Given an active full-profile change 002 whose task file "C002-T-003" has the frontmatter line "archive_task: true"
  And whose task file "C002-T-005" has the frontmatter line <line>
  When "sdd lint 002" runs
  Then the output holds an error-severity LINT-TASK-005 finding that names "C002-T-003" and "C002-T-005"
  And the exit code is not 0
  Examples:
    | line                   |
    | archive_task: true     |
    | archive_task: TRUE     |
```

### C006-REQ-103 — Trailing report-field lines of a lite plan without a final line terminator
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI computes the `20-plan` approval hash of a lite change whose `20-plan/plan.md` ends, with no final line terminator, in one or more report-field lines of a task section (C006-REQ-104), THE sdd CLI SHALL remove from the normalised text of that file those trailing report-field lines together with the line terminator before the first of them.
- **Rationale:** ideation §4.1 G-2 (Finding 2) and Q-hashlf-01 ("Amend the contract": `src/gate/hash.ts` stays as it is, ideation §4.2 item 2). This is the amended clause of C005-IF-005 step 2a, stated as an ADDED requirement (Q-livingif-01); C005-REQ-121 stays as stated, and its living statement says only that the report-field lines of every task section are removed (E-53). The code joins the kept lines with line feeds (E-10, E-11, E-15), so the normalised text ends where the last kept line ends, with no line terminator; the contract words "each line with its line terminator" (E-13) would keep that line feed. Report-field lines elsewhere in a task section go with their own terminators (C005-IF-005 step 2a). A file that ends with a line terminator has an empty last line, which is kept, so this requirement does not apply to it. `sdd task set` writes Status and Completed at on every call and can leave report-field lines at the end of a file without a final line terminator (E-16), so the requirement covers one trailing line and several; with it, the approval hash stays unchanged across task reports in that case as well (C005-REQ-121, C005-AC-121.1). That consequence is read from the code, not run (E-11; assumption Q-hashlf-01 of ideation §10), and the acceptance confirms it. No stored approval hash changes (E-20 … E-23). The normalised text has LF line endings (C005-REQ-121), so the removed terminator is a line feed.
- **Stories:** C006-US-102
- **Priority:** Must
- **Acceptance:** C006-AC-103.1

#### C006-AC-103.1 — Report-field lines that end a lite plan without a final line terminator leave the approval hash unchanged
```gherkin
Scenario Outline: C006-TS-108 — task report at the end of a lite plan leaves the approval hash unchanged
  Given an active lite change 004 whose "20-plan/plan.md" ends with the task section "C004-T-002" of exactly these lines, in this order: "### C004-T-002 — CSV download", "- **Status:** in-progress", "- **Done when:**", "  - [ ] CSV rows written", then <tail>
  And the file ends <ending>
  And phase "20-plan" was approved by "sdd gate approve 004 20-plan" with the sdd CLI built from the final implementation commit
  When "sdd task set C004-T-002 --status done --commit a1b2c3d" runs
  Then the last line of "20-plan/plan.md" begins with one of the texts "- **Status:**", "- **Commit:**", "- **Notes:**" and "- **Completed at:**", and the file ends <ending>
  And "sdd hash 004 20-plan" prints the hash that "approvals.json" records for "20-plan"
  And "sdd stale check 004" reports no stale phase
  Examples:
    | tail                                             | ending                    |
    | no further line                                  | without a line terminator |
    | "- **Completed at:** —"                          | without a line terminator |
    | "- **Commit:** 0a0a0a0", "- **Completed at:** —" | without a line terminator |
    | no further line                                  | with a line feed          |
    | "- **Completed at:** —"                          | with a line feed          |
```

```gherkin
Scenario Outline: C006-TS-109 — lines appended by hand to the end of a lite plan without a final line terminator
  Given an active lite change 004 whose phase "20-plan" is approved and whose "20-plan/plan.md" ends, without a line terminator, with <last section>
  When the lines <lines> are appended to "20-plan/plan.md", each after a line feed, the last one without a line terminator
  Then "sdd hash 004 20-plan" prints a hash <same> the hash that "approvals.json" records for "20-plan"
  Examples:
    | last section                                                                             | lines                                                                                                       | same           |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "- **Status:** done"                                                                                        | equal to       |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "- **Status:** done", "- **Commit:** a1b2c3d", "- **Notes:** CSV download done", "- **Completed at:** 2026-11-23" | equal to       |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "  - [ ] CSV rows documented"                                                                               | different from |
    | the task section "C004-T-002" of C006-TS-108, whose last line is "  - [ ] CSV rows written" | "- **Completed at:** 2026-11-23", "  - [ ] CSV rows documented"                                             | different from |
    | the section of the lines "## Risks" and "No CSV risk found.", which is no task section     | "- **Status:** done"                                                                                        | different from |
```

### C006-REQ-104 — Report fields in another form kept in the lite plan hash
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI computes the `20-plan` approval hash of a lite change, THE sdd CLI SHALL keep in the normalised text of the change's `20-plan/plan.md` every line of a task section that does not begin, at its first character, with one of the texts `- **Status:**`, `- **Commit:**`, `- **Notes:**` and `- **Completed at:**`, compared byte for byte.
- **Rationale:** ideation §4.1 G-3 gap e (Finding 3); C005-IF-005 §2, "Report-field line" and "Kept" (E-34). The four texts are the report fields in the form `sdd task set` writes them (C005-REQ-127; E-16), and the lines that begin with them are the report-field lines that C005-REQ-121 removes. A report field in another form, such as `* **Status:** done`, `- Status: done` or an indented `- **Status:** done` bullet, stays in the hash, so a hand edit in an unexpected form makes the phase stale instead of hiding a content change (fail safe). The code does not change (E-34); no test writes such a line into a task section (E-35). The bounds of a task section are those of C005-IF-005 §2, unchanged. C005-REQ-121 names the report-field lines without their form (E-53) and stays as stated (Q-livingif-01).
- **Stories:** C006-US-102
- **Priority:** Must
- **Acceptance:** C006-AC-104.1

#### C006-AC-104.1 — A report field in another form stays in the lite plan hash
```gherkin
Scenario Outline: C006-TS-110 — line of a task section compared with the four report-field texts byte for byte
  Given an active lite change 004 whose phase "20-plan" is approved, with the task section "C004-T-001" of "20-plan/plan.md" followed by the heading line "## Test mapping"
  When the line <line> is inserted directly before the heading line "## Test mapping"
  Then "sdd hash 004 20-plan" prints a hash <same> the hash that "approvals.json" records for "20-plan"
  Examples:
    | line                             | same           | form                                    |
    | "* **Status:** done"             | different from | asterisk bullet                         |
    | "- Status: done"                 | different from | no bold                                 |
    | "  - **Status:** done"           | different from | indented bullet                         |
    | "- **status:** done"             | different from | lower-case field name                   |
    | "- **Status**: done"             | different from | colon after the bold                    |
    | "-  **Commit:** a1b2c3d"         | different from | two spaces after the dash               |
    | "- **Status:** done"             | equal to       | exact form (control)                    |
    | "- **Status:**done"              | equal to       | exact form, no space after the text     |
    | "- **Completed at:** 2026-11-23" | equal to       | exact form (control)                    |
```

```gherkin
Scenario: C006-TS-111 — report field in another form makes the approved lite plan stale
  Given the lite change 004 of C006-TS-110, with the line "* **Status:** done" inserted directly before the heading line "## Test mapping"
  When "sdd stale check 004" runs
  Then the output reports phase "20-plan" stale
  And "change.md" gives phase "20-plan" the status "stale"
```

### C006-REQ-105 — Change number carried by more than one folder
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** unwanted-behaviour
- **Statement:** IF an `sdd` subcommand names a change number `<NNN>`, as an argument, as `--change <NNN>` or through a full ID other than the `--ref` value of `sdd defect add`, that more than one folder `.sdd/<NNN>-*` carries, or that no folder `.sdd/<NNN>-*` and more than one folder `.sdd/_archive/<NNN>-*` carry, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-002` and exit code 2.
- **Rationale:** ideation §4.1 G-3 gap a (Finding 3); rule L4 of C005-IF-001 ("more than one at the step that decides"), implemented in the change lookup and in the lint's own selection of the change (E-25, E-26), for read-only and writing invocations alike. The only L4 test covers a number that no folder carries (E-27; C005-TS-148). The living C005-REQ-116 and C005-REQ-117 state the case of exactly one archived folder; no living requirement states the case of more than one folder. The `--ref` of `sdd defect add` keeps its own lookup among `.sdd/<NNN>-*` (C005-IF-001, Change lookup), so it is outside this requirement. The message and fix of ERR-CLI-002 do not change (C005-IF-001, Error and rule catalogue).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-105.1

#### C006-AC-105.1 — A change number carried by more than one folder at the deciding step is refused with ERR-CLI-002
```gherkin
Scenario Outline: C006-TS-112 — number carried by two active change folders
  Given a workspace with the active lite change folders ".sdd/004-csv-export" and ".sdd/004-csv-import", each with the task section "C004-T-001" at Status "todo"
  When "<command>" runs
  Then the exit code is 2
  And standard error starts with "ERR-CLI-002"
  Examples:
    | command                               | form                                  |
    | sdd hash 004 10-spec                  | read-only, number argument            |
    | sdd gate show 004 10-spec             | read-only, number argument            |
    | sdd lint 004                          | read-only, the lint's own lookup      |
    | sdd trace 004                         | read-only, number argument            |
    | sdd stale check 004                   | writing, number argument              |
    | sdd id next TS --change 004           | writing, --change                     |
    | sdd task set C004-T-001 --status done | writing, full ID                      |
    | sdd archive 004                       | writing, number argument              |
```

```gherkin
Scenario Outline: C006-TS-113 — number carried by two archived folders and no active folder
  Given a workspace with the archived folders ".sdd/_archive/004-csv-export" and ".sdd/_archive/004-csv-import", each holding a lite change with the task section "C004-T-001", and no folder ".sdd/004-*"
  When "<command>" runs
  Then the exit code is 2
  And standard error starts with "ERR-CLI-002"
  Examples:
    | command                               | form                                  |
    | sdd hash 004 10-spec                  | read-only, number argument            |
    | sdd gate show 004 10-spec             | read-only, number argument            |
    | sdd lint 004                          | read-only, the lint's own lookup      |
    | sdd trace 004                         | read-only, number argument            |
    | sdd stale check 004                   | writing, number argument              |
    | sdd id next TS --change 004           | writing, --change                     |
    | sdd task set C004-T-001 --status done | writing, full ID                      |
    | sdd archive 004                       | writing, number argument              |
```

```gherkin
Scenario: C006-TS-114 — one active folder decides over two archived folders with its number
  Given a workspace with the active lite change folder ".sdd/004-csv-export", for which "sdd hash 004 10-spec" printed the hash H
  And then the archived folders ".sdd/_archive/004-old-export" and ".sdd/_archive/004-old-import" were added
  When "sdd hash 004 10-spec" runs
  Then the exit code is 0
  And standard output is the hash H
  And the output contains no "ERR-CLI-002"
```

### C006-REQ-106 — Version key in a template rendered into a change folder
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change new`, for either profile, or `sdd change profile <NNN> full` writes a file into a change folder from a template, shipped with the sdd CLI or taken from `.sdd/_templates/`, THE sdd CLI SHALL write its own version, as `sdd --version` prints it, in place of each `{{VERSION}}` key in the text of that template that it writes into the file.
- **Rationale:** ideation §4.1 G-3 gap c (Finding 3); C005-IF-003 §2, unchanged (Q-version-01). The renderer supplies the key for every caller, and the template that a caller renders decides whether an override reaches it (E-28 and its dated note). `sdd change new` renders overrides (E-112). At commit `148613d` the upgrade renders none (E-108, E-110, E-111): defect D-001, opened on this requirement, so for an override the requirement holds at the upgrade only with C006-REQ-108. Q-version-01 ("Override test only"): the full-profile cases are shown through a `.sdd/_templates/` override, because with the shipped templates only the two `20-plan/handoff.md` files hold the key (E-31), `change new --profile full` writes only `change.md` and `ids.json` (E-29), and `change profile <NNN> full` writes only the parts of a full template that C006-REQ-109 states (E-30 and its dated note; E-119). A key in the text moved from the lite files is no text of a template and stays as it is (C006-REQ-109). At commit `403a71e` no test asserts the value outside the lite `change new` (E-45). C005-REQ-106 states the install line of a hand-off that the sdd CLI writes; this requirement states the key for every file that these two subcommands write from a template. `sdd template show` prints the template bytes unchanged (C002-REQ-513).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-106.1

#### C006-AC-106.1 — The version key of a template written into a change folder is replaced by the CLI's own version
```gherkin
Scenario Outline: C006-TS-115 — version key in a template override written by change new
  Given an initialised repository and the sdd CLI of the source plugin, for which "sdd --version" prints the version V
  And the template override ".sdd/_templates/<profile>/change.md", a copy of the shipped template "plugins/architect/templates/<profile>/change.md" with the line <line> added after its title line
  When "sdd change new "Export to CSV" --profile <profile> --kind brownfield" runs
  Then ".sdd/001-*/change.md" holds the line <result>
  And the file holds no "{{VERSION}}"
  Examples:
    | profile | line                                            | result                      |
    | full    | "Scaffolded with sdd {{VERSION}}"               | "Scaffolded with sdd V"     |
    | lite    | "Scaffolded with sdd {{VERSION}}"               | "Scaffolded with sdd V"     |
    | full    | "sdd {{VERSION}}, checked with sdd {{VERSION}}" | "sdd V, checked with sdd V" |
```

```gherkin
Scenario Outline: C006-TS-116 — version key in a template override written by change profile full
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield", whose "10-spec/spec.md" holds the line "CSV export context." in its Context section
  And the sdd CLI of the source plugin, for which "sdd --version" prints the version V
  And the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md", a copy of the shipped full template with <edit>
  When "sdd change profile 001 full" runs
  Then ".sdd/001-*/10-spec/10-context/problem-and-goals.md" holds <result>
  And the file holds no "{{VERSION}}"
  Examples:
    | edit                                                                         | result                                         |
    | its title line replaced by "# Problem and goals (sdd {{VERSION}})"           | the title line "# Problem and goals (sdd V)"   |
    | the frontmatter line "generator: sdd {{VERSION}}" added before its closing "---" | the frontmatter line "generator: sdd V"    |
```

### C006-REQ-107 — Round numbering per log file in the interview-protocol skill
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** ubiquitous
- **Statement:** THE source plugin SHALL state in its interview-protocol skill that interview rounds are numbered from 1 per log file.
- **Rationale:** ideation §4.1 G-4 (Finding 4); the words of C005-IF-004 item 4 (E-39). The skill says "numbered from 1 per phase" (`plugins/architect/skills/interview-protocol/SKILL.md:89`; E-38, E-66): the same meaning, since one phase has one questions log, in other words. The fatigue-guard sentence "Count rounds per phase" is a different rule and stays (E-42; ideation §4.2 item 3). The generated packages follow at the next `npm run generate` (E-67); stored eval transcripts, earlier `dist/` builds and installed copies are history (ideation §4.2 item 5; E-68). No test pins the sentence or its line (E-69). The skill body is 8,134 of the 24,000 characters that the constitution allows (survey § Finding 4).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-107.1

#### C006-AC-107.1 — The interview-protocol skill numbers rounds per log file
```gherkin
Scenario: C006-TS-117 — source skill states the numbering per log file
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/interview-protocol/SKILL.md"
  Then a line of the file contains "numbered from 1 per log file"
  And no line of the file contains "numbered from 1 per phase"
  And the fatigue-guard sentence "Count rounds per phase" is still present
```

### C006-REQ-108 — Template override used at the upgrade to full
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` splits the lite files of a change into the full layout (C001-REQ-119), THE sdd CLI SHALL take the template of each file that it splits them into, task files excepted, from the template override `.sdd/_templates/full/<path>` if that is a file which, with links resolved, lies inside the folder `.sdd/_templates/full/`, and otherwise from the templates shipped with the sdd CLI, `<path>` being the path of the file in the change folder, with the folder name `CAP-{{NN}}-{{SLUG}}` in place of `CAP-01-<slug>` for a file of the capability folder.
- **Rationale:** ideation §4.1 G-6; defect D-001 and P-01's decision of 2026-11-23 (ideation §3). C005-IF-003 §2 covers overrides for this subcommand (E-133) and does not change (Q-version-01); no contract or living requirement excepts it (survey § Revision D-001, Answer 3; glossary, "Template override", E-137). At commit `148613d` the upgrade resolves its templates without the override folder (E-108 … E-111), so it uses the shipped template of a file that the repository overrides. `sdd change new` and `sdd template show` use the override (E-112, E-114; C002-REQ-513). The resolution and its confinement are theirs and do not change (ideation §4.2 item 6; E-115): an override that is no file, or whose real path leaves `.sdd/_templates/full/`, is not used, and the shipped template is (C002-IF-007, `template show`; E-126). The living C002-REQ-514 states the confinement without that fallback: its words give ERR-CLI-019 for a path that leaves the folder through a link. So the statement names the condition itself and does not refer to `sdd template show` (critic CR-36). Which templates the upgrade reads: 14 paths, each when the lite change has the section or file that goes there (E-118; survey § Revision D-001, Answer 2, first table). A task file is written from its lite task section with no template (E-120), and an override of another full template has no effect on the upgrade, as today (ideation §4.2 item 7). How the upgrade gets the override folder is left to the plan (ideation §8). With no override the files are those of today; that is read from the code, not run (assumption D-001 of ideation §10), and C001-TS-125 and the acceptance confirm it.
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-108.1

#### C006-AC-108.1 — The upgrade takes each full template from its override inside the override folder, and from the shipped templates otherwise
```gherkin
Scenario Outline: C006-TS-120 — override of a full template shows in the file that the upgrade writes
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "20-plan/plan.md" holds the line "CSV export plan." between its title line and its heading line "## Strategy"
  And the template override ".sdd/_templates/full/<path>", <reached>, a copy of the shipped template "plugins/architect/templates/full/<path>" with the line "house_style: csv" added before the closing "---" of its frontmatter and its title line replaced by "# House title"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the frontmatter of ".sdd/001-export-to-csv/<file>" holds the line "house_style: csv"
  And the first line of that file after its frontmatter that begins with "# " is "# House title"
  Examples:
    | path                                                         | file                                                             | reached            |
    | 10-spec/00-index.md                                          | 10-spec/00-index.md                                              | through no link    |
    | 10-spec/10-context/problem-and-goals.md                      | 10-spec/10-context/problem-and-goals.md                          | through no link    |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/stories.md       | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md          | through no link    |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/requirements.md  | 10-spec/20-capabilities/CAP-01-export-to-csv/requirements.md     | through no link    |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/acceptance.md    | 10-spec/20-capabilities/CAP-01-export-to-csv/acceptance.md       | through no link    |
    | 10-spec/30-nfr/nfr.md                                        | 10-spec/30-nfr/nfr.md                                            | through no link    |
    | 10-spec/40-domain/domain-model.md                            | 10-spec/40-domain/domain-model.md                                | through no link    |
    | 10-spec/50-interfaces/README.md                              | 10-spec/50-interfaces/README.md                                  | through no link    |
    | 10-spec/60-architecture/architecture.md                      | 10-spec/60-architecture/architecture.md                          | through no link    |
    | 10-spec/70-dod.md                                            | 10-spec/70-dod.md                                                | through no link    |
    | 20-plan/00-index.md                                          | 20-plan/00-index.md                                              | through no link    |
    | 20-plan/10-strategy.md                                       | 20-plan/10-strategy.md                                           | through no link    |
    | 20-plan/60-test-plan.md                                      | 20-plan/60-test-plan.md                                          | through no link    |
    | 20-plan/70-risks.md                                          | 20-plan/70-risks.md                                              | through no link    |
    | 10-spec/10-context/problem-and-goals.md                      | 10-spec/10-context/problem-and-goals.md                          | through ".sdd/_templates/full/10-spec/10-context" as a link to the folder ".sdd/_templates/full/house-context" |
```

```gherkin
Scenario Outline: C006-TS-121 — file without an override keeps the lines of the shipped template
  Given the lite change 001 of C006-TS-120, with <overrides> under ".sdd/_templates/"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the frontmatter of ".sdd/001-export-to-csv/<file>" holds the line <line> and no line "house_style: csv"
  And the first line of that file after its frontmatter that begins with "# " ends with <title end>
  Examples:
    | overrides                                   | file                                                         | line                                       | title end                              |
    | only the override of 20-plan/10-strategy.md | 10-spec/00-index.md                                          | "artifact: spec/index"                     | "Specification index"                  |
    | only the override of 20-plan/10-strategy.md | 10-spec/10-context/problem-and-goals.md                      | "artifact: spec/context/problem-and-goals" | "# Problem and goals"                  |
    | only the override of 20-plan/10-strategy.md | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md      | "artifact: spec/stories"                   | ": user stories"                       |
    | only the override of 20-plan/10-strategy.md | 10-spec/20-capabilities/CAP-01-export-to-csv/requirements.md | "artifact: spec/requirements"              | " — Requirements"                      |
    | only the override of 20-plan/10-strategy.md | 10-spec/20-capabilities/CAP-01-export-to-csv/acceptance.md   | "artifact: spec/acceptance"                | " — Acceptance criteria and scenarios" |
    | only the override of 20-plan/10-strategy.md | 10-spec/30-nfr/nfr.md                                        | "artifact: spec/nfr"                       | " — Non-functional requirements"       |
    | only the override of 20-plan/10-strategy.md | 10-spec/40-domain/domain-model.md                            | "artifact: spec/domain-model"              | " — Domain model"                      |
    | only the override of 20-plan/10-strategy.md | 10-spec/50-interfaces/README.md                              | "artifact: spec/interfaces-registry"       | " — Interface registry"                |
    | only the override of 20-plan/10-strategy.md | 10-spec/60-architecture/architecture.md                      | "artifact: spec/architecture"              | " — Architecture"                      |
    | only the override of 20-plan/10-strategy.md | 10-spec/70-dod.md                                            | "artifact: spec/dod"                       | " — Definition of Done"                |
    | only the override of 20-plan/10-strategy.md | 20-plan/00-index.md                                          | "artifact: plan/index"                     | " — Plan index"                        |
    | only the override of 20-plan/10-strategy.md | 20-plan/60-test-plan.md                                      | "artifact: plan/test-plan"                 | " — Test plan"                         |
    | only the override of 20-plan/10-strategy.md | 20-plan/70-risks.md                                          | "artifact: plan/risks"                     | " — Risks"                             |
    | no file                                     | 10-spec/00-index.md                                          | "artifact: spec/index"                     | "Specification index"                  |
    | no file                                     | 10-spec/10-context/problem-and-goals.md                      | "artifact: spec/context/problem-and-goals" | "# Problem and goals"                  |
    | no file                                     | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md      | "artifact: spec/stories"                   | ": user stories"                       |
    | no file                                     | 10-spec/20-capabilities/CAP-01-export-to-csv/requirements.md | "artifact: spec/requirements"              | " — Requirements"                      |
    | no file                                     | 10-spec/20-capabilities/CAP-01-export-to-csv/acceptance.md   | "artifact: spec/acceptance"                | " — Acceptance criteria and scenarios" |
    | no file                                     | 10-spec/30-nfr/nfr.md                                        | "artifact: spec/nfr"                       | " — Non-functional requirements"       |
    | no file                                     | 10-spec/40-domain/domain-model.md                            | "artifact: spec/domain-model"              | " — Domain model"                      |
    | no file                                     | 10-spec/50-interfaces/README.md                              | "artifact: spec/interfaces-registry"       | " — Interface registry"                |
    | no file                                     | 10-spec/60-architecture/architecture.md                      | "artifact: spec/architecture"              | " — Architecture"                      |
    | no file                                     | 10-spec/70-dod.md                                            | "artifact: spec/dod"                       | " — Definition of Done"                |
    | no file                                     | 20-plan/00-index.md                                          | "artifact: plan/index"                     | " — Plan index"                        |
    | no file                                     | 20-plan/10-strategy.md                                       | "artifact: plan/strategy"                  | " — Strategy"                          |
    | no file                                     | 20-plan/60-test-plan.md                                      | "artifact: plan/test-plan"                 | " — Test plan"                         |
    | no file                                     | 20-plan/70-risks.md                                          | "artifact: plan/risks"                     | " — Risks"                             |
```

```gherkin
Scenario Outline: C006-TS-122 — shipped template used when the override path holds no usable template
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin
  And a house template, a file of exactly the lines "---", "house_style: csv", "---" and "# House title"
  And <state>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the frontmatter of ".sdd/001-export-to-csv/<file>" holds the line <line> and no line "house_style: csv"
  And the first line of that file after its frontmatter that begins with "# " ends with <title end>
  Examples:
    | state                                                                                                                                                          | file                                                    | line                                       | title end             |
    | the house template only at ".sdd/_templates/lite/10-spec/10-context/problem-and-goals.md", the folder of the other profile                                      | 10-spec/10-context/problem-and-goals.md                 | "artifact: spec/context/problem-and-goals" | "# Problem and goals" |
    | a folder named ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md", with no file in it                                                              | 10-spec/10-context/problem-and-goals.md                 | "artifact: spec/context/problem-and-goals" | "# Problem and goals" |
    | ".sdd/_templates/full/10-spec/10-context" as a link to a folder outside ".sdd/_templates/full/" that holds the house template under the name "problem-and-goals.md" | 10-spec/10-context/problem-and-goals.md                 | "artifact: spec/context/problem-and-goals" | "# Problem and goals" |
    | the house template only at ".sdd/_templates/full/10-spec/20-capabilities/CAP-01-export-to-csv/stories.md", the folder name of the change                        | 10-spec/20-capabilities/CAP-01-export-to-csv/stories.md | "artifact: spec/stories"                   | ": user stories"      |
```

### C006-REQ-109 — Parts of a full template written at the upgrade to full
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** event-driven
- **Statement:** WHEN `sdd change profile <NNN> full` writes a file with a template (C006-REQ-108), THE sdd CLI SHALL write into it, ahead of the text moved from the lite file, whose lines, level-2 headings apart, stay unchanged, exactly these parts of the rendered template, each when the template has it: the frontmatter, with `status: <s>` in place of every line that begins with `status:`, and the first line after the frontmatter that begins with `# `; `<s>` is the string that the frontmatter of that lite file gives the key `status`, or `draft` when it gives none.
- **Rationale:** ideation §4.1 G-6 ("the same parts from an override as from a shipped template"), §4.2 items 6 and 7, and §9 row 5, which asks the spec for these parts. The code takes the same parts from a shipped template today (E-30 and its dated note; E-119), and which parts it takes does not change; no living requirement states them (E-134). C001-REQ-119 preserves the IDs and the requirement, criterion, scenario and task texts; G-6 says that all moved text stays as it is, and the statement names its lines, because the upgrade writes LF line endings and leaves out the empty lines at the start and the end of a moved section (`src/model/frontmatter.ts:18`, `src/workspace/upgrade.ts:35`). Level-2 headings are the exception in the statement: the heading line of a section that has a file of its own is not moved, and that of another section is written anew, as `## ` and the heading text, followed by an empty line, so closing `#` characters and further spaces around the heading text are dropped (`src/workspace/upgrade.ts:132`, `:138`, `:160`; `src/model/blocks.ts:41`; critic CR-37). That code stays as it is (ideation §5). The frontmatter runs from a first line `---` to the next line `---`, both included; a template without that closing line has none, and the second part is then the first line of the whole template that begins with `# ` (E-119). Fenced code blocks are not looked at, so that line counts wherever it stands (E-119). Beyond the refusal of C006-REQ-110 nothing checks the parts (ideation §4.2 item 6): a template without frontmatter, without such a line or without a `status:` line gives a file without them, and no error (ideation §9 row 5). No other text of the template is written, its body included (ideation §4.2 item 7). Rendered means with the renderer's keys replaced: `{{VERSION}}` by C006-REQ-106; the values of the other keys are those of the code at commit `148613d` (E-117), which this change neither changes nor states (ideation §4.2 item 6, §9 row 7).
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-109.1

#### C006-AC-109.1 — The upgrade writes the frontmatter and the first title line of a full template, with the lite status, and no other text of it, ahead of the unchanged moved lines
```gherkin
Scenario Outline: C006-TS-123 — status of the lite file in place of the status lines of the template
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "<lite file>" has <lite line> in place of its frontmatter line "status: draft", the other lite files unchanged
  And <template>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the lines that begin with "status:" in the frontmatter of ".sdd/001-export-to-csv/<file>" are exactly <written>
  Examples:
    | lite file       | lite line                       | file                                    | template                                                                                                                                                         | written                                    |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 10-spec/spec.md | the line "status: draft"        | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | the line status: "in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 10-spec/spec.md | the line "status:"              | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | no line                         | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | the line "status: 3"            | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: draft"                            |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with "status: draft # set by the review" in place of "status: draft"                                    | "status: in-review"                        |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | the override of this file, a copy of the shipped template with the two lines "status: approved" and "status: stale" in place of "status: draft"                   | "status: in-review", "status: in-review"   |
    | 10-spec/dod.md  | the line "status: in-review"    | 10-spec/70-dod.md                       | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 20-plan/plan.md | the line "status: in-review"    | 20-plan/10-strategy.md                  | the override of this file, a copy of the shipped template with "status: approved" in place of "status: draft"                                                     | "status: in-review"                        |
    | 10-spec/spec.md | the line "status: in-review"    | 10-spec/10-context/problem-and-goals.md | no file under ".sdd/_templates/"                                                                                                                                 | "status: in-review"                        |
```

```gherkin
Scenario Outline: C006-TS-124 — parts of the template that the written file holds
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" has the frontmatter line "status: in-review" in place of "status: draft" and holds the one line "CSV export context." in its Context section
  And the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md" of exactly the lines <template>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And the non-blank lines of ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" are, in this order, <parts> "CSV export context."
  Examples:
    | template                                                                                                         | parts                                                                                            | form                                                  |
    | "---", "house_style: csv", "status: approved", "---", "# House title", "", "House body text.", "## House section" | "---", "house_style: csv", "status: in-review", "---", "# House title",                            | each part present; the body is not written            |
    | "# House title", "House body text."                                                                              | "# House title",                                                                                 | no frontmatter                                        |
    | "---", "status: approved", "---", "House body text."                                                             | "---", "status: in-review", "---",                                                                | no line that begins with "# "                         |
    | "---", "house_style: csv", "---", "# House title"                                                                | "---", "house_style: csv", "---", "# House title",                                                | no status line: none is added                         |
    | "House body text."                                                                                               | nothing before                                                                                   | neither part                                          |
    | no line (an empty file)                                                                                          | nothing before                                                                                   | empty override                                        |
    | "---", "house_style: csv", "# House title", "House body text."                                                   | "# House title",                                                                                 | opening "---" without a closing one: no frontmatter   |
    | "---", "# house comment", "status: approved", "---", "# House title"                                             | "---", "# house comment", "status: in-review", "---", "# House title",                            | a line that begins with "# " inside the frontmatter   |
    | "---", "status: approved", "review:", "  status: approved", "---", "# House title"                               | "---", "status: in-review", "review:", "  status: approved", "---", "# House title",              | indented status line: kept                            |
    | "---", "status: approved", "---", "## House section", "#House tag", "# House title", "# Second title"            | "---", "status: in-review", "---", "# House title",                                               | the first line that begins with "# ", and no second one |
    | "---", "status: approved", "---", "```text", "# Fence line", "```", "# House title"                              | "---", "status: in-review", "---", "# Fence line",                                                | a line that begins with "# " inside a fenced code block |
    | "---", "house_style: csv", "status: approved", "---", "# House title", "House body text.", with CRLF line endings | "---", "house_style: csv", "status: in-review", "---", "# House title",                           | CRLF line endings                                     |
    | "---", "house_style: csv", "status: approved", "---", "# House title", "House body text.", after a byte order mark | "---", "house_style: csv", "status: in-review", "---", "# House title",                          | byte order mark before the first line                 |
```

```gherkin
Scenario Outline: C006-TS-125 — moved text unchanged line by line
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" has <endings> line endings and a Context section of exactly the lines "CSV export context, built with sdd {{VERSION}}.", "status: approved", "# No title of the file", "", "### Rules for C# ##", "  - [ ] an indented line", "---" and "Last line of the context."
  And <template>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" holds these eight lines, unchanged and in this order, with no other line between or after them apart from blank lines at its end
  And its first line after the frontmatter that begins with "# " is <title>
  Examples:
    | endings | template                                                                                                                                                                          | title                        |
    | LF      | the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md" of exactly the lines "---", "status: approved", "---", "# House title" and "House body text." | "# House title"              |
    | CRLF    | the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md" of exactly the lines "---", "status: approved", "---", "# House title" and "House body text." | "# House title"              |
    | LF      | no file under ".sdd/_templates/"                                                                                                                                                  | "# Problem and goals"        |
```

```gherkin
Scenario: C006-TS-126 — file that takes several parts of a lite file gets the template parts once
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" ends with the two added sections "## Glossary" with the line "CSV: comma-separated values." and "## Appendix" with the line "Export samples."
  And the template override ".sdd/_templates/full/10-spec/00-index.md" of exactly the lines "---", "house_style: csv", "status: draft", "---", "# House title" and "House body text."
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/00-index.md" holds each of the lines "house_style: csv", "# House title", "## Glossary", "CSV: comma-separated values.", "## Appendix" and "Export samples." exactly once, in this order
  And the file holds no line "House body text."
```

### C006-REQ-110 — Template override that changes IDs or requirement texts refused at the upgrade to full
- **Source:** CHG-006, archived 2026-11-23
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd change profile <NNN> full` would upgrade a change with the shipped templates alone, but the parts that it takes from template overrides (C006-REQ-109) would alter the set of IDs that the change defines or references, as the lint reads them (C001-REQ-717, C001-REQ-718), or the Statement or Pattern text of one of them, THEN THE sdd CLI SHALL refuse the command with error `ERR-CLI-016`, naming at least one ID that would be new, be lost or have its text altered, and exit code 3, the change then holding the same files with the same lines as before the command.
- **Rationale:** OQ-3 of ideation §11 (Context, Open questions); ideation §8 Template overrides and §9 row 6. G-6 lets a repository's own file reach the comparison by which the upgrade keeps C001-REQ-119, and that comparison does not change: it takes the IDs of the change and its Statement and Pattern texts before and after, and on a difference restores the files and fails (E-121, E-122). The requirement states that refusal for each difference that an override can make, so that C006-REQ-108 and C006-REQ-109 promise no file that the command then refuses (critic CR-35). A new ID stands in the title line or in a frontmatter key other than `id` (a reference; E-124), or is a frontmatter `id` that defines it (of the types T, ADR, OA, DEC and R in any file, CAP in `stories.md`; E-123). An ID is lost, or a text changes, when an override takes moved text out of the reading, as `generated: true` in its frontmatter does with its whole file (`src/model/graph.ts:141`, `:145`): what the change holds nowhere else is then missing. The lint (TR-12, TR-13) reads IDs with the same graph reader as the comparison, and that reader keeps its code. It reads the `.md` files of the change folder without `generated: true` (`src/model/graph.ts:116`, `:145`). An ID is no reference when it stands in the frontmatter key `id` (`src/model/graph.ts:227`; E-124), on a line of a fenced code block, fence lines included (`src/model/graph.ts:235-237`), or inside backticks or double quotes, which are counted from the start of the line, so that an unpaired one opens a span to the end of its line (`src/model/graph.ts:97-106`). So an ID that the change holds only in such a place, or only in `80-traceability.md` or `85-open-items.md`, counts as new, and one that an override holds only inside backticks or double quotes, or in an `id` that defines nothing, changes nothing and is written (E-122; survey § Revision D-001, Answer 2). The condition on the shipped templates leaves out a change whose upgrade fails without an override too. One is a change whose `change.md` has CRLF line endings or a byte order mark, against C001-NFR-404: there the upgrade stops before the comparison, with ERR-CLI-016 and the detail `no frontmatter` (`src/workspace/change.ts:44-45`, `src/workspace/upgrade.ts:192`; critic CR-33), a nearby gap outside the scope (ideation §4.2 item 3, §5). ERR-CLI-016 (exit code 3; E-125) stays the error with its Message and Fix: its detail lists the lost IDs, the new IDs and the changed texts with their IDs, the first five of each (`src/workspace/upgrade.ts:194-200`), and a code of its own is outside ideation §5. Where and how often an ID is defined is not compared, as today; the next lint reports it (TR-12, TR-13; E-123, E-127, E-128), and no check of an override's content is added (ideation §4.2 item 6). The restore takes in `change.md`, the lite files and each file that stood at a path that the upgrade writes; no other file is written or removed (`src/workspace/upgrade.ts:178-192`, `:203-205`; E-121). It reads a file as UTF-8 text and writes it in the form of C001-NFR-404 (`src/io/atomic.ts:127-134`), so the statement keeps the lines of that text, not the bytes of a file that had another form (critic CR-32). The requirement is on files: folders made before the refusal may stay empty (survey § Revision D-001, Answer 2, inference). At commit `148613d` no test reaches the refusal (E-145); the restore, the effect of `generated: true`, the reading of fenced lines and the stop at `change.md` are read from the code, not run.
- **Stories:** C006-US-103
- **Priority:** Must
- **Acceptance:** C006-AC-110.1

#### C006-AC-110.1 — An override that changes the IDs or the requirement texts of the change is refused with ERR-CLI-016 naming an ID, and the change keeps its files
```gherkin
Scenario Outline: C006-TS-127 — template override that brings a new ID, loses an ID or takes a requirement text away refused
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose "10-spec/spec.md" has a Context section of exactly the lines "Export notes: `C001-REQ-777`, "C001-REQ-778".", "```text", "C001-REQ-779", "```" and "See C001-REQ-781."
  And its folder ".sdd/001-export-to-csv" also holds "10-spec/80-traceability.md" of exactly the lines "---", "generated: true", "---" and "C001-REQ-780", and "10-spec/30-nfr/nfr.md", a path that the upgrade writes, of exactly the line "House NFR notes."
  And the template override ".sdd/_templates/full/<path>", a copy of the shipped template "plugins/architect/templates/full/<path>" with <edit>
  When "sdd change profile 001 full" runs
  Then the exit code is 3
  And standard error starts with "ERR-CLI-016" and contains <named>
  And the folder ".sdd/001-export-to-csv" holds the same files as before the run, each with the same lines, and no other file
  Examples:
    | path                                                   | edit                                                                              | named                              | form                                                  |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-909"                       | C001-REQ-909                       | reference in the title line                           |
    | 10-spec/10-context/problem-and-goals.md                | the frontmatter line "house_ref: C001-REQ-909" added before its closing "---"     | C001-REQ-909                       | reference in a frontmatter key                        |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for REQ-909"                            | C001-REQ-909                       | short form of an ID of the change                     |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C002-REQ-101"                       | C002-REQ-101                       | ID of another change                                  |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-908 and C001-REQ-909"      | C001-REQ-908 or C001-REQ-909       | two new IDs: at least one is named                    |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-777"                       | C001-REQ-777                       | ID that the change holds only inside backticks        |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-778"                       | C001-REQ-778                       | ID that the change holds only inside double quotes    |
    | 20-plan/10-strategy.md                                 | its frontmatter line that begins with "id:" replaced by "id: C001-ADR-909"        | C001-ADR-909                       | frontmatter id that defines an ID, in a plan file     |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/stories.md | its frontmatter line that begins with "id:" replaced by "id: C001-CAP-09"         | C001-CAP-09                        | frontmatter id that defines a capability              |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-779"                       | C001-REQ-779                       | ID that the change holds only in a fenced code block  |
    | 10-spec/10-context/problem-and-goals.md                | its title line replaced by "# House title for C001-REQ-780"                       | C001-REQ-780                       | ID that the change holds only in a file with "generated: true" |
    | 10-spec/10-context/problem-and-goals.md                | the frontmatter line "generated: true" added before its closing "---"             | C001-REQ-781                       | lost ID: the change holds it only in the text moved into that file |
    | 10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/requirements.md | the frontmatter line "generated: true" added before its closing "---"        | C001-REQ-101                       | Statement and Pattern texts taken away, the ID still referenced elsewhere |
```

```gherkin
Scenario Outline: C006-TS-128 — template override that changes no ID and no requirement text accepted
  Given an active lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield" with the sdd CLI of the source plugin, whose scaffold defines "C001-REQ-101", references "C001-CAP-01" without defining it, and holds no "C001-REQ-909" and no "C001-CAP-09", and whose "10-spec/spec.md" holds the one line "CSV export context for C001-REQ-101." in its Context section
  And the template override ".sdd/_templates/full/10-spec/10-context/problem-and-goals.md", a copy of the shipped template with <edit>
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" <result>
  Examples:
    | edit                                                                            | result                                                     | form                                        |
    | its title line replaced by "# House title for C001-REQ-101"                     | holds the line "# House title for C001-REQ-101"            | ID that the change defines, in the title    |
    | the frontmatter line "house_ref: C001-REQ-101" added before its closing "---"   | holds the line "house_ref: C001-REQ-101"                   | ID that the change defines, in a key        |
    | its title line replaced by "# House title for C001-CAP-01"                      | holds the line "# House title for C001-CAP-01"             | ID that the change only references          |
    | its title line replaced by # House title for `C001-REQ-909`                     | holds the line # House title for `C001-REQ-909`            | new ID inside backticks                     |
    | its title line replaced by # House title for "C001-REQ-909"                     | holds the line # House title for "C001-REQ-909"            | new ID inside double quotes                 |
    | the frontmatter line house_ref: "C001-REQ-909" added before its closing "---"   | holds the line house_ref: "C001-REQ-909"                   | new ID inside double quotes, in a key       |
    | the line "House body text for C001-REQ-909." added at its end                   | holds no "C001-REQ-909"                                    | new ID in the body, which is not written    |
    | its frontmatter line that begins with "id:" replaced by "id: C001-REQ-909"      | holds the line "id: C001-REQ-909"                          | new ID in a frontmatter id that defines nothing |
    | its frontmatter line that begins with "id:" replaced by "id: C001-CAP-09"       | holds the line "id: C001-CAP-09"                           | new capability ID in the frontmatter id of a file other than stories.md |
    | the frontmatter line "generated: true" added before its closing "---"           | holds the lines "generated: true" and "CSV export context for C001-REQ-101." | moved text taken out of the reading, its only ID held elsewhere too |
```

```gherkin
Scenario: C006-TS-129 — upgrade after a refusal, with the new ID removed from the override
  Given the lite change 001 of C006-TS-127, with the override of its first row, for which "sdd change profile 001 full" was refused with "ERR-CLI-016"
  And the title line of that override is then replaced by "# House title"
  When "sdd change profile 001 full" runs
  Then the exit code is 0
  And ".sdd/001-export-to-csv/10-spec/10-context/problem-and-goals.md" holds the line "# House title"
  And "change.md" gives the change the profile "full"
```

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
