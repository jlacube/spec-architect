---
id: "C021-SPEC-EVIDENCE"
artifact: spec/evidence
change: "CHG-021"
phase: 10-spec
status: draft
---
# CHG-021 — Approved texts that the 0.2.1 fixes touch

Cartographer record of 2026-12-30 at commit 5646aac5 (step 2 of `10-spec`, also for step 3). Numbering continues
`00-ideation/evidence/baseline-survey.md` (last entry E-40); the code was not surveyed again. Layers: ripwire is absent
(survey); every entry is grep or a file read over `.sdd/`, and over a few test and command files that pin a spec text.
Serena and LSP were not used. Facts and a reading of them; no wording is proposed. "Statement" columns shorten the living text.

## 1. Result per behaviour

| Behaviour | Living requirement that would become false | Living coverage, and candidate tag |
|---|---|---|
| D1 unknown phase refused, pack only in `packs/` | none (C004-REQ-404: edge only, §2.2) | none states it: ADDED (E-50 to E-52) |
| D2 figures during a correction | none; the code departs from C004-REQ-313 | covered by C004-REQ-313, C004-REQ-116, C004-REQ-117; no scenario of the correction case: ADDED, or MODIFIED to add one (E-46 to E-49) |
| D3 phase of a Stop | none | no living requirement states the phase of a Stop's entry or Gate log row; only the contract does: ADDED, or MODIFIED C004-REQ-104 (E-44, E-45) |
| D4 revise of a stopped change refused | C020-REQ-113 (E-43). The ideation §5 does not list it | MODIFIED C020-REQ-113, or an ADDED unwanted-behaviour requirement that states the exception |
| D4 repeated stop does nothing | none for a first stop (C001-REQ-815, E-42) | not stated anywhere living: ADDED, or MODIFIED C001-REQ-815 |
| Overlap warning at archive | none | none: ADDED (E-55) |
| Overlap line in the gate summary | none | none: ADDED, as C021-DEC-001 says (E-56) |
| Release: CHANGELOG entry of 0.2.1 | C004-REQ-122 (E-41) | MODIFIED |
| Release: 0.2.0 wording, three "not yet tagged" headings | none (E-61) | none: ADDED if the spec states it |
| Release: Copilot notes show both names | none; C002-REQ-304 holds (E-60) | none states the displayed name: ADDED if the spec states it |
| Release: packages of 0.2.1 | none (C005-REQ-118 and C005-REQ-119 name 0.1.1 only) | none for 0.2.1: ADDED if the spec states it |

## 2. Living requirements

No entry below is cited by a Delta of an active change, except C001-REQ-801 (§3).

### 2.1 Would become false, or is overridden

| Requirement | File:line | Statement in one line | All AC and TS of the entry | Why it is touched |
|---|---|---|---|---|
| C004-REQ-122 Release notes of three changes | `.sdd/_living/CAP-cost-and-token-efficiency.md:906` | THE next release notes SHALL contain the notes of CHG-004, CHG-006 and CHG-007 | C004-AC-122.1: C004-TS-148 (test), C004-TS-149 (`@review`) | "next release" after 0.2.0 is 0.2.1, and C004-TS-148 reads the entry of the `plugin.json` version. A replacement has to carry both scenarios (E-41) |
| C020-REQ-113 Revise command, confirmed through the question tool | `.sdd/_living/CAP-gates.md:342` | WHEN `/architect:revise` runs (confirmed on a scheduling host), THE sdd CLI SHALL set the phase `in-revision`, later approved phases `stale`, and log reason and kind | C020-AC-113.1: C020-TS-139, C020-TS-140, C020-TS-141, C020-TS-142, C020-TS-143, C020-TS-144, C020-TS-145 | the statement has no condition on the change status; C021-DEC-002 refuses the revise of a stopped change and of an `archived` change outside `_archive/` (E-43) |

### 2.2 Related; the statement stays true

