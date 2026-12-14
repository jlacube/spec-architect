---
id: "C010-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-010"
phase: 10-spec
status: draft
---
# CHG-010 — Questions log (10-spec)

## Round 1 — 2026-12-09

Told to P-01 with the round: the candidates of the first two questions were weighed without a separate options analysis file.

### Q-gateanswer-01 — When serious (major) findings are still open at a gate, how do you want to name the ones you accept?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (sdd-spec-writer)
- **Why it matters:** Q-majors-01 asks for P-01's word on each open major, Q-fixedmajors-01 for one answer on the fixed group; the form decides what the gate asks, in the question dialog and in plain text.
- **Options:**
  1. Tick a list first (Recommended) — just before the gate question, one question lists each open major with its ID and one line, plus one entry for all fixed ones, and P-01 ticks what he accepts (in plain text he types the numbers); only at gates with such majors; more than four entries are split over several lists.
  2. Type the IDs — "Approve with waivers" and the IDs, as for waivers today; a mistyped ID means asking again.
  3. One question per major — the most deliberate form, the slowest when several are open.
- **Rejected:** "Approve with waivers" accepts every listed major — contradicts Q-majors-01; P-01 types an sdd command per major — contradicts GOAL-5 of the ideation
- **Sources:** C010-DEC-004, Q-majors-01, Q-fixedmajors-01, C010-US-205
- **Answer:** Tick a list first (Recommended)
- **Extracted instructions:** none

### Q-token-01 — The conductor will read pull requests with your GitHub sign-in, which can normally also write. Should Architect recommend a read-only GitHub token as a second barrier, and should /architect:doctor check for it?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-spec-writer)
- **Why it matters:** With a normal sign-in, the command filter is the only thing that stops a writing GitHub command.
- **Options:**
  1. Recommend, no check (Recommended) — the README and the doctor text advise a read-only token; nothing is checked; users who follow the advice need a second sign-in for their own writing commands.
  2. Recommend and check — the doctor also warns when the sign-in can write; one more GitHub command in the filter, a test not researched yet, about one more requirement.
  3. Leave it out — users are not told that the command filter is the only barrier.
- **Rejected:** Refuse GitHub commands without a read-only token — cannot be enforced, because the sdd tool makes no network call
- **Sources:** C010-R-001, C010-DEC-002, C010-US-501
- **Answer:** Recommend, no check (Recommended)
- **Extracted instructions:** none

### Q-nocause-01 — How should a defect count when nobody has stated its cause and a spec or plan is revised because of it?
- **Blocking:** yes · **Material:** no
- **Why it matters:** C010-DEC-005 names two states only; a defect without a stated cause would leave the rule open.
- **Options:**
  1. As suspected (Recommended) — the revision needs P-01's word until a cause is confirmed with evidence; for a plain text error the conductor can confirm the cause at once by pointing to the faulty line.
  2. As no obstacle — only a cause marked as suspected needs P-01's word; leaving the field empty becomes a way around the rule.
