---
capability: quality
inventory_only: false
updated: 2026-11-25
---

# Quality: lint and traceability (`C001-CAP-07`)

Inventory only: describes the code that exists today; it holds no requirements.

## Purpose

The deterministic checks (lint engine and its rules) and the traceability graph, coverage matrices
and open-items list, plus the critic and auditor agents that run or interpret them.

## Entry points

- `sdd lint`, `sdd trace` (`lint`, `traceCmd`, `traceActive` in `src/cli/commands.ts`).
- Command `plugins/architect/commands/lint.md`.
- Agents `plugins/architect/agents/sdd-critic.md`, `sdd-auditor.md`.
- Hook `SubagentStop` runs `trace --quiet --write --active` (`plugins/architect/hooks/hooks.json`).

## Main modules

- `src/lint/` — `engine.ts`, `types.ts`, `ears.ts`, `spec.ts`, `spec-facts.ts`, and
  `rules/` (52 rule files, registry in `rules/index.ts`).
- `src/trace/` — `model.ts`, `matrix.ts`, `open-items.ts`, `write.ts`.
- Skill `plugins/architect/skills/critique-rubrics/`.
- Critic parsing for gates: `src/gate/critic-parse.ts`.

## Owning tests

- `tests/integration/cap07/` (`TS-701` … `TS-719`, `trace-fixture.ts`).
- `tests/unit/lint/`, `tests/lint-fixtures/` (run by `tests/unit/lint/fixtures.test.ts`).
- Evals and benchmarks: `evals/cap07/`, `bench/lint.mjs`, `bench/lint-quick.mjs`.

## Evidence

- **E-1** `src/lint/engine.ts:106` › `lintWorkspace()` — lint entry over a workspace.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-2** `src/lint/rules/index.ts:58` › `RULES` — the rule registry.
  - layer: grep (matched, checked by reading) · confidence: medium
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-3** `src/trace/write.ts:32` › `trace()` — builds the trace graph and writes `trace.json` and the generated matrices.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127
- **E-4** `src/trace/matrix.ts:50` › `specCoverage()` — spec coverage computation.
  - layer: serena · confidence: high
  - commit: b3892d4 · pattern: -
  - disclosures: ripwire failed: exit 127

## Requirements

### C001-REQ-701 — Lint scopes
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd lint` runs, THE lint SHALL check the change named as argument, or every non-archived change plus the workspace root files when no change is named, optionally restricted to one phase by `--phase`.
- **Rationale:** IDEA-§17.1
- **Stories:** C001-US-701
- **Priority:** Must
- **Acceptance:** C001-AC-701.1

#### C001-AC-701.1 — Scope selection
```gherkin
Scenario Outline: C001-TS-701 — lint scope
  Given changes "001" (archived), "002" and "003"
  When the user runs "$SDD lint <args>"
  Then the files checked are "<checked>"
  Examples:
    | args                | checked                                                 |
    | 002                 | change 002 only                                          |
    | (none)              | changes 002 and 003 plus SDD.md, registry.json, _living/ |
    | 003 --phase 20-plan | change 003 files under 20-plan/ plus cross-phase rules  |
```

### C001-REQ-702 — Finding format
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE lint SHALL report each finding with a rule code, a severity (`error`, `warn` or `info`), the file path relative to the repository root, the line number when applicable, the IDs involved and a one-line message.
- **Rationale:** actionable output; C001-NFR-601
- **Stories:** C001-US-701
- **Priority:** Must
- **Acceptance:** C001-AC-702.1

#### C001-AC-702.1 — Human-readable finding line
```gherkin
Scenario: C001-TS-702 — finding fields
  Given a requirement with two SHALLs at ".sdd/004-x/10-spec/20-capabilities/CAP-01-a/requirements.md" line 42
  When the user runs "$SDD lint"
  Then the output contains a line with "error", "LINT-EARS-002", that path, "42", "C004-REQ-012" and a message
```

### C001-REQ-703 — JSON output
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE `--json` is passed, THE lint SHALL write its findings to standard output as a JSON document conforming to C001-IF-11 §1.
- **Rationale:** tool consumption (hooks, auditor)
- **Stories:** C001-US-701
- **Priority:** Must
- **Acceptance:** C001-AC-703.1

#### C001-AC-703.1 — JSON output validates
```gherkin
Scenario: C001-TS-703 — --json
  When the user runs "$SDD lint --json"
  Then standard output parses as JSON and validates against C001-IF-11 §1
  And standard output contains nothing but that JSON document
```

### C001-REQ-704 — Exit codes
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE lint SHALL exit with code 0 when it reports no error-severity finding, 1 when it reports at least one, and 2 on usage or internal failure.
- **Rationale:** IDEA-§17.1 exit codes
- **Stories:** C001-US-701
- **Priority:** Must
- **Acceptance:** C001-AC-704.1

#### C001-AC-704.1 — Exit codes
```gherkin
Scenario Outline: C001-TS-704 — lint exit code
  Given a workspace with <errors> errors and <warnings> warnings
  When the user runs "$SDD lint"
  Then the exit code is <code>
  Examples:
    | errors | warnings | code |
    | 0      | 0        | 0    |
    | 0      | 5        | 0    |
    | 1      | 0        | 1    |
  And running "$SDD lint --bogus-flag" exits with code 2