| Requirement | File:line | Statement in one line | All AC and TS of the entry | Why it is related |
|---|---|---|---|---|
| C001-REQ-815 Stopping a change | `.sdd/_living/CAP-gates.md:477` | WHEN P-01 chooses Stop at a gate, THE sdd CLI SHALL set `status: stopped` with reason and date | C001-AC-815.1: C001-TS-817 (`@eval`) | the repeated stop keeps the first reason and date; the ideation §5 lists this entry as changing (E-42) |
| C004-REQ-104 Usage entry at each gate event | `.sdd/_living/CAP-cost-and-token-efficiency.md:98` | WHERE usage reading is on, WHEN the CLI records a gate event, it SHALL append one entry | C004-AC-104.1: C004-TS-106, C004-TS-107, C004-TS-108, C004-TS-157, C004-TS-158 | D3; a refused revise and a repeated stop record no event (E-44) |
| C004-REQ-313 Measured figures beside the range | `.sdd/_living/CAP-gates.md:809` | WHERE usage reading is on, `gate show` SHALL print the figures of the phase's open window beside the range | C004-AC-313.1: C004-TS-326, C004-TS-327, C004-TS-328, C004-TS-329 | D2: a suspended window is an open window (E-46, E-49) |
| C004-REQ-116 Notice when the top is passed | `.sdd/_living/CAP-cost-and-token-efficiency.md:718` | WHILE usage reading is on and a window is open, the conductor SHALL run the estimate at the end of each step, so that its output tells when the total is above the top | C004-AC-116.1: C004-TS-136 (`@eval`), C004-TS-137 | D2 (E-47) |
| C004-REQ-117 Target check at G3 | `.sdd/_living/CAP-cost-and-token-efficiency.md:748` | WHERE reading is on and baseline entries exist, `gate show 20-plan` SHALL show total, working time and `sdd` calls from the first window to that gate against the thresholds | C004-AC-117.1: C004-TS-138, C004-TS-139, C004-TS-152, C004-TS-140 | D2: today a suspended `20-plan` window is left out (E-48) |
| C004-REQ-402 Changed IDs since a baseline | `.sdd/_living/CAP-workspace.md:907` | WHEN the changed-IDs verb runs for a phase against a baseline, the CLI SHALL print added, modified and removed IDs with linked IDs | C004-AC-402.1: C004-TS-405, C004-TS-406, C004-TS-407, C004-TS-408, C004-TS-409 | D1: says nothing about an unknown phase (E-50) |
| C004-REQ-404 Missing baseline | `.sdd/_living/CAP-workspace.md:998` | IF the named baseline does not exist, THEN the CLI SHALL refuse with an error that names it | C004-AC-404.1: C004-TS-413, C004-TS-414 | D1 edge: an unknown phase with `approval` or `review` gives ERR-CLI-023 today and ERR-CLI-003 after the fix (E-51) |
| C004-REQ-405 Input pack; C004-REQ-406 Packs outside hash, lint, trace | `.sdd/_living/CAP-workspace.md:1033`, `:1076` | the pack verb SHALL write one pack; packs SHALL be generated files outside hash, stale check, lint, trace | C004-AC-405.1: C004-TS-415, C004-TS-416, C004-TS-417. C004-AC-406.1: C004-TS-418, C004-TS-419, C004-TS-420, C004-TS-421 | D1: neither statement says where a pack lies (E-52) |
| C005-REQ-117 Writing subcommands refuse an archived change | `.sdd/_living/CAP-0-1-1-fixes.md:814` | IF a writing subcommand names an archived change, THEN the CLI SHALL refuse with exit 2 and write nothing | C005-AC-117.1: C005-TS-149, C005-TS-150, C005-TS-166 | D4: "archived" there is the folder under `_archive/`; the interrupted archive is not in it (E-53, E-73) |
| C001-REQ-924 Interrupted archive completes on re-run | `.sdd/_living/CAP-tracking-archive.md:482` | IF `archive` runs after an interrupted run, THEN the CLI SHALL complete it; a `stopped` change is refused | C001-AC-924.1: C001-TS-925 | D4 protects this path; unchanged (E-54) |
| C001-REQ-914, C001-REQ-915, C001-REQ-916, C001-REQ-917, C001-REQ-920, C001-REQ-921 archive operations and dry run; C005-REQ-112 preconditions | `.sdd/_living/CAP-tracking-archive.md:338`, `:356`, `:375`, `:393`, `:447`, `:465`, `:274` | apply ADDED, MODIFIED, REMOVED, RENAMED; move the folder; print every planned operation without writing; refuse on unmet preconditions | C001-AC-914.1: C001-TS-915. C001-AC-915.1: C001-TS-916. C001-AC-916.1: C001-TS-917. C001-AC-917.1: C001-TS-918. C001-AC-920.1: C001-TS-921. C001-AC-921.1: C001-TS-922. C005-AC-112.1: C005-TS-134, C005-TS-135, C005-TS-136, C005-TS-137 | overlap warning: none mentions warnings or other changes (E-55) |
| C001-REQ-801 Gate summary command | `.sdd/_living/CAP-gates.md:52` | WHEN `gate show` runs, the CLI SHALL print the summary of C001-IF-13 §1 (listed items) | C001-AC-801.1: C001-TS-801 | overlap line; CHG-004 added its lines by new requirements, not by changing this one (E-56) |
| C002-REQ-304 Install notes in the Copilot package | `.sdd/_living/CAP-copilot-target.md:103` | the notes name prerequisites, install, settings, session type, start and the `/architect:<name>` commands | C002-AC-304.1: C002-TS-306 | Copilot wording; stays (E-60) |

