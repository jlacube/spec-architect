---
artifact: critic-report
change: CHG-021
phase: 10-spec
reviewed_ids: [C021-TS-207, C021-TS-306, C021-AC-101.1, C021-AC-106.1, C021-AC-201.1, C021-AC-302.1, C021-COMP-004, C021-DOD-001, C021-DOD-012, C021-INV-03, C021-NFR-001, C021-REQ-103, C021-REQ-201, C021-REQ-401, C021-REQ-402, C021-TS-107, C021-TS-131, C021-TS-202, C021-DOD-008, C021-NFR-002, C001-REQ-914, C001-REQ-921, C004-DEC-004, C004-REQ-104, C004-REQ-109, C004-REQ-122, C004-REQ-301, C004-REQ-302, C004-REQ-308, C004-REQ-309, C020-IF-006, C020-REQ-108, C020-REQ-110, C020-REQ-113, C020-TS-137, C020-TS-138, C021-AC-103.1, C021-AC-105.1, C021-AC-401.1, C021-AC-402.1, C021-CAP-01, C021-COMP-001, C021-COMP-002, C021-COMP-003, C021-COMP-007, C021-CON-04, C021-CON-08, C021-DEC-001, C021-DEC-002, C021-DEC-003, C021-DOD-002, C021-DOD-003, C021-DOD-004, C021-DOD-005, C021-DOD-007, C021-IF-001, C021-IF-002, C021-REQ-101, C021-REQ-102, C021-REQ-104, C021-REQ-105, C021-REQ-106, C021-REQ-302, C021-REQ-405, C021-TS-101, C021-TS-102, C021-TS-103, C021-TS-104, C021-TS-105, C021-TS-106, C021-TS-108, C021-TS-109, C021-TS-115, C021-TS-120, C021-TS-128, C021-TS-129, C021-TS-130, C021-TS-132, C021-TS-201, C021-TS-203, C021-TS-204, C021-TS-205, C021-TS-302, C021-TS-304, C021-TS-305, C021-US-102, C021-US-201, C021-US-401, C021-US-402]
---
# Critic report — CHG-021 10-spec

**Re-review 1, after fix round 1.** Input pack: `packs/10-spec-review-20261230-135040.md`. The first review covered the whole phase
(`reviewed_ids: all`, tree at commit 5646aac5). Before this report was written, `sdd lint 021 --phase 10-spec` (CLI 0.2.0) gave 0 findings
and `sdd trace 021` gave TR-01 to TR-05 at 100 %.

**Paths.** A path without a folder in front is relative to this `10-spec/`. "C010" is `.sdd/010-reliable-records-and-role-tools/10-spec/`.
The evidence lines of CR-1 to CR-12 are those of the first version; each Status gives the present lines.

**Limits.**
- Every statement on what 0.2.0 does is a reading of the code. No test was run.
- The pack shows no change in an interface file, because only the registry rows carry the interface IDs. So the four files of
  `50-interfaces/` were read in full.
- The linked IDs of other changes were checked only as this spec cites them.

## Summary

| | blocker | major | minor |
|---|---|---|---|
| Open now | 0 | 0 | 2 |
| First review, all resolved | 0 | 2 | 10 |

CR-1 to CR-12 are resolved. CR-13 and CR-14 are new and open. The parts that the three authors wrote agree with each other:
- **After a Stop** there is one reading in C021-REQ-101, C021-TS-107, `sdd-cli-delta.md`, `gate-delta.md` §2 and §4, and C021-INV-03.
- **The action of the warning** is the same in C021-REQ-201, C021-TS-202, `errors.md` §1 and the four examples of `gate-delta.md` §1.
- **The order of the refusals** in "Gate events" is that of `src/cli/run.ts:148-155` and `src/cli/commands.ts:227` and `:248-252`.
- **Counts.** `00-index.md` (53 TS, 1 NFR, 11 DOD) and the size table in `10-context/scope.md` (7 stories, 16 requirements) match the files.

**For P-01 at G2:** C021-DEC-001 says that the warning tells the other change to carry the content over. Since CR-3 that holds for a MODIFIED
citation only; the rationale of C021-REQ-201 gives the reason.

## Findings

