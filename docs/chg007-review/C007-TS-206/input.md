# Review packet

You are the reviewer of 25 plans of software changes, the cases below. You have a rubric and the plans, and nothing else. Apply the one item **P10** of the rubric to each case; the other items give meanings and are not asked. Judge each case on its own: no case says anything about another.

## Form of the answers

Answer with one line per case, in the order of the cases, and nothing else:

`CASE <number> | pass | <one sentence of reason>`
`CASE <number> | n/a | <one sentence of reason>`
`CASE <number> | finding | <subject> | <one sentence of reason>`

The subject is the one milestone that the finding is about, by its ID such as `C001-M-01`; in a lite plan the one row of its checkpoint table, as `first row`, `second row` or `third row`; or a file name, such as `handoff.md`, where no milestone and no row can be named.

## Rubric — plan

P1 every requirement covered by a task · P2 each task has targets, verification and done-checks ·
P3 the dependency graph is acyclic and milestones are coherent · P4 every scenario maps to a
planned test · P5 risks cover the hotspots touched · P6 rollout and rollback stated · P7 ADRs for
every remaining technical decision.

- P8 Does the first milestone, or in a lite plan the first checkpoint row, show the thinnest end-to-end
  path of the change, stand-ins included, or state a demo exception? That path is the smallest part of
  the change that runs from its entry point to a result that a user can see, call or run; a stand-in
  (dummy data, a console or an API call in place of a UI) may take the place of a part that is not built
  yet. A first milestone or row that builds one layer, that covers far more work than its first result
  needs, or whose demo opens a document is a finding, whatever its goal says. A full plan without a
  milestone is a finding that names `10-strategy.md`, and not n/a.
- P9 Does each milestone or checkpoint row after the first show a result that a user can see, call or run
  and that no earlier one shows, or state a demo exception? The form to look for is a vertical slice,
  through every layer that its result needs, or the release or close of the change: a release or close
  milestone shows a command output. Work on one layer, without such a result, is a finding, whatever the
  title says. n/a when no milestone or row stands after the first.
- P10 Does each demo show a result that no earlier demo of the plan shows, is it no token demo, and does it
  name in its Scenarios only defined IDs, each of a scenario that it shows or of a DoD item that it
  proves, with a scenario of the change among them outside a release or close milestone? One ID that is
  not defined, or that the demo neither shows nor proves, is a finding, also beside others; a global item
  (DOD-G and a number) is defined in the constitution. The same result in other words is no new one. The
  demo is a tangible check: UI: a screen or a user step; API or backend: a request and its shown response;
  CLI: a command and its printed output; library: a small example program and its output; agent prompts:
  one scripted run on a fixture at the dev tier, with its recorded transcript; a test report counts when its
  named cases exist only with the covered tasks. A token demo is one whose Expected result would be the same without
  the covered tasks, such as a version or a help text that they do not change, or tests that pass without
  them. A release or close milestone (or row) is one whose covered tasks publish, prove or archive the
  change and add no behaviour that a scenario of the change describes; its Scenarios may hold scenario
  IDs, DoD IDs or both, and a version that its covered tasks change is a result.
- P11 Is each demo exception justified by the work of its milestone or checkpoint row, and does one with
  the reason foundation state a smallest check? The reasons are foundation (set-up or spike),
  no-visible-effect (migration or refactor) and external-dependency (something that the demo needs is
  unavailable); cost is no reason, and neither is a small change. A milestone or row that adds something a
  user can see, call or run, such as a command or a printed line, justifies neither of the first two. A
  program that a set-up adds so that its smallest check can start something, and what that check shows,
  such as a usage line, is no such thing. A smallest check that runs fills After, Steps and Expected
  result, and its Steps start something; reading a document is none. n/a when the plan has no demo
  exception.
- P12 Does the Ordered task list of `handoff.md` give the covered tasks in the order of the milestones or
  checkpoint rows, except where depends_on requires another order; is each demo run written into its last
  covered task in that list, which its After names; and does each archive demo belong to a milestone or
  row whose only covered task is the archive task? Covered tasks are those that are not dropped: in a full
  plan the ones in the Tasks cell, in a lite plan those whose results the Steps of the row use. The last
  covered task is the one that comes last in that list, the archive task left out unless it is the only
  covered task and the demo is an archive demo; any other demo run in the archive task is a finding. The
  archive task is the one that runs sdd archive for its own change; an archive demo is one whose Expected result
  shows the archive itself. A demo run, that of a demo or of a smallest check, stands in its task twice: as
  a list item of Verification and as a checkbox item of Done when, each with a text that starts with Demo
  run; one of them missing, in no task or in another task is a finding, and so is an After that names
  another task. A finding names the milestone or the row; for a task of a later one that stands too early
  in the list, the earlier milestone or row that waits for its demo. n/a when no row has Steps: the plan has no demo run.

# CASE 1

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm view order-report version` | `0.3.0` | C001-DOD-003 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Publish order-report 0.3.0 on npm

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`
6. C001-T-006 — Publish order-report 0.3.0 on npm

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-003 | `npm run evidence` finds the evidence of each of the 8 items of the DoD (evidence: command output) |

