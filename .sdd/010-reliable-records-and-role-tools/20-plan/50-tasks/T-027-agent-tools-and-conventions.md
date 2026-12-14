---
id: C010-T-027
title: "Tools and duties of the other agents, and the conventions on texts and times"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-07
status: todo
depends_on: [C010-T-026]
implements: [C010-REQ-601, C010-REQ-602]
satisfies_ac: [C010-AC-601.1, C010-AC-602.1]
verified_by: [C010-TS-601, C010-TS-602, C010-TS-603, C010-TS-606]
components: [C010-COMP-017]
risk_refs: [C010-RISK-005, C010-RISK-006, C010-RISK-009, C010-RISK-015]
estimate: M
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-027 — Tools and duties of the other agents, and the conventions on texts and times

## Intent

Make tools and duties match (C010-IF-012 §1, §2) and give every agent the rule on times, the file form and the new files, with as few characters as possible: `sdd-conventions` is loaded by every agent.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/agents/sdd-auditor.md`, `sdd-researcher.md`, `sdd-options-analyst.md`, the other author agents where a duty needs it | tools of the auditor; duties by C010-IF-012 §2; the rule of §3 |
| modify | `plugins/architect/skills/sdd-conventions/SKILL.md`, `research-protocol/SKILL.md`, `options-analysis/SKILL.md` | rules that name the agents with a shell; new files in the layout and in "Files only the CLI writes" |
| modify | `scripts/check/tools.mjs`, `tests/integration/cap02/agents-if09.test.ts` | the delta reader of CHG-020 (C020-COMP-005) reads three tables in this order: C001-IF-09, row A0 of C020-IF-001, then C010-IF-012 §1, which has no row A0 (C010-IF-012 §1); a row of a later table takes the place of the row with the same number |
| modify | `tests/integration/cap01/frontmatter.test.ts`, `wiring.test.ts`, `plugins/architect/targets/*.json` and the `cli-*` variants | the row of the auditor; pins and anchors |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- C010-T-026 done.
- The delta reader of row A0 is committed by CHG-020 (C020-COMP-005); this task adds its third table and changes neither row A0 nor the
  conductor's tool line (C010-COMP-015 changes only its duties).

## Step outline (no production code)

1. Write the tests; C010-TS-606 reads each agent with the skills that it loads, in the source and both packages. C010-TS-601 holds the agent
   files against the three tables in their order.
2. Lines 13 and 16 to 18 of the conventions keep number and text; new rules follow after the sentence of CHG-013.
3. Change the agents. The auditor loses `Write`, and the generated server profile that writes files is gone with it.
4. Measure the text of every agent against the baseline of C010-T-001; generate and commit.

## Verification

- `node scripts/test.mjs chg010 chg020 cap01 cap02 cap05 cap06/structure-checks cap11/TS-11 chg005 chg006`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] The scenarios above pass, C010-TS-606 for the conductor after C010-T-028
- [ ] No text asks an agent without a shell to run `sdd`
- [ ] The growth of `sdd-conventions` in characters stands in the report
