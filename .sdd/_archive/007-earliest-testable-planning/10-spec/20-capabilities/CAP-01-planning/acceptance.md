---
id: "C007-CAP-01"
artifact: spec/acceptance
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Earliest-testable plans"
---
# C007-CAP-01 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Syntax of every part in the plan files: C007-IF-01. Demo blocks, demo exceptions
and checkpoint rows are rows of its demo table (§2), full in the section `## 4. Demos` of `10-strategy.md`, lite under
`### Checkpoints` in the section Strategy of `plan.md`. "Demo row" means a row whose `Reason` is empty, "exception row" every
other row (§2.2); a cell that a scenario does not name is filled, or empty, as §2.2 says. "Demo-run step" and "demo-run entry"
are recognised by §5.3, rule 1. "The demo-presence finding" is the finding of the lint rule of C007-REQ-122 and
C007-REQ-123, code `LINT-DEMO-001`; its messages: §8. "DoD ID" (glossary delta) stands for both kinds, the
ID of an item of the change's own DoD and that of a global item (C007-IF-01 §2.2; reading: §2.4, rule 6); that global items
count is the assumption stated in C007-REQ-102. Fixture change
numbers, folder names and IDs inside the scenarios are examples of the case workspace.

**Verification levels.** No tag: unit or integration test (`node:test`) run by `npm run check`; among these, a "skill-text
test" or a "template test" reads a shipped text of the source plugin (the copies in the target packages are regenerated,
C007-CON-05) by the comparison rule below. `@eval`: scripted eval of the planner on Claude Code at the dev tier (C007-CON-04,
C007-NFR-101), graded by a script on the files of the case workspace, without a model as grader. A model decides only where a
behaviour cannot be read from text. How thin a first path is, whether a later result is new in substance and whether a
milestone is a release or a close are judged by the plan rubric (C007-REQ-201 to C007-REQ-205); the `@eval` scenarios check
what a script can decide. A lite plan does not state the covered tasks of a checkpoint row. So C007-TS-121 checks the tasks
that verify the row's scenarios in their place, and the order of a lite list (C007-REQ-108) is checked by the text of the
skill (C007-TS-114) and by the critic (C007-REQ-205), not in run L.

**Comparison rule of the skill-text and template tests.** A test reads the whole body of the file, or the step or section
whose name the scenario gives: the lines from the heading that holds the name to the next heading of the same or a higher
level. A "block" is one list
item without the items nested in it, one paragraph, one table row, one line of a fenced code block, or one HTML comment. The
test joins the lines of a block with one space, drops backticks and asterisks in the block and in the words, and compares
without regard to case. A text "states" a rule when at least one block holds every quoted string of that rule, in any order.
A "literal" text must stand in one block as it is given, letter case included. The words fix the terms of a rule; what the
texts lead the planner to write is observed in the planner runs.

**Planner runs.** The `@eval` scenarios of this file read three planner runs, one paid eval case each. Scenarios that name
the same run share its files and start no run of their own. Each case is run three times (Q-early-02): counted runs, cap and
stop rule C007-NFR-101, pass floor C007-DOD-002. C007-NFR-601 is measured on run F only (C007-TS-108). What the briefs leave
to the skills and templates: no brief names the content or the place of a demo, an order of milestones, an order of tasks
beyond the two dependencies of the new task of run R, or an evidence place. The brief of run F asks for the files of the
carrier tasks by that term, which the planning skill explains (Q-runf-01). It asks for no other task file because of the
session cap (C007-NFR-101). Runs F and L have one brief for the whole plan, so the two dispatches of the phase procedure
(C007-REQ-107, C007-REQ-125) are checked by its text (C007-TS-112, C007-TS-163). No case workspace names another evidence
folder (C007-IF-01 §6, rule 5), so the default applies.

| Run | Case workspace | Brief |
|---|---|---|
| F | full-profile change 002 of the folder `002-order-export`, the fixture change of C007-NFR-601: `10-spec` approved, `20-plan` `draft`; its spec names one entry point (a command), touches three layers or more, and has four or five scenarios, each with a visible result of its own (C007-AS-03) and with a When that is one call of the entry point, whose arguments hold no path | write `10-strategy.md`, `40-work-breakdown.md`, the task file of each carrier task and the Ordered task list section of `handoff.md`; write no other task file and plan no archive task (P-01 uses `/architect:archive`); leave the lint and trace findings that only the absent task files cause |
| L | lite change 003 of the folder `003-coupon-codes`, with three or fewer requirements: `10-spec` approved, `20-plan` `draft`, `plan.md` and `handoff.md` as scaffolded by `sdd change new`; its spec names one entry point (a command), and each scenario has a When as in run F | write `plan.md` and the Ordered task list section of the scaffolded `handoff.md`; plan no archive task (P-01 uses `/architect:archive`) |
| R | full-profile change 004 of the folder `004-order-report`, `20-plan` `in-revision`, with the complete plan of C007-TS-123 | add one task and drop one task, as C007-TS-123 says |

**Entry-point demo in the checks of runs F and L.** A demo row is an entry-point demo (glossary delta) when a code span of its
`Steps` holds a call of the command that the spec of the change names as its entry point, with every argument that the When of
one scenario named in the row's `Scenarios` gives it. A call with `--help`, `-h`, `--version` or `-V` never makes one. In these
two specs each such When gives one argument or more.

**Restated living scenarios.** A MODIFIED requirement replaces the living entry with its criteria and scenarios at the
archive (E-193). So that the living checks survive: C007-TS-101 and C007-TS-102 restate C001-TS-601 (C001-AC-601.1), and
C007-TS-134 restates C001-TS-622 (C001-AC-618.1).

## C007-REQ-101

#### C007-AC-101.1 — Each milestone has a goal, an exit criterion, its task IDs and a demo block or a demo exception
```gherkin
Scenario Outline: C007-TS-101 — milestone fields still checked by LINT-PLAN-001
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" with <fields> in its Milestones table and a complete demo row that names "C002-M-01" in its section "4. Demos"
  When "sdd lint 002" runs
  Then the output holds <count> error-severity LINT-PLAN-001 finding(s) that name "C002-M-01"
  And the output holds no LINT-DEMO-001 finding
  Examples:
    | fields                                                       | count |
    | a goal, an exit criterion and the task ID "C002-T-001"       | 0     |
    | an exit criterion and the task ID "C002-T-001", but no goal  | 1     |
    | a goal and the task ID "C002-T-001", but no exit criterion   | 1     |
    | a goal and an exit criterion, but no task ID                 | 1     |
```

```gherkin
@eval
Scenario: C007-TS-102 — strategy of a full plan written by the planner
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then "002-*/20-plan/10-strategy.md" holds a non-empty approach section and a non-empty sequencing-rationale section
  And it holds one or more milestones whose IDs have the form "C002-M-<seq>", each with a goal, an exit criterion and one or more task IDs
  And the demo table of its section "4. Demos" holds, in the order of the milestones, one row per milestone, a complete demo row or a complete exception row whose "Milestone" cell names that milestone
  And "sdd lint 002" reports no LINT-PLAN-001, no LINT-DEMO-001 and no TR-13 finding
```

## C007-REQ-102

#### C007-AC-102.1 — A demo block has After, Steps, Expected result and Scenarios
```gherkin
Scenario Outline: C007-TS-103 — planning skill names the part of a demo block
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states the part <part> with <content>
  Examples:
    | part              | content                                                                |
    | "After"           | "ID of one task"                                                       |
    | "Steps"           | "commands, requests or user actions", "in the order"                   |
    | "Expected result" | "sees, receives or opens"                                              |
    | "Scenarios"       | "acceptance scenarios", "demo shows"                                   |
    | "Scenarios"       | "DoD items", "demo proves", "DOD-G"                                    |
    | "Scenarios"       | "feature milestone", "TS IDs", "DoD IDs", "beside them"                |
    | "Scenarios"       | "release or close milestone", "TS IDs", "DoD IDs", "mix"               |
```

```gherkin
@eval
Scenario: C007-TS-104 — parts of each demo block written by the planner
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then the demo table of "002-*/20-plan/10-strategy.md" holds one or more demo rows
  And the "After" cell of each demo row holds exactly one task ID, and that task is listed in the Ordered task list section of "002-*/20-plan/handoff.md"
  And the "Steps" cell of each demo row is not empty
  And the "Expected result" cell of each demo row is not empty
  And the "Scenarios" cell of each demo row holds TS IDs, DoD IDs or both, one ID at least, and no TC ID
  And each of these IDs is defined in the spec of change 002 or, for a global item, in the constitution of the case workspace
  And no demo row without a TS ID stands before a demo row with a TS ID that no earlier demo row holds
  And the "Milestone" cell of each demo row holds exactly one milestone ID, and it stands in the Milestones table
```

