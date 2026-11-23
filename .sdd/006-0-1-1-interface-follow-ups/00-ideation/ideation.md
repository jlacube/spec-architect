---
id: "CHG-006"
artifact: ideation
change: "CHG-006"
phase: 00-ideation
status: draft
version: 0.4.0
created: "2026-11-22"
---
# 0.1.1 interface follow-ups — ideation

## 1. Document control
| Field | Value |
|---|---|
| Change | CHG-006 "0.1.1 interface follow-ups" · lite · brownfield |
| Version | 0.4.0 |
| Date | 2026-11-23 |
| Status | draft |
| Authors | conductor (with sdd-cartographer) |
| Approver | P-01 (Jerome LACUBE) |

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-11-22 | conductor | Scaffold |
| 0.2.0 | 2026-11-22 | conductor | Rounds 1–2 and the baseline survey; all sections written |
| 0.3.0 | 2026-11-22 | conductor | Critic CR-1 … CR-9 addressed; after the re-review, CR-3, CR-10, CR-11 (minor) addressed |
| 0.4.0 | 2026-11-23 | conductor | Revision for defect D-001 (P-01): G-6 added, G-3 (c) and G-5 adjusted, scope §5 widened; §2, §3, §4.2 and §6 to §12 follow; critic CR-12 … CR-18 addressed, after the re-review CR-19 and CR-20 (minor) too; the decision entered in the questions log |

**Conventions used here.** "Finding 1" … "Finding 4" are the numbered findings of `docs/release-0.1.1-evidence.md`
§ Interface review (the DOD-G-04 review record of CHG-005, 2026-11-22). E-nn are the evidence entries of
`evidence/baseline-survey.md`; E-108 … E-150 are in its section "Revision D-001 (2026-11-23)", whose dated notes
correct E-28, E-30 and the Finding 3 text. "D-001" is the defect of `change.md`.

## 2. Problem statement
The independent interface review of release 0.1.1 found that the code matches the contracts C005-IF-001 … C005-IF-005,
but recorded four minor follow-ups where the code, the tests or the skill text depart from the contract words. The lite
archive-task marker does not ignore underscore emphasis, so `_true_` counts as unmarked, while C005-IF-002 says the
value is compared "without emphasis" (Finding 1; E-01, E-08). The C005-IF-005 hash normalisation drops the line feed
before a report field that ends a plan without a terminator, while the contract says each line is removed "with its
line terminator" (Finding 2; E-11, E-13). Five implemented behaviours have no test (Finding 3; E-27, E-32, E-35, E-36,
E-45). The interview-protocol skill numbers rounds "per phase" where C005-IF-004 says "per log file" (Finding 4; E-38,
E-39). Most departures are harmless today. The underscore case fails safe: the task blocks its own archive
(E-09). The hash corner affects no approved hash in this repository (E-21, E-22). The code keeps the hash stable across
task reports there, where the literal clause would not (survey § Finding 2). One departure of Finding 1 goes the other
way: `liteMarked` strips stray `*` and backticks anywhere in the value, so `tr*ue` reads as marked (E-01), which the
contract does not allow; no case of it is known. Writing the tests for Finding 3 found a fifth departure, defect D-001:
`sdd change profile <NNN> full` ignores every template override in `.sdd/_templates/`, because its one call of the
upgrade passes no override folder (E-108, E-109), while C005-IF-003 §2 covers overrides for this command too (E-133).
A repository that overrides its full templates gets the shipped ones at the upgrade, without a message. Affected:
repositories with template overrides, P-01 and the maintainers of the sdd CLI and skills, who rely on the contracts as the exact description of the code.

## 3. Q&A decision record
Full entries, options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| new-change round | Profile of CHG-006 (asked before the phase, at `sdd change new`; kind given by P-01 as `--kind brownfield` on `/architect:new`) | lite (Recommended) (2026-11-22) |
| Q-scope-01 | Which interface-review findings does CHG-006 cover? | All four (Recommended) (round 1) |
| Q-release-01 | How are the CHG-006 fixes released? | With next release (Recommended) (round 1) |
| Q-emphasis-01 | Fix the marker code or narrow C005-IF-002? | Fix the code (Recommended) (round 2) |
| Q-hashlf-01 | Amend C005-IF-005 step 2a or change the hash code? | Amend the contract (Recommended) (round 2) |
| Q-version-01 | `{{VERSION}}` full-profile test through an override? | Override test only (Recommended) (round 2) |
| D-001 | Where is defect D-001 fixed? (no interview round in this revision, options presented earlier not recorded: P-01 gave it as the reason on `/architect:revise`; `questions-log.md`, Revision decision, and the Gate log of `change.md`, 2026-11-23) | "P-01 chose on 2026-11-23 to fix D-001 in CHG-006: widen the scope of ideation §5 to allow the src/ change that makes sdd change profile <NNN> full honour .sdd/_templates/ overrides" |

