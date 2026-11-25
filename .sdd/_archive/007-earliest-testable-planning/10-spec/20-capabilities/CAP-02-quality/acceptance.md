---
id: "C007-CAP-02"
artifact: spec/acceptance
change: "CHG-007"
phase: 10-spec
status: draft
capability: "Plan critique for early results"
---
# C007-CAP-02 — Acceptance criteria and scenarios

Terms: `../../40-domain/glossary-delta.md`. Verification levels:

- **Untagged** — an automated test that reads the text of the section "Rubric — plan" of
  `plugins/architect/skills/critique-rubrics/SKILL.md`. It starts a new item at each item number (the text from one item
  number to the next, or to the end of the section, is one item), joins the lines of an item with one space, drops backticks
  and asterisks in the item and in the words, and compares without regard to case. The rubric is self-contained: it states
  in words what its items judge, so these scenarios give the words of the meanings too. "One item, this or another" holds a
  meaning wherever the section states it.
- **`@review`** — a manual scenario with an executed record. The reviewer did not write the item under review and has
  only the plan rubric, the plan of the row, with every text that the row names by a place of C007-IF-01 written out in it,
  and the scenarios and the DoD items that the row names, with their text (table below). The reviewer gets neither the
  planning skill nor the glossary nor C007-IF-01, because an adopter's critic has none of them. Each Examples row is one
  case, and the record gives its result: `pass`, `n/a` with its reason, or a finding that names the milestone or the
  checkpoint row, or `10-strategy.md` where it holds no milestone. No paid model run is needed (C007-DEC-005 limits those
  to the planner).

Plan of every `@review` row, unless the row says otherwise: the full-profile plan of a change "Order report" of a CLI
tool, with the milestones `C001-M-01` to `C001-M-03` in milestone order and a hand-off that lists `C001-T-001` to
`C001-T-006` in number order; `C001-M-01` covers the tasks 001 and 002, `C001-M-02` the tasks 003 and 004, `C001-M-03`
the tasks 005 and 006; each milestone has in the section `## 4. Demos` (C007-IF-01 §2) a complete demo row that shows a
result of its own, whose `After` names the last of its covered tasks and whose demo-run step and entry (C007-IF-01 §5) are in
that task. "Lite" means the same plan with one row under `### Checkpoints` in place of each milestone. A row names only what
differs from this plan. Where a row names no `Scenarios`, they hold the scenario whose behaviour its demo shows. The IDs of this
plan are examples. Text of the scenarios and the DoD items that the rows name:

| ID in the plan | Text that the reviewer gets |
|---|---|
| `C001-TS-101` | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| `C001-TS-102` | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| `C001-TS-103` | `orders report --total 2026-03` prints the total of that month |
| `C001-DOD-001` | `orders report --customer` prints the orders of the named customer only (evidence: command output) |
| `C001-DOD-002` | version 0.3.0 of `order-report` is published on npm (evidence: command output) |
| `C001-DOD-003` | `npm run evidence` finds the evidence of each of the 8 items of the DoD (evidence: command output) |
| `DOD-G-02` | global item: all checks pass on the published commit |
| `DOD-G-05` | global item: the result of each NFR is measured and within its threshold |
| `DOD-G-06` | global item: the change is archived and its requirements are in the living specs |
| `DOD-G-99` | none: the constitution of the case ends at `DOD-G-06` |

## C007-REQ-201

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

## C007-REQ-202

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

## C007-REQ-203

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

## C007-REQ-204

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

## C007-REQ-205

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

## Coverage

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C007-REQ-201 | TS-201, TS-202 | TS-202 (stand-in, exception, lite) | TS-202 (all reports in the first milestone or in the only row) | TS-202 (layer first; a strategy without a milestone) | n/a | n/a | TS-202 (label without the path) |
| C007-REQ-202 | TS-203, TS-204 | TS-204 (exception, lite, release, close) | TS-204 (one milestone; one lite row) | TS-204 (layers) | n/a | n/a | TS-204 (label without the slice, release title without a release) |
| C007-REQ-203 | TS-205, TS-206 | TS-206 (API, test report, release and close with a DoD ID, also a global one; release with a TS ID only and with both) | TS-206 (one milestone; a feature row with a TS and a DoD ID) | TS-206 (repeated demo; feature row with a DoD ID only, also a global one; an undefined global item; a scenario that the demo does not show) | n/a | n/a | TS-206 (unchanged version print, reworded repeat, DoD items that the demo does not prove) |
| C007-REQ-204 | TS-207, TS-208 | TS-208 (other reasons, lite) | TS-208 (no exception) | TS-208 (no smallest check) | n/a | n/a | TS-208 (cost as a dependency, unfit reason) |
| C007-REQ-205 | TS-209, TS-210 | TS-210 (list mixed by depends_on, lite, smallest check, archive task, archive demo) | TS-210 (dropped task, two rows on one task, no demo run) | TS-210 (wrong task, missing entry, list mixed without need, archive task with another demo) | n/a | TS-210 (revision that adds a task) | TS-210 (Rules line in place of the task, archive demo of a milestone that covers another task too) |

Notes on `n/a`: **authorization** — the rubric is shipped text that every reviewer reads; it has no roles and no access
decision; a reviewer needs no other text (head of this file, `@review`). **concurrency/idempotency** — C007-REQ-201 to C007-REQ-204 state text that one review reads once; it has no
repeated or parallel operation. An item that the critic skips is a failure of C001-REQ-711, whose scenario C001-TS-711
stays as stated.