C002-TS-329 (`@manual-vscode`, `.sdd/_living/CAP-copilot-target.md:660`) belongs to C002-REQ-317 (`:640`, C002-AC-317.1:
C002-TS-328, C002-TS-329). C021-DEC-003 and the ideation §5 leave it unchanged.

### 2.3 Scenarios that depend on the line numbers of the archive command text

The ideation §5 puts the archive command text in scope. Two living scenarios pin its lines (E-57 to E-59):

| Scenario | Requirement | What it pins | Effect of an added line in `commands/archive.md` |
|---|---|---|---|
| C002-TS-131 (`.sdd/_living/CAP-target-generator.md:672`) | C002-REQ-118 (`:663`, C002-AC-118.1: C002-TS-131, C002-TS-132) | AskUserQuestion on line 15 | a line added above line 15 makes the rows false |
| C002-TS-120 (`.sdd/_living/CAP-target-generator.md:465`) | C002-REQ-112 (`:446`, C002-AC-112.1: C002-TS-119, C002-TS-120, C002-TS-673) | a wiring heading on line 20 of an 18-line file | any added line moves it |

An edit inside existing lines moves neither.

## 3. CHG-010 (the one active change with modifying Deltas)

Its twelve cited IDs (E-62): C001-REQ-710, C001-REQ-720, C001-REQ-801, C001-REQ-803, C001-REQ-807, C001-REQ-808,
C001-REQ-809, C001-REQ-816, C001-REQ-817, C001-REQ-907, C002-REQ-503, C005-REQ-121.

- Shared with this change: C001-REQ-801 only (C010-REQ-208, E-63), and only if 0.2.1 modifies it.
- None of C001-REQ-815, C004-REQ-104, C004-REQ-116, C004-REQ-117, C004-REQ-122, C004-REQ-313, C004-REQ-402, C004-REQ-404 or
  C020-REQ-113 is cited.
- The contract collisions are in §4 (E-64 to E-67) and §5 (E-68).

## 4. Contract rows

C004 = `.sdd/_archive/004-cost-and-token-efficiency/10-spec/50-interfaces/`; C001 =
`.sdd/_archive/001-architect-agent-suite/10-spec/`; C010 = `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/`.
The archived files are not edited (ideation §8). C002 `sdd-cli-delta.md` names none of the commands concerned.

### 4.1 D1

