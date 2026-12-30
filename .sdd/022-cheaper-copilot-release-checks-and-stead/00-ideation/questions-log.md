---
id: "C022-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-022"
phase: 00-ideation
status: draft
---
# CHG-022 — Questions log

## Round 1 — 2026-12-30

### Q-evidence-01 — How may a new version of the Copilot package reuse check results from an earlier version?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C022-OA-001)
- **Why it matters:** Each version repeats about 10 USD of checks and a VS Code run of up to about 10 hours, even when little changed. The answer sets
  the scope of the release part of this change.
- **Options:**
  1. Changed parts, after a trial (Recommended) — Repeats what changed plus a fixed safety core and saves about half on small fix releases; the
     largest build, so a trial of about 0.70 USD comes first, and if it fails the full checks stay.
  2. Keep the full checks — Needs no work and gives the strongest evidence, but every small fix keeps costing about 10 USD and a long VS Code run;
     this change then covers only the unsteady tests.
  3. Changed parts, no expiry — Saves about 60 percent, but old results could stand for many releases and hide a change in how the AI model behaves.
- **Rejected:** A fixed short list for fix releases — it ignores what changed, and 0.1.1 shows that a fix release can change the main agent's text;
  No Copilot package for a fix release that does not touch it — it would never have applied so far, because every release changed the command-line
  tool inside the package.
- **Sources:** C022-OA-001, C022-R-001, C021-OA-003, C021-ADR-002. The analyst's first option had the trial as a dependency; the conductor made it a
  condition, with the full checks as the fallback, before the question was asked.
- **Answer:** Changed parts, after a trial (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-30

### Q-trial-01 — When shall the trial of the prepared test workspace run?
- **Blocking:** yes · **Material:** no
- **Why it matters:** The trial is three VS Code chat steps for about 0.70 USD of Copilot credits. Its result decides whether the lighter release
  rule is specified at all.
- **Options:**
  1. After the 0.2.1 checklist (Recommended) — Reuses that VS Code set-up and does not disturb 0.2.1; the specification of this change waits for the
     result, and we go on with the next ideations meanwhile.
  2. Now, before 0.2.1 — Gives the answer sooner, but needs its own set-up on this slow machine while the implementer works on it.
  3. As the first plan task — The specification need not wait, but it must describe both outcomes, and part of it is thrown away if the trial fails.
- **Rejected:** none
- **Sources:** C022-OA-001 (Sensitivity), Q-evidence-01
- **Answer:** After the 0.2.1 checklist (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-31

Asked after P-01's message "do we change any proposed idea about getting any faster ? not skipping steps but improving general speed ?".

### Q-speed-01 — Where shall we work on speed?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 3, without an options analysis: the question is where the work goes, not how it
  is done
- **Why it matters:** No open idea targets general speed. The full project check (39 minutes on P-01's laptop) runs the whole test suite twice, once
  normally and once to measure coverage. The answer sets the scope of this change.
- **Options:**
  1. Add the check to this change (Recommended) — Measure each step, then run the suite once in daily work and twice only before a release; it
     touches the same two scripts, but may push the change past the 10 requirements of a lite change.
  2. Separate speed change — Covers everything: the check, slow commands and the second machine; a wider gain, but it needs its own ideation and
     comes later.
  3. Keep it as a note — Nothing changes now; the ideas are recorded and we decide after 0.2.1.
- **Rejected:** none
- **Sources:** `scripts/check.mjs` and `scripts/test.mjs` at commit bffefbbb; C021-OA-003 (39 min); I-12 of the notes file
- **Answer:** Add the check to this change (Recommended)
- **Extracted instructions:** none

## Round 4 — 2026-12-31

### Q-core-01 — Do we still build the lighter rule for the Copilot release checks?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (critic report, CR-1), on top of C022-OA-001
- **Why it matters:** The critic showed that the promise of no less injection evidence and the 50 percent saving cannot both hold (CR-1), that the
  saving is uncertain (CR-3), and that no release published since 0.1.0 would have gained (CR-7). The conductor therefore widened the critic's question
  to Q-evidence-01 as a whole, and recommended the full checks where the critic and the analyst had put the rule first.
- **Options:**
  1. Keep the full checks (Recommended) — No evidence is lost and no trial is needed; this change covers the faster project check, the unsteady tests
     and the coverage step, but each Copilot version still costs about 10 USD and a long VS Code run.
  2. Build it, carry that step — The trial stays; a small fix release would need about 48 percent of the credits, but the result of that injection
     step may be up to two releases old.
  3. Build it, always run that step — The trial stays and every injection check runs on every version; a small fix release would need about 53 percent
     of the credits, and the full checks score higher in the analysis.
- **Rejected:** Always run VSC-28 in place of VSC-27 — the other injection step, with the plugin on as users have it, would be carried instead.
- **Sources:** critic report CR-1, CR-3, CR-7; C022-OA-001; replaces the answers to Q-evidence-01 and Q-trial-01
- **Answer:** Keep the full checks (Recommended)
- **Extracted instructions:** none

## Remarks of P-01 outside a round

- 2026-12-31: "regarding Windows Defender, I already did the changes and include most if not all folders used by your executions"
- 2026-12-31: "the A7 will also soon be able to run windows workloads through a VM in there. upgrade to 64GB is also scheduled for later in 2027"
