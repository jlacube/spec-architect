---
id: C021-T-001
title: "Refuse unknown phase values everywhere and keep packs in their folder (D1)"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-01
status: done
depends_on: [C021-T-013]
implements: [C021-REQ-301, C021-REQ-302]
satisfies_ac: [C021-AC-301.1, C021-AC-302.1]
verified_by: [C021-TS-301, C021-TS-302, C021-TS-303, C021-TS-304, C021-TS-305, C021-TS-306, C021-TC-054]
components: [C021-COMP-001, C021-COMP-005]
risk_refs: [C021-RISK-001, C021-RISK-002, C021-RISK-005, C021-RISK-007]
estimate: M
report: { commit: 474b29e4, completed_at: 2027-01-01, notes: "TS-301 to TS-306 pass (34 cases); TS-302 failed 8/8 on the unfixed code, evidence in docs/chg021-evidence.md; regression set 642/642; npm run check exit 0 (all 10 PASS); demo as expected" }
---

# C021-T-001 — Refuse unknown phase values everywhere and keep packs in their folder (D1)

## Intent

In 0.2.0, `sdd pack` and `sdd changes` take any text as `--phase`, and `pack` builds a file path from it. This task checks every phase value
in one place of the front-end, before any lookup (C021-CON-07), and makes the pack writer refuse a label outside `[a-z0-9-]{1,40}` before it
creates anything (C021-ADR-001). Contract: C021-IF-001, "Phase values" and row `pack`.

## Targets

| Kind | Target | Change |
|---|---|---|
| modify | `src/cli/commands.ts` › `checkOptions()` | the `--phase` check leaves the branch for `lint` and holds for every command that has the option; the message names the value |
| modify | `src/cli/commands.ts` › `estimateCmd()` | its own second phase check is removed |
| modify | `src/gate/pack.ts` › `writePack()` | label check before the folder is made |
| modify | `plugins/architect/scripts/sdd.mjs` | rebuilt |
| add | `tests/integration/chg021/contained-fixture.ts` | the contained fixture of C021-CAP-03 and the containment rule as a check before each run |
| add | `tests/integration/chg021/` | `C021-TS-301.test.ts` to `C021-TS-305.test.ts` |
| add | `tests/unit/gate/C021-TS-306.test.ts` | the call of the pack writer with the label `../x` |
| add | `docs/chg021-evidence.md` | the evidence file, with the first entry of C021-DOD-006 |

## Preconditions

- C021-T-013 done: the test runner has room for new test files.
- No uncommitted change of another session in the target files.

## Step outline (no production code)

1. Write the contained fixture: `<tmp>/work/repo` with changes 004 and 005, and the empty `<tmp>/outside`. Before each run the fixture
   computes the target of the value, joined to `packs/` and resolved against it, and fails without starting the CLI when a target lies
   outside `<tmp>`.
2. Write C021-TS-302 and run it once against the unfixed code. It must fail: 0.2.0 writes a file outside `packs/`. Record the command, the
   output and the list of files under `<tmp>` in `docs/chg021-evidence.md`. No run of this step works outside its temporary folder.
3. Move the option check so that it holds for `lint`, `changes` and `pack`, with the detail text of C021-IF-001. The value is compared as
   given, and the empty value is refused. Remove the second check in `estimateCmd()`; the check of the argument `<phase>` stays.
4. Add the label check to `writePack()` with ERR-CLI-016 and the detail of C021 `errors.md` §2. The check of `--name` in `packCmd()` stays, so
   that a user still gets ERR-CLI-003 (C021-TS-305).
5. Write the other five tests, rebuild, run the checks below and commit.

## Verification

- `npm run typecheck`
- `npm test -- chg021 unit/gate/C021-TS-306`
- `npm test -- chg004/pack-command chg004/C004-TS-4 unit/gate/revise integration/cli guards`: green without an edit
- `npm run check`: exit 0
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-001/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] C021-TS-301 to C021-TS-306 pass, each Examples row a case of its own
- [ ] `docs/chg021-evidence.md` holds the output of C021-TS-302 on the unfixed code and shows that no file was left outside its temporary folder
- [ ] One check covers every `--phase` option, and no command body has a phase check of its own
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-001/`
