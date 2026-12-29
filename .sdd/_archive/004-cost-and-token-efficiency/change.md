---
id: "CHG-004"
title: "Cost and token efficiency"
kind: "brownfield"
profile: full
status: archived
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:4cd9cc5e5c6376111e2a13e223e164e64a4c5ba349ea0be75de81fcfa0537afb", approved_at: 2026-11-25, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:0638debfdd6ac3a921d9bf8373f49e6cd80b19e48f7f0ee40fac24945b1a499f", approved_at: 2026-12-29, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:789025a38f7ac2e69376b057a5f834254f4a56f9ef090fef734197d72b4d9d9c", approved_at: 2026-12-29, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C004-TS-410, summary: "the fix-round edits add C001-TS-103 under C001-AC-101.1, which changes the hashed block of that AC (C001-IF-13 section 2 step 5), so by C004-IF-004 section 2 C001-AC-101.1 is modified too; C004-TS-410 expects no other ID, and C004-TS-405 and C004-TS-415 expect it among the linked IDs, from which C004-IF-004 section 3 excludes changed IDs", reporter: implementer, date: 2026-12-10, status: closed, resolution: "A scenario added under a criterion also modifies that criterion (rule written into C004-IF-004 section 2). Expected results corrected in C004-TS-405, C004-TS-410 and C004-TS-415, and by a sweep also in C004-TS-320 and C004-TS-406; C004-TC-134 expects four IDs. G2 re-approved in 440bcb6, G3 re-approved on 2026-12-10.", closed_at: 2026-12-10 }
  - { id: D-002, ref: C004-T-021, summary: "Targets and Done-when ask the cap-exceptions pinning test for the total 99 (97 plus the two pair rows), but CHG-020 removed the TS-226-blocking row, so the list has 96 rows and the two pair rows make 98", reporter: implementer, date: 2026-12-19, status: closed, resolution: "Plan revised: the cap-exceptions total is 98 (96 after C020-T-010 dropped TS-226-blocking, plus the two pair rows) in C004-T-021, C004-TC-168, C004-RISK-004 and the impact files; G3 approved 2026-12-19 (76e5d174)", closed_at: 2026-12-19 }
  - { id: D-003, ref: C004-T-024, summary: "Step 3 computes each kept re-review's scoped set with sdd changes against the commit of its critique, but the critiques of CHG-005 to CHG-007 ran on uncommitted working trees: each phase's critic report was committed only at its gates (2 or 3 commits, e.g. CHG-007 10-spec has 4 critiques between G1 96e36216 and G2 6ae804b0), so no commit holds the phase at a re-review", reporter: implementer, date: 2026-12-19, status: closed, resolution: "Plan revised (Q-replayscope-01): C004-T-024 takes each kept re-review's scoped set from the fix round's changed IDs in the critic report plus their trace.json links at the gate commit, and rebuilds the critique state for sdd changes only for a finding outside that set or in doubt; C004-TC-182 aligned; G3 approved 2026-12-19 (f20fe7ee)", closed_at: 2026-12-19 }
  - { id: D-004, ref: C004-T-027, summary: "The range rules do not hold in the C004-T-031 probes: in C004-TS-133 the conductor runs sdd estimate 008 10-spec but states no range before its first dispatch; in C004-TS-134 the correction path (gate-protocol section 7, commands/revise.md) runs change revise and dispatches the author with no sdd estimate, because the Range rule stands only in Step 1 of the phase skills", reporter: implementer, date: 2026-12-19, status: closed, resolution: "Plan revised: C004-T-027 reopens with targets for the phase skills (range stated before the first dispatch) and the correction path (gate-protocol section 7, commands/revise.md: sdd estimate after the revise command), steps 5-6 and one re-probe each of C004-TS-133 and C004-TS-134 within 1.00 USD before C004-T-032; G3 approved 2026-12-19 (9350ff71)", closed_at: 2026-12-19 }
  - { id: D-005, ref: C004-T-027, summary: "After the D-004 fix the conductor runs sdd estimate on both paths but dispatches without writing any message, so the re-probes of C004-TS-133 and C004-TS-134 fail (0.7947 of 1.00 USD; evidence 07be4bc2): the rule needs a message of its own before the Agent call, also in the conductor's range line", reporter: "Jerome LACUBE", date: 2026-12-20, status: closed, resolution: "Plan revised (Q-rangemsg-01): C004-T-027 steps 7-8 put into the conductor's range line, the phase skills and the correction path that the range, or no recorded change, is a message of its own before any Agent call; one more re-probe of C004-TS-133 and C004-TS-134 within 1.00 USD, no third fix round; G3 approved 2026-12-20 (08f9d0b1)", closed_at: 2026-12-20 }
  - { id: D-006, ref: C004-REQ-114, summary: "After three fix rounds (D-004, D-005) the conductor runs sdd estimate before the first dispatch but writes no message in between in all four re-probes (evidence 2b2b2e05); C004-TS-133, C004-TS-134 and C004-TS-147 ask for a conductor message that the model does not write", reporter: "Jerome LACUBE", date: 2026-12-20, status: closed, resolution: "Spec revised (Q-rangeshown-01): the sdd estimate output shown before the first dispatch is the stated range (C004-REQ-114, C004-TS-133, C004-TS-134); C004-REQ-121 moves to the estimate output (Compare: README line, C004-TS-147); G2 approved 2026-12-20 (17749b32)", closed_at: 2026-12-20 }
  - { id: D-007, ref: C004-T-048, summary: "C004-T-048 step 4 and its verification measure the plain side with scripts/measure/session-usage.mjs --projects <plain session folder>, but the script only measures this repository's baseline windows and stops with 'no start found for the window CHG-005 G1' on a folder holding one plain session, so the plain totals cannot be produced as the plan states", reporter: "Jerome LACUBE", date: 2026-12-23, status: closed, resolution: "Plan revision G3 2026-12-24 (d3527115): C004-T-048 step 4, its verification, C004-TC-184 and C004-OA-005 measure the plain side from its transcript under the usage-verb rules (Q-plainmeasure-01); step 3 names the Architect re-run and step 4 the accepted effort difference (Q-pairrerun-01)", closed_at: 2026-12-24 }
  - { id: D-008, ref: C004-T-050, summary: "C004-T-050 cannot get the Copilot release check of 0.2.0 to released: no CHG-004 task produces the replay reports and the VS Code checklist record that the check needs for version 0.2.0 (ERR-REL-009, ERR-REL-003; C005-T-018 made them for 0.1.1), and the task does not pin Copilot CLI 1.0.98, the copilot-cli value of the S-08 record that the check compares the injection summary with (ERR-REL-006), while the installed CLI updated itself to 1.0.129", reporter: "Jerome LACUBE", date: 2026-12-27, status: closed, resolution: "Plan revision G3 2026-12-27 (c7755be0): C004-T-050 builds the 0.2.0 files first, runs the Copilot sessions on a side copy of Copilot CLI 1.0.98 (Q-copilotcli-01), and produces the replay reports and the VS Code checklist record of 0.2.0 (Q-vscheck-01) with a stop when less than 10 EUR of the allowance remain", closed_at: 2026-12-27 }
  - { id: D-009, ref: C004-T-052, summary: "sdd archive 004 replaces C001-REQ-812 in _living/ by C004-REQ-310, but the active change CHG-020 (three phases approved) also has C020-REQ-113 as MODIFIED C001-REQ-812, so the workspace lint after the archive reports a new error LINT-DELTA-001 (C020-REQ-113 cites C001-REQ-812, not in _living/); the plan of C004-T-052 does not cover two active changes modifying the same requirement; archive undone by git on the paths it wrote", reporter: "Jerome LACUBE", date: 2026-12-29, status: closed, resolution: "Plan revision approved at G3 2026-12-29 (8b58e3eb): C004-T-052 accepts the one expected finding LINT-DELTA-001 of C020-REQ-113 on C001-REQ-812, with P-01's waiver of DOD-G-03 at G3 for it; CHG-020 archives last (Q-archive-01) and its spec revision before C020-T-016 re-cites C004-REQ-310 and removes the finding", closed_at: 2026-12-29 }
