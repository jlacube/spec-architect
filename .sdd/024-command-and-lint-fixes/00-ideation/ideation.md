---
id: "CHG-024"
artifact: ideation
change: "CHG-024"
phase: 00-ideation
status: draft
version: 0.2.0
created: "2026-12-31"
---
# Command and lint fixes — ideation

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-31 | conductor, with the cartographer | First draft; approver: P-01 |
| 0.2.0 | 2026-12-31 | conductor | Critic findings CR-1 to CR-13 |

## 2. Problem statement

Users of the `sdd` CLI, above all the conductor and implementers, meet small faults that cost time or let records go wrong. A lite change gets
unfilled templates at its creation. From then on `sdd lint` and `sdd check` report 13 errors on them and `sdd trace` two coverage gaps; once its
ideation is approved, `npm run check` of this repository fails too (seen with CHG-022; survey E-04, E-05, E-09). A stopped change still accepts task updates, new IDs and new defects,
although it is meant to rest (survey §4). Some plain command forms are refused: `sdd status` for one change, help after a command group, the change
number for a new defect (survey §5). Findings end a command with an error code, and the host then shows a working command as a failed call.

## 3. Q&A decision record

Full text: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| Q-profile-01, Q-kind-01 | Profile and kind? | "Lite (Recommended)", "brownfield (Recommended)" |
| Q-scope-01 | Does the fix for a specification corrected during a draft plan stay? | "Leave it to CHG-010 (Recommended)" |
| Q-phase-01 | Short phase names? | "Drop the short names (Recommended)" |
| Q-stopped-01 | Which commands refuse a stopped change? | "New work only (Recommended)" |
| Q-size-01 | Profile, with three code folders touched? | "Stay lite (Recommended)" |
| Q-template-01 | How does the unfilled template stop raising errors? | "Ignore untouched templates (Recommended)" |
| Q-report-01 | Which commands get a report option? | "lint, trace and check (Recommended)" |

## 4. Goals and non-goals
### 4.1 Goals

- **G-1** A lite change made with the present templates raises no finding and no coverage gap from its untouched templates while the phase of these
  files has not started, in `sdd lint`, `sdd trace` and `sdd check`, and `sdd status` does not count the placeholder task. Check: a fixture with a new
  lite change whose ideation is approved, and one whose approved specification does not define `REQ-101`, to which the plan template refers; on both, the three commands end with code 0 and `sdd status` counts
  no placeholder task. `frontend.test.ts:207` is the symptom that started this change and no proof, because its result depends on the changes of this
  repository.
- **G-2** Nothing else becomes silent: a file in such a phase that differs from its template is judged as today (`TS-124` and `C005-TS-175` pass
  unchanged), and `sdd gate approve` judges an untouched template as today.
- **G-3** On a stopped change, `task set`, `id next`, `id tombstone`, `change profile`, `defect add` and `defect reopen` are refused with the error that
  exists for stopped changes, and no file changes. `defect close` and the derived outputs (`check`, `trace`, `pack`, `stale check`, `status`) still
  work. `change revise`, `change stop` and `gate record` keep the behaviour of `C021-IF-001`; `gate approve`, `review-baseline` and `archive` keep their
  present refusal.
- **G-4** `sdd status <NNN>` prints the status of that one change, also with `--brief` and `--json`; for an archived change it says that it is
  archived. Together with `--write` it is refused, because `--write` always covers the whole workspace. Without a number the output stays as it is.
- **G-5** Help after a command group (`sdd defect --help`, and the same for every group) prints the usage of that group's commands and ends with code 0.
- **G-6** `sdd defect add` accepts `--change <NNN>`, and with it the short ID in `--ref` (`--change 024 --ref REQ-101`). A number that contradicts the change of `--ref` is refused.
- **G-7** `sdd lint`, `sdd trace` and `sdd check` accept `--report`: the output is the same, and findings end the command with code 0. A command that
  cannot do its work still ends with an error code. Without the option nothing changes.

### 4.2 Non-goals

- **NG-1** No change to how a specification is approved while the plan is a draft; CHG-010 has it (`C010-REQ-205`).
- **NG-2** No short phase names (`C021-REQ-301` stays).
- **NG-3** No change to gates, guards, permissions or tool lists.
- **NG-4** No change to which files a lite change gets at its creation (`C001-REQ-117` stays).
- **NG-5** No new way to resume a stopped change.

## 5. Scope boundary

- **In scope:** `src/cli/`, `src/lint/`, `src/trace/`, in `src/workspace/` the comparison with the template and the task count (`C001-REQ-905`), their
  tests and the CLI reference; `--report` in the phase and gate skills, in the auditor's text, in `/architect:lint` and in the sentence of
  `sdd-conventions` on exit codes. Through that sentence the conductor and the specialists use `--report` for their own lint runs; their agent files
  do not change, except the auditor's.
- **Out of scope:** everything under non-goals. `sdd id next --count` was on the first list and is already shipped (survey E-30).
- **Known limits that stay:** `sdd id next` starts after the numbers of the template. `sdd change profile <NNN> full` moves the template entries into
  files of the full layout, where the errors return. A lite change made with older templates, such as CHG-003, may still show errors.
- **Later:** nothing in the CLI refuses the approval of an untouched plan template; the gate summary of such a plan looks complete. This needs a new gate
  rule and goes to the revision of CHG-010, which changes the gates. A full lint of a change whose plan is stale can still fail the same test (survey §3); to be looked at again when CHG-010 is implemented.