| Old: where and what it says | New behaviour (source) | CHG-010 on the same |
|---|---|---|
| C004 `sdd-cli-delta.md:11-13`: nothing is written outside `.sdd/` | stands; G-1 adds the `packs/` limit | `sdd-cli-delta.md:11-12` keeps the write discipline |
| C004 `sdd-cli-delta.md:36-39`: `<phase>` is one of three; ERR-CLI-003 is stated for `--since`, `--count`, `--kind` | every `--phase` refused with ERR-CLI-003 (G-1) | none |
| C004 `sdd-cli-delta.md:23`, `:46` (`changes`): ERR-CLI-023 when the named phase lacks the baseline | unknown phase: ERR-CLI-003 first | none; `changes` has no row |
| C004 `sdd-cli-delta.md:24`, `:47` (`pack`): writes `<change>/packs/<label>.md`; ERR-CLI-003 for `--ids` or label | same, plus ERR-CLI-003 for the phase | `sdd-cli-delta.md:62` `pack` unchanged; `review-file.md:150-163` (C010-IF-004 §8) keeps its place |
| C004 `input-pack.md:39-41` (baselines; an absent phase folder has an empty baseline), `:58-60` (place) | not reachable with an unknown phase | none |
| C004 `errors.md:12-14` (ERR-CLI-003 details; `--phase` not listed), `:20` (ERR-CLI-023) | detail for `--phase` | `errors.md:50` (ERR-CLI-003 row, new usage errors) |
| C001 `50-interfaces/errors.md:20` (ERR-CLI-003); `50-interfaces/sdd-cli.md:35` (`lint --phase`) | stands | none |
| C004 `hooks-contract-delta.md:26`: `pack` writes `packs/<label>.md` and `packs/.gitignore` | stands, now enforced | none |

### 4.2 D2

| Old: where and what it says | New behaviour (source) | CHG-010 on the same |
|---|---|---|
| C004 `sdd-cli-delta.md:51` (`estimate`): measured figures when the phase has an open window; `:99-104` output | a suspended window counts (G-2) | none |
| C004 `sdd-cli-delta.md:50`, `:94-98` (`usage`): the measured open window | unchanged (non-goal 6) | none |
| C004 `gate-delta.md:23`: `Measured` only while the phase has an open window | includes suspended | `gate-delta.md:107` takes these lines from C004-IF-005 §1 |
| C004 `gate-delta.md:24`, `:49-52`: the value of the change includes the open `20-plan` window that `Measured` shows | includes suspended | the same |
| C004 `gate-delta.md:69-71`: the only transcripts `gate show` reads are those of the open window | earlier opening times read (ideation §8) | none |
| C004 `usage-reading.md:17-22`, `:63-70`: the period read starts at the opening of each window measured | stands | none |
| C004 `usage-reading.md:148-152`: an open window that is not the earliest one is suspended and still open | stands; it is the term the fix rests on | none |

### 4.3 D3

| Old: where and what it says | New behaviour (source) | CHG-010 on the same |
|---|---|---|
| C004 `usage-reading.md:214-217`: a Stop's entry has the current phase, not the named one | stands; the Gate log row takes it too (G-3, CR-3) | `gate-delta.md:166-167`: Revise and Stop at a correction's gate are recorded on the revised phase |
| C004 `usage-reading.md:212` (Stop row of the entry table), `:276-277` (time of a Stop row, no phase filter) | stands | none |
| C004 `gate-delta.md:81` (Stop row cells); `sdd-cli-delta.md:30`, `:53` (`gate record <NNN> <phase> … stop`), `:56` | the named phase no longer sets the row; the printed text is open (ideation §11) | `sdd-cli-delta.md:50`: with `--note` the gate of the phase has to be open; `:54` `change stop --source` takes the gate of the current phase |
| C001 `50-interfaces/sdd-cli.md:31`, `:39` (`change stop`, `gate record`) | stands | `gate-delta.md:155-156`: every gate event writes a decision entry |

### 4.4 D4

| Old: where and what it says | New behaviour (source) | CHG-010 on the same |
|---|---|---|
| C004 `usage-reading.md:215-217`: the change accepts no gate event after a Stop (ERR-CLI-014) | revise refused; repeated stop succeeds and writes nothing (C021-DEC-002) | `sdd-cli-delta.md:71-73`: apart from `review register`, `item set`, `decision add` and `defect update`, commands "decide as before" |
| C004 `sdd-cli-delta.md:61-62`: refusal checks "as today"; `:52`, `:53`, `:56`: the three commands as today | the same | `sdd-cli-delta.md:50`, `:53`, `:54`: rows of `gate record`, `change revise`, `change stop` |
| C004 `sdd-cli-delta.md:74` and `errors.md:13-14`: ERR-CLI-014 where a verb refuses a stopped or archived change | the revise refusals join it | `errors.md:54`: ERR-CLI-014 also for three new verbs; `gate-delta.md:53` check 1 |
| C001 `50-interfaces/errors.md:31` (ERR-CLI-014: "Change not active", message, fix "Create a new change"; spec C001-INV-06, C001-REQ-924) | same code (E-71) | `errors.md:54` "as before" |
| C001 `40-domain/domain-model.md:81` (C001-INV-06: no phase start, gate or task update) and `40-domain/state-machines.md:45-55` | a repeated stop is accepted but changes nothing (E-72) | none |
| C005-IF-001 rules L1 to L4, `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1397-1414` | the interrupted archive is found by L1 and now refused for revise and stop (E-73) | none |
| C020-IF-005 order of refusals, `.sdd/_archive/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md:1354-1356` | a marked text still gives ERR-CLI-037 before the status check (E-74) | `sdd-cli-delta.md:64-69` |

