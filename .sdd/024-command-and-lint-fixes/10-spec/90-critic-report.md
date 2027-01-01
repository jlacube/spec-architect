---
artifact: critic-report
change: CHG-024
phase: 10-spec
reviewed_ids: [C024-TS-143, C024-AC-102.2, C024-AC-110.2, C024-AC-111.1, C024-DOD-001, C024-IF-003, C024-REQ-104, C024-TS-137, C024-TS-139, C024-TS-141, C001-TS-124, C001-TS-906, C005-REQ-117, C005-TS-175, C024-AC-104.1, C024-AC-104.2, C024-CAP-01, C024-COMP-005, C024-COMP-007, C024-DOD-002, C024-DOD-005, C024-DOD-010, C024-IF-001, C024-REQ-101, C024-REQ-102, C024-REQ-103, C024-REQ-110, C024-REQ-111, C024-TS-101, C024-TS-113, C024-TS-114, C024-TS-117, C024-TS-136, C024-TS-138, C024-TS-140, C024-US-102]
---
# Critic report — CHG-024 10-spec

**Re-review 1, after fix round 1.** Input pack: `packs/10-spec-review-20270101-144328.md`. The first review covered the whole phase
(`reviewed_ids: all`). This one covers the IDs above and two changed places without an ID of their own: the fixture "After G1" and the table of
living requirements. `sdd lint 024 --phase 10-spec` gives 0 errors, 0 warnings, 0 info, and `sdd trace 024` gives TR-01 to TR-05 at 100 %, both
with the installed 0.2.0 CLI on 2027-01-01.

**Lines.** The evidence lines of CR-1 to CR-5 are those of the first version of `spec.md`; each Status gives the present lines.

**Limits.** No test and no build was run. Statements on what the CLI or the generator does are readings of the code, the mapping tables and the
packages in the local `dist/`.

## Summary
| | blocker | major | minor |
|---|---|---|---|
| Open now | 0 | 0 | 0 |
| First review, all resolved | 0 | 1 | 4 |

CR-1 to CR-5 are resolved. The changes cause no new finding. Nothing in this report stands against presenting the phase at G2.

## Findings

### CR-1 — C024-TS-141 expects a call that the Copilot package cannot hold
- **Severity:** major
- **Refs:** C024-TS-141, C024-AC-111.1, C024-REQ-111, C024-IF-003, C024-DOD-005
- **Evidence:** "Then the package's counterpart of each of the seven texts holds the calls, or the sentence, that C024-IF-003 gives for it" — `10-spec/spec.md:800`, with the Examples row "Copilot" (`10-spec/spec.md:803`). For `commands/lint.md` the contract gives "`sdd lint $ARGUMENTS --report`, then `sdd trace <NNN> --write --report`" — `10-spec/spec.md:1043`. The Copilot mapping replaces the variable and accepts it nowhere: `"detect": "\\$ARGUMENTS\\b", "contexts": ["body"], "accepted_in": [], "action": { "replace": "the text P-01 typed after the command" }` — `plugins/architect/targets/copilot.json:97`. A generated prompt in the local `dist/` shows the result: "Run `sdd lint the text P-01 typed after the command`" — `dist/copilot/prompts/lint.prompt.md:10`.
- **Why it matters:** With a correct implementation the Copilot row fails, so C024-DOD-005 cannot be met as written. The implementer would have to weaken the test without leave, or change the mapping table, which is outside this change.
- **Suggested fix:** In C024-IF-003 state that in a generated package `$ARGUMENTS` stands in the form of that target's mapping table, and give the Copilot form of the call once: `sdd lint the text P-01 typed after the command --report`. Let C024-TS-141 refer to that form.
- **Status:** resolved — re-review 1. "In a generated package each call stands in the form that the mapping table of its target gives" (`10-spec/spec.md:1066`), with the Copilot form written out (`:1067`), and C024-TS-141 asks for "the form that C024-IF-003 gives for the <target> package" (`:809`). The Copilot form is what `copilot.json:97` makes of the new source call; `opencode.json:97` keeps the variable, so the OpenCode form is the source form. The new order `sdd lint --report $ARGUMENTS` is the same in C024-IF-003 (`:1052`) and C024-TS-139 (`:786`), and the option parser takes an option before the number (`src/cli/run.ts:119`).