# CASE 2

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004, C001-T-005 |
| C001-M-03 | Archive | The change is archived | The demo gives its result | C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-005 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | 1. open `.sdd/_archive/001-order-report/`<br>2. open `.sdd/_living/` | the folder `.sdd/_archive/001-order-report/` and the new entries in `_living/` | DOD-G-06 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Sort the orders of a customer by number

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-005/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-005/`

#### C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

- Status: todo · archive task (it runs `sdd archive` for this change)
- Depends on: C001-T-005
- Verification:
  - `sdd status`
  - Demo run (optional), after the step that runs sdd archive: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys; not required when P-01 archives the change by /architect:archive
- Done when:
  - [ ] The archive is committed
  - [ ] Demo run, when made, gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`; not required when P-01 archives the change by /architect:archive

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Sort the orders of a customer by number
6. C001-T-006 — Archive CHG-001 into the living specs (runs `sdd archive 001`)

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-06 | global item: the change is archived and its requirements are in the living specs |

# CASE 3

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm view order-report version` | `0.3.0` | C001-DOD-002 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Publish order-report 0.3.0 on npm

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`
6. C001-T-006 — Publish order-report 0.3.0 on npm

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-002 | version 0.3.0 of `order-report` is published on npm (evidence: command output) |

# CASE 4

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --customer Ana` | both orders that belong to the customer Ana, the numbers 17 and 21, one below the other | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 5

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Close | The evidence of the change is complete | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm run measure` | 3 of 3 NFRs within threshold | DOD-G-99 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Measure the NFRs 1 and 2

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Measure the NFR 3

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Measure the NFRs 1 and 2
6. C001-T-006 — Measure the NFR 3

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-99 | none: the constitution of the case ends at `DOD-G-06` |

# CASE 6

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm test -- monthly-total` | 3 passing cases, `total of a month`, `empty month` and `total printed`, which exist only once C001-T-005 and C001-T-006 are done | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month, with the test cases `total of a month` and `empty month`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total`, with the test case `total printed`

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month, with the test cases `total of a month` and `empty month`
6. C001-T-006 — Option `--total`, with the test case `total printed`

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 7

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-DOD-001 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-DOD-001 | `orders report --customer` prints the orders of the named customer only (evidence: command output) |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 8

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-103 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 9

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | DOD-G-02 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| DOD-G-02 | global item: all checks pass on the published commit |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 10

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | one order line: 17  Ana  42.50 | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | the lines of one customer: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the monthly total: 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 11

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | The release notes are written | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders --version` | `0.2.0` | C001-DOD-002 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Release notes of the report by order

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Release notes of the report by customer; the version stays 0.2.0

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Release notes of the report by order
6. C001-T-006 — Release notes of the report by customer; the version stays 0.2.0

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-002 | version 0.3.0 of `order-report` is published on npm (evidence: command output) |

# CASE 12

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm run verify-release` | 0.3.0 published, all checks pass on it | C001-DOD-002, DOD-G-02 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Publish order-report 0.3.0 on npm

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`
6. C001-T-006 — Publish order-report 0.3.0 on npm

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-002 | version 0.3.0 of `order-report` is published on npm (evidence: command output) |
| DOD-G-02 | global item: all checks pass on the published commit |

# CASE 13

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Close | The evidence of the change is complete | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm run evidence` | 8 of 8 DoD items proven | C001-DOD-003 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Collect the evidence of the DoD items 1 to 4

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Collect the evidence of the DoD items 5 to 8

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Collect the evidence of the DoD items 1 to 4
6. C001-T-006 — Collect the evidence of the DoD items 5 to 8

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-003 | `npm run evidence` finds the evidence of each of the 8 items of the DoD (evidence: command output) |

# CASE 14

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders --version` | `0.2.0`, the version of before this change | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 15

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102, C001-DOD-002 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-002 | version 0.3.0 of `order-report` is published on npm (evidence: command output) |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 16

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | 1. `orders report --order 17`<br>2. `orders --help` | the line 17  Ana  42.50, then the help text of `orders` | C001-TS-101 | — | — |
| C001-T-004 | `orders --help` | the help text of `orders` | C001-TS-102 | — | — |
| C001-T-006 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 17

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npx order-report@0.3.0 report --order 17` | the line order-report 0.3.0 and the line of order 17, 17  Ana  42.50 | C001-TS-101, C001-DOD-002 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Publish order-report 0.3.0 on npm

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`
6. C001-T-006 — Publish order-report 0.3.0 on npm

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-002 | version 0.3.0 of `order-report` is published on npm (evidence: command output) |

# CASE 18

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | Order report | Orders are printed | The demo gives its result | C001-T-001, C001-T-002, C001-T-003, C001-T-004, C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-006 | C001-M-01 | `orders report --order 17` | the printed line of order 17: 17  Ana  42.50 | C001-TS-101 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |

# CASE 19

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 20

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Close | The evidence of the change is complete | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npm run measure` | 3 of 3 NFRs within threshold | DOD-G-05 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Measure the NFRs 1 and 2

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Measure the NFR 3

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Measure the NFRs 1 and 2
6. C001-T-006 — Measure the NFR 3

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| DOD-G-05 | global item: the result of each NFR is measured and within its threshold |