### 4.5 Overlap warning and gate line

| Old: where and what it says | New behaviour (source) | CHG-010 on the same |
|---|---|---|
| C001 `50-interfaces/sdd-cli.md:46` (`archive <NNN> [--dry-run]`), `50-interfaces/commands.md:27` (preview, confirmation) | one warning per overlap, result and exit code unchanged (G-5) | no `archive` row |
| C001 `50-interfaces/errors.md:41`, C004 `errors.md:22-28` (warnings); C004 `sdd-cli-delta.md:72` (exit 0, warnings) | one new warning row | `errors.md:36-41` (WARN-CLI-005, WARN-CLI-006); `sdd-cli-delta.md:79` |
| C001 `50-interfaces/gate.md:12-41` (C001-IF-13 §1) and C004 `gate-delta.md:15-25` (added lines and their order) | one more line, only when there is an overlap, for the spec and plan gates | `gate-delta.md:87-108` (C010-IF-006 §4, "in this order") has no overlap line (E-65) |

### 4.6 W1 to W3

| Wording difference (`docs/chg004-evidence.md:1963-1967`) | Old text | New text |
|---|---|---|
| W1: `usage` prints `open window: not measured` and omits `unreadable:` with no transcript folder; a stop with no window prints `stop: closes no window` | C004 `sdd-cli-delta.md:94-98` (output list); `usage-reading.md:244-246` (entry line forms) | the CLI output; no code change (G-6) (E-77) |
| W2: `estimate --json` gives `measured: {since, total: null}` for an unmeasured window | C004 `sdd-cli-delta.md:104-107` (object with four figures and `since`, or null) | the CLI output (E-78) |
| W3: the example lacks the `Compare:` line | C004 `gate-delta.md:27-39` | `sdd-cli-delta.md:100-102` already states the line (E-76) |

D2 touches the same `estimate` and `gate show` rows as W2 and W3.

## 5. First free warning code

**WARN-CLI-007.** Catalogues hold 001 (C001), 002 to 004 (CHG-004) and 005, 006 (CHG-010, approved, not built);
`src/cli/errors.ts` ends at 004; no file holds 007 as a row (E-68 to E-70). No new error code follows from D1 to D4: they
reuse ERR-CLI-003 and ERR-CLI-014. `tests/integration/cli/frontend.test.ts` has to list a CHG-021 catalogue, and a CHG-021
row that restates an older code bare would fail its "defined twice" check (E-75).

## 6. Tests named after the affected scenarios

| Scenarios | Test or record |
|---|---|
| C004-TS-148; C004-TS-149 | `tests/integration/chg004/C004-TS-148.test.ts`; review record only |
| C001-TS-817 | `evals/cap08/TS-817.eval.mjs` (paid), pinned by `tests/integration/cap06/cap-exceptions.test.ts:224-225` |
| C020-TS-139 | `tests/integration/cap08/TS-814.test.ts` |
| C020-TS-140 to C020-TS-145 | `tests/integration/chg004/C004-TS-315.test.ts` to `C004-TS-319.test.ts`, `C004-TS-332.test.ts` |
| C004-TS-106, C004-TS-107, C004-TS-108, C004-TS-157, C004-TS-158 | the files of those names in `tests/integration/chg004/` |
| C004-TS-326 to C004-TS-329 | the files of those names in `tests/integration/chg004/` |
| C004-TS-136; C004-TS-137 | `evals/chg004/C004-TS-136.eval.mjs` (paid); `tests/integration/chg004/C004-TS-137.test.ts` |
| C004-TS-138, C004-TS-139, C004-TS-140, C004-TS-152 | the files of those names in `tests/integration/chg004/` |
| C004-TS-405 to C004-TS-421 | the files of those names in `tests/integration/chg004/` |
| C005-TS-149, C005-TS-150, C005-TS-166 | the files of those names in `tests/integration/chg005/` |
| C001-TS-801 | `tests/integration/cap08/TS-801.test.ts` |
| C001-TS-915 to C001-TS-918, C001-TS-921, C001-TS-922, C001-TS-925 | `tests/integration/cap09/` (`TS-915`, `TS-916`, `TS-917`, `TS-918`, `TS-921`, `TS-922`, `TC-1131-archive-resume`) |
| C002-TS-306 | `tests/integration/cap03/package.test.ts:266` |
| C002-TS-131; C002-TS-120 | `tests/integration/cap01/constructs.test.ts:280-281`; `tests/integration/cap01/wiring.test.ts:280-301` |