```

### C001-REQ-705 — Quick single-file mode
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** optional-feature
- **Statement:** WHERE `--quick --file <path>` is passed, THE lint SHALL evaluate only the rules whose inputs are contained in that file and finish within the time limit of C001-NFR-102.
- **Rationale:** PostToolUse hook feedback (IDEA-§17.2)
- **Stories:** C001-US-701
- **Priority:** Must
- **Acceptance:** C001-AC-705.1

#### C001-AC-705.1 — Single-file mode scope and time limit
```gherkin
Scenario: C001-TS-705 — quick single-file lint
  Given a workspace with 500 artifact files
  When the user runs "$SDD lint --quick --file <one requirements.md>"
  Then only findings located in that file are reported
  And the command completes within the C001-NFR-102 limit on the reference machine
```

### C001-REQ-706 — Trace graph and matrix
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd trace <change> --write` runs, THE sdd CLI SHALL write `10-spec/80-traceability.md`, `20-plan/80-traceability.md` (once the plan phase has started) and `trace.json` at the change root, built from every ID definition and reference in the change.
- **Rationale:** IDEA-§12.3
- **Stories:** C001-US-702
- **Priority:** Must
- **Acceptance:** C001-AC-706.1

#### C001-AC-706.1 — Files written per started phase
```gherkin
Scenario: C001-TS-706 — trace outputs
  Given change "004" in phase "20-plan"
  When the user runs "$SDD trace 004 --write"
  Then "10-spec/80-traceability.md", "20-plan/80-traceability.md" and "trace.json" exist under ".sdd/004-*/"
  And for a change in phase "10-spec" no "20-plan/80-traceability.md" is written
```

### C001-REQ-707 — Matrix directions
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI writes a traceability markdown file, THE sdd CLI SHALL include a forward table (US → REQ → AC → TS, and in the plan REQ → T → TC → DOD) and a backward table (TS → AC → REQ → US, and TC → T → REQ).
- **Rationale:** traceable both ways (IDEA-P-13)
- **Stories:** C001-US-702
- **Priority:** Must
- **Acceptance:** C001-AC-707.1

#### C001-AC-707.1 — Both directions present
```gherkin
Scenario: C001-TS-707 — forward and backward tables
  When "10-spec/80-traceability.md" is generated
  Then it contains a table headed "Forward: US → REQ → AC → TS" and a table headed "Backward: TS → AC → REQ → US"
  And every REQ ID of the change appears in the forward table
```

### C001-REQ-708 — Coverage statistics
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the sdd CLI writes a traceability file, THE sdd CLI SHALL include, for each traceability rule TR-01 to TR-08, the number of covered items, the number of items and the coverage percentage.
- **Rationale:** gate summary input (IDEA-§18.2)
- **Stories:** C001-US-702
- **Priority:** Must
- **Acceptance:** C001-AC-708.1

#### C001-AC-708.1 — Coverage numbers correct
```gherkin
Scenario: C001-TS-708 — coverage statistics
  Given 10 REQs of which 9 have at least one AC
  When "10-spec/80-traceability.md" is generated
  Then the TR-02 line reads "9 / 10 (90%)"
```

### C001-REQ-709 — trace.json schema
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE sdd CLI SHALL write `trace.json` conforming to C001-IF-12, containing every node (ID, type, file, line, title) and every typed edge (from, to, relation).
- **Rationale:** P-04 and v2 conformance checker
- **Stories:** C001-US-702
- **Priority:** Must
- **Acceptance:** C001-AC-709.1

#### C001-AC-709.1 — trace.json shape
```gherkin
Scenario: C001-TS-709 — trace.json content
  When "trace.json" is generated for change "004"
  Then it validates against C001-IF-12
  And it contains a node for every ID defined in change "004"
  And every "implements" field of every task appears as an edge with relation "implements"
```

### C001-REQ-710 — Critic report format
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the critic reviews a phase, THE critic SHALL write `critic-report.md` (ideation) or `90-critic-report.md` (spec, plan) with each finding carrying an ID, a severity (`blocker`, `major` or `minor`), the referenced artifact IDs, a verbatim quote with file and line, the reason it matters and a suggested fix.
- **Rationale:** IDEA-§14.3 A8
- **Stories:** C001-US-703
- **Priority:** Must
- **Acceptance:** C001-AC-710.1

#### C001-AC-710.1 — Finding structure
```gherkin
Scenario: C001-TS-710 — critic finding fields
  When the critic writes "90-critic-report.md"
  Then every finding has an ID "CR-<n>", a severity among blocker, major, minor, at least one artifact ID, a quote with file:line, a reason and a suggested fix
```

### C001-REQ-711 — Rubric-driven review
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the critic reviews an artifact type, THE critic SHALL apply every checklist item of the rubric for that type in the `critique-rubrics` skill and report the result of each item (pass, finding ID, or n/a with reason) in a rubric table.
- **Rationale:** mitigates lenience (IDEA-RK-08)
- **Stories:** C001-US-703
- **Priority:** Must
- **Acceptance:** C001-AC-711.1

#### C001-AC-711.1 — Rubric table present
```gherkin
Scenario: C001-TS-711 — rubric coverage
  Given the critique-rubrics skill defines 12 checklist items for "requirements"
  When the critic reviews a spec
  Then its report contains a rubric table with 12 rows for "requirements", each marked pass, a finding ID, or "n/a: <reason>"
```

### C001-REQ-712 — No silent pass
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF the critic reports fewer than three findings for a phase review, THEN THE critic SHALL justify, per rubric section, why no further issue exists.
- **Rationale:** IDEA-RK-08 mitigation ("find ≥N issues or justify none")
- **Stories:** C001-US-703
- **Priority:** Should
- **Acceptance:** C001-AC-712.1