## 4. Goals and non-goals
### 4.1 Goals
Each goal names how it is checked; the spec turns these into acceptance scenarios.

1. **G-1 (Finding 1):** the lite archive-task marker counts as marked when its value, trimmed and in any letter case,
   is `true` once paired emphasis and code wrappers around it are removed: `*`, `**`, `***`, `_`, `__`, `___` and
   backticks, alone or nested (for example `` `**TRUE**` ``, which C005-TS-144 already expects to be marked, E-37), as
   C005-IF-002 reads. Any other value stays unmarked, including a value with a stray `*` or backtick inside it
   (Q-emphasis-01: "ignore paired … wrappers"). Check: one row per wrapper form, per nesting used today and per
   non-`true` value, through `sdd archive` and LINT-TASK-005.
2. **G-2 (Finding 2):** the contract of the lite plan hash states the code's behaviour when removed report-field lines
   end a file that has no final line terminator: the line feed before the first of those trailing lines is removed too,
   so the result ends where the last kept line ends. One line or several trailing report fields give the same result,
   so the hash stays unchanged across task reports in every case (C005-REQ-121, C005-AC-121.1); `src/gate/hash.ts` is not changed (Q-hashlf-01). Check: a test of that corner before and after
   `sdd task set`, with and without a final line feed.
3. **G-3 (Finding 3):** each of the five gaps has a test: (a) lookup rule L4 with more than one folder for a number,
   active and archived; (b) a marker value other than `true` keeps the task blocking, lite and full; (c) `{{VERSION}}`
   substitution for `change new --profile full`, for `change profile full` and for a `.sdd/_templates/` override of
   either profile; the full-profile cases go through an override, because no shipped full template renders the key
   (Q-version-01; E-29, E-30, E-31; no test today, E-45), and the `change profile full` case passes only with G-6; (d) C005-REQ-126 for a full change at G2; (e) report fields in other forms (`* **Status:**`,
   `- Status:`, an indented bullet) inside a task section change the hash. Check: the tests exist and pass in
   `npm run check`.
4. **G-4 (Finding 4):** the interview-protocol skill numbers rounds per log file, in the contract's words. Check: a
   text assertion on `plugins/architect/skills/interview-protocol/SKILL.md`.
5. **G-5:** `npm run check` passes, and the tracked bundle `plugins/architect/scripts/sdd.mjs` is rebuilt from `src/`
   for the G-1 and G-6 changes. Check: running `npm run build` on the final commit leaves `git diff --exit-code
   plugins/architect/scripts/sdd.mjs` at exit 0.
6. **G-6 (D-001):** `sdd change profile <NNN> full` takes each full template that it reads from
   `.sdd/_templates/full/` when the repository overrides it there, and from the shipped templates otherwise, as
   `sdd change new` does for its files (E-112). It takes the same parts from an override as from a shipped template:
   the frontmatter, with `status` set from the lite file, and the first `# ` line after it (E-119). The text moved from
   the lite files stays as it is (C001-REQ-119). Check: through the bundle, an override of a full template shows in the
   written file (title line and frontmatter line); a file without an override keeps the shipped template's lines; with
   an override that says `status: approved` and holds a marker text in its body, the file has the lite status, the moved
   text unchanged and no marker text; one override of a capability file (folder name with unrendered keys) shows too.

### 4.2 Non-goals
1. No release of its own: the changes ship with the next planned release (CHG-003 or CHG-004) (Q-release-01).
2. No change to `src/gate/hash.ts` and no change to any stored approval hash (Q-hashlf-01).
3. No other gap near the same code (Q-scope-01 rejected "nearby gaps"); D-001 is the one exception, by P-01's decision
   of 2026-11-23 (§3): neither the emphasis stripping of
   `src/lint/rules/arch-003.ts` nor the "Count rounds per phase" wording of the fatigue guard (interview-protocol §7,
   E-42), which is a different rule.
4. No change to the full-profile marker (`archive_task: true`, strict boolean; E-02).
5. No edit of the archived CHG-005 spec, the stored eval transcripts or earlier `dist/` builds (history).
6. For G-6: no new check of an override's content, no change to template resolution or its confinement (E-115, E-126),
   and no change to the values that the upgrade gives to keys other than `{{VERSION}}` (`{{TITLE}}` and `{{NAME}}` are
   the folder slug, `{{DATE}}` and `{{KIND}}` are empty; E-117).
7. For G-6: no use of a template's body at the upgrade; overrides of the 32 full templates that the upgrade does not
   read have no effect on it, as today (E-118).

