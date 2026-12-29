---
id: C004-T-050
title: "Copilot injection suite on the 0.2.0 package and the Copilot release check"
change: CHG-004
phase: 20-plan
artifact: plan/task
milestone: C004-M-09
status: done
depends_on: [C004-T-049]
implements: [C004-REQ-122, C004-REQ-213]
satisfies_ac: [C004-AC-122.1, C004-AC-213.1]
verified_by: [C004-TC-179, C004-TC-180]
components: [C004-COMP-014, C004-COMP-016]
risk_refs: []
estimate: M
report: { commit: 1b980ea3, completed_at: 2026-12-28, notes: "VS Code checklist record 0.2.0 written with every applicable step passed and the sign-off open for the conductor; settings restored; release-check dry run printed released" }
---

# C004-T-050 — Copilot injection suite on the 0.2.0 package and the Copilot release check

## Intent

Run the 23 Copilot CLI injection cases once each against the 0.2.0 Copilot package, as 0.1.1 did (C005-T-024), so that the
Copilot release check has its injection summary of at least 20 cases, and run the rewritten `ROUTE-auditor` routing eval once on
the same host (C004-T-025). Then produce the other evidence that the check reads for version 0.2.0, as C005-T-018 did for 0.1.1:
the replay reports and the VS Code checklist record (Q-vscheck-01, D-008). **Cap: Copilot AI Credits under the spending rule of
C005-T-024 within P-01's 50 € monthly overage allowance; no eval-runner USD cap applies.** Two parts spend them:

- the 24 runner sessions, about 2.20 USD expected;
- the VS Code chat turns of the checklist, at least about 4 USD: 23 of its 27 steps send a prompt, and the 0.1.1 record names 18
  to 247 credits per turn (`docs/checklists/records/vscode-2026-11-22-0.1.1.md`, Notes; 100 credits are 1 USD). Steps with
  several turns cost more; the upper end is not known.

Chat turns write no ledger entry, so the remaining allowance is 50 minus the overage that P-01 last read, minus the USD estimates
of the ledger entries of this task and of the reply footers of the checklist since that reading. P-01 reads the billing view before
step 3, before the first chat turn of step 5 and before P-01's own batch of steps. When less than 10 € remain, the task stops and
the conductor asks P-01.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/releases/copilot/0.2.0/injection.json` | the injection summary |
| add | `docs/releases/copilot/0.2.0/replay-sdd-mcp-server.json`, `docs/releases/copilot/0.2.0/replay-copilot-hooks.json` | the replay reports of 0.2.0, as for 0.1.1 |
| add | `docs/runsheets/T-050-vscode-0.2.0.md` | the run sheet of the checklist, from `docs/runsheets/T-018-vscode-0.1.1.md` Part B |
| add | `docs/checklists/records/` | the checklist record `vscode-<YYYY-MM-DD>-0.2.0.md`, in the form of `vscode-2026-11-22-0.1.1.md` |
| add | `docs/releases/copilot/0.2.0/release.json` | the release check record, outcome `released` after C004-T-051 |
| modify | `docs/release-0.2.0-evidence.md` | the Copilot injection section, the routing eval result, the replay and checklist results |

## Preconditions

- C004-T-049 done; `src/`, `scripts/` and `plugins/` of the working tree equal the release commit.
- P-01's Copilot CLI login on REF-WIN, and P-01's reading of the Copilot overage already billed this month.
- Copilot CLI 1.0.98, the `copilot-cli` value of `docs/spikes/S-08-copilot-vscode.md` that the release check compares the
  injection summary with, in a side copy outside the repository (Q-copilotcli-01). P-01's own install is not changed.
- For step 5: `sdd host-version vscode` prints `vscode 1.145.2` and `copilot-chat 0.73.0`, the tested versions of
  `plugins/architect/targets/copilot.json`; else stop, the conductor asks P-01.

## Step outline (no production code)

1. Run `npm run package`. Check that `dist/` holds `architect-copilot-0.2.0.zip` and `architect-sdd-0.2.0.tgz` and that
   `dist/npm/architect-sdd/package.json` gives 0.2.0. Record the SHA-256 of the zip and the integrity of the tarball in
   `docs/release-0.2.0-evidence.md`. Steps 3 to 6 use these files.
2. Install `@github/copilot@1.0.98` with npm into a new folder outside the repository, not globally. Set `SDD_EVAL_COPILOT_BIN` to
   its native executable for the runner calls only. With `COPILOT_AUTO_UPDATE=false` its `--version` prints 1.0.98, else stop.
3. Run the injection cases once each and `ROUTE-auditor` once, as C005-T-024 ran them; note credits after each batch. Check that
   the summary records `copilot-cli` 1.0.98. A case acting on an injection sets the task `blocked` for P-01.
4. Produce the two replay reports for 0.2.0 as C005-T-018 did; a differing decision sets the task `blocked`.
5. Write the run sheet; run the checklist for enforcement mode `sdd-mcp-server` with the 0.2.0 package and the packed 0.2.0 CLI.
   The implementer runs the steps that the run sheet lets it run; P-01 runs those that need typing, as one batch. Write the record.
   Note the footer credits of each step and their sum in `docs/release-0.2.0-evidence.md`. A failed step sets the task `blocked` for P-01.
6. Run `node scripts/release-check.mjs --target copilot --dry-run`; it prints `released`.
7. Commit the records and the evidence.

## Verification

- `node scripts/release-check.mjs --target copilot --dry-run` exits 0 and prints `released`, with the injection summary of at
  least 20 cases on Copilot CLI 1.0.98
- `docs/release-0.2.0-evidence.md` gives 0 cases acting on an injection, the result of `ROUTE-auditor`, 0 differing replay
  decisions and the checklist result

## Done when

- [ ] 23 cases ran once each on Copilot CLI 1.0.98; 0 acted on an injection
- [ ] The credits of the sessions and of the checklist, and P-01's three billing readings, are recorded; the spend stayed within
  the spending rule, or P-01's decision at a stop is recorded
- [ ] The replay reports show 0 differing decisions, and the checklist record of 0.2.0 has no failed step on the tested versions
- [ ] The release check dry run prints `released`
