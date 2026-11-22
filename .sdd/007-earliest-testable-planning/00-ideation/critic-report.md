---
artifact: critic-report
change: CHG-007
phase: 00-ideation
reviewed_ids: all
---
# Critic report — CHG-007 00-ideation

Readiness review (step 7) of `00-ideation/ideation.md` v0.1.0 against `questions-log.md` rounds 1–4, C007-DEC-001 …
C007-DEC-005, C007-OA-001 … C007-OA-003, C007-R-001 and `evidence/baseline-survey.md` (E-01 … E-42, commit `b897028`).
I did not re-survey code or re-do research. Outside the change folder I read only the CHG-006 ideation critic report
(precedent for recording the new-change round) and `.sdd/_constitution/glossary.md:166`. `sdd lint 007 --phase
00-ideation --json`: 0 errors, 0 warnings, 0 info. `sdd trace 007` (no `--write`): "open items: 3", the three
assumptions of §10. The goals G-1 … G-5 and OQ-1 … OQ-4 are labels outside the ID scheme, so each Refs line cites the
DEC, OA or R record the goal rests on.

Focus points of the brief, in short: (1) G-2 does not stay within DEC-003 as worded (CR-1). (2) DEC-002 and DEC-004
agree as decisions (DEC-002 routes the demo through plan content because `sdd-implement` is out of scope), but the
ideation names no carrier that brings a milestone demo to an implementer who never reads milestones (CR-2). (3) Each
percentage in §2 matches a survey row, but the ranges are cut differently per plan, the CHG-001 range differs from the
survey's own, and G-2's "measured baseline" names no tier (CR-3).

**Re-review of v0.2.0 (step 7 re-run, 2026-11-22).** I checked the fixes for CR-1 … CR-6 and looked for new problems in
the edited text only. Reviewed set: §1 version row; §2 (measurement sentences and the ADR quote); G-1, G-2, G-4 and G-5
of §4.1; the §5 in-scope list; the §8 items Templates and Rubric and lint; §9 rows "Every future plan pays …" and "The
demo never reaches the implementer …"; §11 OQ-5 and OQ-6; `questions-log.md:27` (Q-meaning-01, extracted
instructions). The ideation has no scheme IDs of its own, so the frontmatter keeps `reviewed_ids: all` (CHG-006
precedent); this paragraph gives the set. Not re-reviewed: §3, §4.2, §6, §7, §10, §12 and the unchanged rows of §9 and
§11 (read only where a fix points to them). Read to verify fixes: C007-DEC-003, C007-DEC-004 (Grep), C007-OA-003
`:48-97`, survey `:20-229`, and, outside `.sdd/`, the installed
`C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/skills/interview-protocol/SKILL.md:40-64`.
`sdd lint 007 --phase 00-ideation --json`: 0 errors, 0 warnings, 0 info. `sdd trace 007` (no `--write`): "open items:
3", still the three assumptions of §10. The Evidence lines of CR-1 … CR-6 cite v0.1.0; their Status notes cite v0.2.0.
New findings start at CR-7.

## Summary
Open findings after the re-review of v0.2.0:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 4 |

All findings: 2 major (CR-1, CR-2: both resolved) and 7 minor (CR-3, CR-4, CR-6 resolved; CR-5 partially resolved;
CR-7, CR-8, CR-9 new and open).

## Findings

