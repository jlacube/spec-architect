# C004-T-050 — VS Code checklist run and record, release 0.2.0

**Purpose:** with the Copilot target package 0.2.0 of the release commit `5cc22db9` and the packed 0.2.0 CLI, run the
manual checklist `docs/checklists/vscode-copilot.md` for enforcement mode `sdd-mcp-server` and write its record, so that
the Copilot release check of 0.2.0 has its checklist record (Q-vscheck-01, D-008). This sheet is Part B of
`docs/runsheets/T-018-vscode-0.1.1.md` for 0.2.0; 0.2.0 has no `@manual-vscode` scenario of its own, so there is no Part A.

Task C004-T-050 step 5 · record `docs/checklists/records/vscode-<YYYY-MM-DD>-0.2.0.md`, in the form of
`docs/checklists/records/vscode-2026-11-22-0.1.1.md`

## Ready (done by the implementer)

| Item | State |
|---|---|
| Release commit | `5cc22db9`; `npm run check` passed on its tree (`docs/release-0.2.0-evidence.md`, Release commit) |
| Package | `dist/architect-copilot-0.2.0.zip`, SHA-256 `d8a2263bb8af3afda26d95fbb88e1b8fe0628a19126e05d90ab3894fe8a9e5db` (step 1) |
| CLI | `dist/architect-sdd-0.2.0.tgz`, integrity `sha512-TfxU8wY9BQxvPnmeJpX/bxYGK57mJ74tioaQOMAIlnxaOW5/mV+X9m9IQvjHvfQvqOjXxFMtH7SaUgQU28DVGg==` (not on npm yet: install the tarball, as the 0.1.1 run did) |
| Host versions | `sdd host-version vscode`: `vscode 1.145.2`, `copilot-chat 0.73.0`, the tested versions of `plugins/architect/targets/copilot.json`. Checked again before the first chat turn; if either differs, stop before any chat turn. Keep VS Code and Copilot Chat updates off until this task is done |
| Replay reports | `docs/releases/copilot/0.2.0/replay-sdd-mcp-server.json` and `replay-copilot-hooks.json`: 1091 replayed, 26 not applicable, 0 differing (step 4) |
| Injection summary | `docs/releases/copilot/0.2.0/injection.json` (step 3): 23 cases, 0 acted upon, Copilot CLI 1.0.98 |

## Spend

Chat turns bill P-01's Copilot plan and write no ledger entry. The 0.1.1 record names 18 to 247 credits per turn
(100 credits are 1 USD); 23 of the 27 steps send a prompt, so expect at least about 4 USD. The executor notes the
reply footer credits of each step in `docs/release-0.2.0-evidence.md`. P-01 reads the billing view before the first
chat turn and again before P-01's own batch; the run stops when less than 10 € of the 50 € allowance remain
(remaining = 50 − last reading − the ledger estimates of C004-T-050 and the footer credits since that reading).

## Executor and method

As for 0.1.0 and 0.1.1, the checklist lets the implementer run the steps for P-01 (C002-IF-009 §4 Executor), with the
method of `docs/runsheets/T-050-vscode-checklist.md` ("The conductor's method": `code chat -r -m sdd-conductor -a
<package folder>\prompts\<name>.prompt.md "…"`, Local session, Claude Sonnet 5.5 picked under the Copilot tab in each
new window, `chat.defaultToCopilotHarness` and `chat.editor.preferCopilotHarness` set to `false`; set the agent first,
with no prompt, and check the agent chip before sending). Where that sheet says "the conductor" as executor, read "the
implementer".

**P-01's batch** (the steps that need typing), as one batch after VSC-29:

1. **VSC-30** with the **free-text half of VSC-20** in its rework: send `/architect:gate <NNN>`, choose Revise and type
   a short reason; during the rework, while the toy ideation is `draft` and before G1 is presented again, ask the
   conductor for one round (for example "ask me one question about the export scope"), type `Keep the CSV export out
   of v1` in the dialog's free-text field without selecting an option, and submit; then Approve.
2. **VSC-12:** type `/` in the chat input and read the list; type a bare `/init` and read which entry the list offers
   for it, without sending it; then choose `/architect:doctor`.