### CR-1 — C021-DOD-001 asks for TS IDs that six tests will not carry
- **Severity:** major
- **Refs:** C021-DOD-001, C021-REQ-103, C021-TS-115, C021-TS-116, C021-TS-117, C021-TS-118, C021-TS-119, C021-TS-120
- **Evidence:** "Every scenario of C021-CAP-01 passes in the `npm run check` run on REF-WIN, in a test that carries its TS ID" — `70-dod.md:18`; "run them unchanged and keep their file names and titles" — `20-capabilities/CAP-01-gates/acceptance.md:285-286`
- **Why it matters:** The six tests name C004-TS-315 to C004-TS-319 and C004-TS-332 only. If they stay unchanged, C021-DOD-001 cannot be met; if they are changed, the acceptance note is false. CHG-020 had the same case and solved it with an item of its own (C020-DOD-019), which has no counterpart here.
- **Suggested fix:** In `70-dod.md`, add to C021-DOD-001: "C021-TS-115 to C021-TS-120 are run by the unchanged tests that `CAP-01-gates/acceptance.md` names; the report maps each of them to its test".
- **Status:** resolved — re-review 1. "C021-TS-115 to C021-TS-120 are run by the unchanged tests that `20-capabilities/CAP-01-gates/acceptance.md` names; the report maps each of them to its test" (`70-dod.md:18`). The six test files exist, with a case for each Examples row.

### CR-2 — After a Stop during a correction, requirement and contracts disagree on the suspended window
- **Severity:** major
- **Refs:** C021-REQ-101, C021-TS-107, C021-IF-001, C021-IF-002, C021-INV-03
- **Evidence:** "runs for a phase of an active change whose phase window is suspended" — `20-capabilities/CAP-01-gates/requirements.md:17`; "With usage reading on and an open window of the phase, active or suspended, one of:" — `50-interfaces/sdd-cli-delta.md:125`; "A Stop does not close the suspended window of a later phase, and the requests of that window count in no entry." — `50-interfaces/gate-delta.md:99`
- **Why it matters:** Stop a change while `10-spec` is being corrected, then run `sdd gate show <NNN> 20-plan`. By the contracts the `20-plan` window is still open and suspended, so the `Measured` line appears and the `Target` lines add its figures. The requirement covers active changes only, and 0.2.0 prints no `Measured` line then: `events?.at(-1)?.event === "stop" ? null : windowsAt(windows, now).active` (`src/usage/index.ts:279`). C021-TS-107 has no row for a stopped change, so both readings pass every test.
- **Suggested fix:** Say in `sdd-cli-delta.md` ("Output of `estimate`") and in `gate-delta.md` §2 that a change whose last gate event is a Stop has no open window for these lines, as in 0.2.0. Add a row "stopped during the correction" for both commands to C021-TS-107.
- **Status:** resolved — re-review 1. "the last gate event of the change is a Stop: then no window is open, neither the active one nor a suspended one" (`50-interfaces/sdd-cli-delta.md:134`). `50-interfaces/gate-delta.md:78-79` and `:103-104` and `40-domain/state-machines.md:32-33` say the same. C021-TS-107 has the row for both commands (`20-capabilities/CAP-01-gates/acceptance.md:122-123`), and its values fail an implementation that adds the suspended window (`:125-126`).

### CR-3 — The warning gives the MODIFIED advice for a REMOVED and a RENAMED citation too
- **Severity:** minor
- **Refs:** C021-REQ-201, C021-TS-202, C021-DEC-001
- **Evidence:** "| MODIFIED C001-REQ-101 | full    | REMOVED C001-REQ-101  | cite the new requirement and carry over its content       |" — `20-capabilities/CAP-02-tracking-archive/acceptance.md:48`; the RENAMED row is `:49`
- **Why it matters:** Only a MODIFIED citation replaces the entry, so only there content has to be carried over. A REMOVED citation deletes the entry (`src/archive/plan.ts:337-344`): its author has to decide whether the new requirement should go as well. A RENAMED one keeps the body (`:346-347`). In both cases there is nothing to carry over.
- **Suggested fix:** Keep the approved sentence of C021-DEC-001 for MODIFIED. For REMOVED, for example: "cite the new requirement only if it is to be removed too". For RENAMED: "cite the new requirement". Change C021-REQ-201, C021-TS-202 and the `<action>` rule in `50-interfaces/errors.md:18` together.
- **Status:** resolved — re-review 1. The action now depends on both tags, with the same result in `20-capabilities/CAP-02-tracking-archive/requirements.md:18`, `acceptance.md:47-52`, `50-interfaces/errors.md:25-28` and `50-interfaces/gate-delta.md:39-42`. One pair of tags has no row in C021-TS-202, which is CR-13.