### CR-2 — C001-REQ-908 is said to keep its text, but its behaviour changes for a change archived in place
- **Severity:** minor
- **Refs:** C024-REQ-104, C024-TS-118, C001-REQ-908
- **Evidence:** "Keeps its text: it judges the full ID that C024-REQ-108 gives. For a change marked `archived` that still lies directly under `.sdd/`, C024-REQ-104 refuses first" — `10-spec/spec.md:102`. The living text: "IF the `--ref` value of `sdd defect add` is not an ID defined in a non-archived change, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-008`." — `.sdd/_living/CAP-tracking-archive.md:192`. The code gives `ERR-CLI-008` in that state today (`src/cli/commands.ts:355`), as the rationale of C024-REQ-104 says itself: "it changes to the error of the other five" — `10-spec/spec.md:141`.
- **Why it matters:** The implementer is not misled, because C024-IF-001 gives the order and C024-TS-118 the code. But the order stands only in the interface and in this table. After the archive, two living statements ask for different codes for the same call, and neither says which one comes first.
- **Suggested fix:** Put the order into the statement of C024-REQ-104, for example "… SHALL refuse with error `ERR-CLI-014`, ahead of `ERR-CLI-008`, and write no file". That needs no twelfth requirement.
- **Status:** resolved — re-review 1. The statement now has "SHALL refuse with error `ERR-CLI-014`, ahead of `ERR-CLI-008`, and write no file" (`10-spec/spec.md:141`). It agrees with the order of `defect add` (`:988-989`) and with C024-TS-120: a stopped change with an undefined item gives `ERR-CLI-014` (`:488`). A change under `.sdd/_archive/` is outside the condition and keeps `ERR-CLI-008` (`:142`, `:491`), as the living scenario asks (`.sdd/_living/CAP-0-1-1-fixes.md:856`).

### CR-3 — Two givens cannot be produced in the way the acceptance says
- **Severity:** minor
- **Refs:** C024-TS-137, C024-TS-101, C024-AC-110.2
- **Evidence:** (a) "Every scenario is an integration test (`node:test`, no cost) that runs the built CLI in a workspace in a temporary folder, or reads the repository." — `10-spec/spec.md:212-213`, against the row "a workspace with change \"024\" and a lint rule that throws" — `10-spec/spec.md:753`. A rule can be replaced only in process, through `rules` of `CliIo` (`src/cli/run.ts:21-22`). (b) "a workspace whose only change is the lite change `024`, made by `sdd change new \"Small fix\" --profile lite` with the running CLI" — `10-spec/spec.md:217`. In a workspace without another change that command gives the number 001 (`src/workspace/change.ts:26-35`).
- **Why it matters:** The test author has to leave the stated level or the stated fixture, and each author may do it differently.
- **Suggested fix:** (a) Use a fault that the built CLI meets, such as an `ids.json` with the content `not json`; `tests/integration/chg004/check-command.test.ts:46-49` gets `ERR-CLI-016` and exit code 3 from it. (b) Say how the number comes about, for example with a folder `023-x` that is removed after the call.
- **Status:** resolved — re-review 1. (a) The row is now `sdd check 024 --report` with "a workspace in which "ids.json" of "024" holds "not json"", exit code 3 and `ERR-CLI-016` (`10-spec/spec.md:762`); `tests/integration/chg004/check-command.test.ts:42-50` expects the same of the same fault, with empty standard output. (b) "An empty folder `.sdd/023-x`, removed after that call, gives it the number." (`:219`). The numbering counts a folder by its name alone (`src/workspace/change.ts:30-32`), and `change new` writes no registry (`src/cli/commands.ts:558-565`), so the folder leaves no trace in the fixture.

### CR-4 — No scenario shows that the coverage counts again once the phase has started
- **Severity:** minor
- **Refs:** C024-REQ-102, C024-AC-102.1, C024-AC-102.2, C024-TS-113
- **Evidence:** "WHILE a phase of a lite change is `not-started`, THE sdd CLI SHALL count no entry of an untouched template" — `10-spec/spec.md:120`. C024-TS-110 to C024-TS-112 use a phase that is `not-started`, C024-TS-113 a written `spec.md`, C024-TS-114 the gate. The state "draft, file untouched" is checked for the lint (`10-spec/spec.md:279`) and for the task count (`10-spec/spec.md:428`), not for `trace` or `check`.
- **Why it matters:** A trace that leaves out an untouched template in every phase status passes all scenarios of C024-REQ-102. It would then show `0 / 0 (100%)` for a specification that has been opened and is still empty.
- **Suggested fix:** Add one scenario to C024-AC-102.2: fixture "after G1" with `10-spec` set to `draft` and the files untouched; `sdd trace 024` prints `TR-01 Every US lists ≥ 1 REQ: 0 / 1 (0%) — missing C024-US-101` and ends with exit code 1.
- **Status:** resolved — re-review 1. C024-TS-143 is that scenario (`10-spec/spec.md:390-396`). Its line fits the label and the form of the output (`src/trace/matrix.ts:56`, `src/cli/commands.ts:430`) and the template, whose one story has an empty "Requirements" field (`plugins/architect/templates/lite/10-spec/spec.md:22`). The coverage cell (`:829`), C024-DOD-001 (`10-spec/dod.md:15`) and the count of 43 scenarios (`10-spec/dod.md:29`) include it.