- **Hand-over:** implementation after CHG-021, which changes the same command functions, and before CHG-010, whose revision then starts from this state.
  The place beside CHG-022 and CHG-023 is P-01's choice.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `evidence/baseline-survey.md` | What is still open, and what does each fix touch? | per entry; observed or derived is marked there |

No external research: every item concerns this repository only.

## 7. Options and decisions index

Lite profile: the analyses are sections of this document; the options as presented stand in `questions-log.md`.

| Decision | Chosen | Main reason against the others |
|---|---|---|
| Template fault | Ignore untouched templates | Creating files at phase start is large (`C001-REQ-117` and many tests); skipping whole phases hides real errors |
| Stopped changes | Refuse new work only | Refusing everything contradicts `C010-IF-001`: open defects could not be closed |
| Report option | On `lint`, `trace` and `check` | The conductor mostly runs `check`; without it most calls shown as failed would stay |
| Specification fix during a draft plan | Left to CHG-010 | It would be specified twice |
| Short phase names | Dropped | They contradict `C021-REQ-301` |
| Profile | Lite | Full costs clearly more for small fixes. P-01 accepted three code folders instead of two; with the task count and the comparison in `src/workspace/` it is four, which the gate message says |

**Template fault, scored 1 to 5.** Weights: no real finding lost 40, removes the fault everywhere 30, small change 20, simple rule 10.

| Candidate | No finding lost | Removes the fault | Small | Simple | Total |
|---|---|---|---|---|---|
| Ignore untouched templates | 5 | 4 | 4 | 3 | 4.3 |
| Create files at phase start | 5 | 5 | 1 | 4 | 4.1 |
| Skip phases that have not started | 2 | 5 | 4 | 5 | 3.6 |
| Started flag for the rules of `10-spec` only | 3 | 2 | 4 | 3 | 2.9 |
| Change the test only | 5 | 1 | 5 | 5 | 3.8 |

The first two are close: with a weight of 10 for "small change" and 40 for "removes the fault", creating the files at phase start is ahead (4.5 against
4.3). The conductor scored the candidates after P-01's answer; the size of each fix was known from the survey before.

## 8. Design direction

**Untouched templates.** One function answers "is this file an untouched template of a phase that has not started?". Lint, trace and the task count ask
it. The gate does not ask it: it judges the files of a phase as today, with the gap for the plan named in section 5. The file is compared with the template that is in force now, shipped or from
`.sdd/_templates/`. Older template texts are not recognised, as P-01's answer to Q-template-01 allows. The comparison must hold when git changed the
line endings, and when the CLI version differs that was written into the hand-off at creation. Every other difference ends the exception, a changed
name in a heading included. An ignored file raises no
finding and counts in no coverage, but its IDs still resolve references from other files, so that no new `TR-12` appears.

**Stopped changes.** One check at one place, fed by the list of writing commands (`src/cli/writing-commands.ts`), where each command says how it treats
a stopped change: refuses, works, or follows a rule of its own (revise, stop, gate record). A command added later must state it.

**Command forms.** Help, `sdd status <NNN>` and `--change` follow the forms that other commands already have. `--report` changes only the end code. The
texts named in section 5 use it where a finding is an expected result; scripts and `npm run check` never do.

**Three hosts.** Claude Code, Copilot and OpenCode share one CLI. The texts are generated from one source; a changed line can move an anchor in the
target files (survey E-39).

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| A half-filled file is taken for an untouched template, and its errors stay hidden | Low | High | Any difference in text ends the exception; the exception also ends when the phase starts; the gate ignores it |
| `--report` is used in a script, and errors pass unnoticed | Low | Medium | The output still shows the counts; a test makes sure that the project's own scripts do not use it |
| CHG-021 and CHG-010 change the same functions | High | Medium | Order: CHG-021, this change, CHG-010; the plan checks both again |
| A stopped change needs one of the refused commands for clean-up | Low | Low | `defect close` stays possible |
| Changed skill and agent texts need eval runs, which cost money and time | Medium | Low | Few, short text changes; the plan names the tier under C001-ADR-003 and stays within the approved limits |
| The specification passes 10 requirements | Medium | Low | Back to P-01, as agreed in Q-size-01 |
| This change shows the fault itself after its own G1 | High | Low | Its specification is opened as a draft right after G1, as with CHG-022 |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: the narrow exception keeps `TS-124` and `C005-TS-175` passing] | The specification adapts the exception, not the tests |
| [ASSUMPTION: no script relies on writing to a stopped change] | P-01 decides on the command concerned |
| [ASSUMPTION: one capability can hold these fixes in the living specification, as with the 0.1.1 fixes] | The specification maps each requirement to its living capability |

## 11. Open questions

None blocks gate G1.

| Question | Class | Owner | Needed by |
|---|---|---|---|
| Is this change implemented before or after CHG-022 and CHG-023? | deferred | P-01 | `20-plan` |
| Do the refusals also apply to an archived change whose folder has not moved yet (survey §4, column "in place")? | deferred | conductor, with P-01 | `10-spec` |
| Which release carries the change? | deferred | P-01 | `20-plan` |

## 12. Sources

The baseline survey at commit 3a8ce8ad, and P-01's answers (`questions-log.md`). No external source.