#### C001-AC-712.1 — Justification when few findings
```gherkin
Scenario: C001-TS-712 — clean review justified
  When the critic reports 2 findings for a spec review
  Then the report has a "Why no further findings" section with one paragraph per rubric section
```

### C001-REQ-713 — Critic is read-only on artifacts
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** ubiquitous
- **Statement:** THE critic SHALL NOT modify any file other than its own critic report.
- **Rationale:** independence; authors fix, critic reviews
- **Stories:** C001-US-703
- **Priority:** Must
- **Acceptance:** C001-AC-713.1

#### C001-AC-713.1 — Critic writes only its report
```gherkin
Scenario: C001-TS-713 — critic write scope
  When the critic reviews a phase in a scripted session
  Then every Write or Edit call in its transcript targets its critic report file
  And the path guard would deny any other target (C001-REQ-1102)
```

### C001-REQ-714 — Revision reviews focus on changes
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the critic reviews a phase in revision, THE critic SHALL review every ID whose content hash changed since the last approval plus every ID linked to them, listing that reviewed ID set in its report.
- **Rationale:** cost control (IDEA-§19)
- **Stories:** C001-US-703
- **Priority:** Should
- **Acceptance:** C001-AC-714.1

#### C001-AC-714.1 — Revision review set
```gherkin
Scenario: C001-TS-714 — focused re-review
  Given the spec of change "004" was approved and then REQ-012 was modified during revision
  When the critic reviews the revised spec
  Then the report lists the reviewed ID set including "C004-REQ-012", its ACs, its TSs and its stories
  And IDs unrelated to REQ-012 are not in the reviewed set
```

### C001-REQ-715 — Auditor duties
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN the conductor requests an audit, THE auditor SHALL run `sdd lint --json`, `sdd trace --write`, `sdd stale check` and `sdd status --write` in that order and return the error, warning and info counts, the coverage statistics and the stale phases.
- **Rationale:** IDEA-§14.3 A9, §18.2 step 1
- **Stories:** C001-US-704
- **Priority:** Must
- **Acceptance:** C001-AC-715.1

#### C001-AC-715.1 — Audit sequence and summary
```gherkin
Scenario: C001-TS-715 — auditor run
  When the conductor requests an audit of change "004"
  Then the auditor transcript shows, in order, "sdd lint --json", "sdd trace", "sdd stale check", "sdd status --write"
  And its reply contains error/warning/info counts, TR-01..TR-08 coverage and the list of stale phases
```

### C001-REQ-716 — Open-items file
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** event-driven
- **Statement:** WHEN `sdd trace --write` runs, THE sdd CLI SHALL regenerate `85-open-items.md` in each started phase folder listing every `[NEEDS CLARIFICATION]`, `[ASSUMPTION]` and `[WAIVED]` marker located outside code spans, quoted strings and fenced code blocks, with its file, line and question or gate reference.
- **Rationale:** IDEA-§11.3
- **Stories:** C001-US-704
- **Priority:** Must
- **Acceptance:** C001-AC-716.1

#### C001-AC-716.1 — Open items regenerated
```gherkin
Scenario: C001-TS-716 — markers collected
  Given 2 "[NEEDS CLARIFICATION]" markers and 1 "[ASSUMPTION]" marker in "10-spec"
  When the user runs "$SDD trace 004 --write"
  Then "10-spec/85-open-items.md" lists 3 rows with type, file, line and reference
  And a marker written inside backticks, double quotes or a fenced code block (for example in this scenario) is not listed
```

### C001-REQ-717 — Dangling references
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF an artifact references an ID that is neither defined in the workspace nor tombstoned, THEN THE lint SHALL report error `TR-12` with the reference location.
- **Rationale:** IDEA-§12.2 TR-12
- **Stories:** C001-US-705
- **Priority:** Must
- **Acceptance:** C001-AC-717.1

#### C001-AC-717.1 — Dangling reference
```gherkin
Scenario: C001-TS-717 — reference to nowhere
  Given a story lists "C004-REQ-077" which is neither defined nor tombstoned
  When the user runs "$SDD lint"
  Then the report contains error "TR-12" naming "C004-REQ-077" and the story's file and line
  And a reference to a tombstoned ID raises no "TR-12"
```

### C001-REQ-718 — Duplicate or resurrected IDs
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF an ID is defined more than once in the workspace or a tombstoned ID is defined again, THEN THE lint SHALL report error `TR-13` listing each definition location.
- **Rationale:** IDEA-§12.2 TR-13
- **Stories:** C001-US-705
- **Priority:** Must
- **Acceptance:** C001-AC-718.1

#### C001-AC-718.1 — Duplicate definition
```gherkin
Scenario: C001-TS-718 — defined twice
  Given "C004-REQ-012" is defined as a heading in two different files
  When the user runs "$SDD lint"
  Then the report contains error "TR-13" listing both locations
```

### C001-REQ-719 — Placeholder text
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF an artifact contains `TBD`, `TODO`, `lorem` or `etc.` outside code blocks and quoted strings, THEN THE lint SHALL report error `LINT-TXT-001`.
- **Rationale:** IDEA-§13.8
- **Stories:** C001-US-705
- **Priority:** Must
- **Acceptance:** C001-AC-719.1

#### C001-AC-719.1 — Placeholders
```gherkin
Scenario Outline: C001-TS-719 — placeholder words
  Given an artifact line "<line>"
  When the user runs "$SDD lint"
  Then the report "<result>" error "LINT-TXT-001"
  Examples:
    | line                                   | result           |
    | Threshold: TBD                         | contains         |
    | Supports JSON, YAML, etc.              | contains         |
    | Run `grep TODO src/`                   | does not contain |
    | The message reads "TODO list empty"    | does not contain |
```