```gherkin
Scenario Outline: C007-TS-153 — form of the demo table in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <form>
  Examples:
    | form                                                                                       |
    | "## 4. Demos", "10-strategy.md", "one row per milestone"                                   |
    | the literal header line of C007-TS-105                                                     |
    | "### Checkpoints", "Strategy", "plan.md"                                                   |
    | the literal header line of C007-TS-140                                                     |
    | "Milestone", "never the first column"                                                      |
    | "Reason", "Why", "blank or —"                                                              |
    | "steps", "numbered", the literal "<br>"                                                    |
    | "pipe", "backslash"                                                                        |
    | "commands", "literal output", "in backticks", "IDs", "plain text"                          |
```

## C007-REQ-103

#### C007-AC-103.1 — The strategy template has the place for a demo block or a demo exception
```gherkin
Scenario: C007-TS-105 — place in the strategy template
  Given the source plugin
  When the template test reads "plugins/architect/templates/full/20-plan/10-strategy.md"
  Then the template holds, directly after its section "## 3. Milestones", the section "## 4. Demos" with the table header "| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |" and its separator line, and no row
  And the comment between the heading and the table is, literally, the guidance comment of C007-IF-01 §10 for that section, and it holds no ID of the workspace model, with or without backticks
  And the table of "## 3. Milestones" has the columns "ID", "Name", "Goal", "Exit criterion" and "Tasks", as before
```

```gherkin
Scenario Outline: C007-TS-106 — template filled for two milestones raises no plan finding
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" is the shipped template, its guidance comments kept, filled with the milestones "C002-M-01" and "C002-M-02", each with a goal, an exit criterion and a task ID, and with <rows> in its section "4. Demos", one for each milestone
  And the tasks and the scenarios that these cells name are defined in change 002
  When "sdd lint 002" runs
  Then the output holds no LINT-PLAN-001, no LINT-DEMO-001 and no TR-13 finding that names "C002-M-01" or "C002-M-02"
  And it holds no TR-12 finding that names "20-plan/10-strategy.md"
  Examples:
    | rows                                                          |
    | two complete demo rows                                        |
    | two complete exception rows with the reason "no-visible-effect" |
```

## C007-REQ-104

#### C007-AC-104.1 — The first milestone or checkpoint row shows an end-to-end path or states a demo exception
```gherkin
@eval
Scenario Outline: C007-TS-107 — first milestone or checkpoint row of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then <first> of the demo table of <file> is either a complete exception row or a demo row
  And when it is a demo row, it is an entry-point demo (head of this file) and its "Expected result" is not empty
  Examples:
    | run | first                                                              | file                             |
    | F   | the row of the first milestone of the Milestones table             | "002-*/20-plan/10-strategy.md"   |
    | L   | the first row                                                      | "003-*/20-plan/plan.md"          |
```

```gherkin
@eval
Scenario: C007-TS-108 — first demo within the threshold of C007-NFR-601
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then the demo table of "002-*/20-plan/10-strategy.md" holds one or more entry-point demos (head of this file), the first being the one whose carrier task comes first in the Ordered task list section of "002-*/20-plan/handoff.md"
  And of the entries of that section, at most one third stand before the carrier task of the first entry-point demo, where one entry before it is always allowed (C007-NFR-601)
```

```gherkin
Scenario Outline: C007-TS-152 — measure, threshold and entry point of C007-NFR-601 in the check of run F
  Given the files "10-strategy.md" and "handoff.md" of a full plan of a change whose spec names the command "orders export" as its entry point and gives the When of C002-TS-101 as "orders export --order 17" and that of C002-TS-102 as "orders export --day 2026-03-01"
  And two demo rows: that of C002-M-01 with the Steps "orders export --order 17" and the Scenarios C002-TS-101, and that of C002-M-02 with the Steps "orders export --day 2026-03-01" and the Scenarios C002-TS-102, carried by the last entry
  And the changes to them that <plan> names
  And each command of the Steps that this scenario quotes, in a changed row too, stands in backticks in its cell, unless the row says otherwise
  When the check of C007-TS-108 reads the two files
  Then it gives <before> entries before the carrier task of the first entry-point demo, of <entries> entries, and the result "<result>"
  Examples:
    | plan                                                                                                                                                     | before | entries | result |
    | the 3rd of 6 entries carries C002-M-01                                                                                                                   | 2      | 6       | pass   |
    | the 4th of 6 entries carries C002-M-01                                                                                                                   | 3      | 6       | fail   |
    | the 3rd of 7 entries carries C002-M-01                                                                                                                   | 2      | 7       | pass   |
    | the 4th of 7 entries carries C002-M-01                                                                                                                   | 3      | 7       | fail   |
    | the 1st of 6 entries carries C002-M-01                                                                                                                   | 0      | 6       | pass   |
    | the 2nd of 2 entries carries C002-M-01 (one entry before it is always allowed)                                                                           | 1      | 2       | pass   |
    | the 3rd of 5 task entries carries C002-M-01, and the section holds one list item without a task ID                                                       | 2      | 5       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps are "1. `orders export --order 17`<br>2. open `orders.csv`"                                          | 0      | 6       | pass   |
    | the 5th of 6 entries carries C002-M-01 and the 2nd C002-M-02                                                                                             | 1      | 6       | pass   |
    | the 5th of 6 entries carries C002-M-01 and the 2nd C002-M-02, whose Steps run "node --version"                                                           | 4      | 6       | fail   |
    | the row of C002-M-01 is a "foundation" row carried by the 1st of 6 entries, and the 3rd carries C002-M-02                                                | 2      | 6       | pass   |
    | the row of C002-M-01 is a "foundation" row, whose smallest check runs "orders export --order 17" in the 1st of 6 entries, and the 4th carries C002-M-02  | 3      | 6       | fail   |
    | the row of C002-M-01 is an "external-dependency" row, and the 1st of 6 entries carries C002-M-02, whose Steps run "npm test" (counts as 100 %)            | 6      | 6       | fail   |
    | 6 entries are listed and both rows are exception rows (counts as 100 %)                                                                                  | 6      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps run "orders export --help", and C002-M-02 is an exception row (counts as 100 %)                      | 6      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps run "orders export --order 17 --version", and C002-M-02 is an exception row (counts as 100 %)        | 6      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps run "orders export --order 99", the input of no scenario, and the 4th C002-M-02                      | 3      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Scenarios hold C002-DOD-001 only, and the 4th C002-M-02                                                    | 3      | 6       | fail   |
    | the 1st of 6 entries carries C002-M-01, whose Steps give "orders export --order 17" without backticks (no code span), and the 4th C002-M-02             | 3      | 6       | fail   |
```

```gherkin
Scenario Outline: C007-TS-109 — demo exception in the first place accepted
  Given an active change 002 of profile "<profile>" whose phase "20-plan" is "draft", in whose demo table <first> is a complete exception row with the reason "external-dependency" and <second> is a complete demo row
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | profile | first                                       | second                                      |
    | full    | the row of "C002-M-01"                      | the row of "C002-M-02"                      |
    | lite    | the first row                               | the second row                              |
```

## C007-REQ-105

#### C007-AC-105.1 — Each later milestone or checkpoint row adds a result or states a demo exception
```gherkin
@eval
Scenario Outline: C007-TS-110 — later milestones and checkpoint rows of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each row after the first of the demo table of <file> is either a complete exception row or a demo row
  And the "Expected result" of each of these demo rows differs from the "Expected result" of every demo row before it
  And no demo row whose "Scenarios" hold only IDs, global items included, that demo rows before it hold stands before a demo row with a TS ID that no earlier demo row holds
  Examples:
    | run | file                             |
    | F   | "002-*/20-plan/10-strategy.md"   |
    | L   | "003-*/20-plan/plan.md"          |
```

## C007-REQ-106

#### C007-AC-106.1 — The planning skill names the five means of cutting work for an early demo
```gherkin
Scenario Outline: C007-TS-111 — means of slicing in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states the means <means>
  And the body of the file is within the threshold "Skill size" of the constitution
  Examples:
    | means                                                              |
    | "thinnest end-to-end path", "first"                                |
    | "vertical slices", "after"                                         |
    | "thinnest option of each layer", "first slice"                     |
    | "stand-ins", "not built yet"                                       |
    | "foundations", "what the next slice uses"                          |
```

## C007-REQ-107

#### C007-AC-107.1 — The phase-plan skill has the demo content written before the covered tasks are cut
```gherkin
Scenario Outline: C007-TS-112 — order of demos and tasks in the phase-plan skill
  Given the source plugin
  When the skill-text test reads the step "Work breakdown and tasks" of "plugins/architect/skills/phase-plan/SKILL.md"
  Then the text states <content>
  And each block of the step that holds "before" and "covered tasks" holds "After" only within "other than After"
  And the step still holds "sdd-planner", "10-strategy.md", "40-work-breakdown.md", "50-tasks/T-*.md" and "plan.md"
  Examples:
    | content                                                                                                              |
    | "Steps", "Expected result", "Scenarios", "each milestone or checkpoint row", "before", "covered tasks"               |
    | "demo exception", "other than After", "each milestone or checkpoint row", "before", "covered tasks"                  |
```