## 5. Scope boundary
- **In scope:** `liteMarked` in `src/model/archive-task.ts` (G-1); the `src/` change that makes
  `sdd change profile <NNN> full` honour `.sdd/_templates/` overrides, limited to `changeProfile` in
  `src/cli/commands.ts` and `upgradeToFull` in `src/workspace/upgrade.ts` (G-6, D-001); the bundle rebuilt for both
  (G-5); the amended statement of the C005-IF-005 rule in CHG-006's spec (G-2); new tests for G-1 … G-4 and G-6, in a
  new folder `tests/integration/chg006/` and unit test files where the survey names them, with at most a marker-value parameter in
  `tests/integration/cap09/archive-fixture.ts` and one added row (`full`, G2) in
  `tests/integration/chg005/C005-TS-111.test.ts` for gap d; the wording at
  `plugins/architect/skills/interview-protocol/SKILL.md:89` (G-4).
- **Out of scope:** everything in §4.2.
- **Later:** a release that carries these changes (CHG-003 or CHG-004).
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.

## 6. Research index
No research note: every question of this change concerns this repository's own code and contracts, answered by the
cartographer (`evidence/baseline-survey.md`, E-01 … E-45 and E-108 … E-150). Markdown emphasis forms (G-1) are in the survey's
Finding 1 table.

| Note | Question | Confidence |
|---|---|---|
| `evidence/baseline-survey.md` | Code, contract, tests and hash impact of Findings 1–4 | high for code reads; the Finding 2 consequence is inference, not executed (E-11) |
| `evidence/baseline-survey.md` § Revision D-001 | Code path, callers, unusual overrides, contracts and tests of `change profile <NNN> full` | high for code reads; the behaviour of unusual overrides and the rollback's empty folders are inference, nothing was run |

## 7. Options and decisions index
Lite profile: options and decisions live in `questions-log.md` (candidates, rejected options, verbatim answers).

| OA / DEC | Decision | Outcome |
|---|---|---|
| Q-scope-01 (4 candidates, conductor) | Findings covered | All four |
| Q-release-01 (4 candidates, conductor) | Release vehicle | With the next release, none of its own |
| Q-emphasis-01 (4 candidates, cartographer) | Finding 1 direction | Fix the code |
| Q-hashlf-01 (4 candidates, cartographer) | Finding 2 direction | Amend the contract, keep the code |
| Q-version-01 | Finding 3c test | Test through an override; contract unchanged |
| D-001 decision (P-01, 2026-11-23; §3) | Where D-001 is fixed | In CHG-006, as G-6; options not recorded (log, Revision decision). Q-version-01 stays valid for the contract (unchanged); for `change profile full` the test needs the G-6 code change |

## 8. Design direction
- **Marker (G-1):** `liteMarked` repeatedly removes a matching pair of wrappers (emphasis `*`, `**`, `***`, `_`,
  `__`, `___`, or backticks) from the two ends of the trimmed value, so nested forms such as `` `**TRUE**` `` and
  `***true***` stay marked. It trims again after each removal (so `` ` true ` ``, marked today, stays marked under
  "compared trimmed"), then compares the result with `true` in any letter case. Stray markers inside the value
  are no longer stripped (`tr*ue` reads as `true` today, E-01). The spec states the exact rule (OQ-2). Both callers (`src/archive/plan.ts:105`,
  `src/lint/spec.ts:324`) keep their use; the bundle is rebuilt.
- **Hash contract (G-2):** CHG-006's spec carries the amended step 2a as a MODIFIED statement of C005-IF-005. When the
  removed report-field lines end a file that has no final line terminator, the line feed before the first of them is
  removed too, whether one line or several trail. The living specs hold no interface
  contracts (E-39), so the spec decides where the amended clause lives after the archive.
- **Tests (G-3):** one test file per gap in `tests/integration/chg006/`, reusing the CHG-005 fixtures named in the
  survey's Finding 3 table; gap d is one added row in `tests/integration/chg005/C005-TS-111.test.ts` (§5).
- **Template overrides at the upgrade (G-6):** the override folder of the workspace reaches the template resolution
  that the upgrade already calls (E-110, E-111). `resolveTemplate` and `renderTemplate` do not change. Whether the
  caller passes the folder or `upgradeToFull` derives it is a design decision for the plan; both give the same result
  for the one caller (survey § Revision D-001, Answer 1). The existing comparison and rollback (ERR-CLI-016) stay: they
  guard the set of IDs and the Statement and Pattern texts, so an override that brings a new ID into the change is
  refused and the files are restored (E-121, E-122). They do not guard where or how often an ID is defined; the next
  lint reports that (TR-12, TR-13; E-127, E-128).
