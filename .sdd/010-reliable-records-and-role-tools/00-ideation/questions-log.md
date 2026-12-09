---
id: "C010-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-010"
phase: 00-ideation
status: draft
---
# CHG-010 — Questions log (00-ideation)

## Creation round — 2026-12-09

Asked before the change existed (phase-ideation, New change); P-01's answers apply to CHG-010, CHG-011 and CHG-012.

### Q-split-01 — How should the 17 improvement directions and 3 bug fixes of the rust-agents-sdk feedback be split into changes?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The feedback itself names unbounded change size as a main cost; the split sets what each change covers.
- **Options:**
  1. Three changes (Recommended) — A: reliable records and tools; B: implementation phase, channel and delegated decisions; C: size limits, less duplication, class-wide checks.
  2. Two changes — A, then B and C together; the second change is large.
  3. One change — a single view, probably over 120 requirements; the quick fixes wait for the hardest decisions.
- **Sources:** conductor, `conductor-pre-ideation.md` section 6
- **Answer:** Three changes (Recommended)
- **Extracted instructions:** none

### Q-profile-01 — Which profile should the new changes use?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The constitution proposes lite only up to 3 stories, 10 requirements and 2 modules.
- **Options:**
  1. full (Recommended) — estimate per change: 8 to 14 stories, 35 to 55 requirements, 5 or more modules.
  2. lite — one file per phase; every estimate is above the limits.
- **Sources:** conductor, constitution (Profile thresholds)
- **Answer:** full (Recommended)
- **Extracted instructions:** none

### Q-kind-01 — Which kind should the new changes be?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Decides whether evidence from the current code is required.
- **Options:**
  1. brownfield (Recommended) — changes the existing CLI, hooks, agents and skills.
  2. mixed — existing parts change and large new parts are added.
  3. greenfield — new code only; most findings are about existing behaviour.
- **Sources:** conductor
- **Answer:** brownfield (Recommended)
- **Extracted instructions:** none

## Round 1 — 2026-12-09

### Q-order-01 — When should CHG-010 be built, given that CHG-004 is in implementation, edits the same gate and CLI files, and ships as release 0.2.0?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Sets the code that CHG-010 is specified against, and whether CHG-004's approved plan needs a revision.
- **Options:**
  1. After CHG-004 (Recommended) — built on CHG-004's finished code, shipped in the next release; the known faults stay until then.
  2. Bug fixes first — the small fixes land now and ship in 0.2.0; CHG-004's plan may need a revision.
  3. All before CHG-004 — CHG-004 pauses and is re-planned on the new code.
- **Sources:** conductor, CHG-004 `20-plan/10-strategy.md`
- **Answer:** After CHG-004 (Recommended)
- **Extracted instructions:** none

### Q-outcome-01 — Which outcomes matter most to you in CHG-010?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Sets the goals and the order in which scope is cut if the size limit is reached.
- **Options (several allowed):**
  1. Gates I can trust (Recommended) — correct counts, real blockers block, the summary shows what changed and what needs a decision.
  2. Fewer manual steps for me — the conductor reads the clock and pull requests and commits its own records.
  3. Who decided what — findings, waivers and decisions become records with an author and a source.
- **Sources:** conductor, `conductor-pre-ideation.md` themes T4, T6, T7
- **Answer:** Gates I can trust (Recommended), Fewer manual steps for me, Who decided what
- **Extracted instructions:** none

### Q-scope-01 — How wide should CHG-010 be?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The feedback names the missing size limit as a cause of late defects.
- **Options:**
  1. All, max 60 requirements (Recommended) — everything noted for CHG-010; above 60 estimated requirements at G1, the least valuable part becomes its own change.
  2. Fixes and tools only — structured findings, waivers and decisions move to a later change, which CHG-011 waits for.
  3. All, no limit — no second split, with the oversize risk.