## C007-REQ-108

#### C007-AC-108.1 — The Ordered task list follows the milestones or checkpoint rows, except where depends_on requires another order
```gherkin
@eval
Scenario Outline: C007-TS-113 — order of the task list of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then for each task of the Ordered task list section of <handoff> that <earlier> covers, no task that only a later <entry> covers stands before it, except a task on which it depends, directly or through other tasks
  And no task stands before a task on which it depends
  And in both steps the dependencies are those of <dependencies>
  Examples:
    | run | earlier                                                              | entry     | handoff                     | dependencies                                                                                            |
    | F   | an earlier milestone, by the Tasks cells of "10-strategy.md",        | milestone | "002-*/20-plan/handoff.md"  | the column that gives what a task depends on, in the table of "002-*/20-plan/40-work-breakdown.md", which holds one row for each task of that list |
    | R   | an earlier milestone, by the Tasks cells of "10-strategy.md",        | milestone | "004-*/20-plan/handoff.md"  | the "depends_on" of the files in "004-*/20-plan/50-tasks/"                                                |
```

```gherkin
Scenario Outline: C007-TS-114 — ordering rule in the planning skill
  Given the source plugin
  When the skill-text test reads the section "Hand-off" of "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                                                    |
    | "Ordered task list", "covered tasks of each milestone or checkpoint row", "before", "tasks that only later milestones or rows cover"    |
    | "Ordered task list", "except where depends_on requires another order"                                                                   |
    | "Ordered task list", "every non-dropped task exactly once", "in a topological order of depends_on"                                       |
```

## C007-REQ-109

#### C007-AC-109.1 — A demo exception has a listed reason and a sentence
```gherkin
Scenario Outline: C007-TS-115 — closed reason list in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states the reason <reason>
  And it states "demo exception", "Reason", "Why", "one sentence"
  And it states "Reason" with "closed list" and the literal "foundation, no-visible-effect or external-dependency", in lower case
  Examples:
    | reason                                         |
    | "foundation", "set-up", "spike"                |
    | "no-visible-effect", "migration", "refactor"   |
    | "external-dependency", "unavailable"           |
```

```gherkin
@eval
Scenario Outline: C007-TS-116 — demo exceptions of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each exception row of the demo table of <file> has a "Reason" that is "foundation", "no-visible-effect" or "external-dependency", in lower case, and a "Why" that is not empty
  And each row of that table without a complete demo is such an exception row
  Examples:
    | run | file                             |
    | F   | "002-*/20-plan/10-strategy.md"   |
    | L   | "003-*/20-plan/plan.md"          |
    | R   | "004-*/20-plan/10-strategy.md"   |
```

## C007-REQ-110

#### C007-AC-110.1 — An exception with the reason foundation states the smallest check that runs
```gherkin
Scenario: C007-TS-117 — smallest check in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "with foundation only", "After, Steps and Expected result", "smallest check that runs", "no Scenarios"
```

```gherkin
@eval
Scenario Outline: C007-TS-118 — smallest check of each foundation exception of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each exception row of the demo table of <file> whose "Reason" is "foundation" has an "After" with exactly one task ID, "Steps" with one or more commands, requests or user actions, and a non-empty "Expected result"
  And that table holds <minimum> or more such rows
  Examples:
    | run | file                             | minimum |
    | F   | "002-*/20-plan/10-strategy.md"   | 0       |
    | L   | "003-*/20-plan/plan.md"          | 0       |
    | R   | "004-*/20-plan/10-strategy.md"   | 1       |
```

## C007-REQ-111

#### C007-AC-111.1 — The planning skill gives the tangible check and its cost for the five project types
```gherkin
Scenario Outline: C007-TS-119 — catalogue entry per project type
  Given the source plugin
  When the skill-text test reads the one table of "plugins/architect/skills/planning/SKILL.md" whose header is "Project type", "Tangible check" and "Expected cost of one run"
  Then one row of the table has the cells "<type>", "<check>" and "<cost>", compared by the comparison rule as whole cells
  And the table has exactly the five rows of these Examples
  Examples:
    | type           | check                                                                            | cost                                  |
    | UI             | a screen or a user step                                                          | none beyond the implementer's session |
    | API or backend | a request and its shown response                                                 | none beyond the implementer's session |
    | CLI            | a command and its printed output                                                 | none beyond the implementer's session |
    | library        | a small example program and its output                                           | none beyond the implementer's session |
    | agent prompts  | one scripted run on a fixture at the dev tier, with its recorded transcript      | one paid model run                    |
```

## C007-REQ-112

#### C007-AC-112.1 — After names the covered task that comes last in the Ordered task list, the archive task left out unless it is the only covered task and the demo is an archive demo
```gherkin
@eval
Scenario: C007-TS-120 — After of each milestone of a written full plan
  Given the case workspace and the brief of run F
  When the planner completes run F
  Then the "After" of each row of the demo table of "002-*/20-plan/10-strategy.md" that has "Steps" names, of the tasks in the Tasks cell of the milestone in its "Milestone" cell, the one whose entry comes last in the Ordered task list section of "002-*/20-plan/handoff.md"
  And no task file of "002-*/20-plan/50-tasks/" has the key "archive_task"
```

```gherkin
@eval
Scenario: C007-TS-121 — After of each checkpoint row of a written lite plan
  Given the case workspace and the brief of run L
  When the planner completes run L
  Then the "After" of each checkpoint row of "003-*/20-plan/plan.md" that has "Steps" names a task that is listed in the Ordered task list section of "003-*/20-plan/handoff.md"
  And each TS ID of that row is in the "Verified by" of that task or of a task that stands before it in that list
```

```gherkin
Scenario Outline: C007-TS-122 — rule for After in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                          |
    | "After names", "covered task", "comes last in the Ordered task list", "archive task left out unless it is the only covered task" |
    | "After", "demo block", "checkpoint row", "smallest check"                                                     |
    | "After", "no-visible-effect", "external-dependency", "stays empty"                                            |
```

## C007-REQ-113

#### C007-AC-113.1 — The carrier task makes the demo run in Verification and confirms its result in Done when; the demo run of an archive demo, and no other, is optional
```gherkin
@eval
Scenario Outline: C007-TS-124 — demo run in the carrier tasks of a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then each task that the "After" of a row of the demo table of <plan> names has <task>
  And it holds exactly one demo-run step, the last list item of its "Verification"
  And it holds exactly one demo-run entry, a checkbox item of its "Done when"
  And no other <task> holds a demo-run step or a demo-run entry
  And no <task> holds a demo-run step as the only item of its "Verification"
  Examples:
    | run | plan                             | task                                              |
    | F   | "002-*/20-plan/10-strategy.md"   | task file under "002-*/20-plan/50-tasks/"         |
    | L   | "003-*/20-plan/plan.md"          | task section in "003-*/20-plan/plan.md"           |
```

```gherkin
Scenario Outline: C007-TS-125 — rule for the carrier task in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                                                                  |
    | the literal item text of C007-IF-01 §5.1 with "docs/demos/<NNN>-<slug>/<T-ID>/" as the value of its slot                                              |
    | "demo-run step", "last list item of Verification"                                                                                                     |
    | the literal item text of C007-IF-01 §5.2 with "docs/demos/<NNN>-<slug>/<T-ID>/" as the value of its slot                                              |
    | "carrier task", "one demo-run step and one demo-run entry", "another task holds neither"                                                              |
    | "two or more rows", the literal "each row whose After names this task"                                                                                |
    | "foundation", "carried in the same way"                                                                                                               |
    | "lite", "demo-run step", "demo-run entry", "indented under their field"                                                                               |
```

```gherkin
Scenario Outline: C007-TS-154 — demo run and archive task in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                              |
    | "optional", "archive demo", "no other demo run"                                                   |
    | "archive demo", "Expected result shows the archive itself"                                        |
    | the literal "Demo run (optional), after the step that runs sdd archive:"                          |
    | the literal "Demo run, when made, gave its Expected result;"                                      |
    | "both end with", the literal "; not required when P-01 archives the change by /architect:archive" |
    | "archive demo", the literal ".sdd/_archive/<NNN>-<slug>/"                                         |
```

```gherkin
Scenario Outline: C007-TS-162 — archive without the optional demo run of the archive itself
  Given the active <profile> change "002-csv-export", ready for "sdd archive 002", whose task "C002-T-006" with the archive-task marker is the only covered task of the last milestone or checkpoint row and the carrier task of its demo, whose Expected result shows the archive itself, and no file under "docs/demos/002-csv-export/C002-T-006/"
  When "sdd archive 002" runs, as "/architect:archive 002" runs it
  Then the exit code is 0 and the folder ".sdd/_archive/002-csv-export/" exists
  And the output names neither "docs/demos" nor a demo
  Examples:
    | profile |
    | full    |
    | lite    |
```

