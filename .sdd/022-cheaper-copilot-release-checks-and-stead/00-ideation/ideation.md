---
id: "CHG-022"
artifact: ideation
change: "CHG-022"
phase: 00-ideation
status: draft
version: 0.2.0
created: "2026-12-30"
---
# Cheaper Copilot release checks and steadier tests — ideation

The title is the one the change was created with. Its scope is now a faster and steadier project check; the Copilot part was dropped
(C022-DEC-002).

## 1. Document control
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-30 | conductor, with the cartographer, the researcher and the options analyst | First draft; approver: P-01 |
| 0.2.0 | 2026-12-31 | conductor | Copilot part dropped (Q-core-01), faster project check added (Q-speed-01), critic findings CR-1 to CR-11 |

## 2. Problem statement

The project check `npm run check` slows down everyone who works on Architect, and it cannot always be trusted. It takes 39 minutes on the reference
machine (C021-OA-003). It runs the whole test suite twice, once in the step `tests` and once in the step `coverage`, and the lint fixtures once more
in a step of their own (`scripts/check.mjs`). No time per step is on record. Two tests fail now and then and pass on a rerun: the EBUSY failure of
`tests/integration/mcp/shell.test.ts` and `C001-TS-705` (`evidence/baseline-survey.md` §5). Their causes are not known. The first may lie in the
shipped MCP server; for the second, `scripts/test.mjs` already records 900 to 1200 ms under load against 285 ms p95 alone, at a limit of 800 ms. A coverage run that is killed leaves the shipped `sdd.mjs` modified in the working tree (survey §6).

## 3. Q&A decision record

Full text: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| Q-evidence-01 | How may a new version of the Copilot package reuse check results from an earlier version? | "Changed parts, after a trial (Recommended)"; replaced by Q-core-01 |
| Q-trial-01 | When shall the trial of the prepared test workspace run? | "After the 0.2.1 checklist (Recommended)"; no longer applies |
| Q-speed-01 | Where shall we work on speed? | "Add the check to this change (Recommended)" |
| Q-core-01 | Do we still build the lighter rule for the Copilot release checks? | "Keep the full checks (Recommended)" |

## 4. Goals and non-goals
### 4.1 Goals

- **G-1** The time of each step of `npm run check`, and of the slowest test files, is measured on the reference machine with today's scripts and
  recorded at the start of the specification. After the change, the check reports these times itself.
- **G-2** A check for daily work runs the test suite once; steps that a test starts itself do not count. Its time is measured against the full
  check on the same commit and machine. The target figure is set in the specification, from the figures of G-1.
- **G-3** The full check keeps every step it has today, and it passes before a change is archived and before a release.
- **G-4** For each of the two unsteady tests one of three endings is reached and recorded:
  - the failure is reproduced under a stated load, fixed at its cause, and absent from the same number of runs after the fix;
  - it is reproduced, but not fixed: the figures are recorded and the test is reported as open. When the cause is known and lies outside the test and
    the product, P-01 decides on the limit or the way of measuring. When the cause is not found, the limit stays (NG-3); or
  - it is not reproduced in the number of runs that the specification sets, the test logs what survey §5 asks for, and it is reported as open.
- **G-5** A coverage run that is stopped at any moment leaves the tracked files of the working tree as they were.

### 4.2 Non-goals

- **NG-1** No change of the release evidence of any package (C022-DEC-002).
- **NG-2** No automation of VS Code steps. Starting the same chat turns by script saves no credits (C022-OA-001), and a dialog still needs a person
  (C022-R-001). A mock model server is left out too: its wiring is unproven, and it shows nothing about the choices of a real model.
- **NG-3** No unsteady test is made to pass by retries, a skip or a higher limit while its cause is unknown.
- **NG-4** No test and no check step is removed.

## 5. Scope boundary

- **In scope:** `scripts/check.mjs`, `scripts/test.mjs` and the coverage step; the tests `tests/integration/mcp/shell.test.ts` and `C001-TS-705`;
  the description of both checks in `README.md`. Of making things faster, only the double run of the suite is in scope; whatever else the figures
  show becomes a note or a question to P-01.
- **Open plans:** the plan of CHG-021 keeps the full check at each commit of a source task, as approved. CHG-010 has the same rule; whether it takes
  over the daily check is settled at its revision. Plans written later may use the daily check.
- **In scope only when the cause is confirmed there:** `src/mcp/tools/shell.ts`, whose `killTree()` starts `taskkill` without waiting for it (survey
  E-18). This would be a fault of the released server, so the fix would also go into the changelog.