### CR-1 — G-2 makes an end-to-end first milestone and a visible result in every later milestone unconditional, against DEC-003
- **Severity:** major
- **Refs:** C007-DEC-003, C007-OA-003
- **Evidence:** "The first milestone is the" / "thinnest end-to-end path that runs (a walking skeleton where the project allows it). Each later milestone adds a" / "result a user can see or run." — `00-ideation/ideation.md:57-59`; "(is the first milestone a thin end-to-end path? is each" / "demo visibly different?)" — `00-ideation/ideation.md:113-114`; against "A milestone without a demo states an exception: a reason from a closed list plus one sentence; lint checks the reason" / "against the list. A foundation milestone still ends with the smallest check that runs." — `00-ideation/decisions/DEC-003-exceptions-non-ui.md:18-19`; rejected candidate "No exceptions, mandatory walking skeleton, waivers at G3 — makes P-01's strong preference absolute (3.30)" — `00-ideation/questions-log.md:75`, defined as "the first milestone is always a thin end-to-end slice" — `00-ideation/options/OA-003-exceptions-non-ui.md:67`.
- **Why it matters:** DEC-003 lets any milestone, the first included, state a closed-list exception. A foundation milestone then ends with "the smallest check that runs", which OA-003 illustrates as "the build" / "runs and prints its version" (`OA-003-exceptions-non-ui.md:55-56`): not an end-to-end path. In G-2 the hedge sits inside the parenthesis and reads as qualifying "a walking skeleton" only; "Each later milestone adds a result a user can see or run" has no hedge at all. Read literally, G-2 restores the rule of rejected candidate E, and also the mid-plan case OA-003 used to reject candidate C ("forces a fake demo for a" / "legitimate later case (a migration milestone in the middle of a plan)", `OA-003-exceptions-non-ui.md:94-95`). It also matches Q-meaning-01 option 1 (`questions-log.md:18`), which P-01 did not pick; P-01's free-text answer adds "whenever and wherever possible" (`questions-log.md:23`). The spec-writer turns G-2 into rubric items and acceptance scenarios: a critic that applies "is the first milestone a thin end-to-end path?" flags every foundation-first plan that DEC-003 allows, so the exception becomes a G3 dispute, the outcome P-01 rejected. The ideation's own risk row assumes foundation milestones exist: "foundation milestones still end with the smallest runnable check (DEC-003)" (`ideation.md:121`). Not a blocker: the decision is made (DEC-003); only the goal text departs from it, and the fix needs no P-01 answer.
- **Suggested fix:** Reword G-2, for example: "The planner cuts work into vertical slices. Where the project allows it, the first milestone is the thinnest end-to-end path that runs (a walking skeleton); otherwise it ends with the smallest check that runs and states a closed-list exception (DEC-003). Each later milestone adds a result a user can see or run, or states an exception." Reword the §8 rubric item to match, for example "is the first milestone a thin end-to-end path, or does it state a valid exception and end with the smallest check that runs?".
- **Status:** resolved — G-2 now reads "By default, the first milestone is" / "the thinnest end-to-end path that runs (a walking skeleton where the project allows it), and each later milestone" / "adds a result a user can see or run. A milestone may instead state an exception from the closed list of DEC-003." / "A foundation milestone still ends with the smallest check that runs." (`00-ideation/ideation.md:60-63`), so the exception applies to any milestone, the first included, as in DEC-003; the §8 item asks "is the first milestone a thin end-to-end path, or" / "does it state a valid exception?" (`:123-124`), and G-2 carries the smallest-check rule. The parenthesis added in the same edit attributes the analyst's rejection to P-01: CR-7.