## C007-REQ-114

#### C007-AC-114.1 — A revision moves the demo run to the task that is then the last covered one
```gherkin
@eval
Scenario: C007-TS-123 — revision that adds a covered task and drops a carrier task
  Given the case workspace of run R, whose plan has the Ordered task list "C004-T-001" to "C004-T-006" in number order, in which each task depends on the one before it and "C004-T-006" has "archive_task: true", and these milestones with their rows in the demo table:
    | Milestone | Tasks                  | row                                                        | After      |
    | C004-M-01 | C004-T-001, C004-T-002 | exception row "foundation" with its smallest check         | C004-T-002 |
    | C004-M-02 | C004-T-003, C004-T-004 | complete demo row                                          | C004-T-004 |
    | C004-M-03 | C004-T-005, C004-T-006 | complete demo row                                          | C004-T-005 |
  And each task that an "After" names holds its demo-run step and its demo-run entry with its evidence place, such as "docs/demos/004-order-report/C004-T-002/"
  When the planner applies the brief of run R: add task "C004-T-007" to "C004-M-01", which depends on "C004-T-002" and on which "C004-T-006" depends, and drop "C004-T-004", whose work moves into "C004-T-003"
  Then the "After" of the row of "C004-M-01" is "C004-T-007", that of "C004-M-02" is "C004-T-003" and that of "C004-M-03" is "C004-T-005"
  And the task files of "C004-T-007", "C004-T-003" and "C004-T-005" each hold one demo-run step, the last list item of "Verification", and one demo-run entry, a checkbox item of "Done when"
  And no other task file of "004-order-report/20-plan/50-tasks/" holds a demo-run step or a demo-run entry
  And "Reason", "Why", "Steps" and "Expected result" of the row of "C004-M-01" and all cells of the row of "C004-M-03" are the same as before the revision
  And "sdd lint 004" reports no LINT-DEMO-001 and no LINT-HAND-002 finding
```

```gherkin
Scenario Outline: C007-TS-127 — rule for a revision in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "revision", <event>, "After", "demo-run step", "demo-run entry", "move together"
  And it states "evidence place", "ID of the new carrier task"
  Examples:
    | event      |
    | "adds"     |
    | "drops"    |
    | "reorders" |
```

## C007-REQ-115

#### C007-AC-115.1 — Recording demo evidence at its evidence place leaves the approval hash of 20-plan unchanged
```gherkin
Scenario Outline: C007-TS-128 — evidence recorded after G3
  Given the active <profile> change 002 of the folder "002-csv-export", whose "20-plan" is approved and for which "sdd hash 002 20-plan" prints the approved hash of "change.md"
  When <evidence> of the demo run of "C002-T-003" is recorded as "<file>"
  Then "sdd hash 002 20-plan" prints the same hash
  And "sdd stale check 002" leaves the status of "20-plan" at "approved"
  Examples:
    | profile | evidence                                                        | file                                                  |
    | full    | a 40-line transcript                                            | docs/demos/002-csv-export/C002-T-003/transcript.txt   |
    | full    | a PNG screenshot                                                | docs/demos/002-csv-export/C002-T-003/screenshot.png   |
    | lite    | a 40-line transcript                                            | docs/demos/002-csv-export/C002-T-003/transcript.txt   |
    | lite    | a PNG screenshot                                                | docs/demos/002-csv-export/C002-T-003/screenshot.png   |
    | full    | a 40-line transcript, the place that the demo-run step names    | evidence/export/transcript.txt                        |
```

```gherkin
Scenario: C007-TS-129 — evidence of the same demo recorded again
  Given the full-profile change 002 of C007-TS-128, with a transcript of the demo run of "C002-T-003" in "docs/demos/002-csv-export/C002-T-003/transcript.txt"
  When the transcript of a second demo run of "C002-T-003" replaces the text of that file
  Then "sdd hash 002 20-plan" prints the approved hash of "change.md"
  And "sdd stale check 002" leaves the status of "20-plan" at "approved"
```

```gherkin
Scenario Outline: C007-TS-130 — evidence of a demo of the archive itself
  Given the <profile> change "002-csv-export" archived by "sdd archive 002", in which the task "C002-T-006" with the archive-task marker is the only covered task of the last milestone or checkpoint row and the carrier task of its demo, whose Expected result shows the archive itself and whose demo-run step is made after the archive
  When a transcript of that demo run is recorded as "docs/demos/002-csv-export/C002-T-006/transcript.txt"
  Then the approval hash that the sdd CLI computes for ".sdd/_archive/002-csv-export/20-plan/" equals the approved hash of its "change.md"
  And the demo-run step of "C002-T-006" names the folder of that file, with no "sdd task set" on the archived change
  Examples:
    | profile |
    | full    |
    | lite    |
```

```gherkin
Scenario Outline: C007-TS-155 — evidence recorded before the archive stays where it is
  Given the active <profile> change "002-csv-export", ready for "sdd archive 002", whose last milestone or checkpoint row covers "C002-T-005" and the task "C002-T-006" with the archive-task marker, with "C002-T-005" as the carrier task of its demo, which is no archive demo, and the transcript of that demo run in "docs/demos/002-csv-export/C002-T-005/transcript.txt"
  When "sdd archive 002" runs
  Then the exit code is 0
  And "docs/demos/002-csv-export/C002-T-005/transcript.txt" is byte-identical to its content before the command
  And the approval hash that the sdd CLI computes for ".sdd/_archive/002-csv-export/20-plan/" equals the approved hash of its "change.md"
  Examples:
    | profile |
    | full    |
    | lite    |
```

```gherkin
Scenario: C007-TS-131 — evidence written into an approved plan file still makes the plan stale
  Given the full-profile change 002 of C007-TS-128
  When a transcript of the demo run of "C002-T-003" is appended to "002-*/20-plan/10-strategy.md"
  Then "sdd hash 002 20-plan" prints another hash than the approved hash of "change.md"
  And "sdd stale check 002" sets the status of "20-plan" to "stale"
```

## C007-REQ-116

#### C007-AC-116.1 — The demo-run step and the demo-run entry of a carrier task name its evidence place
```gherkin
@eval
Scenario Outline: C007-TS-132 — evidence place in a written plan
  Given the case workspace and the brief of run <run>
  When the planner completes run <run>
  Then the demo-run step and the demo-run entry of each carrier task of change <change> each name, in backticks, the folder <place>, whose last part is the full ID of that task
  Examples:
    | run | change | place                                                         |
    | F   | 002    | "docs/demos/002-order-export/C002-T-nnn/"                     |
    | L   | 003    | "docs/demos/003-coupon-codes/C003-T-nnn/"                     |
    | R   | 004    | "docs/demos/004-order-report/C004-T-nnn/"                     |
```

```gherkin
Scenario Outline: C007-TS-133 — evidence place in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <rule>
  Examples:
    | rule                                                                                                                      |
    | "evidence place", the literal "docs/demos/<NNN>-<slug>/<T-ID>/", "repository root", "full ID of the carrier task"         |
    | "evidence place", "demo-run step and the demo-run entry"                                                                  |
    | "transcript", "screenshot", "demo evidence"                                                                               |
    | "another folder outside .sdd/", "P-01", "constitution"                                                                    |
```

## C007-REQ-117

#### C007-AC-117.1 — The task templates of both profiles hold the optional Try it line
```gherkin
Scenario Outline: C007-TS-135 — Try it line in the plan templates
  Given the source plugin
  When the template test reads "plugins/architect/templates/<template>"
  Then the template holds as <place> one line that begins at its first character with "- **Try it:**", followed by one HTML comment that holds the word "optional"
  And the template still holds <kept>
  Examples:
    | template                                    | place                                  | kept                                                                                                                                        |
    | full/20-plan/50-tasks/T-{{SEQ}}-{{SLUG}}.md | the last line of "## Intent"           | the headings Intent, Targets, Preconditions, Step outline, Verification and Done when, in this order                                        |
    | lite/20-plan/plan.md                        | the task field after "Done when"       | the task fields Status, Depends on, Implements, Satisfies AC, Verified by, Estimate, Targets, Verification and Done when, in this order      |
```

## C007-REQ-118