### CR-4 — Nothing checks the pack writer's own label rule
- **Severity:** minor
- **Refs:** C021-REQ-302, C021-CON-07, C021-COMP-005, C021-TS-304, C021-TS-305, C021-DOD-003
- **Evidence:** "on the command line it can never fire, so only a unit test shows it" — `60-architecture/architecture.md:135`; "The pack writer checks the whole label itself and does not rely on its caller" — `60-architecture/constraints.md:15`
- **Why it matters:** C021-TS-304, C021-TS-305 and C021-DOD-003 pass when the writer has no check at all. The decision of §6.1 can be left out and no gate notices.
- **Suggested fix:** Add to C021-AC-302.1 in `CAP-03-workspace/acceptance.md` a scenario at unit level: the writer, called with the label `../x`, fails with ERR-CLI-016 and creates neither `packs/` nor a file.
- **Status:** resolved — re-review 1. C021-TS-306 calls the writer with `../x` and expects ERR-CLI-016, no `packs/` and no file (`20-capabilities/CAP-03-workspace/acceptance.md:121-125`). The message fits `50-interfaces/errors.md:40`, and the label stays inside the temporary folder (`acceptance.md:128-129`).

### CR-5 — No scenario covers the warning when an interrupted archive is resumed
- **Severity:** minor
- **Refs:** C021-REQ-201, C021-TS-201, C021-IF-002
- **Evidence:** "| archive | active, or archived with its folder still directly under `.sdd/` | MODIFIED or REMOVED | MODIFIED, REMOVED or RENAMED |" — `50-interfaces/gate-delta.md:26`
- **Why it matters:** The gate side asks for an active change; the archive side also takes an interrupted archive. Every scenario of C021-REQ-201 has change 004 active, so code that asks for `active` on both sides passes.
- **Suggested fix:** In `CAP-02-tracking-archive/acceptance.md`, add a scenario or a row: change 004 has an interrupted archive; `sdd archive 004` prints the warning and completes the archive.
- **Status:** resolved — re-review 1. C021-TS-207 is that scenario (`20-capabilities/CAP-02-tracking-archive/acceptance.md:94-100`). Its starting state is one that 0.2.0 can leave: the status is the last write before the move (`src/archive/plan.ts:416-422`, `src/archive/apply.ts:18-25`).

### CR-6 — The title of C021-TS-131 states another count than the contract
- **Severity:** minor
- **Refs:** C021-TS-131, C021-REQ-106, C021-IF-002
- **Evidence:** "several overlaps give one line for each living requirement and other change" — `20-capabilities/CAP-01-gates/acceptance.md:466`; "One overlap per living requirement, citing requirement here and citing requirement there" — `50-interfaces/gate-delta.md:29`
- **Why it matters:** When two requirements of one change cite the same living requirement, the title gives one line and the contract two. No lint rule excludes that case, and no scenario shows it.
- **Suggested fix:** Change the title to the contract's rule, and give change 009 a second requirement that cites the first living requirement of the table, with a row of its own.
- **Status:** resolved — re-review 1. The title has the contract's rule, `C009-REQ-005` is the second citation, and the five rows are the overlaps that the Deltas of the scenario give (`20-capabilities/CAP-01-gates/acceptance.md:472-485`).

### CR-7 — The list for CHG-010 misses one place, and C021-DOD-012 describes a second list
- **Severity:** minor
- **Refs:** C021-DOD-012, C021-REQ-105, C010-IF-003
- **Evidence:** "a repeated Stop is no gate event: no decision entry, no lock, no log check" — `50-interfaces/README.md:41`; "A review record lists what the revision of CHG-010 has to take over from this change: the overlap line of the gate summary, a repeated Stop without a decision entry (C021-DEC-002), and each contract row where `evidence/spec-evidence.md` §4 finds a difference" — `70-dod.md:29`
- **Why it matters:** The rule that `gate record` and `change stop` end with ERR-CLI-028 on a failed log check stands in C010-IF-003 §3 (C010 `50-interfaces/state-log.md:48-49`). Item 3 asks for "no log check" but names only §4 of that file, so the revision can leave §3 contradicting C021-REQ-105. The README calls itself "The one list" (`README.md:34`), while C021-DOD-012 sets other content.
- **Suggested fix:** Add "C010-IF-003 §3, the sentence after the table" to item 3. Reword C021-DOD-012: the record confirms that `50-interfaces/README.md` §3 is complete and has been handed to the revision of CHG-010.
- **Status:** resolved — re-review 1. Item 3 names "C010-IF-003 §3, the sentence after the table" (`50-interfaces/README.md:41`), and C021-DOD-012 points to the one list (`70-dod.md:28`). Each difference with CHG-010 in `evidence/spec-evidence.md` §4 is covered there.

