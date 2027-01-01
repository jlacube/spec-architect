---
id: C021-T-007
title: "Release commit 0.2.1: changelog, Copilot install notes and version"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-05
status: done
depends_on: [C021-T-004, C021-T-006]
implements: [C021-REQ-401, C021-REQ-402, C021-REQ-403, C021-REQ-404, C021-REQ-405, C021-REQ-406]
satisfies_ac: [C021-AC-401.1, C021-AC-402.1, C021-AC-403.1, C021-AC-404.1, C021-AC-405.1]
verified_by: [C021-TS-401, C021-TS-402, C021-TS-403, C021-TS-404, C021-TS-405, C021-TS-406, C021-TS-407, C021-TC-060, C021-TC-061]
components: [C021-COMP-007]
risk_refs: [C021-RISK-001, C021-RISK-005, C021-RISK-010, C021-RISK-011]
estimate: M
report: { commit: 30ee137d, completed_at: 2027-01-01, notes: "release commit 0.2.1; reviews TS-402, TS-407, TC-060 passed (records in 1st T-008 commit); npm run check green on its content 18:20-19:16" }
---

# C021-T-007 — Release commit 0.2.1: changelog, Copilot install notes and version

## Intent

Correct the release texts of 0.2.0, write the 0.2.1 entry, set the version in every place that carries it, and commit. This is the release
commit of `10-spec/70-dod.md`: the packages are built from it, and the evidence is taken on it.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `CHANGELOG.md` | headings of 0.1.0, 0.1.1 and 0.2.0; the introduction of the 0.2.0 entry and its new item on CHG-013; the new 0.2.1 entry |
| modify | `plugins/architect/targets/copilot/install.md` | item 5 of the notes also gives the displayed form `architect <name>.prompt` |
| modify | `plugins/architect/.claude-plugin/plugin.json`, `package.json`, `package-lock.json` | version 0.2.1 (two places in the lock file) |
| modify | `plugins/architect/README.md` | the install step names `architect-sdd@0.2.1` |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt with the version |
| add | `tests/integration/chg021/` | `C021-TS-401.test.ts` and `C021-TS-403.test.ts` to `C021-TS-406.test.ts` |
| modify | `tests/integration/chg004/C004-TS-148.test.ts` | its first test goes, replaced by C021-TS-401; the guard test and the two exported helpers stay |
| modify | `docs/chg021-evidence.md` | the review records of C021-TS-402 and C021-TS-407 |

## Preconditions

- C021-T-013 and C021-T-001 to C021-T-006 done, no defect open.
- Before step 1, `sdd host-version vscode` prints VS Code 1.145.2 and Copilot Chat 0.73.0, the `tested_versions` of
  `plugins/architect/targets/copilot.json`, as it did on 2026-12-30. With another version, tell the conductor before you go on: the
  tested one is installed again with updates off. P-01 cannot accept another version, since the release check refuses its checklist record
  (ERR-REL-006). A change of `targets/copilot.json` instead goes back to P-01 before the release commit: it would be a sixth changed file
  against the condition of C021-ADR-002, and the paid evidence would be taken with the new versions.
- C021-TS-402 and C021-TS-407 are done by a reviewer, never by the author of these texts. The conductor appoints the reviewer when the
  implementer asks for it at step 6.

## Step outline (no production code)

1. Write the text tests and see them fail.
2. Correct the three headings. In the introduction of the 0.2.0 entry, replace the statement that an existing workspace keeps 0.1.1 behaviour
   at every gate: usage reading stays off until the workspace opts in, and the new checks of 0.2.0 apply at once (C021-REQ-403). Its parts for
   CHG-004, CHG-006 and CHG-007 stay. Then add CHG-013 (P-01's instruction of 2026-12-30, `../questions-log.md`, last section): the sentence of
   the introduction that lists the changes of the release names it too, and the section "Changed" gets one short item beside those of CHG-018
   and CHG-020. The item says that the command filter was tightened, and nothing more. It gives no detail of the hole and names the change by
   its number only.
3. Write the 0.2.1 entry with one list item per subject of C021-TS-406, in words that need no knowledge of D1 to D4. It says what each fix
   changes for a user, names WARN-CLI-007 and both overlap notices, and names the corrected texts of 0.2.0.
4. Add the displayed form to item 5 of the Copilot notes, with no other slash command in backticks. Item 4 keeps "model picker" and "footer of
   each reply names the model".
5. Set the version in every place, build, and generate both target packages.
6. Ask the conductor for the reviewer, who reads the texts: C021-TS-402 per listed item, C021-TS-407 per requirement, and the item on CHG-013
   for details of the hole. Correct what fails and have it read again. Each record names the reviewer, the date and the result per item.
7. Run the full check, then commit. Complete the records with the hash of this commit in the first commit of C021-T-008; the reviewer confirms
   that `CHANGELOG.md` at that commit is the text that was read.

## Verification

- `npm test -- chg021 chg004/C004-TS-148 chg005/C005-TS-129 cli/version cap03/package cap06/checklist`
- `npm run check`: exit 0 (DOD-G-02)
- `node plugins/architect/scripts/sdd.mjs --version` prints `0.2.1`

## Done when

- [ ] C021-TS-401 and C021-TS-403 to C021-TS-406 pass
- [ ] The records of C021-TS-402 and C021-TS-407 say `passed` for every item (C021-DOD-005), and name a reviewer who wrote none of the texts
- [ ] The 0.2.0 entry names CHG-013 in its introduction and in one item, without a detail of the hole
- [ ] The release commit is made with `npm run check` green on its content; nothing is pushed