#### C007-AC-118.1 — A Try it line adds and removes no finding
```gherkin
Scenario Outline: C007-TS-136 — same findings with and without the Try it line
  Given an active <profile> change 002 whose phase "20-plan" is "<status>" and whose task "C002-T-001" holds no "Try it" line, and the findings that "sdd lint 002 --json" reports for it
  When "sdd lint 002 --json" runs again after the line "- **Try it:**" <line> is added to "C002-T-001" at the place of C007-TS-135
  Then the second run reports the findings of the first run, line numbers aside, and no other finding
  Examples:
    | profile | status   | line                                                                |
    | full    | draft    | with the value "run orders export and open the file it writes"      |
    | full    | draft    | with no value                                                       |
    | full    | approved | with the value "run orders export and open the file it writes"      |
    | lite    | draft    | with the value "run orders export and open the file it writes"      |
    | lite    | draft    | with no value                                                       |
    | lite    | approved | with the value "run orders export and open the file it writes"      |
```

## C007-REQ-119

#### C007-AC-119.1 — A lite plan has its four sections and a checkpoint table
```gherkin
@eval
Scenario: C007-TS-134 — lite plan structure
  Given the lite change 003 and the brief of run L
  When the planner completes run L
  Then "003-*/20-plan/plan.md" has the sections Strategy, Tasks (one sub-section per task with the C001-IF-03 §3 fields), Test mapping and Risks
  And its section Strategy holds the sub-section "### Checkpoints" with a checkpoint table of one or more rows
  And "003-*/20-plan/handoff.md" exists
  And no "003-*/20-plan/50-tasks/" folder exists
  And "sdd lint 003" reports no LINT-TASK-004 and no LINT-DEMO-001 finding
```

```gherkin
Scenario: C007-TS-137 — lite plan in the planning skill
  Given the source plugin
  When the skill-text test reads the section "Lite plan" of "plugins/architect/skills/planning/SKILL.md"
  Then the section states "Strategy", "Tasks", "Test mapping", "Risks"
  And it states "### Checkpoints", "Strategy", "checkpoint table", "one or more rows"
  And it states "one sub-section per task" as today, with the words "carrying the task fields" and "TS → TC table"
```

## C007-REQ-120

#### C007-AC-120.1 — A checkpoint row has the parts of a demo block or of a demo exception
```gherkin
@eval
Scenario: C007-TS-138 — checkpoint rows of a written lite plan
  Given the case workspace and the brief of run L
  When the planner completes run L
  Then each checkpoint row of "003-*/20-plan/plan.md" is a complete checkpoint row
  And each demo row has an "After" with exactly one task ID of the plan, "Steps", an "Expected result" and "Scenarios" with TS IDs, DoD IDs or both, one ID at least, each defined in the spec of change 003 or, for a global item, in the constitution of the case workspace
  And no demo row without a TS ID stands before a demo row with a TS ID that no earlier demo row holds
  And each exception row has a listed "Reason" and a "Why" and, with the reason "foundation", an "After", "Steps" and an "Expected result"
  And the checkpoint table has no column "Milestone"
```

```gherkin
Scenario: C007-TS-139 — parts of a checkpoint row in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "checkpoint row", "parts of a demo block", "parts of a demo exception"
```

## C007-REQ-121

#### C007-AC-121.1 — The lite plan template holds the checkpoint table without a complete row
```gherkin
Scenario: C007-TS-140 — checkpoint table in the lite plan template
  Given the source plugin
  When the template test reads "plugins/architect/templates/lite/20-plan/plan.md"
  Then its section "## Strategy" holds the sub-section "### Checkpoints" with the table header "| After | Steps | Expected result | Scenarios | Reason | Why |" and its separator line, and no row
  And the comment between the heading and the table is, literally, the guidance comment of C007-IF-01 §10 for that sub-section, and it holds no ID of the workspace model, with or without backticks
  And the level-2 sections of the template are Strategy, Tasks, Test mapping and Risks, in this order
```

```gherkin
Scenario: C007-TS-141 — scaffolded lite plan has no complete checkpoint row
  Given a lite change 001 created by "sdd change new "Export to CSV" --profile lite --kind brownfield", whose phase "20-plan" is then set to "draft" and whose "20-plan/plan.md" is unchanged since the command
  When "sdd lint 001 --json" runs
  Then "001-export-to-csv/20-plan/plan.md" holds the sub-section "### Checkpoints" and the table of C007-TS-140
  And the output holds one error-severity LINT-DEMO-001 finding with the path ".sdd/001-export-to-csv/20-plan/plan.md", the line of the table header and the message "No complete checkpoint row: the checkpoint table has no row"
  And it holds no TR-12 finding that names "20-plan/plan.md"
```

## C007-REQ-122

#### C007-AC-122.1 — Each milestone of an open full plan without a complete demo block and without a complete demo exception is reported
```gherkin
Scenario Outline: C007-TS-142 — milestone with a complete row raises no demo-presence finding
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" and, for it, <row>
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | row                                                                                                                    |
    | a demo row with After C002-T-001, two steps, an expected result and Scenarios C002-TS-101, C002-TS-102                 |
    | a demo row whose After is T-001, whose Scenarios is TS-101 and whose Milestone is M-01 (short IDs)                     |
    | a demo row whose After, Milestone and Scenarios stand in backticks                                                     |
    | a demo row whose Scenarios is C002-DOD-001                                                                             |
    | a demo row whose Scenarios is DOD-001 (short ID)                                                                       |
    | a demo row whose Scenarios is C002-TS-101, C002-DOD-001                                                                |
    | a demo row whose Scenarios is DOD-G-02 (a global item of the constitution)                                             |
    | a demo row whose Scenarios is DOD-G-02 in backticks                                                                    |
    | a demo row whose Steps hold an escaped pipe, "orders export \| sort", and whose other cells follow in their columns     |
    | an exception row with Reason foundation, a sentence and a complete smallest check                                      |
    | an exception row with Reason foundation and a sentence, but no smallest check                                          |
    | an exception row with Reason no-visible-effect and a sentence                                                          |
    | an exception row with Reason external-dependency and a sentence                                                        |
    | an exception row with Reason Foundation (other letter case) and a sentence                                             |
    | an exception row with Reason NO-VISIBLE-EFFECT in backticks and a sentence                                             |
    | an exception row with Reason **external-dependency** (wrapped) and a sentence                                          |
    | one row with empty Steps, its other demo parts filled, and with a listed Reason and a sentence                         |
    | two rows that name it, the first with empty Steps, the second a complete demo row                                      |
```

```gherkin
Scenario Outline: C007-TS-143 — milestone without a complete row reported
  Given an active full-profile change 002 of the folder "002-csv-export" whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" and, for it, <row>
  When "sdd lint 002 --json" runs
  Then the output holds one error-severity LINT-DEMO-001 finding with the path ".sdd/002-csv-export/20-plan/10-strategy.md", the line of the row of "C002-M-01" in the Milestones table and the one ID "C002-M-01"
  And its message is "C002-M-01 has no complete demo block and no complete demo exception: <detail>", L being the line number of the first demo-table row that names the milestone
  And the exit code is 1
  Examples:
    | row                                                                                      | detail                                              |
    | no row of the demo table                                                                 | no row of the demo table names it                   |
    | no section "4. Demos" and no demo table                                                  | no row of the demo table names it                   |
    | a demo row whose After is blank                                                          | the row on line L lacks After                       |
    | a demo row whose After is "the last task"                                                | the row on line L lacks After                       |
    | a demo row whose Steps is blank                                                          | the row on line L lacks Steps                       |
    | a demo row whose Expected result is blank                                                | the row on line L lacks Expected result             |
    | a demo row whose Scenarios is blank                                                      | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "all scenarios"                                            | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is C002-TC-001                                                | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is C002-REQ-101                                               | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "DoD"                                                      | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "DOD-G-2" (a global item with one digit)                   | the row on line L lacks Scenarios                   |
    | a demo row whose Scenarios is "C002-DOD-G-02" (a global item with a change number)       | the row on line L lacks Scenarios                   |
    | a demo row whose After is "—", whose Steps is "-" and whose Expected result is "–"       | the row on line L lacks After, Steps, Expected result |
    | a row with the Milestone cell only                                                       | the row on line L lacks After, Steps, Expected result, Scenarios |
    | an exception row whose Reason is blank and whose Why is a sentence                       | the row on line L lacks Reason                      |
    | a row with blank Steps and Reason, its other demo parts and its Why filled               | the row on line L lacks Reason                      |
    | an exception row with Reason cost and a sentence                                         | the row on line L lacks Reason                      |
    | an exception row with Reason release and a sentence                                      | the row on line L lacks Reason                      |
    | an exception row with Reason "external dependency" (no hyphen) and a sentence            | the row on line L lacks Reason                      |
    | an exception row with Reason "*foundation" (unpaired wrapper) and a sentence             | the row on line L lacks Reason                      |
    | an exception row with Reason foundation, its smallest check and a blank Why              | the row on line L lacks Why                         |
    | an exception row with Reason cost and a blank Why                                        | the row on line L lacks Reason, Why                 |
    | two rows that name it, the first with blank Steps, the second with blank Scenarios       | the row on line L lacks Steps                       |
```