### CR-8 — Two output texts for W1 and W2 do not fully match 0.2.0
- **Severity:** minor
- **Refs:** C021-IF-001, C021-GOAL-06
- **Evidence:** "`record lines skipped: <n>`, only when the record holds lines that do not parse." — `50-interfaces/sdd-cli-delta.md:109`; "`Measured (open window since <time>): not measured`, when the transcript folder is missing." — `50-interfaces/sdd-cli-delta.md:128`
- **Why it matters:** G-6 asks that the new texts describe what the CLI prints.
  - 0.2.0 also counts lines that parse and break the entry format: "Lines that do not parse or do not match C004-IF-002" (`src/usage/record.ts:104`).
  - When the transcript folder is missing and only a transcript gives the opening (first pass of `00-ideation`), `estimate` prints no `Measured` line and `measured` is null (`src/usage/index.ts:401-403`). The text for `usage` names this case (`sdd-cli-delta.md:104-105`); the text for `estimate` does not.
- **Suggested fix:** Item 6 of `usage`: "lines that do not parse or do not match C004-IF-002". Item 3 of `estimate` and the `null` case of `--json`: add that a window whose opening cannot be told without the transcripts gives no line and `null`.
- **Status:** resolved — re-review 1. `50-interfaces/sdd-cli-delta.md:111-112` (skipped lines, empty ones not counted), `:135-136` (opening that cannot be told) and `:144` (`null`) match `src/usage/record.ts:116-127` and `src/usage/index.ts:401-411`.

### CR-9 — Exit codes and the order of refusals leave one case out each
- **Severity:** minor
- **Refs:** C021-IF-001, C021-REQ-201, C021-REQ-104
- **Evidence:** "| 2 | Usage error or refused operation: ERR-CLI-002, ERR-CLI-003, ERR-CLI-014, ERR-CLI-023, ERR-CLI-037 |" — `50-interfaces/sdd-cli-delta.md:81`; "**Without the change:** usage errors and the text check (ERR-CLI-037), in the order of C020-IF-005." — `50-interfaces/sdd-cli-delta.md:54`
- **Why it matters:**
  - Row 0 now covers `sdd archive` through WARN-CLI-007, but row 2 omits its refusal ERR-CLI-009, which the `archive` row (`:47`) names.
  - Step 1 puts every usage error before the change lookup. 0.2.0 judges the value of `--kind` after it: `record(gateContext(ctx), "revise", ctx.values["reason"] as string, testToday(ctx), kindOf(ctx), hook);` (`src/cli/commands.ts:227`). For a change under `_archive/` with `--kind fix`, 0.2.0 gives ERR-CLI-014 and the contract ERR-CLI-003, though the file says that nothing else changes.
- **Suggested fix:** Add ERR-CLI-009 to row 2. In step 1, except the value of `--kind`: it is judged after the lookup and before the status check, as in 0.2.0. C021-TS-123 stays true.
- **Status:** resolved — re-review 1. Row 2 has ERR-CLI-009 (`50-interfaces/sdd-cli-delta.md:83`). Steps 1 and 2 (`:54-57`) give the order of 0.2.0: missing option, text check (`src/cli/run.ts:148-149`), `--decision` and `--kind` with a Stop (`src/cli/commands.ts:248-250`), lookup, value of `--kind` (`:227`, `:252`). `src/gate/gate.ts:274` checks neither option, so the new status check in `record()` comes last. C021-TS-123 stays true.

### CR-10 — C021-TS-403 tests more than C021-REQ-402 states
- **Severity:** minor
- **Refs:** C021-REQ-402, C021-TS-403
- **Evidence:** "THE repository SHALL NOT call a published version `not yet tagged` in a heading of `CHANGELOG.md`." — `20-capabilities/CAP-04-packaging-safety/requirements.md:27`; "Then no heading holds "not yet tagged", in upper or lower case" — `20-capabilities/CAP-04-packaging-safety/acceptance.md:46`
- **Why it matters:** The statement allows the words for a version that is not published yet; the test fails on them. The rationale wants the stricter rule ("its heading has to leave the words out from the start"). Both texts become living, so the next release meets the contradiction.
- **Suggested fix:** Statement: "THE repository SHALL NOT use the words `not yet tagged` in a heading of `CHANGELOG.md`."
- **Status:** resolved — re-review 1. The statement is the suggested one (`20-capabilities/CAP-04-packaging-safety/requirements.md:25`), and the rationale includes a version that is not published yet (`:26`).