# CASE 21

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana and no other order | C001-TS-102, C001-DOD-001 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-DOD-001 | `orders report --customer` prints the orders of the named customer only (evidence: command output) |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 22

### `20-plan/plan.md` (lite plan)

**Strategy — Checkpoints** (the rows in their order: first row, second row, third row)

| After | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|
| C001-T-002 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-DOD-001 | — | — |
| C001-T-006 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

**Tasks**

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Filter by customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Filter by customer in the command

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Filter by customer in the order store
4. C001-T-004 — Filter by customer in the command
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-DOD-001 | `orders report --customer` prints the orders of the named customer only (evidence: command output) |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 23

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `npm test` | all tests pass | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `orders report --total 2026-03` | the line 2026-03  127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Option `--total` of the command, which prints the sum

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Option `--total` of the command, which prints the sum

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |
| C001-TS-103 | `orders report --total 2026-03` prints the total of that month |

# CASE 24

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Release | Version 0.3.0 is published | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `orders report --order 17` | the line "17  Ana  42.50" | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `orders report --customer Ana` | 2 lines: the orders 17 and 21 of Ana | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `npx order-report@0.3.0 report --order 17` | the line order-report 0.3.0 and the line of order 17, 17  Ana  42.50 | C001-TS-101 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Command `orders report --order`, which prints that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Option `--customer` of the command, which prints them

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Publish order-report 0.3.0 on npm

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Command `orders report --order`, which prints that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Option `--customer` of the command, which prints them
5. C001-T-005 — Set the version to 0.3.0 in package.json and in the output of `orders --version`
6. C001-T-006 — Publish order-report 0.3.0 on npm

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `orders report --order 17` prints the line of order 17, "17  Ana  42.50" |
| C001-TS-102 | `orders report --customer Ana` prints the 2 orders of Ana and no other order |

# CASE 25

### `20-plan/10-strategy.md` (full plan)

**3. Milestones**

| ID | Name | Goal | Exit criterion | Tasks |
|---|---|---|---|---|
| C001-M-01 | One order | One stored order is read and printed | The demo gives its result | C001-T-001, C001-T-002 |
| C001-M-02 | Orders of a customer | The orders of one customer are printed | The demo gives its result | C001-T-003, C001-T-004 |
| C001-M-03 | Monthly total | The total of a month is printed | The demo gives its result | C001-T-005, C001-T-006 |

**4. Demos**

| After | Milestone | Steps | Expected result | Scenarios | Reason | Why |
|---|---|---|---|---|---|---|
| C001-T-002 | C001-M-01 | `GET /orders/17` | the JSON body of order 17: Ana, 42.50 | C001-TS-101 | — | — |
| C001-T-004 | C001-M-02 | `GET /orders?customer=Ana` | the JSON body with 2 orders, 17 and 21 | C001-TS-102 | — | — |
| C001-T-006 | C001-M-03 | `GET /totals/2026-03` | the JSON body with the total 127.50 | C001-TS-103 | — | — |

### Task files

#### C001-T-001 — Read one stored order from the order store

- Status: todo
- Depends on: —
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-002 — Request `GET /orders/17`, which answers with that order

- Status: todo
- Depends on: C001-T-001
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-002/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-002/`

#### C001-T-003 — Select the orders of a customer in the order store

- Status: todo
- Depends on: C001-T-002
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-004 — Parameter `customer` of `GET /orders`

- Status: todo
- Depends on: C001-T-003
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-004/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-004/`

#### C001-T-005 — Add up the orders of a month

- Status: todo
- Depends on: C001-T-004
- Verification:
  - `npm test`
- Done when:
  - [ ] The tests of this task pass

#### C001-T-006 — Request `GET /totals/2026-03`

- Status: todo
- Depends on: C001-T-005
- Verification:
  - `npm test`
  - Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/001-order-report/C001-T-006/`, without secrets such as passwords, tokens and keys.
- Done when:
  - [ ] The tests of this task pass
  - [ ] Demo run gave its Expected result; evidence is in `docs/demos/001-order-report/C001-T-006/`

### `20-plan/handoff.md`

**Rules**

- Read the constitution and the spec first.
- Commit once per task.

**Ordered task list**

1. C001-T-001 — Read one stored order from the order store
2. C001-T-002 — Request `GET /orders/17`, which answers with that order
3. C001-T-003 — Select the orders of a customer in the order store
4. C001-T-004 — Parameter `customer` of `GET /orders`
5. C001-T-005 — Add up the orders of a month
6. C001-T-006 — Request `GET /totals/2026-03`

### Scenarios and DoD items that the rows name

| ID | Text |
|---|---|
| C001-TS-101 | `GET /orders/17` answers with order 17, Ana, 42.50 |
| C001-TS-102 | `GET /orders?customer=Ana` answers with the 2 orders of Ana and no other order |
| C001-TS-103 | `GET /totals/2026-03` answers with the total of that month |
