---
id: "CHG-021"
artifact: ideation
change: "CHG-021"
phase: 00-ideation
status: draft
version: 0.2.0
created: "2026-12-30"
---
# 0.2.1: fixes from the 0.2.0 interface review — ideation

## 1. Document control
| Field | Value |
|---|---|
| Change | CHG-021 "0.2.1: fixes from the 0.2.0 interface review" · full · brownfield |
| Version | 0.2.0 |
| Date | 2026-12-30 |
| Status | draft |
| Authors | conductor (with sdd-researcher, sdd-cartographer and sdd-options-analyst) |
| Approver | P-01 (Jerome LACUBE) |

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-30 | conductor | Rounds 1 to 3, research note, survey, two options analyses, three decisions; all sections written |
| 0.2.0 | 2026-12-30 | conductor | Round 4 (Q-copilot-02); critic CR-1 to CR-8 addressed; then the minor CR-9 to CR-11 (not re-read by the critic) |

**Words used here.** D1 to D4 and W1 to W3 are the deviations and wording differences of `docs/chg004-evidence.md`, section DOD-G-04. "Overlap" is
defined in C021-OA-001, section Problem. E-nn are the entries of `evidence/baseline-survey.md`. "Window" is the usage window of a phase
(`usage-reading.md` of CHG-004, §5).

## 2. Problem statement
Release 0.2.0 departs from its own interface contracts in four places, all confirmed by reading the code (survey §1 to §4). `sdd pack` accepts any
text as its phase and can write a new file outside the change folder, even outside the repository, through a command the bash guard allows (D1,
major); `sdd changes` answers the same mistake with "no change". During the correction of an earlier phase the usage figures of a later phase are
missing (D2). A Stop that names another phase than the current one is recorded under the wrong phase (D3). Two contract texts disagree on a stopped
change (D4). Separately, `sdd archive` does not see that another active change alters the same requirement: archiving CHG-004 broke the reference
of CHG-020, found only after the files were written (D-009 of CHG-004). Some release texts are also wrong. Affected: every user of 0.2.0 by D1, D4
and the missing overlap warning; by D3 every workspace whose `gate record` of a Stop names another phase (its Gate log row is wrong), while the
usage record suffers only with usage reading on and without the second command of the shipped Stop (E-22); by D2 only workspaces with usage
reading on.

## 3. Q&A decision record
Full entries with options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| new-change round (conversation of 2026-12-30, before the ideation) | Profile and kind | Full (Recommended), brownfield (Recommended) |
| Q-scope-01 | Leftovers of 0.2.0 to include | Release texts (Recommended) |
| Q-overlap-01 | Where an overlap is shown | At archive and at the gates (Recommended) |
| Q-stopped-01 | Revise or second stop of a stopped change | Refuse reopening, ignore a second stop (Recommended) |
| Q-scope-02 | Which CHANGELOG headings to correct | Correct all three (Recommended) |
| Q-release-01 | Packages of 0.2.1 | Same as 0.2.0 (Recommended) |
| Q-wording-01 | W1 to W3 | Correct the contracts (Recommended) |
| Q-copilot-01 | Command names in the Copilot install notes | As the list shows them (Recommended) — replaced by Q-copilot-02 |
| Q-copilot-02 | The same, given the approved C002-REQ-304 | Show both names (Recommended) |

## 4. Goals and non-goals
### 4.1 Goals
Each goal names how it is checked; the spec turns these into acceptance scenarios.

1. **G-1 No unchecked phase (D1):** every CLI command refuses a phase value outside the three phases with ERR-CLI-003 before it writes, and a pack
   is written only in the change's `packs/` folder. Check: `pack` and `changes` with an unknown phase and with `..` segments, on Windows and POSIX
   path forms, exit with the error and create no file.
2. **G-2 Figures during a correction (D2):** while an earlier phase is corrected, `sdd estimate` and `sdd gate show` of a later phase with an open
   window print its Measured line, and the Target lines include its usage. Check: a fixture with a suspended window; the output of `sdd usage` for
   it stays as in 0.2.0.
3. **G-3 The right phase for a Stop (D3):** the usage entry and the Gate log row of a Stop both have the change's current phase, whichever phase the
   command names. Check: a Stop that names another phase, with and without a suspended window.