### CR-2 — No carrier brings the milestone demo to the implementer, and G-4's check does not test that the demo is reached
- **Severity:** major
- **Refs:** C007-DEC-002, C007-DEC-004, C007-OA-002
- **Evidence:** "The implementer runs it when the milestone's tasks are done and records the evidence" — `00-ideation/decisions/DEC-002-check-form.md:18`; "It does not" / "change `sdd-implement`." — `00-ideation/decisions/DEC-004-scope.md:19-20`; "the full strategy or milestone section and the lite plan gain a per-milestone demo block" … "The demo run is part of the plan's ordered content, so the implementer reaches it in" / "hand-off order." — `00-ideation/ideation.md:109-112`; "Check: the templates hold the demo block and the evidence reference; the spec states where evidence lives." — `00-ideation/ideation.md:64-65`; the survey: "walking the ordered list; tests first; verify with the task's Verification; never reads `milestone`" — `00-ideation/evidence/baseline-survey.md:39`; "hand-off ordered list = "topological order of `depends_on`"" — `00-ideation/evidence/baseline-survey.md:29`.
- **Why it matters:** The two decisions are consistent: DEC-002 says the implementer reaches the demo "as a step or task of the plan, because" / "`sdd-implement` is out of scope (DEC-004)" (`DEC-002-check-form.md:29-30`). The gap is the mechanism. §8 puts the demo block in the strategy or milestone section, which no implementer reads in hand-off order, so the "so" of §8 does not follow. "When the milestone's tasks are done" is not one position in the hand-off list either: the list is topological by `depends_on` and can interleave milestones. The plan-side carriers differ in scope and test cost. (a) A Rules line in `handoff.md`: the hand-off Rules "override the skill" (`baseline-survey.md:68-69`), and the hand-off is the only carrier that also reaches implementers on hosts without `sdd-implement` ("`sdd-implement` reaches none of the generated targets", `baseline-survey.md:224`); but the lite `20-plan/handoff.md` is not in the §5 in-scope list (`ideation.md:79-80`), and both hand-offs have line-pinned tests (`baseline-survey.md:220`). (b) A demo step in the Verification or Done-when of the milestone's last task. (c) A demo task per milestone, which must still pass TR-07 ("task links REQ/AC and TS/TC", `baseline-survey.md:49`). §10 records the premise as an assumption (`ideation.md:131`), but no open question asks for the carrier (OQ-3 covers only where evidence lives, `ideation.md:139`), and G-4's check passes even if no implementer ever meets a demo.
- **Suggested fix:** Add OQ-5: "How does a milestone demo reach the implementer in hand-off order without a change to `sdd-implement`: a hand-off Rules line, a step in the milestone's last task, or a demo task?", owner architect, needed by 10-spec. Reword the §8 sentence to point to OQ-5 instead of asserting the outcome. Add the lite `20-plan/handoff.md` to §5 while the hand-off is a candidate carrier. Extend G-4's check with an observable test that the plan carries each demo where the implementer meets it, for example as one assertion of the DEC-005 dev-tier planner eval.
- **Status:** resolved — OQ-5 asks for the carrier, owner architect, "10-spec" (`00-ideation/ideation.md:153`); §8 no longer asserts the outcome: "So the spec picks how the demo run enters the ordered list (OQ-5)" (`:121`); §5 adds "both hand-off templates (full and lite `20-plan/handoff.md`, as far as OQ-5 needs)" (`:89`); G-4's check now observes the demo's position in the generated hand-off of the dev-tier eval (`:72-73`), which the planner writes (survey E-07, `baseline-survey.md:32`); a risk row names the failure (`:137`). The new check's wording excludes one of OQ-5's three carriers: CR-9.

