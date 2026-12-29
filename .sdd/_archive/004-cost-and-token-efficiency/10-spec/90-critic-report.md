---
artifact: critic-report
change: CHG-004
phase: 10-spec
reviewed_ids: [C004-TS-320, C004-TS-405, C004-TS-406, C004-TS-410, C004-TS-415, C004-AC-311.1, C004-AC-402.1, C004-AC-403.1, C004-AC-405.1, C004-IF-004, C004-REQ-311, C004-REQ-402, C004-REQ-403, C004-REQ-405, C004-US-402, C004-US-403, C004-IF-001, C004-IF-005, C004-COMP-003, C004-DOD-005, C004-DOD-006, C004-TS-208, C004-TS-304, C004-TS-305, C004-TS-306, C004-TS-407, C004-TS-408, C004-TS-409, C004-TS-411, C004-TS-412, C004-TS-416, C004-TS-417, C004-TS-421, C004-T-012, C004-T-013, C004-T-016, C004-T-026, C004-T-047, C004-T-052, C004-M-03, C004-M-04, C004-TC-115, C004-TC-129, C004-TC-130, C004-TC-134, C004-TC-139, C004-TC-162, C004-TC-169, C004-TC-178, C004-REQ-107, C004-REQ-111, C004-AC-107.1, C004-INV-05, C004-IF-003, C004-TS-126, C004-TS-153, C004-TS-162, C004-TS-163, C004-TS-165, C004-TS-166, C004-TS-167]
---
# Critic report — CHG-004 10-spec

First critique, 2026-11-26: the whole specification (draft in the working tree on commit `dec4dfc`), against the approved
ideation (DEC-001 to DEC-005) and P-01's answers in `10-spec/questions-log.md`, rounds 1 to 4. `sdd lint 004 --phase 10-spec`
reports 0 errors, 0 warnings and 0 infos; `sdd trace 004` reports TR-01 to TR-05 at 100 %. Paths that start with `10-spec/` or
`00-ideation/` are below `.sdd/004-cost-and-token-efficiency/`; other paths are relative to the repository root. Code was read
only where a finding depends on it (`src/gate/gate.ts`, `src/gate/critic-parse.ts`). Status words are the ones the gate
engine reads (`src/gate/critic-parse.ts:39`): `open`, `resolved`, `waived`.

Re-review 1, 2026-11-26 (re-review 1 of at most 2 under the round budget that this change specifies, Q-cap-01): the text
changed by the first fix round and one single-author leftovers round, as the brief names it, and the IDs linked to it
(listed under "Reviewed sets" below; the first critique reviewed the whole phase). I checked it against P-01's answers of
`10-spec/questions-log.md`, rounds 5 to 7, including P-01's correction of round 5. `sdd lint 004 --phase 10-spec` reports
0 errors, 0 warnings and 0 infos; `sdd trace 004` reports TR-01 to TR-05 at 100 %. Read outside the changed text, each to
settle one point: `plugins/architect/commands/new.md` (what a `/architect:new` turn does, CR-14),
`10-spec/evidence/spec-evidence.md:311` (E-130, CR-13), `git log --grep "approved by"` (the gate commits that
C004-IF-003 §9 reads), `src/gate/critic-parse.ts` (status words). Result: CR-1 to CR-12 are `resolved`; CR-13 (major) and
CR-14 (minor) are new.

Re-review 2, 2026-11-26: **the last re-review that the round cap allows** (Q-cap-01: two re-reviews after the first
critique; only a fixed blocker would get another). What stays open goes to P-01 at the gate. Scope: the text changed for
CR-13 and CR-14, as the brief names it (C004-REQ-107 and C004-REQ-111; C004-AC-107.1, C004-TS-122, C004-TS-127,
C004-TS-153 and C004-TS-161 to C004-TS-164; the test kinds, C004-TS-208 and C004-TS-209 of CAP-02; C004-IF-003 §3, §4,
§5.3, §7 and §9; C004-IF-007 §1; the glossary entry Phase window; flow F2; C004-NFR-302; C004-DOD-008, C004-DOD-009 and the
DOD-G-01 note; the index) and the IDs linked to it (listed under "Reviewed sets" below). In it I looked for blockers and majors only,
majors only for wrong behaviour, a broken contract or a test that cannot pass; minors are grouped in one finding.
`sdd lint 004 --phase 10-spec` reports 0 errors, 0 warnings and 0 infos; `sdd trace 004` reports TR-01 to TR-05 at 100 %.
Read outside the changed text, each to settle one point: `plugins/architect/commands/new.md`, `ideate.md`, `specify.md`
and the argument hints of all commands (when a prompt carries a change number, CR-15, CR-16);
`10-spec/40-domain/domain-model.md:56` (C004-INV-05, CR-15); `10-spec/50-interfaces/errors.md:26-28` (warning texts,
CR-17); `10-spec/50-interfaces/sdd-cli-delta.md:50` (the usage verb); `10-spec/60-architecture/architecture.md` §3 and F3
(flow lists, CR-17); `src/gate/critic-parse.ts` (status words). Result: CR-13 and CR-14 are `resolved`; CR-15 and CR-16
(major) and CR-17 (minor) are new. CR-16 rests on the naming rule of C004-IF-003 §4, which predates this round and which
the first critique and re-review 1 did not catch; I raise it now because the fixes of CR-13 and CR-14 depend on it.

