---
id: "C010-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-010"
phase: 20-plan
status: draft
---
# CHG-010 — Questions log (20-plan)

## Round 1 — 2026-12-11

### Q-rustorder-01 — CHG-008 may conclude that the sdd tool is rewritten in Rust, which would replace much of the code that CHG-010 adds. When should CHG-010 be built?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C010-OA-004)
- **Why it matters:** Sets what the first guard task of CHG-010 waits for; ideation §9 and §11 leave the order to P-01 before G3.
- **Options:**
  1. Freeze first, then build (Recommended) — CHG-008 first freezes the commit it compares with; CHG-010 changes the guards only after that and does not wait for the conclusion. You get the benefits early; a later rewrite would have to port more code but could reuse the spec and the test cases.
  2. Wait for the conclusion — Nothing is built twice, but CHG-010, CHG-011 and CHG-012 wait for 37 tasks of CHG-008, none of them started.
- **Rejected:** Texts first — the texts name commands that do not exist yet; Build without regard to CHG-008 — the reference of the spike could move while it is measured; Stop CHG-008 — undoes two decisions of P-01 without need.
- **Sources:** C010-OA-004; ideation §9, §11; C008-DEC-001
- **Answer:** Freeze first, then build (Recommended)
- **Extracted instructions:** none

### Q-releaseevals-01 — Which release carries CHG-010, and how strictly are its agent tests (evals) run? All sessions stay at 0.50 USD and tasks at 5 USD at most, on the subscription; I ask you before the sum passes 75 USD.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (C010-OA-005)
- **Why it matters:** C010-DOD-019 publishes the release, and DOD-G-01 leaves the class of the eval scenarios to the release ADR of the plan.
- **Options:**
  1. 0.3.0, 5 cases at 10 runs (Recommended) — Its own release after 0.2.0. The five cases that decide whether a gate records what you said run ten times, the other 19 three times, plus the release suites: about 54 USD notional. Near tie with the next option.
  2. 0.3.0, all at 3 runs — The same release at about 43 USD notional, as for CHG-004; a case that fails one time in ten would mostly go unnoticed.
  3. Later, with CHG-011 and 012 — One release and one round of evals for all three, but you wait for two changes that have no ideation yet.
- **Rejected:** 0.3.0 without the release suites — nothing would check the changed conventions and tool lists; Into 0.2.0 — it holds back the fixes of CHG-013.
- **Sources:** C010-OA-005; Q-release-02 and Q-evalclass-01 of CHG-004; C010-DOD-007
- **Answer:** 0.3.0, 5 cases at 10 runs (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-11

### Q-criticcap-01 — Two agent tests of CHG-010 run the real critic. Such sessions cost 0.77 to 0.95 USD so far and broke off at the cap of 0.50 USD that the spec sets for every session. Which cap do these two tests get? All figures are notional, on the subscription.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5 (sdd-planner)
- **Why it matters:** C010-DOD-007 allows no session above 0.50 USD. With that cap C010-TS-102 and C010-TS-103 will most likely end without a result, and they are the only tests that show that the critic writes and registers its review in the new form.
- **Options:**
  1. 1.50 USD for these two (Recommended) — Eight sessions at about 0.90 USD, so about 3 USD more than planned; each task still stays within 5 USD and the stop at 75 USD holds. The spec gets an exception for these two tests.
  2. Keep 0.50 USD and try first — The spec stays as it is and the test is made as small as possible; if a trial run breaks off at the cap, work stops and you are asked again, late in the change.
  3. 1.00 USD for these two — Costs about the same per session, but recorded sessions reached 0.95 USD, so some runs could still break off and count as failed.
- **Rejected:** A cheaper critic model in the test — it would test an agent that nobody ships; Check the critic by its text only — C010-DEC-001 asks for an eval that the critic keeps to the form.
- **Sources:** C010-DOD-007; C010-TS-102, C010-TS-103; `docs/release-0.1.0-evidence.md`; `evals/harness/caps.mjs`
- **Answer:** 1.50 USD for these two (Recommended)
- **Extracted instructions:** none

### Q-freezescope-01 — The guard reads one small table that lists the sdd commands that write files. New commands of CHG-010 each add a row to it, early in the change. May those rows come before CHG-008 has frozen its comparison commit? The guard rules themselves still wait for the freeze.
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** `src/cli/writing-commands.ts` is read by the CLI and by the bash guard, and CHG-008 planned its freeze with 27 rows.
- **Options:**
  1. Yes, rows may come first (Recommended) — Only 7 days of guard work wait for CHG-008. If CHG-008 freezes later, its Rust version copies a table with some more rows, which I tell that session.
  2. No, the freeze comes first — CHG-008 compares with exactly the table it planned for, but nearly all code of CHG-010 waits for its first 23 tasks.
- **Rejected:** Two tables until the freeze — the CLI and the guard could then differ; all new verbs in one late task — every switch of the plan needs one of them earlier.
- **Sources:** sdd-planner; C010-ADR-001; `src/cli/commands.ts:225`; `.sdd/008-rust-switch-assessment/20-plan/10-strategy.md` item 3
- **Answer:** Yes, rows may come first (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-11

### Q-reserve-01 — When an agent test of CHG-010 passes only 2 of its 3 runs, your constitution demands 10 more runs. The plan keeps a reserve for up to three such tests in one task. May that task spend 5 USD per test, so at most 15 USD, instead of 5 USD in all? The expected total of the change is then about 58 to 67 USD, and I still ask you before 75 USD.
- **Blocking:** yes · **Material:** no
- **Why it matters:** Q-releaseevals-01 and Q-criticcap-01 told P-01 that a task stays within 5 USD (CR-9 of `90-critic-report.md`).
- **Options:**
  1. Yes, up to three checks (Recommended) — With 17 tests that can end at 2 of 3, a second case is likely; the work then goes on without a new plan approval.
  2. Only one check — The task stays within 5 USD; a second case stops the work and needs a changed plan and your approval again.
- **Sources:** CR-4, CR-9 of `90-critic-report.md`; DOD-G-01
- **Answer:** Yes, up to three checks (Recommended)
- **Extracted instructions:** none