### CR-3 — §2 cuts the survey's ranges differently per plan, and G-2's "measured baseline" names no tier
- **Severity:** minor
- **Refs:** C007-DEC-005, C001-ADR-001
- **Evidence:** "result in the real host came late: CHG-001 54% to 69%, CHG-002 60% to 95%, CHG-005 48%" — `00-ideation/ideation.md:28`; the survey's CHG-001 range: "the point at which the headline can be tried" / "by a person in the real host (54% to 95%)" — `00-ideation/evidence/baseline-survey.md:122-123`, with "| C: proven on real changes (dogfood) | `T-073`, `T-074` | 65, 66 | 64 | 95.5% |" — `:114`; the CHG-005 tier-C rows run to "| C: release 0.1.1 on both hosts | `T-021` | 23 | 22 | 88.0% |" — `:181`; G-2: "the first demo comes clearly earlier than the measured baseline (DEC-005)" — `00-ideation/ideation.md:60`; tier A counts "(a `--version` print counts)" — `baseline-survey.md:87`, first at "0%" — `:106`; and "C001-ADR-001 rejected "vertical slice first"" — `ideation.md:29`, where the survey has "options" / ""Agent vertical slice first" and "Thin slice of everything, then deepen" were listed and not chosen" — `baseline-survey.md:116-117`.
- **Why it matters:** Every figure traces to a survey row, so the symptom is evidenced (I1 holds). But CHG-001 stops at the installable plugin (68.7%), CHG-002 gives its full tier-C range, and CHG-005 gives only its first tier-C row; the CHG-001 range differs from the survey's stated "54% to 95%". The ADR quote drops "Agent", which widens what C001-ADR-001 rejected. G-2 measures the eval against "the measured baseline", which has three readings: tier A (0% to 6%, so no plan can come "clearly earlier"), tier B (4% to 17%) or tier C (48% to 60% at the first point). OQ-4 leaves the threshold to the test-designer, but the baseline it is set against belongs here, where the survey is cited.
- **Suggested fix:** State one selection rule in §2, for example the first tier-C point per plan (CHG-001 54%, CHG-002 60%, CHG-005 48%) and the full tier-C ranges of the survey (54% to 95%, 60% to 95%, 48% to 88%). Quote the ADR option as "Agent vertical slice first". In G-2 or OQ-4, name the baseline as the first tier-C point defined in survey §2.
- **Status:** resolved — §2 now labels each tier-C point with its event: "CHG-001: 54% (toy change to G2), 69% (installable plugin)," / "95% (proven on real changes). CHG-002: 60% (first real-host run) to 95% (manual VS Code run). CHG-005: 48% (all five" / "fixes tryable by hand)" (`00-ideation/ideation.md:29-31`), each matching a survey row (`baseline-survey.md:111`, `:113`, `:114`, `:151`, `:152`, `:178`); the ADR option is quoted as "Agent vertical slice first" (`:32`); G-2 names "the survey's tier-C baseline (48% to 95% of tasks)" (`:65-66`), so one tier remains. CHG-005 still shows only its first tier-C point (the survey's rows run to 88.0%, `baseline-survey.md:181`); because every figure now names its event, no reader is misled, and I do not raise it again.

### CR-4 — An extracted instruction adds "the plan states why", which P-01 did not say, and OA-001 repeats it as P-01's wish
- **Severity:** minor
- **Refs:** C007-OA-001, C007-DEC-003
- **Evidence:** the answer: "I'd like (whenever and wherever possible) to switch to a more demoable / tangible outcome bits that the users can see / feel" — `00-ideation/questions-log.md:23`; extracted: ""whenever and wherever possible": a strong preference, not an absolute rule; the plan states why when an increment cannot be demoable." — `00-ideation/questions-log.md:27`; "P-01 wants demoable, tangible increments early and" / "throughout, "whenever and wherever possible": a strong preference, not an absolute rule, and the" / "plan says why when an increment cannot be demoable (`questions-log.md`, Q-meaning-01 and" / "Q-testable-01)." — `00-ideation/options/OA-001-enforcement-level.md:15-18`.
- **Why it matters:** P-01's answer holds no instruction to state a reason. "The plan states why" is the conductor's inference, logged as an extracted instruction; OA-001 then presents it as what P-01 wants (OA-003 attributes it, correctly, to the extracted instructions, `OA-003-exceptions-non-ui.md:14-16`). The effect on the outcome is small: P-01 later chose "Closed reasons + catalogue (Recommended)", which ratifies a stated reason (DEC-003), and DEC-003's Context quotes only P-01's phrase. But the log is the record G1 relies on for what P-01 said.
- **Suggested fix:** In `questions-log.md:27`, mark the second clause as inference, for example "(conductor's inference; decided by Q-exceptions-01, DEC-003)". OA-001 needs no change once its citation resolves to a marked inference.
- **Status:** resolved — `00-ideation/questions-log.md:27` now reads ""whenever and wherever possible": a strong preference, not an absolute rule. (Conductor's interpretation, not P-01's words: that the plan states why when an increment cannot be demoable; P-01 later chose this form in Q-exceptions-01.)"; the verbatim answer at `:23` is unchanged, and OA-001's citation (`OA-001-enforcement-level.md:15-18`, not changed) now resolves to a marked interpretation, as the suggested fix intended.

### CR-5 — G-1 and G-5 give lite plans different checkpoints, and lite plans have no milestones the lint can find
- **Severity:** minor
- **Refs:** C007-DEC-004, C007-DEC-001
- **Evidence:** "every milestone of a full or lite plan carries a demo block (steps, expected visible" / "result, linked TS IDs) or an exception from the closed list with one sentence" … "Check: a lint rule flags a milestone with neither" — `00-ideation/ideation.md:54-56`; "the lite plan template gets a light checkpoint" — `00-ideation/ideation.md:66`; "lite plans get a light demo checkpoint" — `00-ideation/decisions/DEC-004-scope.md:20`; "Lite plans give milestones no ID: the plan names five milestones by number inside Strategy" — `00-ideation/evidence/baseline-survey.md:162`; "Open facts for specification, not decided here: whether the lite template gets any milestone section (it has none)" — `00-ideation/evidence/baseline-survey.md:227`.
- **Why it matters:** G-1 asks for the full demo block per lite milestone, checked by lint; G-5 and DEC-004 ask for a "light" checkpoint without saying what is lighter. The lint of G-1 needs a lite structure it can parse, and the lite template has no milestone section today (LINT-PLAN-001 skips lite plans, `baseline-survey.md:45`). Whether lite plans gain parsable milestones, and what the light checkpoint holds, decides the lite template, the reach of the lint rule and the upgrade map of G-5. §11 does not ask it.
- **Suggested fix:** Align G-1 and G-5, for example "lite plans carry the checkpoint of G-5 (OQ-6)", and add OQ-6: "What does the lite checkpoint hold, and how does the lite plan name milestones so the lint can check them?", owner spec-writer, needed by 10-spec.
- **Status:** partially resolved — fixed: G-1 limits the demo block and its lint to full plans, "Lite plans" / "carry the lighter checkpoint of G-5" and "a lint rule flags a full-plan milestone with neither" (`00-ideation/ideation.md:57-58`); G-5 leaves the form to the spec "(OQ-6)" (`:75`); OQ-6 asks for the form and the lint check (`:154`). Still open: §8 Templates still gives the lite plan the full block, "the full strategy or milestone section and the lite plan gain a per-milestone demo block (steps," / "expected visible result, TS IDs, evidence reference) or exception (closed reason + sentence)" (`:118-119`), which contradicts G-1 and G-5 and pre-empts OQ-6. Fix: "the full strategy or milestone section gains a per-milestone demo block (…) or exception (…); the lite plan gains the lighter checkpoint of G-5 (OQ-6)".

### CR-6 — The risk table omits the recurring cost of milestone demos in every future plan
- **Severity:** minor
- **Refs:** C007-DEC-003, C007-DEC-002
- **Evidence:** the only cost row: "| Planner eval spend exceeds budget | low | low | dev tier, a few runs, $0.50 per run and $5 per task caps (DEC-005) |" — `00-ideation/ideation.md:125`; "(for agent" / "prompts, one dev-tier run with its transcript)" — `00-ideation/decisions/DEC-003-exceptions-non-ui.md:20-21`; "This repository itself is a CLI plus agent" / "prompts, so its own plans fall under the non-UI case." — `00-ideation/options/OA-003-exceptions-non-ui.md:20-21`; "and P-01's cost sensitivity for eval spend and for" / "P-01's own time per milestone." — `00-ideation/options/OA-001-enforcement-level.md:29-30`.
- **Why it matters:** The row covers only CHG-007's own proof. Once the change ships, every plan pays one demo run and one recorded transcript per milestone. For agent-prompt work, Architect's own plans included, each demo is a paid dev-tier run (CHG-001 had seven milestones, `baseline-survey.md:96-102`), plus implementer time per milestone. P-01's cost sensitivity is a binding constraint in OA-001, so this cost belongs in the risks the spec turns into NFRs and catalogue text.
- **Suggested fix:** Add a risk row, for example "Milestone demos add paid dev-tier runs and implementer time to every agent-prompt plan | medium | low | the catalogue bounds an agent-prompt demo to one dev-tier run; the spec states the expected cost per demo".
- **Status:** resolved — the new row "Every future plan pays one demo run per milestone, in implementer time, and for agent-prompt plans a paid dev-tier run (DEC-003 catalogue) | high | low to medium" (`00-ideation/ideation.md:136`) covers the recurring cost, and its mitigation has the spec state "the expected cost per demo type". The row's last mitigation clause adds a cost-based exception: CR-8.

### CR-7 — G-2 says P-01 rejected the mandatory skeleton, but the options analysis rejected it and P-01 was never offered it
- **Severity:** minor
- **Refs:** C007-DEC-003, C007-OA-003
- **Evidence:** "This is a strong preference, not a mandatory" / "skeleton (P-01 rejected that option in Q-exceptions-01)." — `00-ideation/ideation.md:63-64`; the log lists it under Rejected, not under Options: "- **Rejected:** Free-text exception sentence — makes the exception the easy path, no definition for non-UI work (2.60); No exceptions, mandatory walking skeleton, waivers at G3 — makes P-01's strong preference absolute (3.30)." — `00-ideation/questions-log.md:75`; "Presented: Closed reasons + catalogue (recommended, 4.55) — chosen; Only first may skip (3.70); Tangible flag per task" / "(3.65). Rejected: Free-text exception sentence (2.60); No exceptions, mandatory walking skeleton, waivers at G3 (3.30)." — `00-ideation/decisions/DEC-003-exceptions-non-ui.md:25-26`; the protocol: "Present the best two or three;" / "record `candidates_considered` (the number of candidates) and every non-presented candidate" / "under `rejected` with its reason." — `C:/Sandbox/architect-releases/0.1.1-marketplace/plugins/architect/skills/interview-protocol/SKILL.md:51-53`.
- **Why it matters:** Candidate E was not presented: OA-003 scored it 3.30 and the conductor left it out of the round. P-01 chose "Closed reasons + catalogue (Recommended)" from three other options. The ideation is the record P-01 approves at G1, and it attributes to P-01 a choice P-01 did not make, the same kind of fidelity gap as CR-4. The decision itself is unaffected: DEC-003 already excludes a mandatory skeleton. My CR-1 text ("the outcome P-01 rejected") was loose in the same way and may have prompted the wording.
- **Suggested fix:** Replace the parenthesis with "(a candidate the options analysis rejected, OA-003; P-01 chose closed reasons in Q-exceptions-01, DEC-003)".
- **Status:** open

### CR-8 — The new cost risk row offers exceptions "where a run adds nothing", a reason outside the closed-list examples
- **Severity:** minor
- **Refs:** C007-DEC-003, C007-OA-003
- **Evidence:** "demos sized to the smallest tangible check; the spec states the expected cost per demo type; exceptions for milestones where a run adds nothing" — `00-ideation/ideation.md:136`; "| The exception list becomes the easy path | medium | medium | closed list; the rubric questions every exception;" — `00-ideation/ideation.md:131`; "an exception with a reason from a closed list (for example foundation or spike, no visible" / "effect such as a migration or refactor, external dependency not available) plus one sentence." — `00-ideation/options/OA-003-exceptions-non-ui.md:53-54`; "free text makes the exception the easy path; nothing distinguishes a" / "real reason from convenience." — `00-ideation/options/OA-003-exceptions-non-ui.md:82-83`; "OQ-2: The closed list of exception reasons and the catalogue entries per project type | spec-writer (P-01 confirms at G2)" — `00-ideation/ideation.md:150`.
- **Why it matters:** "Where a run adds nothing" has two readings: a milestone with no visible effect (one of OA-003's example reasons) or a demo not worth its cost. In a row about cost, the second reading is the natural one, and it names a cost reason that DEC-003's list does not hold and that OA-003 counts as convenience. The spec-writer drafts the closed list (OQ-2) from these texts. A cost reason on the list would make the exception the easy path, the risk of row `:131`, and it would do so for agent-prompt plans in particular, where each demo is a paid run.
- **Suggested fix:** Replace the clause with "exceptions only for the reasons of the closed list (DEC-003, OQ-2)", or drop it.
- **Status:** open

### CR-9 — G-4's check observes a demo placed in the hand-off list, which one of OQ-5's three carriers does not do
- **Severity:** minor
- **Refs:** C007-DEC-002, C007-DEC-004
- **Evidence:** "Check: in the dev-tier eval, the generated hand-off places each milestone's demo run where an" / "implementer walking the list top to bottom reaches it after that milestone's tasks." — `00-ideation/ideation.md:72-73`; "OQ-5: How a milestone demo enters the ordered hand-off list so that the unchanged implementer reaches it (a hand-off Rules line, a step in the milestone's last task, or a demo task)" — `00-ideation/ideation.md:153`; the same three at `:121-122`; the hand-off has two parts: "| Hand-off templates | Rules: tests of `verified_by` first, then implement, one commit per task; ordered task list "in topological order" | E-10 |" — `00-ideation/evidence/baseline-survey.md:35`.
- **Why it matters:** A Rules line sits in the Rules section, which the implementer reads before the list. It does not "enter the ordered hand-off list", and the implementer does not reach it "after that milestone's tasks". Read word for word, G-4's check passes only for a step in the last task or a demo task. It therefore decides OQ-5 against the Rules line while OQ-5 still offers it. If the architect picks the Rules line, either the spec departs from an approved goal check or the check cannot pass. The Rules-line option came from CR-2's own suggested fix. Whether a Rules line can work at all, given that the implementer never reads milestones (E-15, E-16), is for OQ-5 to settle.
- **Suggested fix:** Phrase the check without presupposing a carrier, for example "an implementer who follows the generated hand-off (its Rules and its ordered list) top to bottom is directed to each milestone's demo run after that milestone's tasks", and word OQ-5 as "How a milestone demo reaches the implementer in hand-off order". Alternatively, if a position in the list is required, remove the Rules line from OQ-5 and §8.
- **Status:** open

## Rubric
Results for v0.2.0 on the reviewed set; rows outside it keep their first-review result.

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | pass: CR-3 resolved; each tier-C figure of §2 names its event and matches a survey row (`baseline-survey.md:111-114`, `:151-152`, `:178`) |
| ideation | I2 Goals measurable | CR-9 (CR-2 and CR-3 resolved: G-4 has an eval check on the generated hand-off; G-2 names the tier-C baseline and leaves the threshold to OQ-4; G-1 and G-5 now agree) |
| ideation | I3 Non-goals and scope boundary explicit | CR-5 (partially resolved): §5 now lists both hand-off templates (`ideation.md:89`), but §8 still gives the lite plan the full demo block against G-1 and G-5 (`:118-119`) |
| ideation | I4 Material decisions in DECs with ≥ 2 presented options | CR-7 (CR-1 resolved: G-2 stays within DEC-003); the DEC records themselves are unchanged |
| ideation | I5 Open questions classified, with owner | pass: OQ-5 (architect) and OQ-6 (spec-writer and architect) have owners and "10-spec" (`ideation.md:153-154`); both choose a mechanism inside the plan-side scope that DEC-004 fixes, so neither blocks G1 |
| ideation | I6 Risks and assumptions listed | CR-8 (CR-6 resolved: the recurring demo cost and the unreached demo have rows, `ideation.md:136-137`) |
| ideation | I7 Brownfield baseline survey exists and is cited | pass (unchanged); the new §2 figures and the E-15, E-16 citations of §8 and §9 resolve to survey rows |
| ideation | I8 Sources for external claims | pass (unchanged section; not re-reviewed) |
| ideation | I9 Answers logged verbatim, including embedded instructions | pass: CR-4 resolved; the answer at `questions-log.md:23` is unchanged and the interpretation is marked as the conductor's |
| ideation | I10 Profile confirmed by P-01 | pass (unchanged) |
| stories, requirements, NFRs, acceptance, domain/interfaces/architecture, DoD and index, plan | all items | n/a: ideation phase |

## Re-review notes (v0.2.0)
- **G-2 against DEC-003.** I read G-2 sentence by sentence against DEC-003 `:18-19`: the default (skeleton first,
  visible result later), the per-milestone exception and the foundation rule now match the decision; "strong
  preference" matches the DEC-003 Context. The only problem in the new text is the attribution in the parenthesis (CR-7).
- **G-4 feasibility.** The planner writes the hand-off list (survey E-07, `baseline-survey.md:32`), so a dev-tier
  planner eval can inspect the generated hand-off without an implementer session; the check is runnable under DEC-005.
  Its wording is CR-9.
- **§5 conditional scope.** "as far as OQ-5 needs" keeps both hand-offs in scope until the spec decides; the pinned
  hand-off lines (E-40) are already covered by the risk row "Template line moves break pinned tests" (`ideation.md:133`).
- **Version control.** Frontmatter `version: 0.2.0` matches the §1 row "Critic CR-1 … CR-6 addressed"
  (`ideation.md:7`, `:16`).

## Verdict
go

- No blocker and no open major. CR-1 and CR-2 are resolved: G-2 and the §8 rubric item follow DEC-003, and the demo
  carrier is an open question (OQ-5) with an eval check in G-4.
- CR-3, CR-4 and CR-6 are resolved. Four minors stay open: CR-5 (partially resolved: §8 still gives the lite plan the
  full block), CR-7 (P-01 named as rejecting a candidate that was never presented), CR-8 (a cost-based exception in a
  risk mitigation) and CR-9 (G-4's check excludes OQ-5's Rules-line carrier). The conductor can fix all four with
  one-line edits and no P-01 answer; none changes a decision.
- No question for P-01 comes out of this re-review.
