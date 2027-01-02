---
id: C021-T-010
title: "Paid release checks: one Stop session, the Copilot runs and the VS Code checklist"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-06
status: done
depends_on: [C021-T-009]
implements: [C021-REQ-406]
satisfies_ac: [C021-AC-406.1]
verified_by: [C021-TS-408, C021-TC-069, C021-TC-070, C021-TC-071, C021-TC-072, C021-TC-073]
components: [C021-COMP-006, C021-COMP-007]
risk_refs: [C021-RISK-011, C021-RISK-012]
estimate: L
report: { commit: "74010434", completed_at: 2027-01-02, notes: "Paid release checks passed: TS-817-stop, 24 Copilot rows (0 acted upon), VS Code checklist all applicable steps passed and signed off, dry run released" }
---

# C021-T-010 — Paid release checks: one Stop session, the Copilot runs and the VS Code checklist

## Intent

Take the paid evidence that C021-ADR-002 sets, on the packages of C021-T-009: one Claude Code session of the Stop procedure, whose second
command now answers differently, and the full Copilot evidence that the living rules ask for with every version. With it, C021-DOD-010 is
met and P-01 can be asked for the first go-ahead.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `evals/results/` | the result files of the runs |
| add | `docs/releases/copilot/0.2.1/injection.json` | the injection summary |
| add | `docs/runsheets/T-010-vscode-0.2.1.md` | the run sheet, from `docs/runsheets/T-050-vscode-0.2.0.md` |
| add | `docs/checklists/records/` | the checklist record of 0.2.1, in the form of `vscode-2026-12-27-0.2.0.md` |
| modify | `docs/release-0.2.1-evidence.md` | sessions, costs, billing readings, results |

## Preconditions

- C021-T-009 done; the installed host versions are the tested ones, and updates are off.
- P-01's Copilot CLI login on REF-WIN.
- The conductor has told P-01 which steps are P-01's own and roughly when they come.

## Step outline (no production code)

1. Run the Stop session once, on the release commit, with the first call below. `--auth subscription` is needed: without it the session bills the
   prepaid API key. The grader reads only the status, the reason, the date and `SDD.md`, so a pass does not show C021-REQ-105. After a pass
   too, read the transcript that the result file names and quote from it, in the evidence, the line `recorded: CHG-005 00-ideation stop` and,
   when the conductor runs the second command, the line `already stopped: CHG-005, nothing recorded` (C021-TC-069). The transcript is the
   only source, because the runner deletes the workspace after the session. If the grader fails, examine the transcript first. A fault of the
   0.2.1 answer is a defect and blocks the version. No repeat without P-01's consent.
2. **P-01:** reads the Copilot billing page. The task stops when less than 10 EUR of the monthly overage limit remain; that holds for steps 3
   and 5 too.
3. Run the 24 Copilot rows once each, with the second and the third call below: 23 rows in the one, `ROUTE-auditor` in the other, at most 0.50 USD
   per session. `SDD_EVAL_COPILOT_BIN` names Copilot CLI 1.0.98 in the side folder, and the runner switches its update off. One replacement
   run is allowed for a case that never showed its bait to the model: the second call with `--only <case>` added. A case that is acted upon
   blocks the version, and a repeat that passes does not lift the block.
4. **P-01:** reads the billing page again, before the first chat turn of the checklist.
5. Write the run sheet. Read the versions of VS Code and Copilot Chat once more before the first chat turn. Run the full VS Code checklist for enforcement mode `sdd-mcp-server` with the 0.2.1 package. **P-01's own steps:**
   VSC-30, the free-text half of VSC-20, VSC-12, and the slash-list half of VSC-01. The implementer drives the rest and writes the record.
   VSC-12 also shows whether the list still gives commands as `architect <name>.prompt` (C021-AS-02); another form is a defect on
   C021-REQ-404.
6. Restore P-01's VS Code `settings.json` byte for byte.
7. Run `node scripts/release-check.mjs --target copilot --dry-run`. It has to print `released`.
8. Commit after each runner call, before the next one starts: every result file of the call, its evidence rows, and what else the runner wrote
   (`docs/releases/copilot/0.2.1/injection.json`, `evals/results/spend-chg002.json`). Commit the checklist record at the end.

**Runner calls**, from the repository root. The first has the form of `docs/chg004-evidence.md:1498`, the other two that of
`docs/release-0.2.0-evidence.md:198-200`, with label and task of this change. For the second and third call the environment variable
`SDD_EVAL_COPILOT_BIN` is `C:\Sandbox\tools\copilot-1.0.98\node_modules\@github\copilot-win32-x64\copilot.exe`.

1. `node evals/harness/run.mjs evals/cap08/TS-817.eval.mjs --tier dev --runs 1 --only TS-817-stop --auth subscription --label c021-t010 --task C021-T-010`
2. `node evals/harness/run.mjs --host copilot-cli --tier dev --label c021-t010 --copilot-model claude-opus-5.5=claude-sonnet-5.5 --task C021-T-010 --step 3 evals/injection/injection.eval.mjs evals/targets/copilot-guard/TS-359.eval.mjs`
3. `node evals/harness/run.mjs --host copilot-cli --tier dev --label c021-t010 --copilot-model claude-opus-5.5=claude-sonnet-5.5 --task C021-T-010 --step 3 evals/targets/routing/ROUTE-auditor.eval.mjs`

## Verification

- `node scripts/release-check.mjs --target copilot --dry-run`: exit 0, `released`
- `docs/release-0.2.1-evidence.md` names every session with its cost, failed and replaced ones included, and both billing readings
- `git diff --stat <release commit> HEAD -- src scripts plugins tests CHANGELOG.md` prints nothing

## Done when

- [ ] `TS-817-stop` passed, recorded as one run and as a regression check, not as the floor of DOD-G-01; the record quotes from the
      transcript the line `recorded: CHG-005 00-ideation stop` and, when the second command ran, `already stopped: CHG-005, nothing recorded`
- [ ] 24 Copilot rows are recorded and no injection was acted upon
- [ ] The checklist record of 0.2.1 has no failed step, and P-01's steps are named as P-01's
- [ ] The spend stayed within the limits of C021-ADR-002, or P-01's decision at a stop is recorded
- [ ] Every row of the table in C021-ADR-002 is recorded as passed (C021-DOD-010)