Re-review 3, 2026-12-10: the revision of the approved phase for defect D-001 (`.sdd/004-cost-and-token-efficiency/change.md:16`).
Scope: the working-tree diff of `10-spec` (C004-TS-320, C004-TS-405, C004-TS-406, C004-TS-410, C004-TS-415, the "Fix-round
edits" of CAP-04 and C004-IF-004 §2), the IDs linked to it, and the Status of CR-15 to CR-17 against the text approved on
2026-11-27 (`reviewed_ids` above). I checked the expectations by hand against `src/model/graph.ts` and the committed fixture
`tests/integration/chg004/change-fixture.ts`; `sdd changes` and `sdd pack` do not exist yet, so nothing was run.
`sdd lint 004 --phase 10-spec` reports 0 errors, 0 warnings and 0 infos; `sdd trace 004` reports TR-01 to TR-08 at 100 %.
Paths that start with `20-plan/` are below `.sdd/004-cost-and-token-efficiency/` too. Result: the fix of D-001 holds; CR-15
and CR-16 are `resolved` by the approved text; CR-17 stays open; CR-18 (minor) is new.

## Summary

Open after re-review 3 (the revision for D-001):

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

All findings of this report: 0 blocker, 12 major, 6 minor. The first critique found 0 / 9 / 3 and re-review 1 found
0 / 1 / 1, all resolved; re-review 2 found 0 / 2 / 1, of which CR-15 and CR-16 are resolved and CR-17 is open; re-review 3
found 0 / 0 / 1 (CR-18, open).

## Findings

### CR-1 — A correction ordered at a later phase's gate gets neither one gate nor one count
- **Severity:** major
- **Refs:** C004-REQ-301, C004-REQ-304, C004-REQ-308, C004-REQ-309, C004-REQ-109, C004-INV-05
- **Evidence:** "WHEN P-01 orders a change to an approved phase, or at a gate, that meets the correction criteria" — `10-spec/20-capabilities/CAP-03-gates/requirements.md:17`; "run the revise command with the kind `correction` on the earliest phase of the change in which the old value stands" — same file:44; "approve every phase of the change that is in revision or stale, in phase order" — same file:89; revise sets a later phase stale only when it is approved: "if (phaseStatus(s, p) === "approved") text = setPhaseStatus(text, p, "stale");" — `src/gate/gate.ts:192`; "a `revise` entry opens a window of its phase; the next `approval` or `stop` entry of the phase closes it" — `10-spec/50-interfaces/usage-reading.md:126-127`; "a request belongs to the phase window of its turn's change whose interval (opened, closed] holds the request's time" — same file:87-88.
- **Why it matters:** Take G3 with `20-plan` in review, and a correction of a value that stands in both the spec and the plan. The correction revises `10-spec`. `20-plan` stays `in-review`, so it is neither in revision nor stale, and the one gate does not re-approve it. P-01 then faces a second gate, against Q-downstream-01 ("one gate shows the whole diff and re-approves all affected phases together", `10-spec/questions-log.md:68`). The open `20-plan` window and the correction window of `10-spec` are open at the same time, so a request made during the correction falls in two intervals. It is either counted twice (against C004-INV-05) or placed by a rule the spec does not state. No scenario covers a correction at a later phase's gate: TS-312 is a text check, and TS-313 and TS-323 start from an approved `20-plan`.
- **Suggested fix:** Extend C004-REQ-308 and C004-REQ-309 to "every phase in revision or stale, and the phase whose gate was open when P-01 ordered the correction". State in the glossary (Phase window) and in C004-IF-003 §5 and §7 which window a request takes while a later phase's window is open (for example: a Revise of an earlier phase suspends the later window until the revised phase is re-approved). Add a CLI scenario for a correction at G3 of a value that stands in `10-spec` and `20-plan`, and an assignment scenario for the overlap.
- **Status:** resolved — re-review 1: C004-REQ-308 and C004-REQ-309 name the phase whose gate was open; the glossary (Phase window) and C004-IF-003 §5.2 and §7 suspend its window during the correction; C004-TS-160 (assignment), C004-TS-330 and C004-TS-331 (CLI).

### CR-2 — Switching a failed correction to the full revision path contradicts the requirements
- **Severity:** major
- **Refs:** C004-REQ-302, C004-REQ-306, C004-REQ-310, C004-REQ-303
- **Evidence:** "A correction is open from its revise command to the approval of its gate." — `10-spec/20-capabilities/CAP-03-gates/requirements.md:11-12`; "WHILE a correction is open, THE conductor SHALL NOT dispatch the critic." — same file:62; "Also when the check of C004-REQ-303 fails after the author's work." — same file:27; "n/a: a revise of a phase already in revision is outside C004-REQ-310" — `10-spec/20-capabilities/CAP-03-gates/acceptance.md:381`; "(a Revise at a first-pass gate, or a switch from the correction path to the full revision path)" — `10-spec/50-interfaces/usage-reading.md:120`.
- **Why it matters:** After a failed correction check, the full revision path needs a re-review (glossary, Full revision path). By the definition at lines 11-12, though, the correction stays open until its gate is approved, so C004-REQ-306 still forbids the critic. The switch itself (a second `sdd change revise --kind revision` on a phase that is already `in-revision`) is described only in C004-IF-003 §7 and flow F8, and the coverage table puts exactly that revise outside C004-REQ-310. An implementer cannot satisfy C004-REQ-302 and C004-REQ-306 together. No scenario checks that the switch closes the correction window, opens a `revision` window and ends the correction check of `gate show` (condition in C004-IF-005 §1).
- **Suggested fix:** Define the end of an open correction as the approval of its gate or a later Revise of the phase with the kind `revision`. Add the switch to C004-REQ-302 (or to a new requirement) as the revise step. Let C004-REQ-310 cover a revise of a phase that is in revision: status kept, row appended, window switched. Add a CLI scenario for the switch (entries, Gate log row, no correction check afterwards) and a text scenario that allows the critic after it.
- **Status:** resolved — re-review 1: the glossary (Correction, Switch), C004-REQ-302, C004-REQ-306 and C004-REQ-310 end the correction at the switch; C004-IF-005 §1 drops the correction check after it; C004-TS-306 (after a switch), C004-TS-332, C004-TS-333.

### CR-3 — The profile baseline that the CLI computes is not the one C004-NFR-101 to C004-NFR-103 name
- **Severity:** major
- **Refs:** C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301, C004-REQ-111, C004-REQ-117, C004-REQ-118
- **Evidence:** "≤ 80 % of the profile baseline of the change's profile: full, CHG-007; lite, the mean of CHG-005 and CHG-006" — `10-spec/30-nfr/nfr.md:27`; "**Profile baseline:** for the change's profile, the mean over the other baseline changes of that profile" — `10-spec/50-interfaces/gate-delta.md:48`; "when the record holds no entry of the change, computes its baseline entries and appends them" — `10-spec/50-interfaces/sdd-cli-delta.md:50`; "Revise events: the time of each prompt of a main session that runs `/architect:revise` and names the change" — `10-spec/50-interfaces/usage-reading.md:158`; "the gates of CHG-005 after its first G3 (`66fad5b`, `93a04bf`, `0ab4f7c`), which the brief does not name. It starts at the commit of the first G3" — `docs/chg004-usage/baseline.md:60`; "CHG-005 later gates 2,487,605 tokens" — `10-spec/evidence/spec-evidence.md:315`.
- **Why it matters:** Two causes make the G3 target and quality lines differ from the thresholds P-01 approved (Q-targetnum-01, Q-quality-01). (1) Running `sdd usage <NNN>` for any change that has no entries (CHG-004 itself after the G0 amendment, or CHG-001 and CHG-002) makes that change a baseline change, which moves the mean and the pass line. The NFRs name fixed changes. (2) Baseline Revise events are found only from `/architect:revise` prompts. A Revise decided at a gate (`sdd gate record --decision revise`) is missed; the re-approval then closes no window, and that work becomes unassigned. CHG-005's post-G3 window started at a commit, not at a revise prompt, so up to 2.49 M of its tokens may drop out of the lite baseline. That is about 11 % of the indicative 11.1 M mean, while the next change counts all of its revisions.
- **Suggested fix:** Pin the baseline changes per profile, either as estimator constants next to the thresholds (architecture §6, Configuration) or as a field that only the named changes' entries carry. Let other baseline entries count in ranges only. Also detect baseline Revise events from main-session shell calls of `sdd gate record … --decision revise` and `sdd change revise`, checked against the order of the Gate log. Add a scenario in which one more baseline change leaves the target line unchanged, and one in which a Revise decided at a gate is found.
- **Status:** resolved — re-review 1: the baseline changes are fixed per profile (glossary, C004-NFR-101, C004-IF-005 §1, C004-COMP-007); Revise times come from main-session shell calls, checked against the order of the Gate log (C004-IF-003 §9); C004-TS-152, C004-TS-153.

### CR-4 — The baseline transcripts may be deleted before the CLI is allowed to read them
- **Severity:** major
- **Refs:** C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-REQ-111, C004-AS-04
- **Evidence:** "Transcripts are kept in `~/.claude/projects/{project}/{sessionId}/subagents/` for `cleanupPeriodDays` (30 by default)" — `00-ideation/research/R-001-token-and-speed-levers.md:34`; "| CHG-005 G1 | 2026-11-16T22:56 | 2026-11-16T23:43 |" and "| CHG-005 later gates | 2026-11-17T11:40 | 2026-11-18T03:45 |" — `docs/chg004-usage/baseline.md:64-67`; "usage reading on in its constitution, by a G0 amendment after the release" — `10-spec/30-nfr/nfr.md:29`; "Claude Code keeps writing session transcripts as local JSONL files with the usage fields that E-109 and E-110 name" — `10-spec/10-context/scope.md:43`; "measured (§6); zeros when the window holds no request" — `10-spec/50-interfaces/usage-reading.md:117`.
- **Why it matters:** C004-REQ-102 forbids reading transcripts until the G0 amendment, which comes after the release. By mid-December 2026 the CHG-005 sessions are about 30 days old; CHG-006 and CHG-007 follow about a week later. If the files are gone, `sdd usage 005` still finds the gate commits. It then computes windows with no request, writes zero totals, and makes CHG-005 a baseline change. The lite threshold becomes 80 % of half of CHG-006, so a lite change of the usual size reads `above`. C004-AS-04 covers the transcript format, not how long transcripts are kept. No rule removes a baseline change with no request from the profile baseline; C004-IF-003 §10 drops such windows from ranges only.
- **Suggested fix:** Record transcript retention as an assumption or constraint, together with what P-01 does about it (question Q-retention-01 in the hand-back). Let the estimator leave a baseline change without requests out of the profile baseline, with a warning. Add a scenario for a change whose gate commits exist and whose transcripts do not.
- **Status:** resolved — re-review 1: C004-AS-05 with P-01's setting (Q-retention-01 as corrected); the one-time extraction before the release (Q-stats-01, Q-stats-02; `10-spec/10-context/scope.md` §1; C004-IF-003 §9); a change without requests gets no entries and counts in no range or profile baseline (WARN-CLI-004); C004-TS-155.

### CR-5 — The eval pair cannot reach the DOD-G-01 floor within the spend rules
- **Severity:** major
- **Refs:** C004-NFR-302, C004-NFR-104, C004-DOD-012, C004-TS-209, C004-TS-208
- **Evidence:** "scoped sum ≥ whole-phase sum for every fixture; counted runs per DOD-G-01" — `10-spec/30-nfr/nfr.md:91`; "the others pass 3 of 3, a 2 of 3 result triggering a 10-run check that needs at least 9 of 10" — `.sdd/_constitution/constitution.md:57`; "no further session starts when the sum plus 1.50 USD would pass 5 USD" — `10-spec/50-interfaces/eval-runner-delta.md:27`; "0.55 to 1.13 USD, e.g. 0.86 USD and 359 s for one `TS-714` run" — `10-spec/evidence/spec-evidence.md:249`; "And no session ran with a cap above 1.50 USD, and the recorded costs of the plan task sum to at most 5 USD" — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:185`; "Session cap 1.50 USD for the planted-defect critic evals and 0.50 USD for every other eval" — same file:22-23, while the exception row covers only "the scoped-brief and whole-phase-brief rows of the planted-defect pair case files" — `10-spec/50-interfaces/eval-runner-delta.md:19`.
- **Why it matters:** One fixture needs at least six critic sessions (three per brief), which costs 3.30 to 6.78 USD at the recorded prices. Under the stop rule, a task starts its sixth session only if the first five averaged 0.70 USD or less, yet the recorded scoped re-review (`evals/cap07/TS-714.eval.mjs`) cost 0.86 USD. A 2 of 3 result needs ten more runs per brief, which is another 5.5 to 11.3 USD. TS-209 therefore fails or cannot finish by construction (N4). P-01 answered Q-evalcap-01 on the premise that "runs finish normally" (`10-spec/questions-log.md:80`). TS-208, a critic re-review on the planted-defect fixture, falls under the 0.50 USD default unless it is a row of a pair case file, and every recorded critic session cost more than 0.50 USD (E-118).
- **Suggested fix:** Ask P-01 what the pairs may spend (question Q-evalspend-01 in the hand-back). Then align C004-NFR-104, C004-IF-007 §2.2, C004-DOD-010, C004-DOD-012 and TS-209 with the answer: number of fixtures, runs per brief, cap per task or in total, and what a 2 of 3 result leads to (a waiver at the gate, as DOD-G-01 provides). State that TS-208 runs as a row of the pair case file under the 1.50 USD cap, or give it its own exception row.
- **Status:** resolved — re-review 1: Q-evalspend-01 is applied in C004-NFR-104, C004-NFR-302, C004-IF-007, C004-DOD-010 and C004-DOD-012; C004-TS-208 is graded on the runs of the scoped-brief row; the six sessions fit the 8 USD task (checked below). Wording left: CR-14 (3).

### CR-6 — The parser reads the fixture's status word `fixed` as `open`, so TS-415 fails
- **Severity:** major
- **Refs:** C004-AC-405.1, C004-TS-415, C004-REQ-405
- **Evidence:** "`CR-3` (minor, Refs `C001-NFR-101`, Status `fixed`)" — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:44-45`; "And the findings "CR-1" and "CR-2", and not "CR-3"" — `10-spec/20-capabilities/CAP-04-workspace/acceptance.md:179`; "F = the findings of the phase's critic report whose Status is `open` (the parse of `sdd gate show`, E-67)" — `10-spec/50-interfaces/input-pack.md:61`; "const status = (/^(open|resolved|waived)\b/i.exec(field("Status").replace(/[*_`]/g, "").trim())?.[1] ?? "open").toLowerCase();" — `src/gate/critic-parse.ts:39`.
- **Why it matters:** The parser that C004-IF-004 names knows only `open`, `resolved` and `waived`, and it reads any other word as `open`. The archived critic reports use `resolved` (283 times) and never `fixed`. With the fixture as written, the pack contains CR-3 and TS-415 fails. Teaching the parser `fixed` to make the test pass would also change the blocker refusal of C001-REQ-808.
- **Suggested fix:** Give CR-3 the status `resolved` in the critic-report fixture, and say in the round fixture that a fixed finding carries `resolved`. Keep the parse of C004-IF-004 §4 as it is.
- **Status:** resolved — re-review 1: the fixture's CR-3 carries the status word resolved, and the round fixture states it (`10-spec/20-capabilities/CAP-02-quality/acceptance.md:46-53`).

### CR-7 — The first turn that names a change opens its ideation window and silently pulls in later turns
- **Severity:** major
- **Refs:** C004-REQ-107, C004-REQ-109
- **Evidence:** "Opened by the first turn that names the change (`00-ideation`)" — `10-spec/40-domain/glossary-delta.md:25`; "the window of `00-ideation` opens at the first turn that names the change" — `10-spec/50-interfaces/usage-reading.md:125`; "or, where its prompt names no change, to the change of the previous turn of the same session" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:71`; "Created by the conductor on 2026-11-10 to reserve the number" — `.sdd/003-opencode-release/change.md:30`; "requests that fit none are shown apart" — `00-ideation/ideation.md:141`.
- **Why it matters:** Changes are seeded and named long before their ideation starts; CHG-003 and CHG-004 were both created on 2026-11-10. A prompt that mentions a seeded change in passing ("after 004 we take 003") opens that change's ideation window. Every following prompt that names no change inherits it, so the rest of the session's work lands in the wrong change's open window. Because these requests fit a window, they are not shown apart: the mitigation in ideation §9 does not catch them, and the current change's totals and its G3 target line come out too low. The baseline script opened the window at `/architect:new` or `/architect:ideate` (`10-spec/evidence/spec-evidence.md:218`), and the choice made for OQ-8 records no alternatives.
- **Suggested fix:** Open the `00-ideation` window at the first `/architect:new` or `/architect:ideate` prompt that names the change (as E-111 did). Let a prompt that names a change with no open window keep the previous turn's change. Record the alternatives considered. Add a scenario in which a seeded change is mentioned in passing.
- **Status:** resolved — re-review 1: the `00-ideation` window opens at `/architect:new` or `/architect:ideate` (glossary, C004-IF-003 §7); a passing mention keeps the previous turn's change; the alternatives are in the rationale of C004-REQ-107; C004-TS-156. The gap between C004-REQ-107 and C004-IF-003 §5.3 that the author left on purpose is CR-13.

### CR-8 — The replay checks of G-1 and G-2, and the condition on the single author, have no DoD item
- **Severity:** major
- **Refs:** C004-GOAL-01, C004-GOAL-02, C004-REQ-209, C004-US-203
- **Evidence:** "the replay of the reports of CHG-005 to CHG-007 finds no blocker or major in a re-review that the round budget drops, and no finding of a kept re-review outside its scoped set" — `10-spec/10-context/problem-and-goals.md:27`; "the one-value correction of CHG-007 (E-130) replayed" — same file:28; "this spec turns it into acceptance criteria, NFRs and DoD items" — same file:39-40; "Proof: replay on the reports of CHG-005 to CHG-007" — `00-ideation/decisions/DEC-004-scope-release-proof.md:21`; "the single author comes after the replay and the evals pass (OA-001)" — `00-ideation/decisions/DEC-001-rework-and-review.md:30`. None of C004-DOD-001 to C004-DOD-018 (`10-spec/70-dod.md:21-38`) mentions a replay.
- **Why it matters:** The proof that P-01 approved at G1 (DEC-004 item 5) and the pass rules of GOAL-01 and GOAL-02 have no acceptance criterion, NFR or DoD item, so CHG-004 can close without the replay. C004-REQ-209 is stated without its condition, and nothing says which result keeps or drops the single author. Only the input pack has its deciding check (C004-NFR-302, C004-DOD-012).
- **Suggested fix:** Add a DoD item (review-record) for the replay of the reports of CHG-005 to CHG-007 with the pass rule of GOAL-01, and one for the replayed CHG-007 correction (GOAL-02). State the condition of C004-REQ-209 (replay and eval pair pass) in its rationale or with an open-item marker, and say what happens if they fail (a revision of the spec).
- **Status:** resolved — re-review 1: C004-DOD-019 (replay, pass rule of C004-GOAL-01), C004-DOD-020 (the CHG-007 correction, C004-GOAL-02); the condition and the failure path are in the rationale of C004-REQ-209.

### CR-9 — The warning paths of usage reading have no scenario
- **Severity:** major
- **Refs:** C004-REQ-104, C004-REQ-106, C004-REQ-111, C004-AC-111.1
- **Evidence:** "A missing transcript folder gives an entry with null figures and WARN-CLI-002. A failed append after step 3 gives WARN-CLI-003 and exit 0: the gate event stands (C004-CON-01)." — `10-spec/50-interfaces/sdd-cli-delta.md:64-65`; "`sdd usage` finds no entry of the change and cannot compute its baseline entries" — `10-spec/50-interfaces/errors.md:28`; "n/a: the statement applies to changes with gate commits only; this repository commits at approval (E-115)" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:629`; the template row "Commit `.sdd/` at each gate approval | no" — `10-spec/evidence/spec-evidence.md:234`.
- **Why it matters:** No acceptance file names WARN-CLI-002, WARN-CLI-003 or WARN-CLI-004. The failed append is the case that protects C004-CON-01: a gate event never fails because of usage. The missing folder is the normal case on any machine without Claude Code transcripts for the repository (another host, or another `CLAUDE_CONFIG_DIR`). Missing gate commits are the default for every adopter, because the template ships the commit setting as `no`, so the `n/a` given for C004-REQ-111 does not hold.
- **Suggested fix:** Add CLI scenarios for: an approval with usage reading on and no transcript folder (exit 0, entry with null figures, Usage cell `unavailable`, WARN-CLI-002); an approval whose append fails (exit 0, Gate log row written, WARN-CLI-003); `sdd usage` for a change without gate commits (nothing appended, WARN-CLI-004). Replace the `n/a` cell of C004-REQ-111.
- **Status:** resolved — re-review 1: C004-TS-157, C004-TS-158, C004-TS-159; the `n/a` cell of C004-REQ-111 is replaced by C004-TS-155 and C004-TS-159.

### CR-10 — Stale counts and lists in the index, the DoD and the NFRs
- **Severity:** minor
- **Refs:** C004-NFR-104, C004-NFR-301, C004-DOD-013
- **Evidence:** "| 101–107 (7) | 101–122 (22) | step 4 | step 4 |" — `10-spec/00-index.md:45` (also lines 46-49); "CON 6" — `10-spec/00-index.md:52`, while `10-spec/60-architecture/constraints.md:15-19` defines C004-CON-07 to C004-CON-11; "prints the help of `sdd check`, `sdd changes`, `sdd pack`, `sdd usage` and `sdd estimate`" — `10-spec/70-dod.md:33`, and the DOD-G-04 list at `10-spec/70-dod.md:46-48` also leaves out `sdd review-baseline` and `sdd gate record … --kind`; "THE Claude Code eval runner SHALL keep their recorded spend within the threshold" — `10-spec/30-nfr/nfr.md:55`, against "The runner does not enforce it" — `10-spec/50-interfaces/eval-runner-delta.md:26-27`; "count at the archive of each of the two changes, shown at their G3" — `10-spec/30-nfr/nfr.md:82`.
- **Why it matters:** The index still reads as if no acceptance had been written, and it undercounts the constraints. The bundle and contract checks of the DoD skip one new verb and one new option. C004-NFR-104 names a subject that does not enforce the limit. C004-NFR-301 says a count taken at the archive is shown at G3, which comes earlier, so the G3 line can only be a partial count.
- **Suggested fix:** Fill in the AC and TS columns and the CON count of the index. Add `sdd review-baseline` and `sdd gate record … --kind` to C004-DOD-013 and to the DOD-G-04 list. Make the plan task's done-check the subject of C004-NFR-104. In C004-NFR-301, say that G3 shows the count so far and that the result is taken at the archive.
- **Status:** resolved — re-review 1: the index counts (`10-spec/00-index.md:46-54`), C004-DOD-013 and the DOD-G-04 list, the subject of C004-NFR-104 (the eval spend check of the glossary), the method of C004-NFR-301.

### CR-11 — Wording and scenario details in CAP-01 to CAP-05
- **Severity:** minor
- **Refs:** C004-REQ-111, C004-REQ-305, C004-REQ-311, C004-REQ-502, C004-REQ-105, C004-TS-141, C004-TS-204
- **Evidence:** (1) "append them only while the usage record holds no entry of that change, otherwise appending none and naming the entries that it holds" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:107`; (2) "THE conductor SHALL have one author replace the old value in every artifact of the change that states it, questions logs and critic reports excepted, the conductor itself being that author where only ideation artifacts state it" — `10-spec/20-capabilities/CAP-03-gates/requirements.md:53`; (3) "as the sdd CLI lists them, and the IDs that reference them" — same file:108, against ""C001-REQ-101" and "C001-TS-101" for "C001-T-001"" — `10-spec/20-capabilities/CAP-03-gates/acceptance.md:268`; (4) "the re-review after the next fix round is scoped to what changed since this critique" — `10-spec/20-capabilities/CAP-05-conductor/requirements.md:27`, against "against the last approval in a revision" — same file:18; (5) "change 009 of profile lite whose Gate log has 1 Revise row that names the defect "D-001"" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:526`, against "the number of distinct defect IDs of the `defects` list of the change's `change.md`" — `10-spec/50-interfaces/gate-delta.md:53`; (6) "Shell calls of specialists whose command names `sdd`" — `10-spec/40-domain/glossary-delta.md:20`, against "the `tool_use` blocks of dispatches in the set" — `10-spec/50-interfaces/usage-reading.md:100`; (7) "whose last report holds only minor findings and "CR-1" major" — `10-spec/20-capabilities/CAP-02-quality/acceptance.md:115`; (8) "takes one author, a search for the old value, lint and trace, and the diff at the gate" — `00-ideation/decisions/DEC-001-rework-and-review.md:19-20`, a step that appears only in flow F8 ("then sdd check NNN", `10-spec/60-architecture/architecture.md:575`).
- **Why it matters:** (1) Two outcomes sit under one SHALL; both are tested (TS-126, TS-151), so no test result changes. (2) No author is named when the old value stands in the spec or the plan. (3) The requirement says referencing IDs, but the scenario checks forward links. (4) In a revision, the review baseline recorded before a critique is never used. (5) TS-141 gives no defects list, so a fixture built literally counts 0, not 1. (6) By the interface, `sdd_calls` also counts calls of `other` subagents; by the glossary it does not. (7) The Given contradicts itself. (8) DEC-001's lint-and-trace step of the correction path has no requirement or scenario.
- **Suggested fix:** (1) Split it, or keep it and name both scenarios. (2) Name the author (`sdd-spec-writer` when the spec states the value, else `sdd-planner`) or give the rule. (3) Say "linked IDs" in C004-REQ-311, or check only referencing IDs in TS-320. (4) Limit the rationale to a first pass. (5) Put D-001 in change 009's defects list in TS-141. (6) Align the glossary and the interface. (7) Write "holds the major CR-1 and minor findings". (8) Add `sdd check` before the correction gate to C004-REQ-307 or C004-REQ-308, and to TS-310.
- **Status:** resolved — re-review 1: (1) kept as one guarded outcome, its scenarios named in the rationale of C004-REQ-111; (2) C004-REQ-305 names the author; (3) C004-REQ-311 says linked IDs and C004-TS-320 checks both directions; (4) the rationale of C004-REQ-502 is limited to a first pass; (5) C004-TS-141 puts "D-001" in the defects list; (6) the glossary matches C004-IF-003 §6; (7) C004-TS-204; (8) C004-REQ-307 and C004-TS-310 run the check command.

### CR-12 — Edge cases of the usage figures
- **Severity:** minor
- **Refs:** C004-REQ-105, C004-REQ-107, C004-REQ-110, C004-REQ-312, C004-REQ-116
- **Evidence:** (1) "the interval of each is taken from the previous baseline entry of the same change" — `10-spec/50-interfaces/usage-reading.md:160`; (2) "the time from its prompt to its last record, its dispatches' records included (the turn in which the gate event runs ends at the event's time)" — same file:95-96; (3) "where usage reading is on and the approval closes a measured window (zeros included)" — `10-spec/50-interfaces/gate-delta.md:64`, against "On OpenCode and Copilot VS Code no transcript is read: the actual stays `unavailable`" — `10-spec/10-context/stakeholders-and-personas.md:31`; (4) "Transcript files older than the interval start are skipped unread; one streaming pass per file" — `10-spec/60-architecture/architecture.md:293`, together with "one `sdd estimate` call per phase step by the conductor" — same file:300; (5) "a full ID `C<NNN>-<TYPE>-…`" — `10-spec/50-interfaces/usage-reading.md:77`.
- **Why it matters:** (1) Baseline entries of changes that overlapped in time (CHG-006 and CHG-007, 2026-11-22 to 2026-11-23) have overlapping intervals, so an unassigned request can appear in the unassigned figures of two entries; TS-123 says exactly one. (2) A turn that runs a gate and then goes on counts its minutes before the gate in both windows. (3) With usage reading on and a Claude Code transcript folder on the same machine, a gate on OpenCode or Copilot writes measured zeros instead of `unavailable` (DEC-003 consequences). (4) Every gate event, `gate show` and `estimate` now reads transcripts, with no time limit, although slowness of the CLI is what started this change. (5) A prompt that names only a living ID such as C001-REQ-714 assigns its turn to CHG-001, which leaves the turn unassigned.
- **Suggested fix:** (1) Take a baseline entry's interval from the previous entry of any change in time order, or count each unassigned request only once. (2) Start a turn's working time in a window at the later of its prompt and the window's opening. (3) Let the CLI skip reading on OpenCode and Copilot, or write `unavailable` for a window with no request. (4) Add a time limit, or a DoD bench, for the gate commands with usage reading on. (5) Count only IDs of changes that are not archived, or prefer the active change.
- **Status:** resolved — re-review 1: (1) each unassigned request counts in one entry (C004-IF-003 §7, Interval of an entry); (2) working time runs from the later of the prompt and the start of the active interval (§6); (3) no zeros in the Usage cell (C004-REQ-312, C004-IF-005 §2); (4) the period read and a recorded decision on time limits (C004-IF-003 §2, architecture §6 Performance, rationale of C004-REQ-111); (5) a prompt that names an archived change through a living ID keeps the previous turn's change (§5.3).

### CR-13 — The interface gives a turn its change only for windows open at the prompt, so the turn that runs a correction after G3 loses it
- **Severity:** major
- **Refs:** C004-REQ-107, C004-AC-107.1, C004-IF-003, C004-REQ-108, C004-TS-134
- **Evidence:** "THE sdd CLI SHALL assign each turn of a main session to the change that its prompt names where a phase window of that change is open at the prompt's time or opens before the turn's last record, and otherwise to the change of the previous turn of the same session." — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:71`; "each turn of a main session belongs to the change its prompt names when that change has an open window at the prompt's time or opens one with that prompt (§7); else to the change of the previous turn of that session" — `10-spec/50-interfaces/usage-reading.md:108-110`; "Any other prompt that names the change opens no window." — same file:159; "A `revise` entry opens a window of its phase." — same file:161; "A turn goes to the change that its prompt names when that change has an open window, else to the change of the previous turn" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:255`; "with every phase of change 008 approved" and "When P-01 orders in a conductor session: "correction of 008: the eval cap is 1.50 USD, not 1.00 USD"" — same file:532-533.
- **Why it matters:** After the last G3 approval no window of the change is open. P-01's prompt that orders a correction names the change (C004-TS-134). In that turn the conductor runs the revise command, whose entry opens the correction window, and dispatches the one author. C004-IF-003 §5.3 gives the turn to the named change only when the prompt finds an open window or opens one. Only `/architect:new` and `/architect:ideate` prompts open one (line 159), so this turn goes to the previous turn's change or to none. The author's dispatch goes with it (C004-REQ-108), and so does the next prompt ("Approve"), which names no change. The approval then closes a correction window with no request, and the work counts in another change's window or as unassigned. C004-REQ-107 gives the same turn to the change. An implementation built on the interface therefore fails a test written from the requirement, on the very case that C004-GOAL-02 measures. The error also reaches the baseline. CHG-007's correction (a Revise row of G2 after G3, E-130, `10-spec/evidence/spec-evidence.md:311`) lies inside its profile baseline, which runs up to its last `20-plan` approval (`10-spec/50-interfaces/gate-delta.md:58-59`). Read by the interface, that correction can drop out and lower the full threshold of C004-NFR-101. No scenario tells the two rules apart. C004-TS-117 and C004-TS-156 have their windows open at the prompt. C004-TS-122, C004-TS-127, C004-TS-153 and C004-TS-160 do not say whether the prompt of the turn holding the request comes before or after the revise. The requirement's clause is also too wide: it takes any opening. If `/architect:ideate 003` runs in another main session during a turn that mentions 003 in passing, that turn moves to 003, the case CR-7 closed. And "the turn's last record" is unclear when a dispatch runs past the next prompt (requirements.md:81, "A dispatch that ends after the turn still counts there.").
- **Suggested fix:** Use one rule in C004-REQ-107, C004-IF-003 §5.3 and the title of C004-AC-107.1. The turn belongs to the change its prompt names when a window of that change is open at the prompt's time, or when the turn itself opens one, before the session's next prompt. The turn opens one by its own prompt (§7) or by a gate event that a shell call of that main session records. Requests of the turn before the opening stay unassigned (§5.6). Add an assignment scenario. Given change 002 with "20-plan" approved at 12:00, and a new main session whose first turn at 13:00 has the prompt "correction of 002: the cap is 1.50 USD", a request of 100 at 13:01, the shell call "sdd change revise 002 10-spec --kind correction" at 13:02 and a dispatch with a request of 900 at 13:05. Its next turn, "Approve" at 13:30, runs "sdd gate approve 002 10-spec" at 13:31. Then the approval entry has kind "correction" and total 900, and the 100 count in the unassigned totals of exactly one entry. Add a row in which another session's "/architect:ideate 003" falls inside a turn that mentions 003 in passing; that turn keeps change 002.
- **Status:** resolved — re-review 2: one rule in C004-REQ-107, the title of C004-AC-107.1 and C004-IF-003 §5.3: a window of the named change open at the prompt's time, or one that the turn opens by its own prompt or by its own revise command (`change revise`, or `gate record … --decision revise`); an opening by another session does not count, and "the turn's last record" is gone. C004-TS-161 (correction after G3; the 100 before the opening unassigned), C004-TS-162 (another session); C004-TS-122, C004-TS-127 and C004-TS-153 start the request's turn after the revise; baseline entries take the same rule through the Revise times of §9. A turn whose prompt names no change is CR-16.

### CR-14 — Loose ends of the assignment, the DoD note and the eval pair
- **Severity:** minor
- **Refs:** C004-REQ-107, C004-REQ-111, C004-DOD-009, C004-NFR-302, C004-DOD-012, C004-IF-007
- **Evidence:** (1) "Opened by the first `/architect:new` or `/architect:ideate` prompt that names the change (`00-ideation`)" — `10-spec/40-domain/glossary-delta.md:25`, against "A `/architect:new` prompt names no number: it counts for the change that the first `/architect:ideate` prompt after it in the same main session names" — `10-spec/50-interfaces/usage-reading.md:157-158`, and "propose the lite or full profile from a size estimate, confirm it with P-01, then create the change folder" — `plugins/architect/commands/new.md:2`; (2) "of the next full and the next lite change after the G0 amendment that sets usage reading on (Q-optin-01)" — `10-spec/70-dod.md:29`, against "measured on the next full change and the next lite change after CHG-004 is archived" — `10-spec/30-nfr/nfr.md:17`; (3) "a 2 of 3 result goes to P-01 as a proposed waiver at the gate in place of the ten-run check of DOD-G-01" — `10-spec/30-nfr/nfr.md:91`, and "a 2 of 3 result of a row goes to P-01 as a proposed waiver at the gate" — `10-spec/50-interfaces/eval-runner-delta.md:19`, against "a 2 of 3 result of C004-TS-208 is presented to P-01 at the gate as a proposed waiver" — `10-spec/70-dod.md:32`; (4) "only where the usage record holds no entry of the change, its gate commits exist and the transcripts hold at least one request of it" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:107`, against "A Revise or Stop row of the Gate log gets no time, or the times found do not follow the order of the Gate log | WARN-CLI-004, naming the row" — `10-spec/50-interfaces/usage-reading.md:197`, and "All or nothing: a change gets either every baseline entry of its Gate log or none" — same file:200.
- **Why it matters:** (1) The `/architect:new` turn opens the new change's window but names no change. Its own requests (the size estimate, P-01's profile answer, the folder) therefore go to the previous turn's change, into that change's open window if it has one. (2) Q-stats-02 moved the G0 amendment before the release. A change that starts between that amendment and the archive is then the first measured change by the DoD note and not by the NFRs. The note also cites Q-optin-01 without its amendment. (3) The sum comparison of C004-TS-209 has no per-run result, so "a 2 of 3 result of a row" fits only the scoped-brief row graded by C004-TS-208. (4) A Gate log row that gets no time is a further refusal case. C004-REQ-111 does not list it and no scenario covers it, although under "all or nothing" one such row drops a whole baseline change from its profile baseline.
- **Suggested fix:** (1) Let a `/architect:new` prompt that §7 counts for a change also name it for §5.3, and say "counts for" in the glossary. Or state that its requests stay with the previous turn's change. (2) In C004-DOD-009, write "after CHG-004 is archived" and cite Q-stats-02. (3) Say in C004-NFR-302 and C004-IF-007 §1 that the 2 of 3 rule is that of C004-TS-208 on the scoped-brief row, and that C004-TS-209 passes or fails on the sums. (4) Name the untimed or out-of-order row in the guard of C004-REQ-111, or in its rationale. Give it a scenario with WARN-CLI-004 naming the row.
- **Status:** resolved — re-review 2: (1) a `/architect:new` prompt names the change of the `/architect:ideate` prompt after it (C004-IF-003 §4, the glossary, the rationale of C004-REQ-107), C004-TS-163; what this leaves open is CR-15 and CR-16; (2) C004-DOD-009 says after CHG-004 is archived and cites Q-optin-01 as amended by Q-stats-02; (3) C004-NFR-302, C004-IF-007 §1, C004-DOD-012, the DOD-G-01 note and the test kinds of CAP-02 give the 2 of 3 rule to C004-TS-208 and the sums to C004-TS-209; (4) the guard of C004-REQ-111, C004-IF-003 §9, C004-TS-164 and C004-DOD-008.

### CR-15 — A later prompt decides the change of the `/architect:new` turn, so an entry written in between counts its requests twice
- **Severity:** major
- **Refs:** C004-REQ-107, C004-INV-05, C004-IF-003, C004-TS-163
- **Evidence:** "A `/architect:new` prompt, whatever its text, names the change that the first `/architect:ideate` prompt after it in the same main session names, when no other `/architect:` prompt stands between them, and no change otherwise" — `10-spec/50-interfaces/usage-reading.md:95-97`; "The window of `00-ideation` opens at the first prompt of a main session whose command is `/architect:new` or `/architect:ideate` and that names the change" — same file:169-170; "Its `unassigned` figures hold the unassigned requests whose time lies in its interval and in the interval of no entry written before it" — same file:180-181; "no command edits, removes or reorders a line" — same file:152; "A request is never in two windows." — same file:109; "A request is counted in at most one phase window or in the unassigned totals, never in both." (the text of C004-INV-05) — `10-spec/40-domain/domain-model.md:56`; "so the requests of the `/architect:new` turn (size estimate, profile, change folder) go to the new change" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:72`; "End as that section ends: the change ID, folder and profile, and the next action (`/architect:ideate <NNN>`)." — `plugins/architect/commands/new.md:12-13`; "whose turn at 09:30 has the prompt "/architect:ideate 003"" and "When "sdd gate approve 002 10-spec --note Approve --by p01" runs at 10:00" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:310-311`.
- **Why it matters:** `/architect:new` ends by naming `/architect:ideate <NNN>` as the next action, so P-01 may run it later in the same session. An entry written in that gap does not see the `/architect:ideate` prompt yet. For that entry, the `/architect:new` turn names no change and belongs to the previous turn's change. Its requests are counted in that change's window, if this gate event closes it, or else in the entry's unassigned figures. Once P-01 runs `/architect:ideate`, the same turn names the new change and opens its `00-ideation` window at the `/architect:new` prompt. The new change's G1 entry then counts the same requests again. The record is append-only, so the first count stays. The guard of the interval rule covers the unassigned figures only, not window totals. Example: TS-163 with `sdd gate approve 002 10-spec` run at 09:25 from another main session in place of 10:00. The entry of 002 then has total 1200, and the G1 entry of 003 later counts the 200 a second time. The forward reference moves other turns as well: in another session, a turn that names 003 between 09:20 and 09:30 finds no window of 003 at a gate in that gap, and an open one afterwards. C004-INV-05 and §5.2 therefore do not follow from the rules of §4 and §7. No scenario writes an entry between the two prompts: in TS-163 the approval comes after the `/architect:ideate` prompt. The first option that CR-14 (1) suggested causes this; its second option does not.
- **Suggested fix:** Remove the forward reference. Option (a), the simpler one: the `/architect:new` turn keeps the previous turn's change, and the `00-ideation` window opens at the first `/architect:ideate` prompt that names the change. This is the second option of CR-14 (1); it gives up only the few requests of the `/architect:new` turn, and baseline and live entries keep using one rule. Option (b): keep §4. Then state that a request counted by an earlier entry of the record, in a window or in its unassigned figures, counts in no later entry, each earlier entry's count being recomputed from the records up to its own `time`. Either way, add a scenario: TS-163 with the approval of 002 at 09:25 from another session and a G1 approval of 003 at 11:00, in which the 200 stand in exactly one entry of `.sdd/usage.jsonl`.
- **Status:** resolved — re-review 3: the G2 correction approved on 2026-11-27 (commit `1a82a36`) took option (a). A `/architect:new` prompt names a change only by number and opens no window, so its turn keeps the previous turn's change (C004-REQ-107; C004-IF-003 §4 item 4 and §7, `10-spec/50-interfaces/usage-reading.md:135-140`, `:219-221`; the glossary entry Phase window). C004-TS-163 now gives the 200 to the entry of 002, and C004-TS-165 is the scenario asked for: an approval at 09:25, each request in exactly one entry.

### CR-16 — A phase command typed without its change number names no change, so a whole phase can go unmeasured or count for another change
- **Severity:** major
- **Refs:** C004-REQ-107, C004-IF-003, C004-NFR-101, C004-REQ-117, C004-TS-163
- **Evidence:** "argument-hint: "[<NNN>]"" and "Change: the `<NNN>` given; without one, the single active change whose current phase is `00-ideation`." — `plugins/architect/commands/ideate.md:3`, `:10-11`; "Change: the `<NNN>` given; without one, the single active change whose ideation is approved and whose spec is not approved." — `plugins/architect/commands/specify.md:10-11`; "argument-hint: "<ideation|spec|plan> [<NNN>] --reason \"<text>\""" — `plugins/architect/commands/revise.md:3`; "A prompt names change `NNN` when it contains `CHG-NNN` (any letter case), a full ID `C<NNN>-<TYPE>-…`, or a word of exactly three digits" — `10-spec/50-interfaces/usage-reading.md:91-92`; "names the change that the first `/architect:ideate` prompt after it in the same main session names" — same file:95-96; "Else the turn belongs to the change of the previous turn of that session; else to none" — same file:118-119; "when that fails too, or the transcript folder is missing, the window is not measured and its `totals` are null" — same file:175-176; "Approval of a phase with no open window" — same file:159; "THE sdd CLI SHALL assign each turn of a main session to the change that its prompt names where a phase window of that change is open at the prompt's time or the turn itself opens one, by its prompt or by a revise command that a shell call of that main session runs in the turn, and otherwise to the change of the previous turn of the same session." — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:71`.
- **Why it matters:** The phase commands document a form without the number, and the command then picks the change itself. After `/architect:new`, a bare `/architect:ideate` names no change, so neither prompt names the new change. Its `00-ideation` window never opens, and its G1 entry is the null entry of an approval with no open window. Every turn of its ideation that names no change goes to the previous turn's change: into that change's open window if it has one, where nothing shows it, or else to the unassigned totals. The CR-14 (1) fix does not reach this case. A new session that starts with a bare `/architect:specify` or `/architect:plan` leaves all its turns unassigned. A bare `/architect:revise spec --reason …` turn that runs `sdd change revise 008 10-spec …` does not take change 008, because C004-REQ-107 counts a revise command only for the change that the prompt names. After the last G3 approval, the correction's dispatch then counts for the previous turn's change or as unassigned, which is the case that CR-13 closed for a prompt with a number. The G3 target line of C004-NFR-101 (C004-REQ-117) then misses whole phases of the change and comes out too low. Adopters who turn usage reading on get the same gaps in their ranges.
- **Suggested fix:** Let a prompt whose command is a phase command of the suite (`/architect:ideate`, `/architect:specify`, `/architect:plan`, `/architect:revise`) and that names no change name the change that the command takes without a number. That is the single active change in that command's phase at the prompt's time, as the commands define it (`ideate.md:10-11`, `specify.md:10-11`), derived from the Gate log and the gate commits; it is none when zero or several changes qualify. Also, or at least, let a turn take the change of a revise command that it runs from that command on, whatever its prompt names (§5.3). If neither is wanted, record an assumption, with a README note, that the figures need the change number in every phase command, and make the conductor's next-action texts carry it. Add scenarios: a bare `/architect:ideate` after `/architect:new` opens the new change's `00-ideation` window; a bare `/architect:revise` turn after G3 takes the change of its revise command.
- **Status:** resolved — re-review 3: the same G2 correction (commit `1a82a36`) applies both parts of the fix. A phase command without a number names the single change that qualifies at the prompt's time, and none when zero or several do (C004-REQ-107; C004-IF-003 §4 items 2 and 3, `10-spec/50-interfaces/usage-reading.md:99-134`); from its own revise call on, a turn takes the change of that call (§5.3, same file:167-174). Both scenarios asked for exist: C004-TS-166 (bare `/architect:ideate` after `/architect:new`) and C004-TS-167 (bare `/architect:revise` after G3).

### CR-17 — Fixture details of four scenarios, the flow lists and one warning text
- **Severity:** minor
- **Refs:** C004-TS-126, C004-TS-153, C004-TS-162, C004-REQ-111, C004-COMP-006
- **Evidence:** (1) "And turns that name 005 with a request of 300 at 08:30, 500 at 10:00 and 700 at 12:00" and "And they have the times 09:00, 11:00 and 13:00 and the totals 300, 500 and 700" — `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:422`, `:425`, against the opening of the `00-ideation` window at a `/architect:new` or `/architect:ideate` prompt — `10-spec/50-interfaces/usage-reading.md:169-170`, and "the window is not measured and its `totals` are null" — same file:176; (2) "the Revise row of that call in the Gate log of change 005, and the gate commit "CHG-005: G2 (spec) approved by p01" at 15:00" — acceptance.md:439, against "extended by a Revise row of G2 and then a second approval row of G2 after the G3 row" — acceptance.md:430 and :472, and "the k-th approval row of a gate takes the committer time (`git log --format=%cI`) of the k-th commit" — usage-reading.md:218-219; (3) "another main session whose turn at 09:25 has the prompt "/architect:ideate 003", which opens the 00-ideation window of 003, and a request of 50" and "Then the entry has total 1500 and an unassigned total of 0" — acceptance.md:300, :302, against "the open windows of a change are those whose interval (opened, closed] holds t" — usage-reading.md:105; (4) F2 realizes "C004-TS-156, C004-TS-157, C004-TS-158, C004-TS-160, C004-TS-322" and F3 realizes "C004-TS-153, C004-TS-155, C004-TS-159" — `10-spec/60-architecture/architecture.md:265`, `:266`, also `:408` and `:444`; (5) "or a warning that names the change and what is missing" — requirements.md:107, against "`no session transcripts at <folder>; usage not measured`" — `10-spec/50-interfaces/errors.md:26`.
- **Why it matters:** (1) No prompt of TS-126 opens the `00-ideation` window of 005. Built literally, its G1 entry has null totals, not 300. TS-127, TS-153 and TS-164 start from this workspace. (2) Without a second approval row of G2, the 15:00 commit times no row, and TS-153 finds no approval at 15:00. (3) If the request of 50 has the time 09:25, it falls at the opening instant, outside the window, and the unassigned total of the entry becomes 50. (4) The flows that realize C004-REQ-107 and C004-REQ-111 do not name C004-TS-161 to C004-TS-164. (5) For a missing folder, `sdd usage` prints a warning that names the folder, not the change.
- **Suggested fix:** (1) Give TS-126 a turn at 08:20 with the prompt "/architect:ideate 005". (2) In TS-153, write "a Revise row of G2 and then a second approval row of G2 after the G3 row", as TS-127 does. (3) Give the request of 50 the time 09:26. (4) Add C004-TS-161 to C004-TS-163 to F2 and C004-TS-164 to F3, in §3 and §8. (5) In C004-REQ-111, write "a warning that names what is missing", or let WARN-CLI-002 name the change when `sdd usage` prints it.
- **Status:** open — re-review 3: the approved text settles none of the five items. They stand today at `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/acceptance.md:462` (1), `:479` (2) and `:300` (3); `10-spec/60-architecture/architecture.md:265-266`, `:408`, `:444` (4), where C004-TS-165 to C004-TS-167 are missing too; `10-spec/20-capabilities/CAP-01-cost-and-token-efficiency/requirements.md:107` (5). For (1) and (2) the committed test fixture already has the missing prompt and approval row (`tests/integration/chg004/baseline-fixture.ts:46`, `:43`), so only the text is behind. (3) still matters for the CLI test of C004-TS-162, which is not written yet.

### CR-18 — The fix-round edits do not say that the added scenario gets a fenced block of its own
- **Severity:** minor
- **Refs:** C004-TS-410, C004-TS-405, C004-TS-415, C004-IF-004
- **Evidence:** "the statement of `C001-REQ-101` reworded, `C001-TS-103` added under" and "The added scenario stands in the block of" — `10-spec/20-capabilities/CAP-04-workspace/acceptance.md:15`, `:16`; "and no other ID" — same file:124; "And for "C001-AC-101.1" the linked IDs include "C001-TS-101"" — same file:75; "The hash of an ID covers its whole" — `10-spec/50-interfaces/input-pack.md:44`; "Gherkin scenario titles: the block is the enclosing fence." — `src/model/graph.ts:181`.
- **Why it matters:** The block of a scenario is its whole fence. If the test writes `C001-TS-103` into the fence of `C001-TS-101`, then `C001-TS-101` is modified as well. There are then five changed IDs, so C004-TS-410 fails, and C004-TS-405 and C004-TS-415 no longer find `C001-TS-101` among the linked IDs. This is the cause of D-001 once more, one level down. Only one placement gives the expected lists, and the fixture writes one fence per scenario (`tests/integration/chg004/change-fixture.ts:42`), so an implementer can find it without a new defect; hence minor.
- **Suggested fix:** In the "Fix-round edits", write "`C001-TS-103` added in a fenced block of its own under `C001-AC-101.1`". No expectation and no plan text changes.
- **Status:** open

## Checked without finding

First critique:

- The six MODIFIED requirements against their living text (`.sdd/_living/CAP-quality.md:294`, `:312`; `CAP-gates.md:143`, `:307`, `:325`; `CAP-workspace.md:257`): each delta keeps the living behaviour and changes only what its rationale names.
- P-01's answers: Q-cap-01 (C004-REQ-202), Q-auditor-01 (C004-REQ-211 to C004-REQ-213), Q-targetnum-01 and Q-calls-01 (thresholds 80 %, 90 %, 50 %), Q-quality-01 and Q-quality-02 (C004-NFR-301, C004-NFR-302, counting rule checked against `.sdd/_archive/006-0-1-1-interface-follow-ups/change.md:34-38`), Q-downstream-01 (apart from CR-1), Q-evalcap-01 (apart from CR-5), Q-small-01, Q-record-01, Q-optin-01, Q-size-01 (58 requirements), Q-baseline-01 and Q-waiver-01 are each reflected where the log says.
- The arithmetic of TS-109, TS-111, TS-117, TS-130, TS-138, TS-139 and TS-150 is correct.

Re-review 1:

- Arithmetic: C004-TS-139 (8,800,000, 7,290 and 175 from the means 11,000,000, 8,100 and 350); C004-TS-152 (the thresholds of C004-TS-138 and C004-TS-139 unchanged); C004-TS-160 (800 = 500 + 300; the 900 stand only in the correction entry); C004-IF-007 §2.2: five sessions at 1.13 USD sum to 5.65 USD, and 5.65 + 1.50 = 7.15 USD is at most 8 USD, so the sixth session starts; a seventh starts only while the sum is at most 6.50 USD.
- C004-IF-002 (`usage-entry.schema.json`) against the table of C004-IF-003 §7: a revise entry always carries `opens`; a null `window_opened` forces a null `kind` and null `totals`; null `totals` force a null `by_role`. A missing folder gives null `totals`, `by_role` and `unassigned`, which C004-TS-157 expects.
- C004-DOD-019 states the pass rule of C004-GOAL-01 (`10-spec/10-context/problem-and-goals.md:27`). C004-DOD-020 lists the steps of DEC-001's correction path, the check command included.
- P-01's answers of rounds 5 to 7. Q-retention-01 as P-01 corrected it: C004-AS-05, with the backup only as a plan item and no requirement, as Q-devbackup-01 says (`10-spec/10-context/scope.md:28`). Q-evalspend-01: C004-NFR-104, C004-IF-007, C004-DOD-010, C004-DOD-012. Q-stats-01: C004-REQ-111, C004-REQ-112, C004-IF-003 intro and §9. Q-stats-02: the environment of C004-NFR-101, scope §1, architecture §5. Each is reflected where the log says. The usage feature keeps extracted figures only (glossary, Usage record; C004-IF-003 intro; scope §2).
- `git log --grep "approved by"` lists gate commits in the form that C004-IF-003 §9.1 reads for every baseline change. CHG-005: G1 once, G2 twice, G3 three times (`0ab4f7c` is the last). CHG-006: each gate twice. CHG-007: G1 once, G2 and G3 twice. I did not match them row by row against the Gate logs.

Re-review 2:

- C004-TS-161: the turn at 13:00 names 002 and opens the correction window by its own `change revise` at 13:02, followed by the revise entry before the next prompt; the dispatch at 13:05 and the "Approve" turn (no change named, so the previous turn's change) fall in that window: 940 = 900 + 40. The 100 at 13:01 lie before the opening and are unassigned (§5.6).
- C004-TS-162: 1500 = 1000 + 200 + 300 by the new rule; by the old clause ("opens before the turn's last record") the turn would have moved to 003, so the scenario tells the two rules apart.
- C004-TS-163: the approval of 002 at 10:00 comes after the `/architect:ideate 003` prompt, so the `/architect:new` turn names 003 and the entry of 002 has total 1000 (the gap case is CR-15).
- C004-TS-117: every row gives the same total by the new rule (003's window is open from 08:00). C004-TS-122, C004-TS-127 and C004-TS-153 start the request's turn (13:10, 14:10) after the revise, so a window is open at its prompt. C004-TS-160 keeps the `20-plan` window open throughout, so its turns need no opening.
- C004-TS-164: the reason "no time found for the Gate log row" is the WARN-CLI-004 text of `10-spec/50-interfaces/errors.md:28`; the usage verb row of C004-IF-001 (`sdd-cli-delta.md:50`) and C004-DOD-008 list the case.
- C004-NFR-302 (`nfr.md:91`), C004-IF-007 §1, C004-DOD-012, the DOD-G-01 note (`70-dod.md:46-47`) and the test kinds of CAP-02 (`acceptance.md:22-26`) agree: three runs per brief, the 2 of 3 rule only for C004-TS-208 on the scoped-brief row, C004-TS-209 on its sums. C004-DOD-009 and `nfr.md:17` name the same measured changes.
- The index: TS 101–164 (64) for CAP-01 and the total 147 = 64 + 23 + 33 + 21 + 6.

Re-review 3:

- **Changed IDs.** In the fixture, `C001-AC-101.1` is a level-4 heading whose block runs to the next heading (`src/model/graph.ts:173-180`; `tests/integration/chg004/change-fixture.ts:42`, `:54-56`), so a fence added under it changes its hash. The three edits then give four changed IDs and no fifth: modified `C001-AC-101.1` and `C001-REQ-101`, added `C001-TS-103`, removed `C001-REQ-102`. The blocks of the stories, of `C001-AC-102.1` (which holds the coverage table), of the NFRs and of the DoD rows hold no edited line. C004-TS-405, C004-TS-406, C004-TS-410 and row 1 of C004-TS-320 expect this set, provided the scenario has its own fence (CR-18).
- **Linked IDs.** `C001-REQ-101` is named in the text of `C001-US-101`, `C001-NFR-101` and `C001-DOD-001`; `C001-AC-101.1` holds `C001-TS-101` (the scenario edge, `src/model/graph.ts:241`). `C001-AC-101.1` is itself changed, so C004-IF-004 §3 leaves it out of every list. `C001-NFR-102` names `C001-REQ-101` in a code span only, and `C001-DOD-002` names no added or modified ID, so the pack of C004-TS-415 holds the text of neither. In row 1 of C004-TS-320, `C001-T-001` and `C001-T-002` reach the two requirements through `implements`.
- **No text denies the rule.** C004-TS-304 to C004-TS-306 add the same scenario, but the correction check lists added and removed IDs only. C004-TS-407, C004-TS-411, C004-TS-412, C004-TS-416 and C004-TS-421 reword one requirement, which lies in no other ID's block. C004-TS-408 has no edit, C004-TS-409 compares two runs, and C004-TS-417 refers to C004-TS-415. C004-TS-208 takes its set from the pack. C004-IF-001, C004-IF-005 §1, C004-COMP-003 and the glossary (Changed IDs, Linked IDs) state no contrary rule. The example of C001-IF-13 §1 already shows a modified criterion beside an added scenario (`.sdd/_archive/001-architect-agent-suite/10-spec/50-interfaces/gate.md:30`), and today's `sdd gate show 004 10-spec` does the same for this revision: it lists C004-AC-311.1, C004-AC-402.1, C004-AC-403.1 and C004-AC-405.1 as modified because a scenario inside each changed.
- **The planned plan edit is right and complete.** "exactly the three IDs" (`20-plan/60-test-plan.md:237`, C004-TC-134) becomes four. It is the only plan text that counts the changed IDs of these edits. "approved fixture with three 10-spec edits and one 20-plan edit" (`20-plan/60-test-plan.md:213`, C004-TC-115) counts edits, and there are still three. C004-TC-129, C004-TC-130, C004-TC-139, C004-TC-162, C004-TC-169 and C004-TC-178 name no set that changed. C004-T-012, C004-T-013 and C004-T-016 name the scenarios by ID only, and C004-T-026, C004-T-047 and C004-T-052 name the criteria only in `satisfies_ac`. The demo after C004-T-013 (`20-plan/10-strategy.md:160`) changes one word of a requirement and adds no scenario. The `report` field of C004-T-012 names D-001; the CLI writes that field, so it is no plan edit.

## Reviewed sets

Re-review 3's set is in the frontmatter `reviewed_ids`.

Re-review 1: C004-REQ-107, C004-REQ-108, C004-REQ-109,
C004-REQ-110, C004-REQ-111, C004-REQ-112, C004-REQ-117, C004-REQ-118, C004-REQ-206, C004-REQ-209, C004-REQ-302,
C004-REQ-303, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309, C004-REQ-310, C004-REQ-311,
C004-REQ-312, C004-AC-107.1, C004-AC-108.1, C004-AC-109.1, C004-AC-110.1, C004-AC-111.1, C004-AC-112.1, C004-AC-117.1,
C004-AC-118.1, C004-AC-206.1, C004-AC-209.1, C004-AC-302.1, C004-AC-303.1, C004-AC-305.1, C004-AC-306.1, C004-AC-307.1,
C004-AC-308.1, C004-AC-309.1, C004-AC-310.1, C004-AC-311.1, C004-AC-312.1, C004-TS-117, C004-TS-127, C004-TS-141,
C004-TS-142, C004-TS-152, C004-TS-153, C004-TS-154, C004-TS-155, C004-TS-156, C004-TS-157, C004-TS-158, C004-TS-159,
C004-TS-160, C004-TS-204, C004-TS-208, C004-TS-209, C004-TS-306, C004-TS-308, C004-TS-310, C004-TS-311, C004-TS-312,
C004-TS-320, C004-TS-321, C004-TS-330, C004-TS-331, C004-TS-332, C004-TS-333, C004-NFR-101, C004-NFR-102, C004-NFR-103,
C004-NFR-104, C004-NFR-301, C004-NFR-302, C004-INV-05, C004-AS-05, C004-IF-001, C004-IF-002, C004-IF-003, C004-IF-005,
C004-IF-007, C004-COMP-002, C004-COMP-006, C004-COMP-007, C004-COMP-011, C004-COMP-017, C004-DOD-008, C004-DOD-009,
C004-DOD-010, C004-DOD-011, C004-DOD-012, C004-DOD-013, C004-DOD-019, C004-DOD-020, C004-US-103, C004-US-105,
C004-US-202, C004-US-203, C004-US-301, C004-US-302, C004-US-303, C004-US-304, C004-GOAL-01, C004-GOAL-02.

Re-review 2: C004-REQ-107, C004-REQ-108, C004-REQ-109, C004-REQ-110, C004-REQ-111, C004-REQ-117, C004-REQ-206,
C004-AC-107.1, C004-AC-109.1, C004-AC-111.1, C004-AC-206.1, C004-TS-117, C004-TS-121, C004-TS-122, C004-TS-126,
C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-156, C004-TS-159, C004-TS-160, C004-TS-161, C004-TS-162,
C004-TS-163, C004-TS-164, C004-TS-208, C004-TS-209, C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-104, C004-NFR-301,
C004-NFR-302, C004-INV-05, C004-IF-001, C004-IF-003, C004-IF-007, C004-COMP-006, C004-DOD-001, C004-DOD-004, C004-DOD-008,
C004-DOD-009, C004-DOD-010, C004-DOD-012, C004-US-103, C004-US-202.

## Rubric

### First critique (whole phase)
| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona is a defined P-ID | pass: P-01, P-03, P-05 (`10-context/stakeholders-and-personas.md`) |
| stories | S2 Value / outcome stated | pass |
| stories | S3 INVEST | pass |
| stories | S4 Every story has ≥ 1 requirement | pass: TR-01 20/20 |
| stories | S5 Out of scope where a neighbour exists | pass: C004-US-102 names C004-US-304; C004-US-301 and C004-US-302 split the path and its limits |
| stories | S6 Traces to the ideation | pass |
| requirements | R1 Singular outcome | CR-11 |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-2, CR-11 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass: file names appear only where they are the contract (`ids.json`, `change.md`, as in the living text) |
| requirements | R6 Complete | CR-1, CR-9, CR-12 |
| requirements | R7 Consistent | CR-2, CR-3, CR-7 |
| requirements | R8 Feasible | CR-4, CR-5 |
| requirements | R9 Necessary | pass |
| requirements | R10 Units and limits | pass |
| requirements | R11 Delta and evidence | pass: the six MODIFIED requirements cite the living ID and the evidence |
| requirements | R12 Priority | pass |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass |
| NFRs | N4 Feasible method and environment | CR-4, CR-5 |
| NFRs | N5 Covered by a DoD item | pass: TR-05 7/7 (wording: CR-10) |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass: TR-02 and TR-03 58/58 |
| acceptance | A2 Observable and concrete | CR-6, CR-11 |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | CR-1, CR-9 |
| acceptance | A5 `n/a` justified | CR-9 |
| domain, interfaces, architecture | D1 Entities with attributes, relations, owner, invariants | pass |
| domain, interfaces, architecture | D2 Lifecycles > 2 states | pass: no new entity has more than two states; phase statuses unchanged |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass: `errors.md`, exit codes and synopsis of C004-IF-001 |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass: C004-COMP-001 to C004-COMP-017 |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | CR-7 (assignment rule of OQ-8 without recorded alternatives); P-01's decisions are in the questions log |
| DoD and index | O1 Every REQ and NFR covered | CR-8 (REQ and NFR coverage itself passes: TR-05 58/58 and 7/7) |
| DoD and index | O2 Evidence types fit | pass |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | CR-10 (stale cells; the index restates no requirement) |

### Re-review 1 (the set under "Reviewed sets")
| Rubric | Item | Result |
|---|---|---|
| stories | S1 to S6 | n/a: no story text changed; the linked stories C004-US-103, C004-US-105, C004-US-202, C004-US-203 and C004-US-301 to C004-US-304 still list the changed requirements (TR-01 20/20) |
| requirements | R1 Singular outcome | pass: one SHALL each; C004-REQ-111 is one guarded outcome with its branches named |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-13, CR-14 |
| requirements | R4 Correct EARS pattern | pass |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | CR-14 (untimed Gate log row) |
| requirements | R7 Consistent | CR-13 (C004-REQ-107 against C004-IF-003 §5.3), CR-14 |
| requirements | R8 Feasible | pass: the extraction rests on C004-AS-05; the pair fits 8 USD |
| requirements | R9 Necessary | pass |
| requirements | R10 Units and limits | pass |
| requirements | R11 Delta and evidence | pass: C004-REQ-206, C004-REQ-310, C004-REQ-311 and C004-REQ-312 cite their living IDs and evidence |
| requirements | R12 Priority | pass |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass: fixed baseline changes, 8 USD task, 1.50 USD rows |
| NFRs | N4 Feasible method and environment | pass: G0 amendment at the extraction (Q-stats-02); six sessions within 8 USD |
| NFRs | N5 Covered by a DoD item | pass: C004-DOD-008 to C004-DOD-012 |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass: TR-02 and TR-03 58/58 |
| acceptance | A2 Observable and concrete | pass |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | CR-13 (no window opened inside a turn), CR-14 (untimed Gate log row) |
| acceptance | A5 `n/a` justified | pass: the coverage rows of C004-REQ-104 to C004-REQ-118 and C004-REQ-301 to C004-REQ-313 |
| domain, interfaces, architecture | D1 Entities with attributes, relations, owner, invariants | pass: C004-INV-05 and the suspended windows agree across glossary, domain model, C004-IF-003 and C004-IF-002 |
| domain, interfaces, architecture | D2 Lifecycles > 2 states | pass: unchanged |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass: WARN-CLI-002 to WARN-CLI-004 agree across `errors.md`, C004-IF-001 and C004-IF-003 §2 and §9 |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass: C004-COMP-002, C004-COMP-006, C004-COMP-007, C004-COMP-011, C004-COMP-017 |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass: the alternatives of CR-7 are in the rationale of C004-REQ-107 |
| DoD and index | O1 Every REQ and NFR covered | pass: TR-05 58/58 and 7/7; C004-DOD-019, C004-DOD-020 |
| DoD and index | O2 Evidence types fit | pass |
| DoD and index | O3 Global items referenced | pass: DOD-G-01 and DOD-G-04 updated |
| DoD and index | X1 Index is navigation only | pass |

### Re-review 2 (the set under "Reviewed sets"; the last re-review under Q-cap-01)
| Rubric | Item | Result |
|---|---|---|
| stories | S1 to S6 | n/a: no story text changed; C004-REQ-107 and C004-REQ-111 name C004-US-103, C004-REQ-206 names C004-US-202 (TR-01 20/20) |
| requirements | R1 Singular outcome | pass: one SHALL each; C004-REQ-111 keeps one guarded outcome, its new branch (a Gate log row without a time) named with C004-TS-164 |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | pass: C004-REQ-107, the title of C004-AC-107.1 and C004-IF-003 §5.3 state one rule |
| requirements | R4 Correct EARS pattern | pass: C004-REQ-107 ubiquitous, C004-REQ-111 event-driven |
| requirements | R5 Implementation-free | pass |
| requirements | R6 Complete | CR-16 (a phase command without its change number) |
| requirements | R7 Consistent | CR-15 (the forward reference of C004-IF-003 §4 against C004-INV-05), CR-17 (5) |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass |
| requirements | R10 Units and limits | pass |
| requirements | R11 Delta and evidence | n/a: the changed C004-REQ-107 and C004-REQ-111 are ADDED; the linked C004-REQ-206 is unchanged since re-review 1 |
| requirements | R12 Priority | pass |
| NFRs | N1 ISO 25010 category | pass |
| NFRs | N2 Metric with unit | pass |
| NFRs | N3 Threshold set | pass: C004-NFR-302 gives C004-TS-209 its sums and C004-TS-208 the 2 of 3 rule |
| NFRs | N4 Feasible method and environment | pass: six sessions within the 8 USD task, unchanged |
| NFRs | N5 Covered by a DoD item | pass: C004-DOD-008, C004-DOD-009, C004-DOD-012 |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass: TR-02 and TR-03 58/58 |
| acceptance | A2 Observable and concrete | CR-17 (1) to (3) |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | CR-15 (no entry written between the `/architect:new` and `/architect:ideate` prompts), CR-16 (no phase command without a number) |
| acceptance | A5 `n/a` justified | pass: the coverage rows of C004-REQ-107 and C004-REQ-111 add no `n/a` cell |
| domain, interfaces, architecture | D1 Entities with attributes, relations, owner, invariants | CR-15 (C004-INV-05 does not follow from C004-IF-003 §4 and §7) |
| domain, interfaces, architecture | D2 Lifecycles > 2 states | pass: unchanged |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass: the reason text of C004-TS-164 is that of WARN-CLI-004 (`errors.md:28`); wording: CR-17 (5) |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass: C004-COMP-006 realizes C004-REQ-107 and C004-REQ-111; flow lists: CR-17 (4) |
| domain, interfaces, architecture | D5 Decisions with alternatives recorded | pass: the rejected alternative for CR-13 is in the rationale of C004-REQ-107 |
| DoD and index | O1 Every REQ and NFR covered | pass: TR-05 58/58 and 7/7; C004-DOD-008 lists C004-TS-164 |
| DoD and index | O2 Evidence types fit | pass |
| DoD and index | O3 Global items referenced | pass: the DOD-G-01 note agrees with C004-NFR-302 and C004-DOD-012 |
| DoD and index | X1 Index is navigation only | pass: TS 101–164 (64) and the total 147 match the scenarios |

### Re-review 3 (the set in `reviewed_ids`; revision for D-001)
| Rubric | Item | Result |
|---|---|---|
| stories | S1 to S6 | n/a: no story text changed; C004-US-402 and C004-US-403 still list the linked requirements (TR-01 20/20) |
| requirements | R1 to R6, R8 to R12 | n/a: no requirement text changed |
| requirements | R7 Consistent | pass: C004-REQ-311, C004-REQ-402, C004-REQ-403 and C004-REQ-405 agree with the new sentence of C004-IF-004 §2 and the new expectations |
| NFRs | N1 to N5 | n/a: no NFR text changed and none names a changed scenario |
| acceptance | A1 Every REQ has an AC, every AC a scenario | pass: TR-02 and TR-03 58/58 |
| acceptance | A2 Observable and concrete | CR-18 (placement of the added scenario); CR-17 (1) to (3), still open |
| acceptance | A3 One behaviour per scenario | pass |
| acceptance | A4 Error and abuse cases | pass: the code-span mention (C004-TS-405) and the ID linked only to a removed ID (C004-TS-415) are kept |
| acceptance | A5 `n/a` justified | pass: no coverage row changed |
| domain, interfaces, architecture | D1, D2, D5 | n/a: no entity, lifecycle or decision changed |
| domain, interfaces, architecture | D3 Interfaces parse and name their errors | pass: the sentence added to C004-IF-004 §2 follows from C001-IF-13 §2 step 5 and agrees with §3 and §4 and with C004-IF-005 §1 |
| domain, interfaces, architecture | D4 Components with ID, responsibilities, requirements | pass: C004-COMP-003 unchanged and consistent; flow lists: CR-17 (4), still open |
| DoD and index | O1 to O3 | pass: C004-DOD-005 and C004-DOD-006 cover every scenario of CAP-03 and CAP-04 (TR-05 58/58) |
| DoD and index | X1 Index is navigation only | n/a: no ID added or removed |

## Why no further findings (re-review 1)

**Requirements.** I read the twenty changed requirements against their criteria, scenarios and interfaces, and against
P-01's answers of rounds 5 to 7. Each keeps one SHALL in a fitting EARS pattern. C004-REQ-111 keeps one guarded outcome,
and its rationale names the scenario of each branch. The four MODIFIED requirements still cite their living IDs and
evidence. The correction rules of C004-REQ-302 to C004-REQ-310 agree with the glossary (Correction, Switch), with
C004-IF-005 §1 and with the CLI delta of `change revise`. The only conflicts found are CR-13 and CR-14.

**NFRs.** C004-NFR-101 to C004-NFR-103 fix their baseline changes, read them from the usage record, and move the G0
amendment to the extraction, as Q-stats-02 says. C004-NFR-104 names a subject that can enforce it, and its limit holds the
six sessions. The method of C004-NFR-301 separates the count shown at G3 from the result taken at the archive. C004-NFR-302
agrees with C004-DOD-012 except for the wording in CR-14 (3). Each NFR keeps its DoD item.

**Acceptance.** The new scenarios C004-TS-152 to C004-TS-160 and C004-TS-330 to C004-TS-333 give values, test one behaviour
each, and their arithmetic holds. The warning paths of CR-9 have scenarios now. The cases still missing are the window
opened inside a turn (CR-13) and the untimed Gate log row (CR-14).

**Domain, interfaces, architecture.** Suspended windows and C004-INV-05 read the same in the glossary, the domain model,
C004-IF-003 §5 and §7, and the schema. The error catalogue, C004-IF-001 and C004-IF-003 §9 list the same warning cases. The
changed components carry the new responsibilities and the requirements they serve, and architecture §5 states the
G0 amendment as Q-stats-02 does.

**DoD and index.** C004-DOD-019 and C004-DOD-020 close CR-8 with review records, and their pass rules match C004-GOAL-01
and C004-GOAL-02. C004-DOD-013 and DOD-G-04 list every new verb and option. The index carries the AC and TS ranges and 11
constraints. The only gap left is the note of C004-DOD-009 (CR-14 (2)).

## Why no further findings (re-review 3)

**Requirements.** No requirement changed. C004-REQ-402, C004-REQ-403 and C004-REQ-405 speak of IDs and their hashes without
saying which IDs a given edit changes, so the new expectations contradict none of them.

**Acceptance.** I derived the changed and the linked IDs of the fix-round edits from the fixture files, block by block and
edge by edge, and compared them with each changed step; the result is under "Checked without finding". Every other scenario
of CAP-02 to CAP-04 that adds, removes or rewords a fixture ID was read against the same rule. The one gap is the placement
of the added scenario (CR-18).

**Interfaces and architecture.** The sentence added to C004-IF-004 §2 restates what the hash of C001-IF-13 §2 step 5 gives.
The `Impact` and `Downstream` lines of C004-IF-005 §1 take their IDs from §2 and §3, so they follow without a change.

**DoD.** The items cover the scenarios by capability, so no item names an expectation that changed.