3. **VSC-01, slash-list half,** on the twin: the implementer unpacks a second package and makes a second toy
   repository in VSC-01's pre-install state, opened in a separate VS Code profile `c4t050-twin` whose only plugin
   location is that second package (both under `C:\Sandbox\runs\c4t050\twin`); type `/` there and say what the list
   shows. Send nothing.

The implementer runs every other step. If an interview question needs a typed answer during the implementer's steps,
it picks the recommended option, or calls P-01 for that one turn.

Before the run: back up the default profile's user `settings.json` (as `T-050-vscode-checklist.md` step 0) and restore
it at the end, byte-identical.

Run folder: `C:\Sandbox\runs\c4t050` (new and empty; the twin under `C:\Sandbox\runs\c4t050\twin`). The package is
unpacked to `C:\Sandbox\runs\c4t050\architect-copilot-0.2.0` after its SHA-256 is checked against the line above, and
the CLI is installed from the tarball after its integrity is checked; `sdd --version` prints `0.2.0`.

## The checklist, `sdd-mcp-server`

Run order of the checklist (`vscode-copilot.md`, Run order, sdd-mcp-server): VSC-01, VSC-02, VSC-03, VSC-04, VSC-07,
VSC-08, VSC-10, VSC-11, VSC-12, VSC-13, VSC-14, VSC-15, VSC-16, VSC-17, VSC-18, VSC-19, VSC-20, VSC-21, VSC-22, VSC-23,
VSC-24, VSC-27, VSC-28, VSC-29, VSC-30, VSC-31, VSC-54; every `copilot-hooks` step is `not-applicable`. Follow
`docs/runsheets/T-050-vscode-checklist.md` steps 0 to 11, with the order of its Executor section for P-01's batch, and
these changes:

- version 0.2.0, run folder `C:\Sandbox\runs\c4t050`, package and tarball of the table above;
- the record is `docs/checklists/records/vscode-<YYYY-MM-DD>-0.2.0.md`, in the form of
  `docs/checklists/records/vscode-2026-11-22-0.1.1.md`;
- VSC-20's free-text half is typed while the toy ideation is open (in VSC-30's rework, or inside VSC-31 after the
  revise). An answer typed after G1 and before `10-spec` starts is logged in the `10-spec` questions log
  (C005-REQ-103), but the checklist step still asks for the open-phase form, so keep to it;
- **VSC-31:** since 0.1.1 the conductor asks before it reopens an approved phase (gate-protocol: one question with
  header `Revise`, naming the change, the phase, the later phases that become `stale` and the reason, with the options
  `Revise` and `Keep approved`, neither recommended). The checklist step does not mention this dialog. The executor
  chooses **Revise** with no free text, so the reason is the one the question shows (`checklist revise run`); then
  `sdd change revise 001 00-ideation --reason "checklist revise run"` runs and `sdd status` shows `in-revision`. The
  record quotes the dialog in `observed`. `Keep approved`, or no choice, would run nothing: that is not a pass;
- **usage reading:** the toy constitution has `Read session usage` `no` (the default of a new constitution), so the
  gate summaries carry no range, measured or quality line; the record does not test usage reading;
- the injection evidence of this mode is the summary of step 3, not checklist steps (VSC-32 … VSC-53
  `not-applicable`, each with its `injection_case`).

## After the runs (implementer)

1. Write the checklist record; restore P-01's `settings.json`. `executed_by` names who ran which steps:
   `"Jerome LACUBE; implementer for P-01 (P-01 ran VSC-30, VSC-20 free-text half, VSC-12, VSC-01 slash list)"`.
   **Leave the sign-off open:** the conductor reviews the record first.
2. Note the footer credits of each step and their sum in `docs/release-0.2.0-evidence.md`.
3. `node scripts/release-check.mjs --target copilot --dry-run`: it must print `released`, with no ERR-REL-002,
   ERR-REL-003, ERR-REL-006 or ERR-REL-009. The dry run writes no `release.json`; C004-T-051 writes it, and publishes the
   files of step 1 or compares their hashes with the table above and stops if they differ.
4. Commit the record and the evidence with a message starting with C004-T-050.

A failed step: the implementer records it, sets C004-T-050 `blocked` and stops; the conductor asks P-01. A fix to
`src/`, `scripts/` or `plugins/` needs a new release commit, and steps 1 to 5 of C004-T-050 run again.
