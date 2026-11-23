---
id: "C006-IDE-QLOG"
artifact: ideation/questions-log
change: "CHG-006"
phase: 00-ideation
status: draft
---
# CHG-006 — Questions log (00-ideation)

## Round 1 — 2026-11-22

### Q-scope-01 — Which interface-review findings does CHG-006 cover?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (inline analysis by the conductor)
- **Why it matters:** sets the scope of discovery and of every later phase; the findings are listed in `docs/release-0.1.1-evidence.md` § Interface review.
- **Options:**
  1. All four (Recommended) — closes the review completely in one small lite change; the wording fix costs almost nothing.
  2. Tests only (finding 3) — smallest change; findings 1, 2 and 4 stay, and the contracts would need amending later.
  3. All four + nearby gaps — adds small gaps the cartographer finds in the same code; more value, risk of scope creep.
- **Rejected:** Findings 1–3 without the wording fix (4) — saves nothing, leaves a known inconsistency.
- **Sources:** conductor, step 2
- **Answer:** All four (Recommended)
- **Extracted instructions:** none

### Q-release-01 — How are the CHG-006 fixes released?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (inline analysis by the conductor)
- **Why it matters:** decides whether the plan needs release tasks, release evidence and eval spend.
- **Options:**
  1. With next release (Recommended) — no release of its own; the fixes are fail-safe corner cases and ship with the next planned release (CHG-003 or CHG-004).
  2. Patch release 0.1.2 — publish at change close (npm, plugin zip, GitHub release); the fixes reach users sooner, at the cost of release tasks, evidence and evals.
- **Rejected:** npm CLI only release — splits the CLI and plugin versions, against the exact version match (Q-cli-03 of CHG-002); local tag only — a tag without a release adds nothing that the commit doesn't already give.
- **Sources:** conductor, step 2
- **Answer:** With next release (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-11-22

### Q-emphasis-01 — Fix the marker code or narrow C005-IF-002?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (cartographer, `evidence/baseline-survey.md`)
- **Why it matters:** finding 1 can be closed either way; decides whether `src/model/archive-task.ts` changes and whether underscore forms count as marked.
- **Options:**
  1. Fix the code (Recommended) — ignore paired `*`, `_` and backtick wrappers; matches "without emphasis" and Markdown's emphasis forms; one function, two callers.
  2. Narrow the contract — no code change; the contract reads narrower than Markdown and an underscore-written marker still blocks its own archive.
- **Rejected:** Strip any non-letter punctuation around the value — accepts non-emphasis forms such as `~~true~~` or `true!`; Leave both unchanged — Q-scope-01 put the finding in scope.
- **Sources:** E-01, E-08 (cartographer)
- **Answer:** Fix the code (Recommended)
- **Extracted instructions:** none

### Q-hashlf-01 — Amend C005-IF-005 step 2a or change the hash code?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (cartographer, `evidence/baseline-survey.md`)
- **Why it matters:** the literal reading makes a task report at the end of a plan without a final line feed change the hash (stale after each report, against C005-REQ-121); no approved plan in this repository is affected.
- **Options:**
  1. Amend the contract (Recommended) — the code keeps the hash unchanged across task reports in every case; no stored hash changes, no rebuild.
  2. Change the code — word-for-word match, but the no-final-line-feed corner then makes reports change the hash.
- **Rejected:** Normalise a missing final line feed for the whole plan — changes the hash of every lite plan without a final line feed; Leave both unchanged — Q-scope-01 put the finding in scope.
- **Sources:** E-10, E-11, E-13, E-14, E-22 (cartographer)
- **Answer:** Amend the contract (Recommended)
- **Extracted instructions:** none

### Q-version-01 — `{{VERSION}}` full-profile test through an override?
- **Blocking:** no · **Material:** no
- **Why it matters:** decides whether finding 3c closes with a test alone or also a contract amendment.
- **Options:**
  1. Override test only (Recommended) — the contract says the key is replaced wherever a template is rendered, overrides included.
  2. Also narrow contract — states that no shipped full template renders the key; one more contract edit.
- **Sources:** E-28, E-29, E-30, E-31 (cartographer)
- **Answer:** Override test only (Recommended)
- **Extracted instructions:** none

## Revision decision — 2026-11-23 (no interview round)

### D-001 — Where is defect D-001 fixed?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** none recorded. The conductor of this revision asked
  no question and presented no options: P-01 gave the decision as the reason on `/architect:revise`.
- **Why it matters:** it widens the scope of ideation §5 from tests only (gap c) to a `src/` change.
  Whether options were presented before the command, where P-01 made the choice, is not recorded in this change.
- **Alternatives named afterwards by the critic (CR-12), not presented by this revision, reasons against them not
  recorded:** a change of its own, with C006-TS-116
  waived or moved; limiting C006-REQ-106 and the reading of C005-IF-003 §2 to `change new`; leaving D-001 open.
- **Sources:** D-001 (`change.md`), CR-12
- **Answer (the reason as given on the command; a report of the choice, not the words of an answered question):**
  P-01 chose on 2026-11-23 to fix D-001 in CHG-006: widen the scope of ideation §5 to allow the src/ change that makes sdd change profile <NNN> full honour .sdd/_templates/ overrides
- **Extracted instructions:** widen ideation §5 for that `src/` change (applied: G-6, §5)