4. **G-4 A stopped change stays stopped (D4):** the behaviour of C021-DEC-002, stated once in the contract. Check: a revise, and a second stop by
   each command, on a stopped change, and a revise and a stop on an `archived` change, leave every file unchanged.
5. **G-5 Overlaps are shown (D-009):** the behaviour of C021-DEC-001. Check: two active changes on one requirement give the warning at archive and
   the line at the gates; a stopped change, or no overlap, gives none; the archive's result and exit code do not change.
6. **G-6 Contracts match the output (W1 to W3):** the new interface texts describe what the CLI prints; no output changes for it. Check: the
   interface review of the global DoD (DOD-G-04) finds no deviation.
7. **G-7 Correct release texts and a 0.2.1 release:** the content and packages of C021-DEC-003; the Copilot notes keep `/architect:<name>` and say
   how the VS Code list shows it (Q-copilot-02). Check: text tests, and the release record of each package listed in section 5.

### 4.2 Non-goals
1. No command to resume a stopped change (C021-DEC-002).
2. No refusal of an archive because of an overlap, and no automatic merge of two versions of a requirement (C021-DEC-001).
3. No change to the lint engine, `C004-RISK-034` included (Q-scope-01; section 11).
4. No work on the flaky tests or the coverage check (C021-DEC-003).
5. No stopped-change check in the other writing commands of survey §4, such as `task set` and the defect commands (section 11).
6. `sdd usage` keeps showing the active window only (E-14).

## 5. Scope boundary
- **In scope:** the code of survey §1 to §5 in `src/cli/`, `src/gate/`, `src/usage/` and `src/archive/`; one new warning code; the archive command
  text; the interface texts of this change; tests and fixtures; `CHANGELOG.md` and the Copilot install notes (E-35 to E-38); the version locations
  of E-40, the test of E-39 and the rebuilt bundle.
- **Living requirements that change (to be confirmed in the spec):** C004-REQ-122 with C004-TS-148, which ask for the parts of CHG-004, CHG-006 and
  CHG-007 in the changelog entry of the current version and have to name 0.2.0 instead (the new version carries C004-TS-149 over); C001-REQ-815
  (Stop); the requirements of CHG-004 behind D1 to D3. Unchanged: C002-REQ-304 and C002-TS-306, since the typed form stays (Q-copilot-02); also
  C002-TS-329 and checklist step `VSC-12`, which name the commands the list offers and passed for 0.2.0 with the displayed names on record.
- **Packages of 0.2.1 (as published for 0.2.0, `docs/release-0.2.0-evidence.md`):** on the GitHub release `architect-0.2.1.zip`,
  `architect-0.2.1-plugin.zip`, `architect-copilot-0.2.1.zip` and `zip.sha256`; on npm `architect-sdd`. The OpenCode package is built but not
  published.
- **Out of scope:** section 4.2.
- **Later:** flaky tests and the coverage check; the items deferred in section 11.
- **Overlap with other active changes:** CHG-010 is the only active change with modifying Deltas (survey §5). The spec checks against CHG-010 each
  living requirement it modifies, C010-REQ-208 first, and each contract both touch: error and warning codes, the rows of `gate record`,
  `change revise` and `change stop` in C010-IF-001, and the gate summary. What CHG-010 has to take over is noted for its revision.