- **Sources:** sdd-spec-writer (hand-back), C010-DEC-005
- **Answer:** As suspected (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-10

### Q-guardhole-01 — When should the hole in the command filter be fixed? A git search command with a combined option (git grep -nO<program>) passes the filter and can start another program; the released version 0.1.1 is affected.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (conductor; `src/hooks/guard-bash.ts`, `gitRead`, read on 2026-12-10, not run)
- **Why it matters:** The constitution asks for 0 wrong allows; C010-REQ-501 closes the hole, but CHG-010 ships after 0.2.0.
- **Options:**
  1. Small change, in 0.2.0 (Recommended) — a separate lite change with the fix and its test cases, built beside CHG-004 and shipped in 0.2.0; CHG-004's plan stays as it is.
  2. Patch release 0.1.2 now — users are protected soonest, at the cost of an extra release with its checks.
  3. Keep it in CHG-010 — no extra change, but the hole stays open until the release after 0.2.0.
- **Rejected:** Add it to CHG-004's plan — needs a revision of an approved plan for a fault outside its scope
- **Sources:** sdd-spec-writer (hand-back), C010-REQ-501
- **Answer:** Small change, in 0.2.0 (Recommended)
- **Extracted instructions:** none

### Q-archivecommit-01 — When a finished change is archived, the sdd tool rewrites the living specification and moves the change folder. Who commits that result? The new commit command cannot check these files, so it won't take them.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-spec-writer)
- **Why it matters:** C010-REQ-407 lists what the commit command takes; this is the only commit left besides pushes.
- **Options:**
  1. Whoever runs the archive (Recommended) — as today: the archive is a task of the plan, so the implementer commits it with that task; P-01 types one commit per change only when the conductor runs the archive for him.
  2. The archive command commits — it gets a commit option, as the gate approval has; one more requirement, and the new constitution rule has to name it too.
- **Rejected:** The new commit command takes these files by name — it cannot tell them from edits made by hand in the living specification; The archive always commits — it would also commit in projects without git and where the constitution says no
- **Sources:** sdd-spec-writer, C010-REQ-407, C010-DEC-002
- **Answer:** Whoever runs the archive (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-10

### Q-oldreport-01 — In a change that still has an old review report, a finding can say "open" while a later table in the same report says it is resolved. The gate then counts it as open. What should the gate say about such findings?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The check of GOAL-1 says that no finding is miscounted without a message; C010-REQ-114 gives none for this case, which covers 7 of the 8 majors of `C-02`.
- **Options:**
  1. One line of warning (Recommended) — the gate says once that the report has tables repeating findings it counts as open, and that it does not read them; P-01 looks up the findings himself.
  2. Name each such finding — by ID; long lists at each gate, also where the table agrees with the count.
  3. No message — nothing is built; the check of GOAL-1 has to be narrowed for old reports.
- **Sources:** sdd-test-designer, C010-REQ-114, C010-OA-001, C010-TS-149
- **Answer:** One line of warning (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-12-10

### Q-notticked-01 — When you do not accept a serious finding that was fixed but not re-checked, and the two re-reviews of CHG-004 are used up, what should happen?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-critic, CR-3)
- **Why it matters:** Only the critic can mark a fix as checked, and C004-REQ-202 forbids a further re-review; without a rule the same list comes back until P-01 accepts or rejects.
- **Options:**
  1. One check on your word (Recommended) — the critic checks only the findings that P-01 did not accept, once, and only when he refuses them; one critic run, and a small exception to the limit set in CHG-004.
  2. Only accept or reject — CHG-004's limit stays untouched; a doubtful fix can never be checked after the second re-review.
- **Rejected:** Always one more check before the gate — P-01 decided against it in Q-fixedmajors-01; Start a full revision of the phase — repeats the whole phase round for a check of single findings
- **Sources:** sdd-critic (CR-3), C010-REQ-211, C004-REQ-202, Q-fixedmajors-01
- **Answer:** One check on your word (Recommended)
- **Extracted instructions:** none

### Q-laterblocker-01 — When a review finds a blocker in a phase you have already approved, what should the next gate do?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (sdd-critic, CR-9)
- **Why it matters:** A review does not cancel an approval (Q-approval-01); as specified, the blocker would be shown nowhere and the next gate would pass.
- **Options:**
  1. Next gate refuses (Recommended) — the approval stays valid, but the next phase cannot be approved until the blocker is fixed, or P-01 waives or rejects it.
  2. Next gate only names it — P-01 sees it in the summary and decides; nothing stops an approval given too quickly.
- **Rejected:** Cancel the approval at once — contradicts Q-approval-01; Leave it as specified — an open blocker would pass a gate without a message, against GOAL-1
- **Sources:** sdd-critic (CR-9), C010-REQ-209, C010-REQ-210, Q-approval-01, Q-records-01
- **Answer:** Next gate refuses (Recommended)
- **Extracted instructions:** none

### Q-limit-01 — Counted honestly, CHG-010 has about 65 requirements after the repairs; your limit is 60. What should happen?
- **Blocking:** yes · **Material:** no
- **Why it matters:** Several requirements hold two outcomes (CR-17); split, they are 62, and the repairs of the critique add about 3. Replaces the limit of Q-scope-01.
- **Options:**
  1. Raise the limit to 65 (Recommended) — nothing is cut; the extra count comes from splitting and from closing gaps, not from new scope.
  2. Hold 60 and cut — the failing-run field and the reporter role leave first; that gives about 63, so the pull request view would have to leave too.
  3. Cut two, limit 63 — the failing-run field moves to CHG-012 and the reporter role to a later change; the pull request view stays.
- **Sources:** sdd-critic (CR-17), conductor, Q-scope-01, Q-size-01
- **Answer:** Raise the limit to 65 (Recommended)
- **Extracted instructions:** none

## Round 5 — 2026-12-10

### Q-lastfixes-01 — How should I proceed with the last two findings on CHG-010's specification (one serious, one minor), now that both re-reviews are used up?
- **Blocking:** yes · **Material:** no
- **Why it matters:** CR-26 (major) and CR-27 (minor) came out of the second and last re-review.
- **Options:**
  1. Fix, no re-check, then G2 (Recommended) — one author fixes both in a few lines; lint is run; the gate text says that these fixes were not re-checked.
  2. Fix and check once more — one more critic run on these two fixes.
  3. Present G2 now — the gate with both findings open.
- **Sources:** conductor, sdd-critic re-review 2 (`90-critic-report.md`)
- **Answer:** Fix, no re-check, then G2 (Recommended)
- **Extracted instructions:** none

## Round 6 — 2026-12-14

Revision opened with the reason "D-002 to D-005 and the CHG-020 overlaps (P-01: Spec revision, gaps apart (Recommended))"; the width of the
revision was asked in the conductor session before `sdd change revise` (options: spec revision with the tool gaps apart; ideation revision with
the gaps; spec revision only, gaps later).

### Q-textcheck-01 — Should CHG-020's marked-text check also cover `gate constitution`, `item set` and `decision add`?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 2
- **Why it matters:** the architect extended the check in C010-IF-009 §4 to the three other commands that record P-01's words; the spec writer recommended leaving them out, since it needs one more requirement and its acceptance (C020-REQ-107 covers only the four gate commands).
- **Options:**
  1. Extend to all three (Recommended) — every command that records P-01's words refuses a marked note the same way; one new CHG-010 requirement and its acceptance cases, inside C010-GOAL-04.
  2. Keep the four gate commands — the interface text is narrowed back; the three commands go to the tool-gaps change.
- **Sources:** architect and spec-writer hand-backs of the revision; C020-REQ-107, C020-IF-005
- **Answer:** Extend to all three (Recommended)
- **Extracted instructions:** none

### Q-limit-02 — CHG-010 reaches 66 requirements with C010-REQ-117; the limit of C010-CON-02 is 65. What should happen?
- **Blocking:** yes · **Material:** no
- **Why it matters:** above 65, C010-CON-02 applies the cut order of ideation §5 (the failing-run field and the reporter role first).
- **Options:**
  1. Raise the limit to 66 (Recommended) — nothing is cut; the extra requirement comes from Q-textcheck-01, not new scope.
  2. Hold 65 and cut — removes more than the one extra requirement.
  3. Keep the four commands — C010-REQ-117 withdrawn; reverses Q-textcheck-01.
- **Sources:** spec writer's Q-limit-02; C010-REQ-117, C010-CON-02, Q-textcheck-01, Q-limit-01
- **Answer:** Raise the limit to 66 (Recommended)
- **Extracted instructions:** none
