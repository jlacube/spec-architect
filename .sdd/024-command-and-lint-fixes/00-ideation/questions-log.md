---
id: "C024-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-024"
phase: 00-ideation
status: draft
---
# CHG-024 — Questions log

**Origin.** The conductor proposed the change from noted gaps and from the failure of `npm run check` on CHG-022, reported on 2026-12-31. P-01, asked
"Shall I create the new change "Command and lint fixes", now including I-14, and start its ideation?", answered: "yes, create the new change and start
its ideation".

## Round 0, creation of the change — 2026-12-31

- **Q-profile-01 — Which profile?** Options: Lite (Recommended), estimate of 3 stories, 8 to 10 requirements and 2 main modules; Full.
  **Answer:** Lite (Recommended)
- **Q-kind-01 — Which kind?** Options: brownfield (Recommended), mixed, greenfield. **Answer:** brownfield (Recommended)

## Round 1 — 2026-12-31

Asked after the baseline survey (`evidence/baseline-survey.md`). The questions come from its hand-back.

### Q-scope-01 — A corrected specification can't be approved while the plan is a draft. The approved plan of CHG-010 already fixes this. Does it stay in CHG-024?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** Two changes would modify one living requirement.
- **Options:**
  1. Leave it to CHG-010 (Recommended) — One requirement is changed in one place only; the fix comes when CHG-010 is implemented, which has 65 tasks
     and needs a revision first.
  2. Move it into CHG-024 — The fix arrives sooner, but the coming revision of CHG-010 must take it out there.
- **Rejected:** Keep it in both — two changes to `C001-REQ-807`; Fix only the exit code for a stale plan — does not unblock the gate.
- **Sources:** survey E-19, E-20
- **Answer:** Leave it to CHG-010 (Recommended)
- **Extracted instructions:** none

### Q-phase-01 — Shall sdd commands accept the short phase names spec, plan and ideation?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** An approved, not yet implemented requirement (C021-REQ-301) allows only the full names.
- **Options:**
  1. Drop the short names (Recommended) — The command /architect:revise already translates them, so only direct sdd calls need the full name, and no
     approved requirement changes.
  2. Add them in CHG-024 — Friendlier for direct calls, but changes the CHG-021 rule right after it ships and makes CHG-024 wait for the archive of
     CHG-021.
- **Rejected:** Revise CHG-021 now — reopens two approved gates; Short names for revise only — phase arguments would differ from command to command.
- **Sources:** survey E-27, E-29, E-31
- **Answer:** Drop the short names (Recommended)
- **Extracted instructions:** none

### Q-stopped-01 — Most writing commands still work on a stopped change. Which others shall refuse it?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** The written rule on stopped changes (C001-INV-06) is not enforced.
- **Options:**
  1. New work only (Recommended) — Refuses task updates, new or retired IDs, a new profile, and new or reopened defects; closing a defect and derived
     reports stay possible, as CHG-010 expects.
  2. Every writing command — One simple rule, but open defects of a stopped change could never be closed, and it contradicts the approved text of
     CHG-010.
  3. Task updates only — The smallest fix that meets the written rule on stopped changes; defects and IDs could still be added.
- **Rejected:** Warn instead of refuse — does not enforce the rule; No change — leaves the gap.
- **Sources:** survey E-21 to E-26
- **Answer:** New work only (Recommended)
- **Extracted instructions:** none

### Q-size-01 — The fixes touch 3 code folders (commands, lint, trace) instead of the 2 that lite allows. Which profile?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** The profile decides which artifacts are written.
- **Options:**
  1. Stay lite (Recommended) — One folder over the limit, but the fixes are small; if the specification passes 10 requirements, I come back to you.
  2. Switch to full — Follows the limits to the letter and avoids the template fault, but costs clearly more time and tokens for small fixes.
  3. Lite, commands only — Keeps the limits by moving the template fault to another change, so npm run check keeps breaking after each lite G1 until
     then.
- **Rejected:** Split into two new changes — more gates for a few small fixes.
- **Sources:** survey §0. The survey recommended the full profile; the conductor recommended lite after three items had dropped out.
- **Answer:** Stay lite (Recommended)
- **Extracted instructions:** none. The conductor comes back to P-01 when the specification passes 10 requirements.

## Round 2 — 2026-12-31

### Q-template-01 — How shall the unfilled template of a lite change stop raising errors before its specification starts?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** It fails the full check between G1 and the start of the specification.
- **Options:**
  1. Ignore untouched templates (Recommended) — Lint, trace and the task count skip a file only while its phase has not started and it still equals the
     template; a gate never skips it. Changes made by an older version with another template may still show errors.
  2. Create files at phase start — The cleanest result, because no empty files exist, but large: it needs a new way to start a phase, and many tests and
     texts change on all three hosts.
  3. Skip phases not started — The simplest rule, but errors in files someone already wrote there go unseen, and two existing tests that expect them
     must change.
- **Rejected:** A started flag for the rules of `10-spec` only — file rules still report; Change the test only — users still see the errors.
- **Sources:** survey E-02, E-13 to E-18
- **Answer:** Ignore untouched templates (Recommended)
- **Extracted instructions:** none

### Q-report-01 — Which commands get a report option that ends normally despite findings?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** Findings end `lint`, `trace` and `check` with an error code, so the host shows them as failed calls.
- **Options:**
  1. lint, trace and check (Recommended) — Covers what the conductor really runs, mostly check; without the option nothing changes, and gates still
     refuse on errors.
  2. lint and trace only — As first noted, but most of the calls shown as failed come from check and would stay.
  3. No report option — Nothing to build or to misuse, but findings keep looking like broken commands.
- **Rejected:** Exit code 0 on findings by default — breaks every script that relies on the code.
- **Sources:** survey E-34, E-35
- **Answer:** lint, trace and check (Recommended)
- **Extracted instructions:** none
