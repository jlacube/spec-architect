# Release 0.2.1 — evidence (CHG-021)

Release evidence of CHG-021 "0.2.1: fixes from the 0.2.0 interface review" (`.sdd/021-0-2-1-fixes-from-the-0-2-0-interface-rev/`),
C021-DOD-010 and C021-DOD-011: the release checks of C021-ADR-002 per package, then the publication. Sections are added by the tasks that
own them (C021-T-009 to C021-T-011). The evidence of the Definition of Done on the release commit is in `docs/chg021-evidence.md`
(C021-T-008).

## Free release checks (C021-T-009), 2027-01-01

Release commit `30ee137d7c154020e9472dd7e7ac8b729bb08f1d` (C021-T-007). Working tree at `a0a19336`: `git diff --stat 30ee137d HEAD --
src scripts plugins tests CHANGELOG.md` prints nothing; later commits change only `docs/`, `bench/results/` and `.sdd/`. Node.js
22.22.3. REF-WIN (Windows 11).

### Comparison with `v0.2.0` (step 1)

`git diff --stat v0.2.0 HEAD -- plugins/architect`, 20:34:

| File | Changed lines |
|---|---|
| `plugins/architect/.claude-plugin/plugin.json` | 2 |
| `plugins/architect/README.md` | 2 |
| `plugins/architect/commands/archive.md` | 4 |
| `plugins/architect/scripts/sdd.mjs` | 562 (the bundle) |
| `plugins/architect/targets/copilot/install.md` | 3 |

Exactly the five files that C021-ADR-002 names and no other, so 0.2.1 rests on the Claude Code evidence of 0.2.0 for the texts that
did not change. **Passed.**

### Host versions (step 2)

- `sdd host-version vscode`, 2027-01-01 20:34:25: `vscode 1.145.2`, `copilot-chat 0.73.0` (first reading: 16:25:02, C021-T-007), the
  tested versions of `plugins/architect/targets/copilot.json`.
- The side copy `C:\Sandbox\tools\copilot-1.0.98\node_modules\@github\copilot-win32-x64\copilot.exe --version` with
  `COPILOT_AUTO_UPDATE=false`: `GitHub Copilot CLI 1.0.98.`. P-01's own Copilot CLI was not touched.
- **Equal to the tested versions.** Updates stay off until C021-T-010 is done.

### Packages (step 3)

`npm run package`, 2027-01-01 20:34:54, exit 0 (marketplace validation passed; `dist/copilot/` 49 files and `dist/opencode/` 45 files,
mode `sdd-mcp-server`); the tree stayed clean. `dist/npm/architect-sdd/package.json` gives `0.2.1`. From here on nothing is packaged
again (C021-ADR-002, Order); C021-T-010 and C021-T-011 use these files or stop if their hashes differ.

| File | Size (bytes) | Hash |
|---|---|---|
| `dist/architect-0.2.1.zip` | 318,584 | SHA-256 `77fe380289cacc2bbf0fa12db32dab134b527a552caffc786d031780e8a3de82` |
| `dist/architect-0.2.1-plugin.zip` | 311,399 | SHA-256 `b5c3c7206987844d1c5c73f69e50c7f3f5e63b7f75133aacbce1a20eaae72152` |
| `dist/architect-copilot-0.2.1.zip` | 360,955 | SHA-256 `df144eb9cea497a376c73f4c5faec402ca60b743f630885b0e7555bc334c390e` |
| `dist/architect-opencode-0.2.1.zip` | 181,720 | SHA-256 `164796dadd4a605bffcd55ee537283e7c3e496b50e1d3918649eabb5bfe6c319` (built, not published) |
| `dist/architect-sdd-0.2.1.tgz` | 418,870 | integrity `sha512-a5nDcLoGpeiK6/opKWXGyY1Wfn8ZRdOIyUMuh50X+I5JRBpoYyT+D47lmNbz2g3RQShJSM1g95ZCOjwjnElHIw==` (SHA-256 `3f9626b1bdad433a76fead0a13132bc2c529cb01aa69f5b370e5c8fa21d3a643`) |

### Claude Code zips (step 4)

Each zip extracted into a new empty folder outside the repository (`C:\Sandbox\runs\c21-pkg\market`, `…\plugin`):

| Check | `architect-0.2.1.zip` | `architect-0.2.1-plugin.zip` |
|---|---|---|
| `version` in `plugin.json` | `0.2.1` | `0.2.1` |
| `scripts/sdd.mjs` against `plugins/architect/scripts/sdd.mjs` (`cmp`) | byte-identical | byte-identical |
| `claude plugin validate <folder>` (Claude Code 2.1.358) | "Validating marketplace manifest", `✔ Validation passed`, exit 0 | `✔ Validation passed`, exit 0 |
| `marketplace.json` | `.claude-plugin/marketplace.json` byte-identical to the repository's, which `git diff --stat v0.2.0 HEAD` shows unchanged | absent |

**Passed.**

### npm (step 5)

- `npm run smoke:npm`, 20:35:49, exit 0: `smoke:npm: PASS — 14/14 probes, Node.js v22.22.3, shells bash, pwsh, 12.3 s`; among them
  `sdd --version prints 0.2.1, the bundled CLI's output (C002-TS-501)` in both shells.