- **Size:** about 2 stories, 6 to 8 requirements, 4 modules (conductor's estimate at creation).
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `research/R-001-overlapping-changes-and-path-options.md` (C021-R-001) | How other tools handle overlapping changes; safe use of an option value in a file name | medium to high: no tool read has a requirement-level check to copy; an allowlist also fixes `changes`, a path check does not |
| `evidence/baseline-survey.md` | The code behind D1 to D4, the archive preview, the release texts | high to medium: read, not executed |

## 7. Options and decisions index
| OA / DEC | Decision | Outcome |
|---|---|---|
| C021-OA-001 · C021-DEC-001 | Overlap of two active changes | Warning at archive, line at the spec and plan gates |
| C021-OA-002 · C021-DEC-002 | Gate events on a stopped change | Revise refused, repeated stop does nothing |
| C021-DEC-003 | Content and packages of 0.2.1 | Fixes, warning and release texts; same packages as 0.2.0 |

## 8. Design direction
- **D1.** The check that exists for the positional phase and for `lint --phase` (E-01, E-02) covers every `--phase`. The spec decides whether a second
  check on the pack's final path is added; C021-R-001 lists the Windows cases it would have to cover.
- **D2.** The suspended windows are already computed (E-13); the estimate and the Target lines read them, from the time each opened (E-18). The usage
  record and its schema do not change.
- **D3 and D4.** One place, the function behind the three commands (E-24), takes the current phase for a Stop and checks the status first.
- **Overlap.** One check compares the requirements cited in the Deltas of the change with those cited by the other active changes, which existing code
  already reads (E-32). It does not use the archive plan, which gives no operations before G3 is approved. The archive and the gate summary use
  the same check with one difference: at archive a requirement that this change only renames gives no warning, since its ID stays (C021-OA-001); at
  a gate it gives the line, since the other change may archive first (C021-DEC-001).
- **Contracts.** The spec states the corrected texts as this change's own interface files; the archived files of CHG-004 are not edited.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| CHG-010 rewrites the gate summary and drops the overlap line | medium | medium: the early notice is lost | an added requirement of its own, with a test (C021-DEC-001); a note for the revision of CHG-010 |
| 0.2.1 takes a code or a stop behaviour that the approved spec of CHG-010 defines otherwise | medium | medium: approved text of CHG-010 has to be renumbered or contradicts 0.2.1 | the contract check of section 5; the first code that no catalogue holds (C021-DEC-001) |
| D4 ships without D3, and a wrong named phase leaves the window open | low | medium: usage missing from the record | both in one task or one release step (C021-DEC-002) |
| Reading older transcripts for D2 makes `gate show` slower | medium | low | the spec sets a time limit from the constitution's defaults or a measured baseline |
| The version bump breaks a test that is tied to the 0.2.0 changelog entry (E-39) | high | low: `npm run check` fails until fixed | the spec changes C004-REQ-122 and C004-TS-148, then the plan names the test in the release task |
| The overlap warning is read as "change the citation only", and content is lost | medium | high: requirements vanish from the living specs | the warning text says to carry the content over (C021-DEC-001) |

## 10. Assumptions
1. [ASSUMPTION: survey not executed] D1 to D3 behave as read from the code; the first test of each fix shows the failure before the fix.
2. [ASSUMPTION: Q-copilot-02] The VS Code list shows the commands as the manual check of 0.2.0 saw them (E-37).
3. [ASSUMPTION: E-32] Every active change's Deltas can be read without the lint engine.

## 11. Open questions
| Question | Owner | Blocking | Phase that settles it |
|---|---|---|---|
| A spec correction made while the plan is a draft cannot be approved before the plan covers the whole spec: `.sdd/_archive/004-cost-and-token-efficiency/20-plan/70-risks.md`, row `C004-RISK-034`. How should the lint treat it? | conductor, with P-01 | deferred | a later change of the lint engine |
| Should the other writing commands refuse a stopped change (`C001-INV-06`, survey §4)? | conductor, with P-01 | deferred | a later change |
| Is a second check on the pack's final path worth adding next to the allowlist? | sdd-architect | deferred | 10-spec |
| What does a Stop print when the command names another phase than the current one (its row and entry take the current phase, G-3)? | sdd-spec-writer | deferred | 10-spec |
| Which checks and paid runs does each package need for a fix release? | sdd-planner, with P-01 for any spending | deferred | 20-plan |
| How are the four results waived for CHG-004 (C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301) taken from this change, and which wait for a lite change? | conductor | deferred | 20-plan |

## 12. Sources
- C021-R-001 lists every external source with its retrieval date (2026-12-30): OpenSpec and Django sources and documentation, CWE-22, the Node.js
  path documentation.
- Repository sources: `docs/chg004-evidence.md`, section DOD-G-04 (2026-12-29); `evidence/baseline-survey.md` (2026-12-30); D-009 in
  `.sdd/_archive/004-cost-and-token-efficiency/change.md`.
