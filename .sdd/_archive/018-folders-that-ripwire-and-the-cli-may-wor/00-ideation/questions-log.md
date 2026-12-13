---
id: "C018-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-018"
phase: 00-ideation
status: draft
---
# CHG-018 — Questions log

## Round 1 — 2026-12-11

### Q-scope-01 — Which ways for an agent to make a program work in a prepared folder should CHG-018 close?
- **Asked as:** Which ways for an agent to make a program work in a prepared folder should CHG-018 close? (1) the --cwd option of every sdd command, (2) the path of ripwire, web addresses included, (3) a repository created inside .sdd/, which a gate commit would record and a later plain git status would then enter, (4) starting Serena with sdd serena-launch, which no agent instruction uses.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** decides which functions, corpus cases and living requirements change, and whether a route that nobody has tested stays open.
- **Options:**
  1. All four (Recommended) — Closes the whole group at once; for Serena agents simply lose a command they never need, at the cost of about a dozen changed test cases.
  2. First three, not Serena — Slightly smaller; the Serena route stays open and is noted as unchecked.
  3. Only sdd and ripwire — Smallest; leaves the route through a nested repository open, which could also affect your own terminal.
- **Rejected:** The `--cwd` of the writing subcommands only — the reading subcommand `changes` of CHG-004 will start git too, and ripwire stays open; Every path given to any program, ast-grep and git included — these programs take their settings from the folder they run in, not from the paths they are given.
- **Sources:** `evidence/baseline-survey.md` (E-07, E-10 to E-13, E-39, E-52), C018-R-001 §3 and §4; merged: the cartographer's Q-scope-01
- **Answer:** All four (Recommended)
- **Extracted instructions:** none

### Q-cwdrule-01 — What should the filter do when an agent uses --cwd to point an sdd command at another folder?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** sets how many uses are lost and how many approved texts change.
- **Options:**
  1. Refuse agent folders (Recommended) — Refuses any folder at or below a .sdd or agent memory folder, wherever it lies, for every sdd command; same rule as CHG-013 for scripts, and only 1 allowed test case changes.
  2. Refuse --cwd entirely — Simplest rule and no agent instruction depends on it, but 36 allowed test cases, a living requirement and the specs of CHG-004, 008 and 010 would change.
- **Rejected:** Only the repository root — as costly as option 2, and it helps nobody more; A rule in the CLI instead of the filter — the CLI cannot tell an agent from the implementer or a test; Git started with its risky settings switched off — git has no complete list of them, and the user's own hooks and signing would stop working.
- **Sources:** `evidence/baseline-survey.md` section 4 (E-14, E-18, E-45 to E-48), C018-R-001 Implications
- **Answer:** Refuse agent folders (Recommended)
- **Extracted instructions:** none

### Q-ripwirepath-01 — Which folders may an agent give to ripwire?
- **Asked as:** Which folders may an agent give to ripwire? Web addresses are refused in either case if ripwire is in scope.
- **Blocking:** no · **Material:** no
- **Why it matters:** ripwire runs git in the folder it is given, and its own security notes say to use it only on trusted code.
- **Options:**
  1. Inside repository (Recommended) — The repository and its subfolders and files, except .sdd and agent memory folders; keeps narrow searches such as src working and refuses folders outside.
  2. Repository root only — Strictest and matches the documented use, but searches limited to a subfolder such as src are refused.
  3. Anywhere but agent folders — Also keeps folders outside the repository, such as a second project, where git settings written by others would still apply.
- **Sources:** `evidence/baseline-survey.md` (E-10, E-49, E-64), C018-R-001 §4
- **Answer:** Inside repository (Recommended)
- **Extracted instructions:** none

**Correction to round 1.** Option 1 of Q-cwdrule-01 said that only 1 allowed test case changes. With the ripwire path and the Git Bash paths there are 4: `BG-360`, `BG-671`, `BG-672` and
`BG-673` (critic report, CR-4). P-01 was told so before round 2.

## Round 2 — 2026-12-11

### Q-archivepath-01 — Where should the gap of `sdd archive` be fixed?
- **Asked as:** The review found a fifth gap: sdd archive takes its output file name from a text field that agents can edit, so an agent could make it write a .md file outside .sdd/, such as an instruction file for other sessions. Where should this be fixed?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** decides whether CHG-018 also changes the archive code, a further code area for a lite change. Until it is fixed, the rule that agents write only inside `.sdd/` does not hold.
- **Options:**
  1. In CHG-018, stay lite (Recommended) — One small check and its tests join this change; you accept more than the 2 code areas that a lite change normally has.
  2. Separate small change — Keeps CHG-018 to programs and folders, at the cost of a second set of three gates before the next push.
- **Rejected:** In CHG-018, upgraded to full — a full set of documents for about one more requirement; Only describe it as a known limit — breaks the rule that agents never write outside `.sdd/`.
- **Sources:** `critic-report.md` (CR-1); `src/archive/plan.ts:144` and `:244`, `src/archive/apply.ts:19`, read by the conductor too
- **Answer:** In CHG-018, stay lite (Recommended)
- **Extracted instructions:** none

### Q-nestedrepo-01 — What does a gate commit do with a git repository inside a change folder?
- **Asked as:** If a separate git repository already lies inside a change folder, what should sdd gate approve --commit do? If it were recorded, a later plain git status in your own terminal would run git inside it, and its settings could start a program.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** decides whether the code of the gate commit is part of this change.
- **Options:**
  1. Refuse the commit (Recommended) — One check before anything is recorded; it also catches repositories made before the update or by other sessions, for one more requirement.
  2. Release notes only — No extra code, but such a repository is still recorded at the next gate unless the user looks for it first.
- **Rejected:** Start git so that it skips nested repositories — not confirmed for every command, and no help in the user's own terminal; Report it in the lint only — a warning does not stop the commit that records it.
- **Sources:** `critic-report.md` (CR-2), C018-R-001 §3
- **Answer:** Refuse the commit (Recommended)
- **Extracted instructions:** none

### Q-fixrelease-01 — When do users of 0.1.1 get these fixes, and when is `main` pushed?
- **Asked as:** When should users of 0.1.1 get these fixes, and when should main be pushed? Pushing the fix also shows how the gaps work, while the released version still has them. Release 0.2.0 is roughly 2 to 3 weeks of work away.
- **Blocking:** no · **Material:** no
- **Why it matters:** the push publishes the fix, its test cases and these files.
- **Options:**
  1. 0.2.0, push at release (Recommended) — No extra release and nothing public before users can update; until then your unpushed commits need another backup, such as a copy on a second drive.
  2. 0.2.0, push when fixed — Your work is on GitHub in a few days, but the gaps of 0.1.1 are public until 0.2.0 is out.
  3. Patch release 0.1.2 first — Protects users soonest and allows an early push, at the cost of an extra release with its checks.
- **Sources:** `critic-report.md` (CR-7); Q-guardhole-01 of CHG-010
- **Answer:** 0.2.0, push at release (Recommended)
- **Extracted instructions:** none