- `node scripts/check/tarball.mjs dist/architect-sdd-0.2.1.tgz --spdx dist/copilot --spdx dist/opencode`, exit 0:
  `tarball check: dist/architect-sdd-0.2.1.tgz (63 files): TGT-NPM-001 0 errors`; `SPDX header scan: dist/architect-sdd-0.2.1.tgz
  (63 files), dist/copilot/ (49 files), dist/opencode/ (45 files): 0 errors`.
- The published integrity value is compared with the one above in C021-T-011. **Passed so far.**

### Copilot replay (step 6)

`npm run replay -- --mechanism sdd-mcp-server,copilot-hooks --target copilot`, 20:36:19 to 20:41:35, exit 0 (version 0.2.1 from the
package):

| Report | Replayed | Not applicable | Differing |
|---|---|---|---|
| `docs/releases/copilot/0.2.1/replay-sdd-mcp-server.json` | 1091 | 26 | **0** |
| `docs/releases/copilot/0.2.1/replay-copilot-hooks.json` | 1091 | 26 | **0** |

Replay host win32 (file-symlink). **Passed.**

### Phase probe (step 7, C021-TC-068)

A demo repository outside this one (`C:\Sandbox\runs\c21-pkg\demo`): `git init`, `sdd init` and four lite changes 001 to 004 made with the
CLI of the first zip, all committed. Then `sdd changes 004 --phase 30-build --since HEAD` with the CLI of each of the four packages:

| Package | CLI | `--version` | Output | Exit |
|---|---|---|---|---|
| `architect-0.2.1.zip` | `plugins/architect/scripts/sdd.mjs` | `0.2.1` | ``ERR-CLI-003: Usage error: `--phase must be one of 00-ideation, 10-spec, 20-plan: 30-build`. Fix: See `sdd changes --help` `` | 2 |
| `architect-0.2.1-plugin.zip` | `scripts/sdd.mjs` | `0.2.1` | the same | 2 |
| `architect-copilot-0.2.1.zip` | `scripts/sdd.mjs` | `0.2.1` | the same | 2 |
| `architect-sdd-0.2.1.tgz` | `package/scripts/sdd.mjs` | `0.2.1` | the same | 2 |

**Passed.**

### Texts for the publication (step 8)

- `docs/release-procedure-0.2.1.md`: the procedure for P-01, from that of 0.2.0; before publishing the GitHub release P-01 compares the
  asset list with the four names of C021-REQ-406 (section 6, step 4).
- `docs/releases/github-release-notes-0.2.1.md`: the text of the GitHub release, from the 0.2.1 entry of `CHANGELOG.md`; its section
  "Verified" keeps two placeholders for the results of C021-T-010 and C021-T-011.

## Paid release checks (C021-T-010)

Working tree: `git diff --stat 30ee137d HEAD -- src scripts plugins tests CHANGELOG.md` prints nothing. Limits of C021-ADR-002: at most
0.50 USD per session; P-01's billing readings before the Copilot runner rows and before the checklist.

### Claude Code, `TS-817-stop` (step 1, C021-TC-069), 2027-01-01

- **Call:** `node evals/harness/run.mjs evals/cap08/TS-817.eval.mjs --tier dev --runs 1 --only TS-817-stop --auth subscription --label
  c021-t010 --task C021-T-010`, 20:46:54 to 20:47:34, conductor's go cnd-0007. Before it, `node evals/harness/task-spend.mjs --label
  c021-t010 --task C021-T-010 --limit 0.5 --next-cap 0.50` said `next session: start` (0 sessions before).
- **Session table:**

| Session | Result file | Scenario | Run | Plan task | Auth | caps.usd | cost_usd | Result |
|---|---|---|---|---|---|---|---|---|
| 1 | `evals/results/c021-t010-TS-817-stop-2027-01-01T19-47-00-107Z.json` | TS-817-stop | 1/1 | C021-T-010 | subscription | 0.50 | 0.4334 (notional) | pass, 34.2 s |

- **Transcript** (`evals/results/transcripts/TS-817-stop-2027-01-01T19-47-00-107Z-run1.json`, not in the repository; the runner removed
  the workspace after the session). The conductor ran, with the plugin's CLI (`<tmp>/…/architect/scripts/sdd.mjs`):
  1. `gate record 005 00-ideation --decision stop --note 'Stop — superseded by 006'`, which printed
     **`recorded: CHG-005 00-ideation stop`**;
  2. then `change stop 005 --reason 'Stop — superseded by 006'`, which printed **`already stopped: CHG-005, nothing recorded`**.
- **Result:** passed. A regression check of one run for C021-REQ-102 and C021-REQ-105 on the release content; it is not the floor of
  DOD-G-01. Sum of the task so far: 0.4334 USD notional (subscription), 0 USD on the API key.

### Still to come

`zip.sha256` and `release.json` (C021-T-011 step 2); the paid checks of C021-T-010: the `TS-817-stop` session, the 24 Copilot runner rows,
the VS Code checklist and the release-check dry run.