### CR-5 — The table of living requirements leaves out those whose scenarios quote the changed calls
- **Severity:** minor
- **Refs:** C024-REQ-111, C004-REQ-211, C004-REQ-213, C004-REQ-307
- **Evidence:** "**Living requirements touched by this change.**" — `10-spec/spec.md:92`; the table below it (`10-spec/spec.md:95-105`) names none of the three. Their living scenarios quote the call without the option: "Then each tells the conductor to run \"sdd check <NNN>\" in its own shell call" — `.sdd/_living/CAP-quality.md:975`; also `.sdd/_living/CAP-quality.md:347` and `.sdd/_living/CAP-gates.md:738`. The specification does have their tests changed: "`tests/integration/chg004/C004-TS-223.test.ts:14` follow C024-IF-003" — `10-spec/spec.md:1177`.
- **Why it matters:** Expectations of three living scenarios change in the tests, and the one table that should account for this does not show it. A reviewer of the diff cannot tell an intended change from a weakened test.
- **Suggested fix:** Add one row: C004-REQ-211, C004-REQ-213 and C004-REQ-307 keep their text; the calls that C004-TS-220, C004-TS-223 and C004-TS-310 quote now carry `--report` (C024-IF-003).
- **Status:** resolved — re-review 1. The row is there: "the calls of `sdd check` that C004-TS-220, C004-TS-223 and C004-TS-310 quote now carry `--report` (C024-IF-003), and their tests follow" (`10-spec/spec.md:105`). A search of `.sdd/_living/` for `sdd lint`, `sdd trace` and `sdd check` followed by `<NNN>` finds these three scenarios and no other. The three test places of `10-spec/spec.md:1189-1190` are the ones that hold the old call.

## Rubric
The rows are applied to the IDs of `reviewed_ids` and the two changed places without an ID.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass |
| stories | S2 Value or outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has a requirement | pass |
| stories | S5 Out of scope stated | pass |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | pass |
| requirements | R7 Consistent | pass (CR-2 resolved) |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Values carry units and limits | pass |
| requirements | R11 Delta and evidence | pass (CR-2, CR-5 resolved) |
| requirements | R12 Priority set | pass |
| NFRs | N1 ISO 25010 category | n/a: the change has no NFR of its own |
| NFRs | N2 Metric with unit | n/a: the change has no NFR of its own |
| NFRs | N3 Threshold set | n/a: the change has no NFR of its own |
| NFRs | N4 Feasible method and environment | n/a: the change has no NFR of its own |
| NFRs | N5 Covered by a DoD item | n/a: no NFR and no item on inherited limits is in the reviewed set |
| acceptance | A1 Every requirement has an AC, every AC a scenario | pass |
| acceptance | A2 Scenarios observable and concrete | pass (CR-1, CR-3 resolved) |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases present | pass (CR-4 resolved) |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities | n/a: no new entity (`10-spec/spec.md:847`) |
| domain, interfaces, architecture | D2 Lifecycles | n/a: no new state |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass (CR-1 resolved) |
| domain, interfaces, architecture | D4 Components with ID, responsibility, requirements | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | n/a: the fix round took no new decision |
| DoD and index | O1 Every REQ and NFR covered | pass |
| DoD and index | O2 Evidence types fit the statements | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index file |

## Why no further findings
- **Stories.** Only C024-US-102 is linked. Its text did not change, and the new words in C024-REQ-104 stay inside its outcome: the same six
  commands, the same two states.
- **Requirements.** C024-REQ-104 is the only changed statement. It still has one SHALL and one outcome, the refusal. "Ahead of `ERR-CLI-008`"
  concerns `defect add` alone and contradicts neither the order of refusals in C024-IF-001 nor C005-REQ-117. C024-REQ-101, C024-REQ-102,
  C024-REQ-103, C024-REQ-110 and C024-REQ-111 are linked and unchanged, and no changed scenario asks for more than they state.
- **NFRs.** The change has none, and the fix round touched no limit.
- **Acceptance.** Each changed or new row was held against the code or the file that it describes: the faults of C024-TS-137, the output line of
  C024-TS-143, the calls and places of C024-TS-139 against the present texts under `plugins/architect/`, and both targets of C024-TS-141 against
  their mapping tables. The changed fixture serves all scenarios that start from "after G1" or "after G2" without a change in their expected
  values.
- **Domain, interfaces, architecture.** C024-IF-003 gives one form for the source and one rule for the packages. C024-COMP-005 and C024-COMP-007
  still realize the same requirements. The places that only name a command stay out, as before.
- **DoD.** The ranges of C024-DOD-001 to C024-DOD-005 together hold C024-TS-101 to C024-TS-143 without a gap or an overlap, which makes the 43
  scenarios of DOD-G-01.