- **Sources:** conductor, `conductor-pre-ideation.md` theme T3
- **Answer:** All, max 60 requirements (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-09

### Q-records-01 — How should the workspace keep the critic's findings, your waivers and the decisions taken? In every option, only the critic can mark a finding as checked and resolved; the conductor can mark it as fixed but not re-checked, or reject a minor one; and only you can waive a finding or reject a serious one, with a link to your logged answer.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C010-OA-001)
- **Why it matters:** The gate summary is only as reliable as these records; today the tool guesses the state from free text, so a blocker can be missed and a resolved finding can still show as open.
- **Options:**
  1. Review files + state log (Recommended) — the critic writes each review once and nobody edits it; the tool logs every closure, waiver and decision with who, when and why; one overview page; two linked places instead of one report. Score 4.30.
  2. One data file per phase — one checked data file with a readable page made from it; the critic's words go through a conversion and changes are hard to read in git. Score 3.80.
  3. Strict report, edited in place — strict format checks and commands that change a status; the report keeps growing, only the last status is kept, and a text edit can bypass the commands. Score 3.60.
- **Rejected:** One file per record — costs as much as option 1, leaves the state in editable text and means hundreds of small files (3.50); Better parser only — the tool still guesses the state and nothing records who closed, waived or decided (2.50)
- **Sources:** C010-OA-001, Q-outcome-01, Q-scope-01
- **Answer:** Review files + state log (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-09

### Q-tools-01 — How should the conductor get a reliable clock, save its own records in git, and see pull requests and CI results, so that you no longer type these commands? In every option you alone push, and code that another session has staged is never committed.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C010-OA-002)
- **Why it matters:** Decides which new commands are built and whether the conductor may read from GitHub.
- **Options:**
  1. Clock, commits, pull requests (Recommended) — two new sdd commands give the time and commit named record files, and a short fixed list of read-only GitHub commands is allowed; needs the GitHub tool signed in; pull requests stay invisible on hosts such as OpenCode. Score 4.30.
  2. Clock and commits only — the same two commands without GitHub access; safer and smaller, but P-01 or the implementer reports the state of pull requests. Score 4.35.
- **Near tie:** disclosed in the round: option 2 scores 0.05 higher; option 1 is recommended because Q-outcome-01 names pull requests.
- **Rejected:** Only loosen the command filter — it cannot see what another session has staged; Everything through sdd commands, GitHub included — the sdd tool would reach the network, which the constitution forbids; A list of extra commands per project — needs a set-up per project, and a list written too wide would allow harmful commands
- **Sources:** C010-OA-002, Q-outcome-01, C001-NFR-202
- **Answer:** Clock, commits, pull requests (Recommended)
- **Extracted instructions:** none

### Q-approval-01 — After you approve a phase, which later edits should cancel the approval and bring the phase back to you? In every option, approvals you already gave stay valid and keep today's check until you next approve that phase.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C010-OA-003)
- **Why it matters:** Today the links between tasks and tests can change without cancelling an approval, while logging an answer or a review cancels it.
- **Options:**
  1. Text and links, not logs (Recommended) — any change to the text, or to the links between tasks, requirements and tests, cancels the approval; question logs and review reports do not; a changed task title or estimate goes unnoticed. Score 4.00.
  2. All but task status and reports — the strictest choice, logs also left out; a corrected estimate or title cancels the approval too. Score 3.90.
  3. Today's check plus links — the smallest change; logging an answer or a review still cancels an approval. Score 3.35.
- **Near tie:** disclosed in the round (4.00 against 3.90).
- **Rejected:** Only when a numbered item changes — edits to interface files, architecture text and the hand-off would go unnoticed; Keep today's check — links stay unprotected and log entries keep cancelling approvals
- **Sources:** C010-OA-003, C001-REQ-810, C005-REQ-122
- **Answer:** Text and links, not logs (Recommended)
- **Extracted instructions:** none

## Settled without asking — Q-blocks-01 (sdd-cartographer)

The survey asked who builds the definition of ID blocks, and whether task `C004-T-010` needs a revision. Not asked: P-01 already decided Q-idblock-01 of CHG-004 ("Fix in CHG-004 (Recommended)"). The survey found the cause (no command registers blocks), and the ranges are fixed by the shipped rule "CAP-03 → `US-3nn`, `REQ-3nn`" (`plugins/architect/skills/user-stories/SKILL.md:16`), so the task can apply them inside `nextId` within its targets, and its regression test fails before the fix. Told to P-01 before round 4. ID blocks leave the scope of CHG-010.

## Round 4 — 2026-12-09

### Q-cut-01 — CHG-010 is estimated at about 60 requirements, your limit. What should be left out now?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Q-scope-01 moves the least valuable part to a change of its own when the estimate goes above 60.
- **Options:**
  1. Errata and budgets (Recommended) — corrections to archived changes and a budget ledger for paid runs become later work, leaving about 54; a mistake found after archiving still needs a hand edit.
  2. Also the pull request view — leaves about 51; P-01 or the implementer still reports the state of pull requests.
  3. Nothing yet — cut at the spec gate if the count goes above 60; the work on the cut part would be lost.
- **Sources:** conductor, `evidence/baseline-survey.md` (size), Q-scope-01
- **Answer:** Errata and budgets (Recommended)
- **Extracted instructions:** none

### Q-majors-01 — When serious (major) critic findings are still open at a gate, what should the tool require before it records your approval?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Today only blockers stop an approval; the feedback reports a spec approved with 3 open majors and reopened the next day (`C-08`).
- **Options:**
  1. Your word on each one (Recommended) — each open or not re-checked major is listed in one line, and the approval is refused until P-01 accepts or waives it; one answer can cover several; assumptions and minors are listed only.
  2. Majors and assumptions — the same for every assumption marker; gates take longer.
  3. Show them only — as today; nothing records a knowing acceptance.
- **Sources:** conductor, C010-DEC-001, C004-REQ-202
- **Answer:** Your word on each one (Recommended)
- **Extracted instructions:** none

### Q-constitution-01 — May CHG-010 change the constitution so that the new commit command can save records outside gate approvals?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The Version control section names only commits at gate approvals (`evidence/baseline-survey.md`, E-55).
- **Options:**
  1. Yes, one added rule (Recommended) — the tool may commit named record files under `.sdd/`, never code and never a push; P-01 approves the exact text at the constitution gate during implementation.
  2. No, commits at gates only — P-01 keeps typing the commits for closed defects and status records.
- **Sources:** sdd-cartographer, C010-DEC-002
- **Answer:** Yes, one added rule (Recommended)
- **Extracted instructions:** none

## Round 5 — 2026-12-09

Told to P-01 with the round: the figure "about 54" of round 4 had no breakdown and was too low; counted per scope item it is about 61, or 64 with the defect cause, and can be ten higher or lower.

### Q-defects-01 — Should CHG-010 also record whether the cause of a defect is only suspected or confirmed, and ask for your word before a spec or plan is revised on a suspected cause?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-critic, CR-1)
- **Why it matters:** Direction 10 was in the inherited scope that P-01 kept whole (Q-scope-01) and was missing from the draft.
- **Options:**
  1. Add the cause state (Recommended) — about 3 more requirements; fits the defect records that CHG-010 already changes; investigation tasks with an end condition go to CHG-012.
  2. Move all of it to CHG-012 — CHG-010 stays smaller; revisions on a suspected cause stay possible until CHG-012 is built.
- **Rejected:** Add it with investigation tasks — a new kind of task changes the planning rules, which CHG-012 reworks; Drop it — the feedback rates the episode behind it as high cost, and no other change would cover it
- **Sources:** sdd-critic (CR-1), `B-05`, Q-scope-01
- **Answer:** Add the cause state (Recommended)
- **Extracted instructions:** none

### Q-size-01 — My recount gives about 64 requirements with the defect cause and 61 without it; your limit is 60. What should leave CHG-010 now?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Q-scope-01: above 60 estimated requirements at G1, the least valuable part becomes its own change.
- **Options:**
  1. Status, archive, plugin texts (Recommended) — about 6 requirements that serve none of the three outcomes become a small change of their own, together with the archive corrections already postponed; leaves about 58 with the defect cause.
  2. The pull request view — removes about 3; still about 61 with the defect cause.
  3. Nothing, limit becomes 65 — the spec gets larger to review and has no room for surprises.
- **Sources:** conductor, sdd-critic (CR-11, CR-12), Q-cut-01
- **Answer:** Status, archive, plugin texts (Recommended)
- **Extracted instructions:** none

### Q-fixedmajors-01 — How should a gate treat serious findings that were fixed but that the critic could no longer re-check, because CHG-004 allows at most two re-reviews?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C004-REQ-202 ends the re-reviews, only the critic sets a finding to resolved (C010-DEC-001), and Q-majors-01 asks for P-01's word on each major that is not re-checked.
- **Options:**
  1. One answer for all fixed (Recommended) — fixed findings are listed as one group that a single answer accepts, each one still open needs its own word; no extra critic run, CHG-004's limit stays; P-01 accepts fixes that nobody re-checked.
  2. One extra check before the gate — the critic checks only the fixed serious findings once more; more reliable, one more critic run per gate, and it loosens the limit set in CHG-004.
- **Sources:** sdd-critic (CR-5, CR-6), C004-REQ-202, Q-majors-01
- **Answer:** One answer for all fixed (Recommended)
- **Extracted instructions:** none