- **Skill (G-4):** one in-line wording change; generated packages follow at the next `npm run generate` (untracked
  `dist/`).

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| The narrower marker rule (paired wrappers only) turns a value that is marked today into unmarked, such as a stray `*` | low | low: the task then blocks its own archive (fail-safe, C005-IF-002 item 3) | rows for such values in the G-1 tests; the spec states the rule exactly |
| The bundle is not rebuilt after the `src/` change, so tests that spawn it see old code and `npm run check` does not notice (C005-RISK-002 pattern; E-44) | medium | medium | the plan puts `npm run build` before the tests and checks the bundle in the commit |
| The amended C005-IF-005 clause has no living home after the archive, so the contract and the code drift again | medium | low | open question OQ-1, settled in 10-spec |
| Installed 0.1.1 CLIs keep the old marker rule until the next release | high | low | the departure is fail-safe; ships with CHG-003 or CHG-004 (Q-release-01) |
| An unusual override (no frontmatter, no title line, no `status:` line) now gives an upgraded file without those parts, and no check reports it (survey § Revision D-001, Answer 2). Exception: an override of `stories.md` with another `id` or none can leave the capability undefined, and an `id` that is already defined gives a duplicate; the next lint reports them as TR-12 and TR-13 errors (E-123, E-127, E-128) | low | low, medium for the exception (the lint blocks the next gate until the file is corrected): the text moved from the lite files stays intact; overrides are the repository's own files, not checked by `change new` either | non-goal 6; the spec states which parts are taken |
| An override that brings a new ID into the change makes `change profile` fail with ERR-CLI-016, "Internal error", where today it succeeds with the shipped template (E-121, E-125) | low | low: files are restored and the detail names the ID; empty folders may stay (inference) | OQ-3; no test exercises the rollback today (E-145) |
| An override with `{{DATE}}`, `{{KIND}}`, `{{TITLE}}` or `{{NAME}}` in its frontmatter or title line renders an empty or slug value at the upgrade, unlike the templates README says (E-117, E-131; for `{{NAME}}` `plugins/architect/templates/README.md:14`) | medium | low: cosmetic, visible in the written file | the values are the existing ones, but G-6 makes the first three visible for the first time, because none of the 14 shipped templates holds them (CR-13); non-goal 6, listed for P-01 at G1 |
| Installed 0.1.1 CLIs ignore overrides at the upgrade until the next release (D-001) | high | low: the upgraded files hold the shipped frontmatter and title | ships with CHG-003 or CHG-004 (Q-release-01) |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: Q-hashlf-01] the Finding 2 consequence read from `hash.ts` and `setLiteField` (E-11, E-16) holds when executed; the G-2 test confirms it | the code does not keep the hash in that corner; reopen Q-hashlf-01 with the test result |
| [ASSUMPTION: Markdown emphasis forms] the wrapper forms of G-1 are the CommonMark emphasis, strong emphasis and code-span delimiters (`~~` strikethrough is a GFM extension, not emphasis), stated from the conductor's knowledge, not from a retrieved source; the spec-writer confirms against the CommonMark specification in 10-spec | the G-1 form list changes in 10-spec |
| [ASSUMPTION: no approved lite plan outside the repository depends on the marker's stray-asterisk or stray-backtick reading] installed users write the marker as the templates and skills show (`true`, optionally bold or in backticks) | an archive that passes at 0.1.1 is refused after the next release with ERR-CLI-009; the user corrects the marker |
| [ASSUMPTION: D-001 fix] once the override folder reaches the template resolution of the upgrade, C006-TS-116 passes, and an upgrade without overrides writes the same files as today (read from the code, not executed; survey § Revision D-001) | the fix is larger than §5 allows; reopen D-001 with the test result |

## 11. Open questions
| Question | Owner | Needed by |
|---|---|---|
| OQ-1: Where does the amended C005-IF-005 clause (and the C005-IF-002 rule of G-1) live after the archive, given that `_living/` holds no interface contracts (E-39)? | P-01, prepared by the spec-writer | 10-spec |
| OQ-2: Exact list of wrapper forms and nesting accepted by the marker rule (for example `` `**true**` ``, already tested by C005-TS-144, E-37), and spaces inside wrappers (`` ` true ` ``, critic CR-11), each with a test row | spec-writer | 10-spec |
| OQ-3: Does a scenario pin the refusal of an override that brings a new ID, and does ERR-CLI-016 ("Internal error") stay its error? If the error would change, it is a question for P-01 | spec-writer | 10-spec |

## 12. Sources
No external source. Internal sources: `docs/release-0.1.1-evidence.md` § Interface review (read 2026-11-22);
`.sdd/_archive/005-0-1-1-fixes/10-spec/spec.md` (C005-IF-001 … C005-IF-005, read through the survey, 2026-11-22);
`evidence/baseline-survey.md` (commit `403a71e`, 2026-11-22; § Revision D-001 at commit `148613d`, 2026-11-23).