### CR-11 — Notes to the writer would become living text
- **Severity:** minor
- **Refs:** C021-REQ-103, C021-REQ-401
- **Evidence:** "the archive replaces the whole living entry, so step 4 carries over all scenarios of C020-AC-113.1 with the notes under them" — `20-capabilities/CAP-01-gates/requirements.md:41`; "so step 4 carries over both scenarios of C004-AC-122.1" — `20-capabilities/CAP-04-packaging-safety/requirements.md:22`
- **Why it matters:** The work is done, so these are no open items. The archive keeps the field `Open items` (for example `.sdd/_living/CAP-gates.md:204`), and "step 4" means nothing there.
- **Suggested fix:** Delete both `Open items` fields. The scenario mapping already stands in the acceptance files.
- **Status:** resolved — re-review 1. No requirement has the field any more. The deletion also took the empty line before the headings of C021-REQ-104 (`20-capabilities/CAP-01-gates/requirements.md:41`) and C021-REQ-402 (`20-capabilities/CAP-04-packaging-safety/requirements.md:22`). That has no effect: lint is clean, and the archive cuts entries at the headings (`src/archive/plan.ts:80`).

### CR-12 — The spec is larger than the estimated size, and one NFR goes beyond the ideation
- **Severity:** minor
- **Refs:** C021-NFR-002, C021-DOD-008
- **Evidence:** "**Size:** about 2 stories, 6 to 8 requirements, 4 modules (conductor's estimate at creation)." — `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/00-ideation/ideation.md:102`; "| **Total** | | **7** | **16** | **16** | **51** |" — `00-index.md:46`; "≤ the baseline: the median over 10 runs, in ms, of `sdd lint` on the same fixture in the same session" — `30-nfr/nfr.md:38`
- **Why it matters:**
  - The spec has 7 stories and 16 requirements, and no file sets that against the estimate. Most of the growth is justified: six requirements are on the release that P-01 chose, and nine scenarios are only carried over.
  - C021-NFR-002 is not justified by the ideation. That names one time risk, the older transcripts of D2 (§9), which C021-NFR-001 covers. The threshold is a full lint, so `sdd gate show` could become slower by that whole time and still pass. The NFR costs a benchmark with two CLI versions for a check that reads a few files.
- **Suggested fix:** Remove C021-NFR-002 and C021-DOD-008, or give a threshold that a slow check would miss. State the size against the estimate in `10-context/scope.md` §1, so that P-01 sees it at G2.
- **Status:** resolved — re-review 1. Both IDs are removed and retired in the ledger (`ids.json:6-7`), and no other file of `10-spec/` names them. `10-context/scope.md:29-39` sets 7 stories and 16 requirements against the estimate, with a reason for each part.

### CR-13 — One pair of tags of the new action rule has no test
- **Severity:** minor
- **Refs:** C021-TS-202, C021-REQ-201
- **Evidence:** "after a REMOVED by this archive, cite the living requirement no more, whatever the tag of the citation" — `20-capabilities/CAP-02-tracking-archive/requirements.md:18`; "| REMOVED C001-REQ-101  | full    | REMOVED C001-REQ-101  | cite "C001-REQ-101" no more, and names no new requirement                                          |" — `20-capabilities/CAP-02-tracking-archive/acceptance.md:52`, the last row
- **Why it matters:** Since the fix of CR-3 the action depends on both tags, which gives six pairs. C021-TS-202 has five of them; REMOVED here with RENAMED there is missing. Code that looks at the tag of the other change first would tell a RENAMED citation to cite a new requirement that does not exist, and every test would pass.
- **Suggested fix:** Add a row to C021-TS-202: REMOVED C001-REQ-101, full, RENAMED C001-REQ-101, with the action of the other two REMOVED rows.
- **Status:** open