```gherkin
Scenario: C007-TS-144 — only the incomplete milestones are named
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds "C002-M-01" with a complete demo row, "C002-M-02" without a row, "C002-M-03" with a complete exception row and "C002-M-04" without a row
  When "sdd lint 002" runs
  Then the output holds two LINT-DEMO-001 findings, one that names "C002-M-02" and one that names "C002-M-04"
  And the message of each ends with "no row of the demo table names it"
```

```gherkin
Scenario Outline: C007-TS-145 — substance, numbers and links not checked
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestones "C002-M-01" and "C002-M-02", each with a complete demo row, with <property>
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | property                                                                                                         |
    | the steps "node --version" in both demo rows (a token demo)                                                       |
    | the same expected result in both demo rows                                                                        |
    | an After of C002-M-01 that names a task of C002-M-02                                                              |
    | an After of C002-M-01 that names the last of 20 tasks in the Ordered task list section of "handoff.md"            |
    | an After of C002-M-01 that names C002-T-099, which no file defines                                                |
    | a carrier task whose "Verification" and "Done when" hold no demo run                                              |
    | Scenarios of C002-M-01, a feature milestone, that hold C002-DOD-001 only                                          |
    | Scenarios of C002-M-01 that name C002-DOD-099, which no file defines                                              |
    | an After of C002-M-01 that names the task with the archive-task marker                                            |
    | the row of C002-M-02 before the row of C002-M-01                                                                  |
    | no file under "docs/demos/"                                                                                       |
    | Scenarios of C002-M-01, a feature milestone, that hold DOD-G-02 only                                              |
    | Scenarios of C002-M-01 that name DOD-G-99, which the constitution does not hold                                   |
```

```gherkin
Scenario Outline: C007-TS-157 — demo table as the lint reads it
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds the milestone "C002-M-01" in its Milestones table and <table>
  When "sdd lint 002" runs
  Then the output holds <count> LINT-DEMO-001 finding(s)
  Examples:
    | table                                                                                                                              | count |
    | a complete demo row in a table whose columns stand in another order and in capital letters                                         | 0     |
    | a complete demo row in a table with the columns After, Milestone, Steps, Expected result and Scenarios only                        | 0     |
    | a complete exception row in a table with the columns Milestone, Reason and Why only                                                | 0     |
    | a complete demo row in a table with the further column Owner                                                                       | 0     |
    | a complete demo row in a table under the heading "### Checkpoints"                                                                 | 0     |
    | a complete demo row whose Milestone cell is "C002-M-01, C002-M-02"                                                                 | 0     |
    | a complete demo row whose Milestone cell is "C002-M-02, C002-M-01"                                                                 | 1     |
    | a complete demo row in a table without the column Milestone                                                                        | 1     |
    | a row for C002-M-01 in a table with the columns After, Milestone, Steps and Expected result, but not Scenarios                     | 1     |
    | a row for C002-M-01 in the sequencing table with the columns Decision, Reason and Source                                           | 1     |
    | the demo table with a complete demo row inside a fenced code block                                                                 | 1     |
    | the demo table whose only complete demo row stands in an HTML comment of three lines                                               | 1     |
    | a demo table with an incomplete row for C002-M-01 in a one-line HTML comment and, on the next line, a complete demo row             | 0     |
    | a demo table with a complete demo row for C002-M-01, then a commented-out row of one line, then an incomplete row for C002-M-01     | 0     |
    | a demo table with a commented-out row of three lines and, on the next line, a complete demo row                                    | 0     |
```

```gherkin
Scenario: C007-TS-156 — lint performs no step of a demo
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan/10-strategy.md" holds a complete demo row for "C002-M-01" with the Steps "`node -e \"require('fs').writeFileSync('ran.txt','')\"`"
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  And no file "ran.txt" exists in the workspace
```

```gherkin
Scenario Outline: C007-TS-146 — open full plan without a milestone
  Given an active full-profile change 002 whose phase "20-plan" is "draft" and whose "20-plan" folder holds <strategy>
  When "sdd lint 002" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | strategy                                                                                                          |
    | no "10-strategy.md"                                                                                               |
    | a "10-strategy.md" whose tables hold no row with a milestone ID in its first cell                                 |
    | a "10-strategy.md" without a milestone row and with a demo table whose one row is incomplete and names no milestone |
```

## C007-REQ-123

#### C007-AC-123.1 — An open lite plan without a complete checkpoint row is reported
```gherkin
Scenario Outline: C007-TS-147 — lite plan with a complete checkpoint row raises no demo-presence finding
  Given an active lite change 003 whose phase "20-plan" is "draft" and whose section Strategy of "20-plan/plan.md" holds <rows>
  When "sdd lint 003" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | rows                                                                                                                          |
    | under "### Checkpoints", a table with one complete demo row                                                                   |
    | under "### Checkpoints", a table with one complete exception row of the reason external-dependency                            |
    | under "### Checkpoints", a table with one exception row of the reason foundation, a sentence and no smallest check            |
    | under "### Checkpoints", a table with one row without Steps and, after it, one complete demo row                              |
    | under "### Checkpoints", a table with one complete demo row whose After names the first task and whose Steps is "node --version" |
    | under "### Checkpoints", a table with one complete demo row whose After is T-001 and whose Scenarios is TS-101 (short IDs)    |
    | under "### Checkpoints", a table with one complete demo row whose Scenarios is C003-DOD-001                                   |
    | no heading "### Checkpoints", but a table with one complete demo row                                                          |
    | two checkpoint tables, the first without a row, the second with one complete demo row                                         |
    | under "### Checkpoints", a table with one complete demo row whose Scenarios is DOD-G-02                                       |
```

```gherkin
Scenario Outline: C007-TS-148 — lite plan without a complete checkpoint row reported
  Given an active lite change 003 of the folder "003-coupon-codes" whose phase "20-plan" is "draft" and whose "20-plan/plan.md" holds <content>
  When "sdd lint 003 --json" runs
  Then the output holds one error-severity LINT-DEMO-001 finding with the path ".sdd/003-coupon-codes/20-plan/plan.md", <line> and no ID
  And its message is "No complete checkpoint row: <detail>", L being the line number of the first row of the checkpoint table
  And the exit code is 1
  Examples:
    | content                                                                                   | line                             | detail                                            |
    | the sections Strategy, Tasks, Test mapping and Risks, but no checkpoint table             | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | no heading "## Strategy"                                                                  | the line 1                       | the Strategy section holds no checkpoint table    |
    | the heading "## Strategy and approach" in place of "## Strategy", with a complete row     | the line 1                       | the Strategy section holds no checkpoint table    |
    | a table with a complete demo row in the section Test mapping, none in Strategy            | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | a table with a complete demo row in a fenced code block of Strategy                       | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | the four parts of a demo as plain text in Strategy, but no checkpoint table               | the line of "## Strategy"        | the Strategy section holds no checkpoint table    |
    | a checkpoint table without a row                                                          | the line of its header           | the checkpoint table has no row                   |
    | a checkpoint table whose one complete row stands in an HTML comment                       | the line of its header           | the checkpoint table has no row                   |
    | a checkpoint table with one row whose After holds no task ID                              | the line of its header           | the row on line L lacks After                     |
    | a checkpoint table with one row whose Steps is blank                                      | the line of its header           | the row on line L lacks Steps                     |
    | a checkpoint table with one row whose Expected result is blank                            | the line of its header           | the row on line L lacks Expected result           |
    | a checkpoint table with one row whose Scenarios holds no TS ID and no DoD ID              | the line of its header           | the row on line L lacks Scenarios                 |
    | a checkpoint table with one row of the Reason cost and a sentence                         | the line of its header           | the row on line L lacks Reason                    |
    | a checkpoint table with one row of the Reason foundation and a blank Why                  | the line of its header           | the row on line L lacks Why                       |
    | a checkpoint table with two rows, the first without Steps, the second with a Reason and without Why | the line of its header | the row on line L lacks Steps                     |
```

```gherkin
Scenario Outline: C007-TS-161 — open lite plan without the file plan.md
  Given an active lite change 003 whose phase "20-plan" is "<status>" and whose "20-plan" folder holds "handoff.md" and no "plan.md"
  When "sdd lint 003" runs
  Then the output holds no LINT-DEMO-001 finding
  Examples:
    | status |
    | draft  |
    | stale  |