### C001-REQ-720 — Markers at gate time
- **Source:** CHG-001, archived 2026-11-16
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve` is requested for a phase that still contains, outside code spans, quoted strings and fenced code blocks, a `[NEEDS CLARIFICATION]` marker not listed in a `--waive` argument, THEN THE sdd CLI SHALL refuse the approval with error `ERR-CLI-011`.
- **Rationale:** IDEA-P-06
- **Stories:** C001-US-705
- **Priority:** Must
- **Acceptance:** C001-AC-720.1

#### C001-AC-720.1 — Approval refused with open markers
```gherkin
Scenario: C001-TS-720 — gate refusal
  Given "10-spec" of change "004" contains "[NEEDS CLARIFICATION: Q-spec-03]"
  When the user runs "$SDD gate approve 004 10-spec"
  Then the exit code is 2 and standard error contains "ERR-CLI-011" and "Q-spec-03"
  And running "$SDD gate approve 004 10-spec --waive Q-spec-03 --note \"decide in plan\"" succeeds
```

### C007-REQ-201 — Rubric item on the first milestone or checkpoint row
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask whether the first milestone, or in a lite plan the first checkpoint row, shows the thinnest end-to-end path of the change, stand-ins included, or states a demo exception.
- **Rationale:** ideation §8 (Rubric and lint); C007-DEC-001. Counterpart of C007-REQ-104. Today the only item on milestones asks whether they are coherent (E-12). A full plan without a milestone has no first one that shows the path or states an exception: the answer is no, a finding and not n/a, and the item says so. This is where such a plan is reported, since it raises no finding of C007-REQ-122. One milestone or row that takes the whole work although a thinner path exists is reported here too. That stand-ins are allowed is the part of "thinnest end-to-end path" (glossary delta) that the words alone do not say; what a demo exception is, the rubric says by its listed reasons (C007-REQ-204).
- **Stories:** C007-US-201
- **Priority:** Must
- **Acceptance:** C007-AC-201.1

#### C007-AC-201.1 — The plan rubric asks whether the first milestone or checkpoint row shows the thinnest end-to-end path or states a demo exception

```gherkin
Scenario: C007-TS-201 — item on the first milestone in the plan rubric
  Given the source plugin
  When the rubric test reads the items of the section "Rubric — plan"
  Then exactly one item holds all of "first milestone", "first checkpoint row", "thinnest end-to-end path" and "demo exception"
  And that item holds "stand-ins included", and "without a milestone" and "a finding"
```

```gherkin
@review
Scenario Outline: C007-TS-202 — result of the item on the first milestone
  Given the plan "Order report" in which <first>
  When the reviewer applies the item of C007-TS-201
  Then the result is <result>
  Examples:
    | first                                                                                                                                                                   | result                     |
    | C001-M-01 reads one stored order and prints it: the demo runs "orders report --order 17" and expects the line "17  Ana  42.50"                                            | pass                       |
    | C001-M-01 prints a report from a fixed list of two orders, a stand-in for the store: the demo runs "orders report" and expects 2 lines                                    | pass                       |
    | C001-M-01 covers set-up work only and states a demo exception with the reason "foundation", its Why and its smallest check                                                | pass                       |
    | the plan is Lite and its first row runs "orders report --order 17" and expects the line "17  Ana  42.50"                                                                  | pass                       |
    | C001-M-01 builds the tables of all order data and no command; its demo lists the tables with "sqlite3 orders.db .tables"                                                  | a finding naming C001-M-01 |
    | C001-M-01 covers all reports of the change, and the first report that runs needs one sixth of that work                                                                  | a finding naming C001-M-01 |
    | the plan is Lite and its first row covers the parser layer of every report, with a demo that shows the parse tree of a file                                               | a finding naming that row  |
    | the goal of C001-M-01 reads "thinnest end-to-end path", and its demo opens the design document of the report                                                             | a finding naming C001-M-01 |
    | the plan is Lite and its only row covers all reports of the change, and the first report that runs needs one sixth of that work                                         | a finding naming that row  |
    | the Milestones table of "10-strategy.md" holds no milestone and its section "4. Demos" no row, and the six tasks stand in "40-work-breakdown.md" and the hand-off only  | a finding naming 10-strategy.md, and not n/a |
```

### C007-REQ-202 — Rubric item on the later milestones and checkpoint rows
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask whether each milestone or checkpoint row after the first shows a result that a user can see, call or run and that no earlier one shows, or states a demo exception.
- **Rationale:** ideation §4.1 G-2 and §8 (Rubric and lint). Counterpart of C007-REQ-105, in its words. The item names the vertical slice as the form that the planner prefers (C007-REQ-106) and says what follows: work on one layer shows no such result and is a finding, while a release or close milestone shows a command output (Q-reasons-01) and passes without being a slice. What such a milestone is, and what a user can see, call or run per project type, the rubric states with C007-REQ-203. The item judges what the covered tasks deliver, C007-REQ-203 the demo as it is written. It judges the milestones and rows that a plan has and not their number: C007-DEC-001 sets no numeric limit (C007-NG-02), and one complete row is enough in a lite plan (Q-lite-01; C007-REQ-123). A single row that takes the whole work is reported by C007-REQ-201; a lite plan whose later work has no row is accepted, and P-01 sees its table at G3.
- **Stories:** C007-US-201
- **Priority:** Must
- **Acceptance:** C007-AC-202.1

#### C007-AC-202.1 — The plan rubric asks whether each later milestone or checkpoint row shows a result that a user can see, call or run and that no earlier one shows, or states a demo exception

```gherkin
Scenario: C007-TS-203 — item on the later milestones in the plan rubric
  Given the source plugin
  When the rubric test reads the items of the section "Rubric — plan"
  Then exactly one item holds all of "each milestone", "checkpoint row", "after the first", "see, call or run", "no earlier one shows", "vertical slice", "release or close" and "demo exception"
  And that item holds "work on one layer" and "a finding", and "release or close milestone" and "command output"