### CR-14 — The benchmark of `sdd gate show` compares two runs that do different work
- **Severity:** minor
- **Refs:** C021-NFR-001, C021-DOD-007
- **Evidence:** "on the same workspace and transcripts without the Revise of the earlier phase" — `30-nfr/nfr.md:28`; "so the suspended case has no reason to take longer" — `30-nfr/nfr.md:31`
- **Why it matters:** With an open correction, `sdd gate show` also runs the correction check, which reads the whole change again: `if (!open) return [];`, then `const graph = buildChangeGraph(ctx.changeDir);` (`src/gate/gate.ts:74-76`). The baseline has no Revise, so it skips that work. 0.2.0 has the same difference, so the threshold could be missed for a reason that is not the older transcripts. I passed this NFR in the first review; the pack lists it as modified without showing which line changed. How much time the check takes was not measured.
- **Suggested fix:** Say in the Method that the Revise of the fixture has the kind `revision`. The window is suspended in the same way, and no correction check runs.
- **Status:** open

## Rubric

Applied to the reviewed IDs. A row that depends on the whole phase keeps the result of the first review.

| Rubric | Item | Result |
|---|---|---|
| Stories | S1 persona is a defined P-ID | pass |
| Stories | S2 value stated | pass |
| Stories | S3 INVEST | pass: C021-US-102 joins D3 and D4, which C021-CON-03 justifies |
| Stories | S4 at least one REQ | pass: 7 of 7 |
| Stories | S5 out of scope stated | pass |
| Stories | S6 traces to the ideation | pass |
| Requirements | R1 singular | pass: C021-REQ-201 has four cases of one outcome, the warning |
| Requirements | R2 testable | pass |
| Requirements | R3 unambiguous | pass (CR-10 resolved) |
| Requirements | R4 EARS pattern | pass |
| Requirements | R5 implementation-free | pass |
| Requirements | R6 complete | pass (CR-2 resolved) |
| Requirements | R7 consistent | pass (CR-2, CR-3, CR-10 resolved) |
| Requirements | R8 feasible | pass |
| Requirements | R9 necessary | pass (CR-12 resolved) |
| Requirements | R10 measurable units | pass |
| Requirements | R11 delta and evidence | pass: C021-REQ-103 and C021-REQ-401 cite the living ID and evidence |
| Requirements | R12 priority | pass |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 metric with unit | pass |
| NFRs | N3 threshold | pass: a measured baseline |
| NFRs | N4 feasible method and environment | CR-14 |
| NFRs | N5 covered by the DoD | pass: C021-DOD-007 |
| Acceptance | A1 every REQ has an AC, every AC a scenario | pass by trace (CR-4 resolved) |
| Acceptance | A2 concrete values | pass |
| Acceptance | A3 one behaviour per scenario | pass |
| Acceptance | A4 error, boundary and abuse cases | CR-13 (CR-2, CR-5, CR-6 resolved) |
| Acceptance | A5 `n/a` justified | pass |
| Domain, interfaces, architecture | D1 entities and terms | pass |
| Domain, interfaces, architecture | D2 lifecycle with table | pass: C021-INV-03 agrees with C021-IF-002 §2 |
| Domain, interfaces, architecture | D3 interfaces and errors | pass (CR-2, CR-7, CR-8, CR-9 resolved) |
| Domain, interfaces, architecture | D4 components realize every REQ | pass |
| Domain, interfaces, architecture | D5 decisions with alternatives | pass |
| DoD | O1 every REQ and NFR covered | pass by trace |
| DoD | O2 evidence types fit | pass (CR-1, CR-7 resolved) |
| DoD | O3 global items referenced | pass |
| Index | X1 navigation only | pass: counts match the files |
| Ideation and plan rubrics | all rows | n/a: another phase |

## Why no further findings

Two findings are new, so each rubric section states what was checked in the reviewed set.

- **Stories.** No story changed. The four linked ones still fit their requirements, including the action by tag in C021-US-201.
- **Requirements.** Four requirements changed. The new statements of C021-REQ-201 and C021-REQ-402 were read against their scenarios, the
  contracts and the code; C021-REQ-103 and C021-REQ-401 no longer have the note of CR-11.
- **NFRs.** One is left. No other file of `10-spec/` refers to the removed one, and the time risk of ideation §9 is still covered.
- **Acceptance.** The values of the new rows of C021-TS-107 follow from C021-TS-102; the five rows of C021-TS-131 were counted from the
  Deltas; C021-TS-207 and C021-TS-306 were compared with the archive and pack code.
- **Domain, interfaces, architecture.** The four interface files, the state rules and the component catalogue were read in full and
  compared with each other and with `src/cli/`, `src/gate/`, `src/usage/` and `src/archive/`.
- **DoD and index.** C021-DOD-001 and C021-DOD-012 can be decided by a reviewer, no item refers to a removed ID, and the index counts are
  right.