- **Out of scope:** the other unsteady items that survey §5 names, and the temp-folder lock failure whose test no record names.
- **Later:** the check on P-01's second machine, and a faster `sdd` CLI.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `evidence/baseline-survey.md` | What is known of the unsteady tests and the coverage step (§5, §6); what each Copilot check proves and costs (§1 to §4) | per entry |
| `research/R-001-automating-copilot-checks.md` (C022-R-001) | Can the VS Code checks run without a person? Not fully. Kept as a record | medium-high |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| C022-OA-001 | How Copilot evidence may be reused: five candidates | Kept as a record; candidate E, the full evidence, stands |
| C022-DEC-001 | Carried evidence for unchanged parts, after a trial | Superseded |
| C022-DEC-002 | Full Copilot evidence kept; the change turns to the project check | Accepted by P-01 on 2026-12-31 |

## 8. Design direction

**Measure first.** The specification starts with a measurement: each step of the check alone, with today's `--steps` option, and the durations that
the test runner prints. It uses the commit of C021-T-013, at a time when the machine is free, and is recorded in `10-spec/measurements.md`. The
implementer's session or P-01 runs it, because the command filter denies it to Architect's agents. It runs in a separate clone, because the
coverage step rewrites tracked files. The built-in report of the times is a later part of the change.

**Two checks.** The full check keeps its name, its steps and its meaning, so what names `npm run check` holds: C002-REQ-601, DOD-G-02 and, for the
coverage threshold, C001-NFR-502. A second, shorter command serves daily work: the steps of the full check without `coverage` and `fixtures`. The
lint fixtures still run, inside the step `tests`. Only the coverage threshold is missing, and the full check gives it. The daily check tests the
shipped bundles, as the step `tests` does today, because the coverage run tests bundles that are built for measuring only.

**Unsteady tests.** Each cause is settled first, with the runs that survey §5 names. The fix follows from the cause.

**Coverage.** The coverage run no longer writes to the shipped paths of the working tree. Survey §6 gives two ways: a copy of the repository, or
one override that every reader of the paths honours. The plan chooses.

**Order.** The work starts from the `scripts/test.mjs` that C021-T-013 leaves.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| A drop in coverage, or a test that fails only in coverage mode, is seen late | Medium | Medium | The full check before archive and release (G-3); the specification settles whether it is due at other points too |
| The full check is forgotten because the short one is green | Low | High | The short check says at its end that it is not the full one; archive and release ask for the full one |
| Little time is saved, because the time lies elsewhere | Medium | Medium | Measure first (G-1); P-01 sees the figures before the target is set |
| An unsteady test cannot be reproduced, or its cause is only load on the machine | Medium | Medium | Second and third ending of G-4 |
| The fix of EBUSY changes the released server | Medium | Medium | Condition in section 5; the replay and the MCP tests run on the fix |
| The change outgrows the lite limits: more than 10 requirements, or `src/mcp/` as a third module beside `scripts/` and `tests/` | Medium | Low | Count at the start of the specification and when the cause of EBUSY is known; ask P-01 before a limit is passed |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: the coverage step takes a large part of the 39 minutes] | G-1 shows it; the target of G-2 is set lower |
| [ASSUMPTION: the causes can be found on the reference machine while other work runs on it] | The runs wait until the machine is free |

P-01 has set virus scanner exclusions (`questions-log.md`, Remarks). It is not known whether the 39 minutes were measured before or after, so G-1
measures the full check again. The survey's guess that the scanner slows `C001-TS-705` is checked against the folder where that test writes its
files.

## 11. Open questions

None blocks gate G1.

| Question | Class | Owner | Needed by |
|---|---|---|---|
| What time shall the daily check take at most? | deferred | P-01 | `10-spec`, after a first measurement |
| At which points beside archive and release is the full check due? | deferred | P-01 | `10-spec` |
| How many runs, under which load, count as "not reproduced"? | deferred | P-01 | `10-spec` |
| May the 800 ms limit of the test `C001-TS-705` move when the cause is load on the machine? The same value is a default of the constitution ("Quick lint time"), which would stay | deferred | P-01 | when the cause is known |
| Coverage in a copy of the repository, or an override of the paths? | deferred | conductor | `20-plan` |

## 12. Sources

The facts of this document come from the repository at commit bffefbbb and from P-01 (`questions-log.md`). The external sources behind NG-2 are in C022-R-001, with their dates.