```

```gherkin
@review
Scenario Outline: C007-TS-204 — result of the item on the later milestones
  Given the plan "Order report" in which <later>
  When the reviewer applies the item of C007-TS-203
  Then the result is <result>
  Examples:
    | later                                                                                                                                                                | result                           |
    | C001-M-02 adds the filter by customer to store, calculation and command; its demo runs "orders report --customer Ana" and expects 2 lines                              | pass                             |
    | C001-M-02 replaces the date library and states a demo exception with the reason "no-visible-effect" and its Why                                                       | pass                             |
    | the plan is Lite and its second row adds the monthly total to the printed report                                                                                      | pass                             |
    | C001-M-03 is a release milestone: C001-T-005 and C001-T-006 publish version 0.3.0; its demo runs "npm view order-report version", expects "0.3.0" and has the Scenarios C001-DOD-002 | pass                             |
    | C001-M-03 is a close milestone: C001-T-005 and C001-T-006 collect the evidence of the change; its demo runs "npm run evidence", expects "8 of 8 DoD items proven, 3 of 3 NFRs within threshold" and has the Scenarios C001-DOD-003 and DOD-G-05 | pass                             |
    | the plan is Lite and its third row publishes version 0.3.0, with the demo of the release milestone                                                                    | pass                             |
    | C001-M-01 is the only milestone                                                                                                                                       | n/a: no milestone after the first |
    | the plan is Lite and has one row only, named after C001-T-002, and C001-T-003 to C001-T-006 have no row                                                               | n/a: no row after the first       |
    | C001-M-02 builds the store of three further reports and C001-M-03 all their commands; the demo of C001-M-02 repeats the report of C001-M-01                            | a finding naming C001-M-02       |
    | the plan is Lite and its third row covers work on the calculation layer only, with a demo that prints an internal object                                              | a finding naming that row        |
    | C001-M-03 is titled "Vertical slice: storage" and covers storage work only                                                                                            | a finding naming C001-M-03       |
    | C001-M-03 is titled "Release", covers the calculation layer of a further report only and publishes nothing; its demo prints an internal object                          | a finding naming C001-M-03       |
```

### C007-REQ-203 — Rubric item on the substance of a demo
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask, with the tangible check of each of the five project types of C007-REQ-111 and the meaning of "token demo" and of "release or close milestone" stated in words, whether each demo shows a result that no earlier demo of the plan shows, is no token demo and names in its `Scenarios` only defined IDs (a global DoD item: defined in the constitution), each of a scenario that it shows or of a DoD item that it proves, with a scenario of the change among them outside a release or close milestone.
- **Rationale:** ideation §8 (is each demo visibly different from the last) and §9, risk 1 (token demos satisfy the lint). Judged against the five tangible checks, which the rubric gives in one line per project type and without their cost. Counterpart of the part `Scenarios` of C007-REQ-102: C007-DEC-001 keeps the lint at presence (C007-REQ-122), so the critic asks whether the IDs are the right ones. TR-12 reports an undefined ID of the workspace model (E-107), and no lint rule looks a global DoD item up in the constitution (C007-IF-01 §2.5); without the question a release row would pass with any global item, while the option that P-01 chose in Q-reldemo-01 rests on a real link to the item that the output proves. By that answer a feature milestone whose `Scenarios` holds DoD IDs only is a finding, those of global DoD items included; DoD IDs beside its scenarios are none. A release or close milestone is asked for no scenario: a DoD ID alone is enough there, that of a global DoD item included (C007-REQ-102, with its assumption). A release or close demo that shows a version which its covered tasks changed is no token demo (glossary delta). **Why the rubric is self-contained** (CR-25, CR-30; also for C007-REQ-201, C007-REQ-202, C007-REQ-204 and C007-REQ-205): an adopter's critic is led to no other text on what its items mean. The archive merges the glossary into this repository only (E-197). The critic's agent file, which stays unchanged because ideation §5 does not name it, gives it the skills `critique-rubrics`, `ears-requirements` and `sdd-conventions` and no Skill tool (`plugins/architect/agents/sdd-critic.md:7-8`; critic report, CR-30), and no text of CHG-007 tells the critic to load the planning skill. An item whose terms the critic cannot read is not applied as asked, so each meaning belongs to its question. The rubric thus says again, in short, what the planning skill says to the planner (C007-REQ-109 to C007-REQ-113, C007-REQ-126, C007-REQ-127): a stated exception to "one fact in one artifact" (constitution, Language & conventions), in which both texts have the meaning of the glossary delta and the cited requirements. Size: C007-CON-03.
- **Stories:** C007-US-202
- **Priority:** Must
- **Acceptance:** C007-AC-203.1

#### C007-AC-203.1 — The plan rubric, which states its terms and the tangible checks in words, asks whether each demo shows a result that no earlier demo shows, is no token demo and names only defined IDs that it shows or proves, a scenario among them outside a release or close milestone

```gherkin
Scenario: C007-TS-205 — item on the substance of a demo in the plan rubric
  Given the source plugin
  When the rubric test reads the items of the section "Rubric — plan"
  Then exactly one item holds all of "each demo", "no earlier demo", "token demo", "outside a release or close milestone", "scenario of the change", "Scenarios", "defined", "constitution", "shows" and "proves"
  And one item, this or another, holds all of "token demo" and "the same without the covered tasks"
  And one item, this or another, holds all of "release or close milestone", "covered tasks", "publish, prove or archive the change" and "no behaviour that a scenario of the change describes"
  And one item, this or another, holds "tangible check" and each project type of this table, directly followed by its check, with nothing between them but blanks and at most one colon, dash or pipe:
    | UI             | a screen or a user step                                                     |
    | API or backend | a request and its shown response                                            |
    | CLI            | a command and its printed output                                            |
    | library        | a small example program and its output                                      |
    | agent prompts  | one scripted run on a fixture at the dev tier, with its recorded transcript |
  And the section holds neither "planning skill" nor "planning/SKILL.md"