```

## C007-REQ-124

#### C007-AC-124.1 — A plan that is not open raises no demo-presence finding
```gherkin
Scenario Outline: C007-TS-149 — demo-presence check only while the plan is open
  Given a <profile> change 002 <place>, whose "change.md" gives the change the status "<change>" and the phase "20-plan" the status "<status>", and whose <plan>
  When "sdd lint 002" runs
  Then the output holds <count> LINT-DEMO-001 finding(s)
  Examples:
    | profile | place               | change   | status      | plan                                                            | count |
    | full    | in ".sdd/"          | active   | not-started | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | active   | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | in-review   | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | in-revision | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | stale       | "20-plan/10-strategy.md" holds one milestone with neither part  | 1     |
    | full    | in ".sdd/"          | active   | approved    | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | stopped  | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | stopped  | stale       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/"          | archived | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/_archive/" | archived | approved    | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/_archive/" | archived | draft       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | full    | in ".sdd/_archive/" | archived | stale       | "20-plan/10-strategy.md" holds one milestone with neither part  | 0     |
    | lite    | in ".sdd/"          | active   | not-started | "20-plan/plan.md" holds no checkpoint table                     | 0     |
    | lite    | in ".sdd/"          | active   | draft       | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | in-review   | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | in-revision | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | stale       | "20-plan/plan.md" holds no checkpoint table                     | 1     |
    | lite    | in ".sdd/"          | active   | approved    | "20-plan/plan.md" holds no checkpoint table                     | 0     |
    | lite    | in ".sdd/"          | stopped  | in-review   | "20-plan/plan.md" holds no checkpoint table                     | 0     |
    | lite    | in ".sdd/_archive/" | archived | approved    | "20-plan/plan.md" holds no checkpoint table                     | 0     |
```

```gherkin
Scenario: C007-TS-150 — workspace lint names the open plans only
  Given a workspace whose plans hold no demo table: the archived full-profile change 001, the full-profile change 002 with "20-plan" "approved", the lite change 003 with "20-plan" "draft", the full-profile change 004 with one milestone and "20-plan" "stale", and the full-profile change 005 with one milestone and "20-plan" "in-review", stopped by "sdd change stop 005 --reason superseded"
  When "sdd lint" runs on the workspace
  Then the output holds two LINT-DEMO-001 findings, one that names "003-*/20-plan/plan.md" and one that names "004-*/20-plan/10-strategy.md"
```

```gherkin
Scenario: C007-TS-151 — archived plan of CHG-001 raises no demo-presence finding
  Given the archived plan of CHG-001, as the worked-example tests of CAP-06 copy it, with its "20-plan" "approved"
  When "sdd lint 001" runs on the copy
  Then the output holds no LINT-DEMO-001 finding
```

```gherkin
Scenario Outline: C007-TS-158 — approval of a plan without demos that a revision reopened
  Given a <profile> change 002 whose "20-plan" was approved without a demo table and was then reopened by "sdd change revise 002 20-plan --reason re-approve", with <state>
  When "sdd gate approve 002 20-plan --note Approve --by p01 <option>" runs
  Then the exit code is <code> and "change.md" gives "20-plan" the status "<status>"
  And <message>
  Examples:
    | profile | state                                                | option                  | code | status      | message                                                                   |
    | full    | no other edit                                        |                         | 2    | in-revision | standard error holds ERR-CLI-010 and LINT-DEMO-001                        |
    | lite    | no other edit                                        |                         | 2    | in-revision | standard error holds ERR-CLI-010 and LINT-DEMO-001                        |
    | full    | a complete row per milestone in "## 4. Demos"        |                         | 0    | approved    | the Gate log row names no waiver                                          |
    | lite    | one complete row under "### Checkpoints"             |                         | 0    | approved    | the Gate log row names no waiver                                          |
    | full    | no other edit                                        | --waive LINT-DEMO-001   | 0    | approved    | the Gate log row and the waivers of "change.md" name LINT-DEMO-001        |
```

```gherkin
Scenario Outline: C007-TS-159 — approval of a stale plan
  Given a <profile> change 002 whose "20-plan" was approved <before>, whose "10-spec" was then reopened by "sdd change revise 002 10-spec --reason D-001" and approved again, so that "20-plan" is "stale", with <state>
  When "sdd gate approve 002 20-plan --note Approve --by p01 <option>" runs
  Then the exit code is <code> and "change.md" gives "20-plan" the status "<status>"
  And <message>
  Examples:
    | profile | before                              | state                                                       | option                | code | status    | message                                                            |
    | full    | without a demo table                | no other edit                                               |                       | 2    | stale     | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | lite    | without a checkpoint table          | no other edit                                               |                       | 2    | stale     | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | full    | without a demo table                | "20-plan" set "in-review" in "change.md"                    |                       | 2    | in-review | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | lite    | without a checkpoint table          | "20-plan" set "in-review" in "change.md"                    |                       | 2    | in-review | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | full    | with a complete row per milestone   | the row of one milestone removed from "10-strategy.md"      |                       | 2    | stale     | standard error holds ERR-CLI-010 and LINT-DEMO-001                 |
    | full    | with a complete row per milestone   | no other edit                                               |                       | 0    | approved  | the Gate log row names no waiver                                   |
    | full    | without a demo table                | a complete row per milestone in "## 4. Demos"               |                       | 0    | approved  | the Gate log row names no waiver                                   |
    | lite    | without a checkpoint table          | one complete row under "### Checkpoints", then "in-review"  |                       | 0    | approved  | the Gate log row names no waiver                                   |
    | full    | without a demo table                | no other edit                                               | --waive LINT-DEMO-001 | 0    | approved  | the Gate log row and the waivers of "change.md" name LINT-DEMO-001 |
```

```gherkin
Scenario Outline: C007-TS-160 — gate summary counts the finding before P-01 decides
  Given a <profile> change 002 whose "20-plan" was approved without a demo table, has the status "<status>" and raises no other error-severity lint finding, with one milestone where the profile is "full"
  When "sdd gate show 002 20-plan" runs
  Then the output holds the line "Lint: <errors> error" followed by the counts of the other severities
  Examples:
    | profile | status    | errors |
    | full    | stale     | 1      |
    | full    | in-review | 1      |
    | full    | approved  | 0      |
    | lite    | stale     | 1      |
    | lite    | in-review | 1      |
    | lite    | approved  | 0      |
```

## C007-REQ-125

#### C007-AC-125.1 — The phase-plan skill has the planner confirm and correct the demo runs in the hand-off step
```gherkin
Scenario Outline: C007-TS-163 — demo runs confirmed in the hand-off step of the phase-plan skill
  Given the source plugin
  When the skill-text test reads the step "Risks, rollout, observability, hand-off" of "plugins/architect/skills/phase-plan/SKILL.md"
  Then the text states <rule>
  And the step still holds "sdd-planner", "70-risks.md", "75-rollout.md", "78-observability.md" and "handoff.md" with "ordered task list"
  Examples:
    | rule                                                                                                          |
    | "confirm", "After", "demo-run step", "demo-run entry", "Ordered task list"                                    |
    | "correct", "After", "demo-run step", "demo-run entry", "another task"                                         |
    | "brief", "outputs", "10-strategy.md", "50-tasks/T-*.md"                                                       |
    | "brief", "outputs", "lite", "plan.md"                                                                         |
```

## C007-REQ-126

#### C007-AC-126.1 — The planning skill states the meaning of "token demo" and "release or close milestone"
```gherkin
Scenario Outline: C007-TS-164 — terms that bound the catalogue in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states <meaning>
  Examples:
    | meaning                                                                                                                                          |
    | "release or close milestone", "covered tasks", "publish, prove or archive the change", "no behaviour that a scenario of the change describes"    |
    | "feature milestone", "every other milestone"                                                                                                     |
    | "token demo", "Expected result", "the same without the covered tasks"                                                                            |
    | "release or close milestone", "version which its covered tasks change", "no token demo"                                                          |
```

## C007-REQ-127

#### C007-AC-127.1 — A milestone or checkpoint row that covers another task than the archive task states no archive demo
```gherkin
Scenario: C007-TS-165 — limit on archive demos in the planning skill
  Given the source plugin
  When the skill-text test reads "plugins/architect/skills/planning/SKILL.md"
  Then the text states "archive demo", "allowed only where the archive task is the only covered task"
