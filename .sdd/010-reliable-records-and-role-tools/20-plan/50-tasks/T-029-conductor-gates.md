---
id: C010-T-029
title: "Conductor: acceptance list, fix check and P-01's words at every gate"
change: CHG-010
phase: 20-plan
artifact: plan/task
milestone: C010-M-07
status: todo
depends_on: [C010-T-017, C010-T-018, C010-T-019, C010-T-024, C010-T-025, C010-T-028]
implements: [C010-REQ-207, C010-REQ-211, C010-REQ-214, C010-REQ-217, C010-REQ-219]
satisfies_ac: [C010-AC-207.1, C010-AC-211.1, C010-AC-214.1, C010-AC-217.1, C010-AC-219.1]
verified_by: [C010-TS-221, C010-TS-240, C010-TS-248, C010-TS-260, C010-TS-262, C010-TS-268, C010-TS-616]
components: [C010-COMP-015]
risk_refs: [C010-RISK-005, C010-RISK-006, C010-RISK-009, C010-RISK-015, C010-RISK-020, C010-RISK-021]
estimate: L
report: { commit: null, completed_at: null, notes: null }
---

# C010-T-029 — Conductor: acceptance list, fix check and P-01's words at every gate

## Intent

Write the gate as C010-IF-006 §3 and §6 and the table of C010-REQ-217 set it: causes first, one list of the points that need P-01's word, a step for
each point that he leaves open, then the gate question, and his whole answer recorded as his words. The texts start from those of CHG-020
(C020-IF-006): on a scheduling host only an answer through the question tool counts, and the plain-text list stays only where the wiring of the
host keeps the text form, OpenCode today.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `plugins/architect/skills/gate-protocol/SKILL.md` | order of checks, list and question; recording of the four decisions; gate of a correction; commit left out on purpose; no gate question while the walk of CHG-018 finds an entry in the change folder (C010-IF-006 §3) |
| modify | `plugins/architect/skills/gate-protocol/SKILL.md` › wiring section (Claude Code), `plugins/architect/targets/{copilot,opencode}/wiring/gate-protocol.md` | per host where C020-IF-006 §2 places it: on Claude Code and Copilot the list is ticked through the question tool, and where that tool is absent, refused or fails it stands as the content of the reply with the statement and the way out; on OpenCode the plain-text form of C010-IF-006 §6; the sentence "quote it for the shell" becomes the file form |
| modify | `plugins/architect/skills/phase-ideation/SKILL.md`, `phase-spec/SKILL.md`, `phase-plan/SKILL.md` | fix check and fix round after a list |
| modify | `plugins/architect/commands/gate.md`, `revise.md`, `init.md` | G0 by the verb; a revision with P-01's logged text; after the confirmation of C020-IF-006 §4 his answer goes to `--note` of `sdd change revise` with its question as `--source`, and `--reason` holds the conductor's own wording of the reason that its question showed, never the text of the request, which stays in the logged question that `--source` names (C010-REQ-214, Rationale; C010-IF-009 §4, "One meaning per name") |
| modify | `tests/integration/cap01/wiring.test.ts`, `constructs.test.ts`, `tests/integration/cap02/question-variants.test.ts`, `plugins/architect/targets/*.json` | line 99 of the gate protocol and every pin that moves, those that CHG-020 set included |
| add | `tests/integration/chg010/` | the scenarios above |

## Preconditions

- The tasks under `depends_on` done; P-01's decision on the Quality bar is known (C010-T-025).
- The conductor, gate-protocol, `revise.md` and the Copilot wiring as CHG-020 left them are committed (C020-IF-006). This task edits them and
  undoes none of their rules; a sentence of CHG-020 that a rule of CHG-010 replaces is named in the report with that rule.

## Step outline (no production code)

1. Write the text tests, each Examples row a case; C010-TS-262 takes the row of P-01's decision. The rows of C010-TS-240 that name a host are read
   in the wiring of that host (note below C010-TS-240); C010-TS-268 reads the OpenCode package; C010-TS-616 reads the Claude Code plugin and the
   Copilot package.
2. Write the gate protocol in the order in which the conductor works. Take out sentences that a new rule replaces. The entry of the walk of
   CHG-018 and a file `HEAD` at the root of the change hold the gate question back (the last two rows of C010-TS-221).
3. Change the host wiring sections as the Targets say. The text that decides what counts as an answer stands only in the wiring sections
   (C020-CON-06); the host-neutral sections refer to them.
4. Read the three phase skills for a sentence that says the contrary, such as a waiver without words or a note that holds the conductor's text.
5. Move pins and anchors, check sizes, generate and commit.

## Verification

- `node scripts/test.mjs chg010 chg020 cap01 cap02 cap03 cap05 cap08 chg004 chg005 chg006 chg007`
- `npm run generate -- --target copilot --target opencode`, `node scripts/check/run.mjs`, `node scripts/check/targets/run.mjs`
- `npm run check`

## Done when

- [ ] The text tests pass in the source plugin and both packages
- [ ] The text tests of CHG-020 on the answer per host pass, edited only where a pin moved
- [ ] No text of the Claude Code plugin or the Copilot package passes P-01's answer to the confirmation of a revision, or the text of the request, as `--reason`
- [ ] Every command in the texts exists with these options, checked against `sdd <command> --help`
- [ ] No size or duplicate finding