## 7. Evidence

- **E-41** `.sdd/_living/CAP-cost-and-token-efficiency.md:906-930` › `-` — C004-REQ-122 says "THE next release notes"; its entry holds C004-AC-122.1 with C004-TS-148 and C004-TS-149.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-42** `.sdd/_living/CAP-gates.md:477-493` › `-` — C001-REQ-815 states the effect of choosing Stop at a gate; it says nothing about a second stop. One scenario, C001-TS-817.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-43** `.sdd/_living/CAP-gates.md:342-427` › `-` — C020-REQ-113 has the CLI set the phase `in-revision` and log the row with no condition on the change status; its criterion holds C020-TS-139 to C020-TS-145.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-44** `.sdd/_living/CAP-cost-and-token-efficiency.md:98-156` › `-` — C004-REQ-104 asks for one entry per recorded gate event; no statement or scenario names a Stop whose command names another phase (C004-TS-106 runs `change stop`).
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-45** `.sdd/_archive/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:214-217` › `-` — The rule that a Stop's entry takes the current phase stands in this contract; no living requirement repeats it.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-46** `.sdd/_living/CAP-gates.md:809-856` › `-` — C004-REQ-313 asks for the figures of the phase's open window; its four scenarios use a first-pass `10-spec`, none a correction.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-47** `.sdd/_living/CAP-cost-and-token-efficiency.md:718-746` › `-` — C004-REQ-116 ties the notice to an open phase window; no scenario has a suspended one.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-48** `.sdd/_living/CAP-cost-and-token-efficiency.md:748-800` › `-` — C004-REQ-117 counts from the first phase window to the G3 gate; its scenarios are C004-TS-138, C004-TS-139, C004-TS-152 and C004-TS-140.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-49** `.sdd/_archive/004-cost-and-token-efficiency/10-spec/50-interfaces/usage-reading.md:148-152` › `-` — "The active window is the open window of the earliest phase; every other open window is suspended".
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-50** `.sdd/_living/CAP-workspace.md:907-962` › `-` — C004-REQ-402 and its scenarios name no refusal of an unknown phase.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-51** `.sdd/_living/CAP-workspace.md:998-1031` › `-` — C004-REQ-404 refuses a missing baseline by name; C004-TS-413 uses `10-spec` only.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-52** `.sdd/_living/CAP-workspace.md:1033-1118` › `-` — C004-REQ-405 and C004-REQ-406 state the content and the generated status of a pack, not its folder.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-53** `.sdd/_living/CAP-0-1-1-fixes.md:814-866` › `-` — C005-REQ-117 covers a change "that only a change folder under `.sdd/_archive/` carries" (statement with C005-REQ-116 at line 776); nothing on `stopped`.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-54** `.sdd/_living/CAP-tracking-archive.md:482-508` › `-` — C001-REQ-924 resumes an `archived` change outside `_archive/` and refuses a `stopped` one.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-55** `.sdd/_living/CAP-tracking-archive.md:274-480` › `-` — No archive requirement of this range names another active change or a warning; a grep of `_living/` for `WARN-CLI` finds WARN-CLI-001 to WARN-CLI-004, none for `archive`.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-56** `.sdd/_living/CAP-gates.md:52-67` › `-` — C001-REQ-801 lists the summary items of C001-IF-13 §1; an overlap line is in none. The requirements of CHG-004 that add lines did not modify it.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-57** `.sdd/_living/CAP-target-generator.md:672-685` › `-` — C002-TS-131 names line 15 of `commands/archive.md` for both targets.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-58** `tests/integration/cap01/wiring.test.ts:284-301` › `-` — The C002-TS-120 fixture asserts that `commands/archive.md` has 18 lines and a final newline, and expects its heading on line 20.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-59** `plugins/architect/commands/archive.md:15` › `-` — Line 15 is the confirmation that names AskUserQuestion; lines 13-14 are the preview step shown to P-01.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-60** `.sdd/_living/CAP-copilot-target.md:103-126` › `-` — C002-REQ-304 and C002-TS-306 require the typed form `/architect:<name>`; neither excludes a further sentence.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-61** `.sdd/_living/CAP-0-1-1-fixes.md:907-945` › `-` — C005-REQ-120 and C005-REQ-125 set content of the 0.1.1 release notes, not their headings; no living text found on "not yet tagged".
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-62** `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-02-gates/requirements.md:81` › `-` — A grep for `Delta` lines with MODIFIED, REMOVED or RENAMED over the active change folders finds twelve, all CHG-010 and all MODIFIED (this file holds six of them).
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-63** `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-02-gates/requirements.md:80-88` › `-` — C010-REQ-208 replaces C001-REQ-801 with a full list of summary items (C010-AC-208.1: C010-TS-222 to C010-TS-229).
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-64** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/sdd-cli-delta.md:71-73` › `-` — CHG-010 names the commands that decide anew on stopped and archived changes and states that all others decide "as before".
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-65** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/gate-delta.md:87-108` › `-` — The ordered line table of `gate show` has no overlap line.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-66** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/state-log.md:76-79` › `-` — The four gate commands write their decision entries first, before `change.md`; a repeated stop that writes nothing differs from this.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-67** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/sdd-cli-delta.md:50` › `-` — `gate record` with `--note` requires the gate of "the phase" to be open, else ERR-CLI-027; with D3 the named and the recorded phase can differ.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-68** `.sdd/010-reliable-records-and-role-tools/10-spec/50-interfaces/errors.md:40-41` › `-` — CHG-010 defines WARN-CLI-005 and WARN-CLI-006.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-69** `src/cli/errors.ts:41-44` › `-` — The built catalogue holds WARN-CLI-001 to WARN-CLI-004.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-70** `.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/00-ideation/critic-report.md:87` › `-` — A repository-wide grep for WARN-CLI-007 and higher finds this mention only.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent; ignored files not searched
- **E-71** `.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/errors.md:31` › `-` — ERR-CLI-014 row: message "Change `<NNN>` is `<stopped|archived>`", fix "Create a new change", and an exception for the resumed archive.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-72** `.sdd/_archive/001-architect-agent-suite/10-spec/40-domain/domain-model.md:81` › `-` — C001-INV-06: a stopped or archived change accepts no phase start, gate or task update.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-73** `.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md:1397-1414` › `-` — Lookup rule L3 refuses writes on folders under `_archive/`; an interrupted archive is found by L1.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-74** `.sdd/_archive/020-scheduling-tools-in-the-conductor-s-tool/10-spec/spec.md:1354-1356` › `-` — Order: usage errors, then ERR-CLI-037, then everything else.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-75** `tests/integration/cli/frontend.test.ts:19-51` › `-` — The test reads four fixed catalogue files, requires each code once and equal condition, message, fix and set with the built catalogue.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-76** `.sdd/_archive/004-cost-and-token-efficiency/10-spec/50-interfaces/gate-delta.md:27-39` › `-` — The example has `Range` and `Measured` lines and no `Compare:` line.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
- **E-77** `.sdd/_archive/004-cost-and-token-efficiency/10-spec/50-interfaces/sdd-cli-delta.md:94-98` › `-` — The `usage` output list has no `open window: not measured` form for reading on, and no stop form for a closed-no-window entry.
  - layer: grep · confidence: medium · commit: 5646aac5 · disclosures: ripwire absent
- **E-78** `.sdd/_archive/004-cost-and-token-efficiency/10-spec/50-interfaces/sdd-cli-delta.md:104-107` › `-` — The `estimate --json` form gives `measured` as an object of figures or null.
  - layer: grep · confidence: high · commit: 5646aac5 · disclosures: ripwire absent