```

```gherkin
@review
Scenario Outline: C007-TS-206 — result of the item on the substance of a demo
  Given the plan "Order report" in which <demo>
  When the reviewer applies the item of C007-TS-205
  Then the result is <result>
  Examples:
    | demo                                                                                                                                                                           | result                     |
    | the demos of C001-M-01, C001-M-02 and C001-M-03 expect one order line, the lines of one customer, and the monthly total                                                          | pass                       |
    | the tool is an API: C001-M-02 sends "GET /orders?customer=Ana" and expects the JSON body with 2 orders, which no earlier demo shows                                               | pass                       |
    | C001-M-03 runs the test report of the monthly total and expects 3 named passing cases that exist only once C001-T-005 and C001-T-006 are done                                     | pass                       |
    | C001-M-01 is the only milestone and its demo expects the printed line of order 17                                                                                               | pass                       |
    | C001-M-03 is a release milestone, whose tasks set and publish version 0.3.0; it runs "npm view order-report version", expects "0.3.0" and has the Scenarios C001-DOD-002           | pass                       |
    | C001-M-03 is a close milestone; it runs "npm run evidence", expects "8 of 8 DoD items proven", which its tasks collect, and has the Scenarios C001-DOD-003                         | pass                       |
    | C001-M-03 is a release milestone, whose tasks set and publish version 0.3.0; it runs "npm run verify-release", expects "0.3.0 published, all checks pass on it" and has the Scenarios C001-DOD-002 and DOD-G-02, the constitution's item on passing checks | pass                       |
    | C001-M-03 is a close milestone; it runs "npm run measure", expects "3 of 3 NFRs within threshold", which its tasks measure, and has the Scenarios DOD-G-05 only, the constitution's item on NFR results | pass                       |
    | C001-M-03 covers the archive task C001-T-006 only; its demo expects the folder ".sdd/_archive/001-order-report/" and the new entries in "_living/", and has the Scenarios DOD-G-06 only, the constitution's item on the archive | pass                       |
    | C001-M-03 is a release milestone, whose tasks set and publish version 0.3.0; it runs "npx order-report@0.3.0 report --order 17", expects the line "order-report 0.3.0" and the line of order 17, and has the Scenarios C001-TS-101 only | pass                       |
    | the same release milestone with the Scenarios C001-TS-101 and C001-DOD-002                                                                                                       | pass                       |
    | C001-M-02 is a feature milestone; it runs "orders report --customer Ana", expects 2 lines and has the Scenarios C001-TS-102 and C001-DOD-001                                     | pass                       |
    | C001-M-03 is a release milestone, whose tasks set and publish version 0.3.0; it runs "npm view order-report version", expects "0.3.0" and has the Scenarios C001-DOD-003           | a finding naming C001-M-03 |
    | C001-M-03 is a close milestone; it runs "npm run measure", expects "3 of 3 NFRs within threshold", which its tasks measure, and has the Scenarios DOD-G-99                          | a finding naming C001-M-03 |
    | C001-M-02 is a feature milestone; it runs "orders report --customer Ana", expects 2 lines and has the Scenarios C001-TS-103                                                        | a finding naming C001-M-02 |
    | C001-M-02 is a feature milestone; it runs "orders report --customer Ana", expects 2 lines and has the Scenarios C001-TS-102 and C001-DOD-002                                       | a finding naming C001-M-02 |
    | C001-M-02 is a feature milestone whose Scenarios hold C001-DOD-001 only                                                                                                          | a finding naming C001-M-02 |
    | C001-M-02 is a feature milestone whose Scenarios hold DOD-G-02 only, the constitution's item on passing checks                                                                   | a finding naming C001-M-02 |
    | the plan is Lite and its second row adds the filter by customer, with the Scenarios C001-DOD-001 only                                                                            | a finding naming that row  |
    | C001-M-03 is a release milestone, whose tasks write release notes only; it runs "orders --version" and expects "0.2.0", the version of before its tasks                            | a finding naming C001-M-03 |
    | C001-M-03 states the Steps and the Expected result of C001-M-02                                                                                                                  | a finding naming C001-M-03 |
    | C001-M-03 runs the command of C001-M-02 on the same data and describes the same lines in other words                                                                             | a finding naming C001-M-03 |
    | C001-M-02 runs "orders --version" and expects "0.2.0", which C001-T-003 and C001-T-004 do not change                                                                             | a finding naming C001-M-02 |
    | C001-M-02 runs "npm test" and expects "all tests pass", which is also what it gives without C001-T-003 and C001-T-004                                                            | a finding naming C001-M-02 |
    | the plan is Lite and its second row runs "orders --help" and expects the help text that the first row already shows                                                              | a finding naming that row  |