waivers:
  - { item: C004-NFR-101, gate: 10-spec, date: 2026-12-29, note: "Approve with waivers" }
  - { item: C004-NFR-102, gate: 10-spec, date: 2026-12-29, note: "Approve with waivers" }
  - { item: C004-NFR-103, gate: 10-spec, date: 2026-12-29, note: "Approve with waivers" }
  - { item: C004-NFR-301, gate: 10-spec, date: 2026-12-29, note: "Approve with waivers" }
  - { item: DOD-G-04, gate: 10-spec, date: 2026-12-29, note: "Approve with waivers: DOD-G-04" }
  - { item: DOD-G-03, gate: 20-plan, date: 2026-12-29, note: "Approve with waivers: DOD-G-03" }
---
# CHG-004 — Cost and token efficiency

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-11-25 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-11-26 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-11-26 | G2 (spec) | **Revise** | "Correction (P-01, Q-extraction-01 'Correct the spec now'): settle critic findings CR-15 and CR-16 of the G2 critique (assignment of the /architect:new turn; phase commands typed without a change number) before the one-time baseline extraction fixes the counting rule" | none | unavailable |
| 2026-11-27 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-11-27 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-11-27 | G3 (plan) | **Revise** | "Fix critic minor CR-15: RB-002 must revert every commit above the extraction; TC-173 out of T-019 evidence; ADR-007 and the test plan Floors without TS-714 and the 'blocked' rule." | none | unavailable |
| 2026-11-27 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Revise** | "D-001" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G3 (plan) | **Revise** | "D-001" | none | unavailable |
| 2026-12-10 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Revise** | "D-002" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Revise** | "D-003" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Revise** | "D-004" | none | unavailable |
| 2026-12-19 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-20 | G3 (plan) | **Revise** | "D-005" | none | unavailable |
| 2026-12-20 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-20 | G2 (spec) | **Revise** | "D-006" | none | unavailable |
| 2026-12-20 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-20 | G3 (plan) | **Revise** | "D-006" | none | unavailable |
| 2026-12-20 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-21 | G2 (spec) | **Revise** | "Raise the odds of C004-TS-136: the notice of C004-REQ-116 no longer depends on a conductor message between tool calls (P-01, 2026-12-20: ok for raising the odds)" | none | unavailable |
| 2026-12-21 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Revise** | "Follow the G2 revision of C004-REQ-116 (Q-notice-01, 3c1fb2c1); fix the C004-TS-210 case and re-run it (Q-ts210-01)" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Revise** | "C004-T-039: two cases at 2 of 3 (C004-TS-205, C004-TS-503); P-01 chose both 10-run checks in C004-T-039 (Q-tenrun-01)" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Revise** | "C004-T-039: C004-TS-503 at most 8 of 10 (cap overruns on the interview path); P-01 chose a case fix and 3 new counted runs (Q-ts503-01)" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Revise** | "C004-T-044: capped sessions with their graded events before the cap count as passed (Q-capgrade-01); TS-219 at its 0.35 USD case cap accepted (Q-ts219cap-01)" | none | unavailable |
| 2026-12-21 | G2 (spec) | **Revise** | "Q-ts219cap-01: P-01 accepts the 0.35 USD case cap of TS-219; C004-DOD-010 and C004-NFR-104 read 'at most 0.50 USD' for the other sessions" | none | unavailable |
| 2026-12-21 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-21 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-22 | G2 (spec) | **Revise** | "Q-injspend-01: P-01 raised the eval spend limit of C004-T-047 to 7.50 USD (C004-DOD-010, C004-IF-007 §2 rule 2)" | none | unavailable |
| 2026-12-22 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-22 | G3 (plan) | **Revise** | "Q-injcap-01, Q-injexp-01, Q-injspend-01, Q-ts815-01: C004-T-047 limit 7.50 USD, INJ-17 and INJ-21 case fixes and one new run each, one replacement run each for INJ-05 and INJ-07, INJ-22; rule 2 clarified" | none | unavailable |
| 2026-12-22 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-24 | G3 (plan) | **Revise** | "D-007: C004-T-048 measures the plain side with session-usage.mjs, which only measures this repository's baseline windows; P-01 chose the usage-verb rules on the transcript (Q-plainmeasure-01) and a note of the Architect re-run and effort difference (Q-pairrerun-01)" | none | unavailable |
| 2026-12-24 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-27 | G3 (plan) | **Revise** | "D-008: C004-T-050 pins Copilot CLI 1.0.98 in a side copy (Q-copilotcli-01) and adds the replay reports and the VS Code checklist record that the Copilot release check of 0.2.0 needs (Q-vscheck-01)" | none | unavailable |
| 2026-12-27 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-29 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-29 | G2 (spec) | **Approved with waivers** | "Approve with waivers" | C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301 | unavailable |
| 2026-12-29 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-29 | G2 (spec) | **Approved with waivers** | "Approve with waivers: DOD-G-04" | DOD-G-04 | unavailable |
| 2026-12-29 | G3 (plan) | **Revise** | "D-009: C004-T-052 accepts the one new lint finding of the archive that Q-archive-01 of CHG-020 foresees, LINT-DELTA-001 of C020-REQ-113 on C001-REQ-812, until the CHG-020 revision before C020-T-016 re-cites C004-REQ-310" | none | unavailable |
| 2026-12-29 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-29 | G3 (plan) | **Approved with waivers** | "Approve with waivers: DOD-G-03" | DOD-G-03 | unavailable |

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created by the conductor at the close of C001-T-072 (2026-11-10). Items deferred here by earlier decisions:
- the cost of a small lite change to G3 (about 50 USD notional on cfg-full; CHG-002 defect D-044, P-01 answer to Q-toy-g3-limit-01);
- the G3 toy-change run on cfg-bare and the cfg-bare part of C001-NFR-304 (CHG-001 D-028, Q-nfr304-bare-01);
- a proportionate rework path after a Revise at a gate (CHG-002 D-023 item 1, D-026 item 3);
- untimed docs walkthroughs of the Claude Code README and the Copilot `INSTALL.md`, and the README part of C001-SC-09 (CHG-001 D-031, CHG-002 D-049).
The profile (lite) is provisional: `sdd change profile` upgrades it to full if ideation shows the need.

Added by P-01's decision, 2026-11-22 (follow-up session after the 0.1.1 release; question "Where should enhancement 1 go?", answer **"Fold into CHG-004 (Recommended)"**): a **speed and performance analysis** of Architect actions, which "feel a bit slow". Seeds from P-01's answer on which actions feel slow: specialist dispatches; the sdd CLI and hooks; whole phases end to end; and, in P-01's words, "Plus the consumption of tokens / session limits tell that there are pauses. Might be legitimate but need to dig and also be able to advert to manage expectations versus not using the harness". Scope to explore in ideation: a measured baseline of time and tokens per action (the eval harness already records durations, `evals/harness/metrics.mjs`), where the waiting comes from (model latency, context size, serial dispatches, CLI and hook cost, plan-limit pauses), fixes, and telling the user up front what an action is likely to cost in time and tokens compared with working without the harness. Proposed new title, to settle at G1: "Cost, token and speed efficiency" (no `sdd` command renames a change yet; the title in `registry.json` is CLI-owned). Ideation may upgrade the profile to full.
