---
id: "C007-CAP-03"
artifact: spec/acceptance
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Upgrade of lite checkpoints"
---
# C007-CAP-03 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Every scenario is untagged: an automated integration test with the sdd CLI of
the source plugin, one case per Examples row.

**Upgrade fixture.** An active lite change 001 created by `sdd change new "Export to CSV" --profile lite --kind brownfield`,
phase `20-plan` `draft`, whose `20-plan/plan.md` holds one line of text in Strategy, the task sections `C001-T-001` to
`C001-T-004` and, under `### Checkpoints` in Strategy (C007-IF-01 §2.3), the guidance comment as the command scaffolds it (C007-IF-01
§10) and below it a checkpoint table with these four rows, whose cells without a value here hold `—`. Its `10-spec/spec.md` defines both scenarios that the rows name, `C001-TS-101` and `C001-TS-102`
(the scaffolded one and one more), each under a criterion of `C001-REQ-101`:

| Row | Content |
|---|---|
| R1 | demo exception: Reason `foundation`, Why "no export code exists before the set-up", smallest check After `C001-T-001`, Steps "node cli.mjs", Expected result "the usage line" |
| R2 | demo: After `C001-T-002`, Steps "node cli.mjs export --day 2026-03-01", Expected result "orders.csv opens with 3 rows", Scenarios `C001-TS-101` |
| R3 | demo exception: Reason `no-visible-effect`, Why "the parser moves and the file stays the same" |
| R4 | demo: After `C001-T-004`, Steps "node cli.mjs export --customer Ana", Expected result "orders.csv opens with 2 rows", Scenarios `C001-TS-102` |

"Table lines" are the header line, the separator line and the row lines of the checkpoint table. The upgrade fixture "without
its checkpoint table" has no table lines, no heading `### Checkpoints` and no guidance comment. `LINT-DEMO-001` is the lint
rule of C007-REQ-122 and C007-REQ-123; its messages: C007-IF-01 §8.

## C007-REQ-301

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

## C007-REQ-302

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

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C007-REQ-301 | TS-301, TS-302 | TS-307, TS-309, TS-317 (an own DoD item, a global item) | TS-303, TS-304, TS-305 | TS-310 | n/a | TS-308, TS-311 | TS-306 |
| C007-REQ-302 | TS-312 | TS-313, TS-316 (a table outside Strategy) | TS-314 | n/a: the refusal is the one of C007-TS-310 (C006-REQ-110) and does not read the table | n/a | n/a: the second run is the one of C007-TS-311 and does not read the table | TS-313 (fenced rows), TS-315 |

Notes on `n/a`: **authorization** — the sdd CLI has no roles; the refusal of a writing subcommand on
an archived change is C005-REQ-117 and stays as stated.