```

### C007-REQ-204 — Rubric item on demo exceptions
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask, with the meaning of the three listed reasons of C007-REQ-109, of which cost is none, and of "smallest check" stated in words, whether each demo exception is justified by the work of its milestone or checkpoint row and, with the reason `foundation`, states a smallest check that runs.
- **Rationale:** ideation §8 and §9, risk 2 (the exception list becomes the easy path); C007-DEC-003. A listed reason that fits the work passes: the demo stays a strong preference (C007-REQ-104). The lint checks neither the fit nor the smallest check (C007-REQ-110, C007-REQ-122). Without the meaning of a reason the critic cannot judge its fit, and without the words on cost a demo that needs a paid run could pass as `external-dependency`. The smallest check is described by its parts (C007-REQ-110). Why the rubric states them: C007-REQ-203.
- **Stories:** C007-US-202
- **Priority:** Must
- **Acceptance:** C007-AC-204.1

#### C007-AC-204.1 — The plan rubric asks whether each demo exception is justified by its work and, with the reason foundation, states a smallest check that runs

```gherkin
Scenario: C007-TS-207 — item on demo exceptions in the plan rubric
  Given the source plugin
  When the rubric test reads the items of the section "Rubric — plan"
  Then exactly one item holds all of "each demo exception", "justified", "foundation" and "smallest check"
  And one item, this or another, holds all of "foundation (set-up or spike)", "no-visible-effect (migration or refactor)", "external-dependency (something that the demo needs is unavailable)" and "cost is no reason"
  And one item, this or another, holds all of "smallest check that runs" and "After, Steps and Expected result"
```

```gherkin
@review
Scenario Outline: C007-TS-208 — result of the item on demo exceptions
  Given the plan "Order report" in which <exception>
  When the reviewer applies the item of C007-TS-207
  Then the result is <result>
  Examples:
    | exception                                                                                                                                                                                                     | result                                  |
    | C001-M-01 sets up the repository, reason "foundation", Why "no code of the report exists before the set-up"; its smallest check runs "node cli.mjs" and expects the usage line                                  | pass                                    |
    | C001-M-02 moves the order table to a new schema, reason "no-visible-effect", Why "the report prints the same lines before and after the move", and states no smallest check                                     | pass                                    |
    | C001-M-03 sends the report by mail, reason "external-dependency", Why "the mail account of the shop is not available before 2027-01-11"                                                                         | pass                                    |
    | the plan is Lite and its first row sets up the repository with the reason "foundation", its Why and a smallest check that runs "node cli.mjs" and expects the usage line                                        | pass                                    |
    | no milestone states a demo exception                                                                                                                                                                           | n/a: no demo exception                  |
    | C001-M-01 sets up the repository, reason "foundation", with its Why and without After, Steps and Expected result                                                                                               | a finding naming C001-M-01              |
    | C001-M-01 sets up the repository, reason "foundation", and its smallest check has the Steps "read the schema document"                                                                                         | a finding naming C001-M-01              |
    | C001-M-02 adds the command "orders report --customer", reason "foundation", with its Why and a smallest check                                                                                                  | a finding naming C001-M-02              |
    | C001-M-03 adds a printed total, reason "no-visible-effect", Why "the change is small"                                                                                                                          | a finding naming C001-M-03              |
    | C001-M-03 adds an agent prompt, reason "external-dependency", Why "the demo would cost one paid model run"                                                                                                     | a finding naming C001-M-03              |
```

### C007-REQ-205 — Rubric item on the demo run in the hand-off order
- **Source:** CHG-007, archived 2026-11-25
- **Pattern:** ubiquitous
- **Statement:** THE plan rubric SHALL ask, with the meaning of "covered tasks" (of a milestone and of a checkpoint row), "last covered task", "demo run" (with the form that it has in a task) and "archive demo" stated in words, whether the Ordered task list section of `handoff.md` gives the covered tasks in the order of the milestones or checkpoint rows (C007-REQ-108), each demo run is written into its last covered task in that list (C007-REQ-112, C007-REQ-113), and each archive demo belongs to a milestone or checkpoint row whose only covered task is the archive task (C007-REQ-127).
- **Rationale:** Q-demorun-01, Q-archive-01; ideation §9, last risk (the demo never reaches the implementer). The check of this link goes beyond the presence that C007-DEC-001 leaves to the lint (C007-CON-02), so the critic makes it, also after a revision that moved tasks (C007-REQ-114). The order belongs to the item because a demo in its last covered task still comes late when the list mixes milestones without need, and no planner run observes the order by checkpoint rows (C007-REQ-108); a list that mixes them because `depends_on` requires it passes, and so does any order within one milestone or row. A list that mixes them without need is a finding that names the milestone or row whose covered tasks stand too late in it. In a plan without a demo run the order delays none, so the item is n/a there. A demo run in the archive task is a finding where the milestone or row covers another task too, whatever the demo shows, and where the demo is no archive demo. An archive demo of a milestone or row that covers another task too is a finding wherever its demo run is written: before the archive it cannot give its `Expected result`, and in the archive task it could be skipped. The form of a demo run that the rubric states is the one by which it is recognised in a task (C007-IF-01 §5.3, rule 1); a lite plan states the covered tasks of a row nowhere (C007-REQ-108), so the critic needs their meaning to find them. Why the rubric states the meanings: C007-REQ-203.
- **Stories:** C007-US-105
- **Priority:** Must
- **Acceptance:** C007-AC-205.1

#### C007-AC-205.1 — The plan rubric asks whether the Ordered task list follows the milestones or checkpoint rows, each demo run is written into its last covered task in that list and each archive demo belongs to a milestone or row that covers the archive task only

```gherkin
Scenario: C007-TS-209 — item on the demo run in the plan rubric
  Given the source plugin
  When the rubric test reads the items of the section "Rubric — plan"
  Then exactly one item holds all of "demo run", "last covered task", "Ordered task list", "handoff.md", "order of the milestones or checkpoint rows", "depends_on", "archive demo", "archive task" and "only covered task"
  And one item, this or another, holds all of "covered tasks", "not dropped", "Tasks cell", "lite" and "whose results the Steps"
  And one item, this or another, holds all of "last covered task" and "archive task left out unless it is the only covered task"
  And one item, this or another, holds all of "demo run", "smallest check", "list item of Verification", "checkbox item of Done when" and "starts with Demo run"
  And one item, this or another, holds all of "archive demo", "Expected result shows the archive itself", "archive task" and "runs sdd archive"
