---
id: "C021-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-021"
phase: 00-ideation
status: draft
---
# CHG-021 — Questions log (00-ideation)

## Round 1 — 2026-12-30

### Q-scope-01 — Besides D1 to D4 and the archive-preview warning, which small 0.2.0 leftovers should 0.2.1 include?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (weighed by the conductor in the message before the round; no OA file)
- **Why it matters:** sets which files the change touches and how large the 0.2.1 release is.
- **Options:**
  1. Release texts (Recommended) — Adds the CHANGELOG.md wording and heading and the command names in the install notes: little work, and 0.2.1 has to update these release texts anyway.
  2. Release texts and tests — Also adds the two flaky tests (EBUSY and `TS-705`) and the coverage check that leaves a modified sdd.mjs when killed: steadier checks, but the causes need investigation and could delay the release.
  3. No leftovers — Only the fixes and the warning: the smallest change, but the known wording errors stay until a later release.
- **Rejected:** D1 alone — leaves known deviations open; also changing the lint engine for `C004-RISK-034` — too large for a fix release.
- **Sources:** `docs/chg004-evidence.md` (section DOD-G-04), D-009 in `.sdd/_archive/004-cost-and-token-efficiency/change.md`
- **Answer:** Release texts (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-30

### Q-overlap-01 — When two active changes alter the same existing requirement, where should Architect warn you?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C021-OA-001)
- **Why it matters:** Today nothing warns you: archiving the first change breaks the second one's reference, as happened with CHG-004 and CHG-020. The answer decides whether 0.2.1 changes only the archive or also the gate summary.
- **Options:**
  1. At archive and at the gates (Recommended) — The archive preview warns you, and the spec and plan gates show the overlap while you can still plan for it; slightly more work, and CHG-010 must keep the extra line.
  2. At archive only — The smallest fix and what you first asked for: you see the overlap before anything is written, but both specs are already approved, so one must be reopened.
- **Rejected:** Refuse the archive unless an extra option is given — breaks archives that work in 0.2.0 and comes as late as the warning; a new lint warning — needs new data in the lint engine and shows only as a count at the gate; only an instruction to the conductor — does nothing for an archive run in a terminal.
- **Sources:** C021-OA-001, D-009 of CHG-004, Q-archive-01 of CHG-020, C010-REQ-208
- **Answer:** At archive and at the gates (Recommended)
- **Extracted instructions:** none

### Q-stopped-01 — What should happen when someone reopens a phase of a stopped change, or stops it a second time?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C021-OA-002)
- **Why it matters:** Two contract texts disagree. Today both actions are accepted, but a stopped change cannot be resumed, so a reopened phase can never be approved.
- **Options:**
  1. Refuse reopening, ignore a second stop (Recommended) — Reopening gives a clear error, and a second stop just says the change is already stopped; the current Stop procedure, which stops twice, keeps working.
  2. Refuse both — The strictest reading of the rule, but every normal Stop would end with an error until the Stop procedure is changed to one command everywhere.
- **Rejected:** Keep today's behaviour and correct the text — keeps a reopening that leads nowhere; add a command to resume a stopped change — a new feature, too large for a fix release; accept with a warning — still changes a stopped change and records the stop twice.
- **Sources:** C021-OA-002, D4 in `docs/chg004-evidence.md` (section DOD-G-04), C001-INV-06, C001-REQ-815
- **Answer:** Refuse reopening, ignore a second stop (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-30

### Q-scope-02 — The 0.1.0 and 0.1.1 headings of CHANGELOG.md also say 'not yet tagged', although both versions are tagged. Should 0.2.1 correct them together with the 0.2.0 heading?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (weighed by the cartographer; no OA file)
- **Why it matters:** Q-scope-01 names the CHANGELOG.md wording and heading; this decides whether one release entry or three are edited.
- **Options:**
  1. Correct all three (Recommended) — Same stale text, two more one-line edits, and no heading stays wrong.
  2. 0.2.0 only — Keeps to the singular wording of your scope answer and leaves two headings wrong.
- **Rejected:** Leave all headings unchanged — contradicts the release texts chosen in Q-scope-01; also add a check that compares headings with tags — new code and tests, too large for a fix release.
- **Sources:** Q-scope-01, `evidence/baseline-survey.md` E-35
- **Answer:** Correct all three (Recommended)
- **Extracted instructions:** none

### Q-release-01 — Which packages should be published as 0.2.1?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (weighed by the conductor; no OA file)
- **Why it matters:** sets the release work and which users get the D1 fix.
- **Options:**
  1. Same as 0.2.0 (Recommended) — Every package that shipped as 0.2.0 carries the same CLI and so the D1 defect; costs the release checks of each package again.
  2. Claude Code only — Faster to release, but npm and Copilot users keep the D1 defect until a later version.
- **Rejected:** GitHub release without npm — npm users keep the D1 defect for little saved work; no publication, fixes on `main` only — nobody running 0.2.0 gets the fixes.
- **Sources:** `evidence/baseline-survey.md` E-40
- **Answer:** Same as 0.2.0 (Recommended)
- **Extracted instructions:** none

### Q-wording-01 — How should 0.2.1 settle the wording differences W1 to W3 between the CLI output and its contracts?
- **Blocking:** no · **Material:** no
- **Why it matters:** decides whether the CLI output or only the contract text changes.
- **Options:**
  1. Correct the contracts (Recommended) — The new spec describes the output as 0.2.0 prints it, so no code or user-visible text changes.
  2. Change the CLI output — The output follows the old contracts to the letter, which needs code and test changes for no practical gain.
  3. Leave them open — No work now, but the next interface review will report the same differences.
- **Sources:** `docs/chg004-evidence.md` (section DOD-G-04, wording differences)
- **Answer:** Correct the contracts (Recommended)
- **Extracted instructions:** none

### Q-copilot-01 — How should the Copilot install notes name the commands?
- **Blocking:** no · **Material:** no
- **Why it matters:** the notes and the command list of VS Code show different names.
- **Options:**
  1. As the list shows them (Recommended) — The notes say to pick 'architect <name>.prompt' from the list, which your 0.2.0 check saw; a package test that requires the old form changes too.
  2. Test typing first — You type one '/architect:<name>' command in VS Code and the notes follow the result: more certain, but it needs a manual check from you.
- **Sources:** `evidence/baseline-survey.md` E-37, E-38
- **Answer:** As the list shows them (Recommended)
- **Extracted instructions:** none
- **Replaced by:** Q-copilot-02 (round 4); the question did not say that an approved requirement asks for the old form (critic CR-1).

## Round 4 — 2026-12-30

### Q-copilot-02 — Now that an approved requirement asks for the '/architect:<name>' form, how should the Copilot install notes name the commands?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (weighed by the conductor in the message before the round; no OA file)
- **Why it matters:** decides whether 0.2.1 changes C002-REQ-304.
- **Options:**
  1. Show both names (Recommended) — Keeps '/architect:<name>' and adds one sentence that the VS Code list shows it as 'architect <name>.prompt'; the approved requirement and its test stay as they are.
  2. List name only — Your earlier answer: replaces the typed form everywhere in the notes, which also changes the approved requirement, its test and possibly the VS Code checklist.
  3. Leave the notes unchanged — No work, but users keep seeing a name in the list that the notes do not mention.
- **Rejected:** A new typing test in VS Code — the steps of `docs/checklists/vscode-copilot.md` already send the typed form.
- **Sources:** C002-REQ-304, critic CR-1, `docs/checklists/records/vscode-2026-12-27-0.2.0.md` (`VSC-12`)
- **Answer:** Show both names (Recommended)
- **Extracted instructions:** none