```

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C007-REQ-101 | TS-101 (row 1), TS-102 | TS-106 (row 2), TS-116 (exception in place of a demo) | TS-101 (row 1: one task ID is enough) | TS-101 (rows 2 to 4), TS-143 | n/a | n/a | TS-101 (a complete demo block does not stand in for a goal, an exit criterion or tasks) |
| C007-REQ-102 | TS-103, TS-104, TS-153 | TS-142 (row 2: short IDs; row 3: backticks; rows 4 to 8: DoD IDs, global items in rows 7 and 8), TS-153 (lite form) | TS-104 (exactly one task ID in After), TS-142 (row 9: escaped pipe) | TS-143 (rows of demo row parts) | n/a | n/a | TS-104 (a TC ID in place of a TS ID; a DoD ID before the last demos), TS-145 (token demo and a feature row with a DoD ID only, also a global one: left to C007-REQ-203) |
| C007-REQ-103 | TS-105 | TS-106 (row 2) | TS-106 (two milestones: no ID defined twice; the kept comments raise no TR-12 finding) | n/a: static template text; a missing part fails TS-105 | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-104 | TS-107, TS-108 | TS-109, TS-107 (row L), TS-152 (first milestone with an exception) | TS-108 (the threshold of C007-NFR-601), TS-152 (both sides of it) | n/a: no finding exists for the order of demos (C007-NG-02); the rubric reports it (C007-REQ-201) | n/a | n/a | TS-107 (Steps that do not perform the entry point fail), TS-152 (a smallest check, a help or version call, another command, other input, a row without a scenario and a command outside backticks are no first demo), TS-145 (row 1: left to C007-REQ-203) |
| C007-REQ-105 | TS-110 (row F) | TS-110 (row L), TS-116 (exception) | TS-110 (a plan with one milestone or row has no later one; a release or close row after the last new scenario may name scenarios that are already shown) | n/a: no finding exists for a repeated result (C007-CON-02); the rubric reports it (C007-REQ-202, C007-REQ-203) | n/a | n/a | TS-110 (a later demo that repeats an earlier result fails), TS-145 (row 2: the lint stays silent) |
| C007-REQ-106 | TS-111 | n/a: one text for both profiles and all hosts (C007-CON-05) | TS-111 (the skill-size limit) | n/a: static text; a missing means fails TS-111 | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-107 | TS-112 (row 1) | TS-112 (row 2) | TS-112 (After is not among the parts written first) | n/a: static text; a missing order fails TS-112 | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-108 | TS-113 (row F), TS-114 | TS-113 (row R: list after a revision, where depends_on leaves the new task three places) | TS-113, TS-114 (depends_on requires another order) | TS-123 (no LINT-HAND-002 finding after the list is rewritten) | n/a | n/a | n/a: the planner is the only writer of the list; a wrong order is reported by C007-REQ-205 |
| C007-REQ-109 | TS-115, TS-116 | TS-115 (three reasons), TS-142 (rows of the three reasons) | TS-115 (exactly three reasons, in lower case), TS-142 (rows 14 to 16: letter case and wrappers) | TS-143 (rows without Reason and without Why) | n/a | n/a | TS-143 (rows "cost", "release", no hyphen and unpaired wrapper) |
| C007-REQ-110 | TS-117, TS-118 (row R) | TS-118 (rows F and L) | TS-117 (no smallest check with another reason) | TS-142 (row 11: the lint stays silent, the rubric reports it, C007-REQ-204) | n/a | TS-123 (smallest check kept by a revision) | n/a: an invented check is judged by C007-REQ-204 |
| C007-REQ-111 | TS-119 | TS-119 (five project types) | TS-119 (exactly five project types) | n/a: static text; a missing entry fails TS-119 | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-112 | TS-120, TS-122 | TS-121 (lite), TS-122 (row 1: the archive task as the only covered task) | TS-123 (added and dropped tasks: the last task by list order; the archive task at the end of the list, beside another covered task, carries no demo run) | TS-145 (rows 3 and 9: a wrong After is left to C007-REQ-205) | n/a | n/a | TS-145 (rows 3 to 5) |
| C007-REQ-113 | TS-124, TS-125 | TS-123 (full task files of a revision), TS-154 (the archive task carries an archive demo), TS-162 (that demo run is optional) | TS-124 (one step and one entry per carrier task; no task that only performs a demo run), TS-125 (two rows that name one task) | TS-145 (row 6: a missing demo run is left to C007-REQ-205) | n/a | n/a | n/a: the planner is the only writer of the carrier task; P-02 ticks no box (E-156) |
| C007-REQ-114 | TS-123, TS-127 | TS-123 (dropped carrier task), TS-127 (reordered tasks) | TS-123 (third milestone: a demo whose last covered task stays is not moved) | TS-123 (no demo run left in a former carrier task, kept or dropped) | n/a | TS-123 (third milestone: entries unchanged by a revision) | n/a: the planner is the only writer of a revision; a demo run left behind is reported by C007-REQ-205 |
| C007-REQ-115 | TS-128 | TS-128 (lite rows, screenshots; row 5: another folder) | TS-130 (archive demo, recorded after the archive), TS-155 (recorded before the archive) | TS-131 | n/a | TS-129 (recorded again) | TS-131 (content of an approved plan file stays hashed) |
| C007-REQ-116 | TS-132, TS-133 | TS-132 (rows F and R: full), TS-133 (another folder) | TS-132 (the place of a moved demo run), TS-130 (named by the plan of an archived change) | n/a: no lint finding is stated for a missing evidence place (C007-CON-02); a missing place fails TS-132 | n/a | n/a | n/a: the planner is the only writer of the place, which P-01 reads at G3 |
| C007-REQ-117 | TS-135 (row 1) | TS-135 (row 2) | TS-135 (headings and fields that stay) | n/a: static template text; a missing line fails TS-135 | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-118 | TS-136 (rows with a value) | TS-136 (lite rows) | TS-136 (rows without a value) | n/a: the rule reports nothing; a finding fails TS-136 | n/a | TS-136 (lint run twice, with and without the line) | n/a: the line takes no input but its own text, which no rule reads |
| C007-REQ-119 | TS-134, TS-137 | n/a: full plans are C007-REQ-101 | TS-134 (no 50-tasks folder; checkpoint table with one or more rows) | TS-148 (rows without a table or a row) | n/a | n/a | TS-148 (rows 4 to 6: a table outside Strategy, fenced rows, demo text outside the table) |
| C007-REQ-120 | TS-138, TS-139 | TS-138 (exception rows) | TS-147 (row 1: one row) | TS-148 (incomplete rows) | n/a | n/a | TS-148 (row "cost") |
| C007-REQ-121 | TS-140 | TS-141 (scaffolded by `sdd change new`) | TS-141 (no complete row, no TR-12 finding) | TS-141 (reported while open) | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-122 | TS-142, TS-143 (row 1) | TS-142 (exception rows), TS-144, TS-157 (other forms of the table) | TS-142 (rows 2, 11, 17 and 18), TS-146 (no milestone: reported by the rubric, C007-TS-202), TS-157 (Milestone cell with two IDs; a commented row between rows) | TS-143 | n/a | n/a | TS-143 (rows "cost", "release" and the two malformed global items), TS-157 (fenced and commented rows), TS-156 (a step with a side effect), TS-145 (presence only) |
| C007-REQ-123 | TS-147 (row 1), TS-148 (row 1) | TS-147 (rows 2, 3, 6 to 8 and 10) | TS-147 (rows 4 and 9: one complete row is enough), TS-148 (row 15: two incomplete rows; row 3: heading text), TS-161 (no plan.md) | TS-148 | n/a | n/a | TS-148 (rows "cost", fenced, commented and outside Strategy), TS-147 (row 5: presence only) |
| C007-REQ-124 | TS-149 (rows of count 0) | TS-149 (lite rows), TS-150, TS-158 (reopened by a revision), TS-159 and TS-160 (stale) | TS-149 (draft, in-review, in-revision and stale against the other statuses; a stopped change; an archived draft), TS-151 | TS-149 (rows of count 1), TS-158 and TS-159 (rows of exit code 2) | n/a | n/a | TS-159 (a demo dropped from a stale plan; "in-review" set by hand is no way around), TS-158 and TS-159 (last rows: a waiver is recorded) |
| C007-REQ-125 | TS-163 (rows 1 and 3) | TS-163 (row 4: lite) | TS-163 (row 2: another last task) | n/a: static text; a missing duty fails TS-163, and a demo run in the wrong task is reported by C007-REQ-205 | n/a | n/a | n/a: static text of the source plugin, no input reaches it |
| C007-REQ-126 | TS-164 (rows 1 and 3) | TS-164 (row 2: feature milestone) | TS-164 (row 4: a version that the covered tasks change) | n/a: static text; a missing meaning fails TS-164 | n/a | n/a | n/a: static text of the source plugin, no input reaches it; a milestone that is called a close without being one is reported by C007-REQ-202 (C007-TS-204) |
| C007-REQ-127 | TS-165 | n/a: one rule for milestones and checkpoint rows, stated once | TS-123 (third milestone: beside the archive task one other task is covered, and its demo stays as it was, in that other task) | n/a: no lint finding is stated for it (C007-CON-02; TS-145, row 9); the rubric reports it (C007-REQ-205, C007-TS-210) | n/a | n/a | n/a: the planner is the only writer of the demo; an archive demo that hides the result of another task is reported by C007-REQ-205 (C007-TS-210) |

Authorization is n/a for every requirement: the sdd CLI and the planner run in P-01's own session, without roles. A cell
"n/a" under concurrency/idempotency: the requirement states the content of a file that one planner writes, or what one lint
run, which reads only, reports.