```

```gherkin
@review
Scenario Outline: C007-TS-210 — result of the item on the demo run
  Given the plan "Order report" in which <run>
  When the reviewer applies the item of C007-TS-209
  Then the result is <result>
  Examples:
    | run                                                                                                                                                                                       | result                                     |
    | each After names the last covered task, whose Verification ends with the step "Demo run: …" and whose Done when holds the entry "Demo run gave its Expected result; …"                     | pass                                       |
    | the list gives C001-T-002 before C001-T-001, and the demo run of C001-M-01 is written into C001-T-001                                                                                      | pass                                       |
    | C001-T-002 depends on C001-T-003, so the list mixes the milestones (C001-T-001, C001-T-003, C001-T-002, C001-T-004 to C001-T-006), and the demo run of C001-M-01 is written into C001-T-002 | pass                                       |
    | C001-T-002 is dropped, and the demo run of C001-M-01 is written into C001-T-001                                                                                                            | pass                                       |
    | C001-M-01 has a smallest check, written into C001-T-002                                                                                                                                   | pass                                       |
    | C001-T-006 is the archive task, the demo of C001-M-03 expects the monthly total, and its demo run is written into C001-T-005                                                               | pass                                       |
    | C001-M-03 covers the archive task C001-T-006 only, its demo expects the folder ".sdd/_archive/001-order-report/", and the step and the entry in C001-T-006 have the form of C007-IF-01 §5.4 | pass |
    | the plan is Lite, the second and the third row both use the result of C001-T-006 last, and C001-T-006 holds one step that says "each row whose After names this task" and one entry         | pass                                       |
    | the plan is Lite, and each row is written into the last task of the list whose result its Steps use                                                                                        | pass                                       |
    | every milestone states a demo exception with the reason "no-visible-effect"                                                                                                               | n/a: no demo run                           |
    | the list gives C001-T-002 before C001-T-001, and the demo run of C001-M-01 is written into C001-T-002                                                                                      | a finding naming C001-M-01                 |
    | After of C001-M-02 names C001-T-004, and the Verification of C001-T-004 has no item that starts with "Demo run"                                                                            | a finding naming C001-M-02                 |
    | After of C001-M-02 names C001-T-004, and the Done when of C001-T-004 has no item that starts with "Demo run"                                                                               | a finding naming C001-M-02                 |
    | C001-T-002 is dropped, and the demo run of C001-M-01 is still written into C001-T-002                                                                                                      | a finding naming C001-M-01                 |
    | a revision adds C001-T-007 to C001-M-03 at the end of the list, and the demo run of C001-M-03 is still written into C001-T-006                                                             | a finding naming C001-M-03                 |
    | the hand-off Rules say "run each milestone's demo", and no task makes the demo run of C001-M-01                                                                                            | a finding naming C001-M-01                 |
    | the plan is Lite, and the second row names C001-T-003 in After although its Steps use the result of C001-T-004                                                                             | a finding naming that row                  |
    | C001-T-006 is the archive task, the demo of C001-M-03 expects the monthly total, and its demo run is written into C001-T-006                                                               | a finding naming C001-M-03                 |
    | C001-M-03 covers C001-T-005, which publishes version 0.3.0, and the archive task C001-T-006; its demo expects the folder ".sdd/_archive/001-order-report/", and its demo run is written into C001-T-006 in the form of C007-IF-01 §5.4 | a finding naming C001-M-03                 |
    | the same milestone and demo, with the demo run written into C001-T-005 | a finding naming C001-M-03                 |
    | the plan is Lite, the Steps of the third row use the results of C001-T-005 and of the archive task C001-T-006, its demo expects the folder ".sdd/_archive/001-order-report/", and its demo run is written into C001-T-006 in the form of C007-IF-01 §5.4 | a finding naming the third row             |
    | C001-M-03 covers the archive task C001-T-006 only, its demo expects the monthly total, and its demo run is written into C001-T-006 | a finding naming C001-M-03                 |
    | no task depends on C001-T-003 to C001-T-006, and the list gives C001-T-003 to C001-T-006 before C001-T-002, which holds the demo run of C001-M-01                              | a finding naming C001-M-01                 |
    | the plan is Lite, no task depends on C001-T-005, and the list gives C001-T-005, whose result only the third row uses, before C001-T-001 and C001-T-002, which the first row uses            | a finding naming the first row             |
```

## History

| ID | Event | Change | Date | Note |
|---|---|---|---|---|
