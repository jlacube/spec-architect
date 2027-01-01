---
id: C021-T-009
title: "Package 0.2.1 once and pass the free release checks"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-06
status: done
depends_on: [C021-T-008]
implements: [C021-REQ-406]
satisfies_ac: [C021-AC-406.1]
verified_by: [C021-TS-408, C021-TC-064, C021-TC-065, C021-TC-066, C021-TC-067, C021-TC-068]
components: [C021-COMP-007]
risk_refs: [C021-RISK-011, C021-RISK-012, C021-RISK-013]
estimate: M
report: { commit: 39bb5b61, completed_at: 2027-01-01, notes: "packaged once; v0.2.0 diff = the 5 ADR-002 files; host versions as tested; zips, npm smoke and tarball, replay 0 differing, phase probe ERR-CLI-003 x4: all passed; procedure and release notes written" }
---

# C021-T-009 — Package 0.2.1 once and pass the free release checks

## Intent

Confirm that 0.2.1 may rest on the Claude Code evidence of 0.2.0, read the host versions before any money is spent, build the packages once
from the release commit and pass every check of C021-ADR-002 that costs nothing. The files made here are the ones that P-01 publishes.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/release-0.2.1-evidence.md` | the release evidence, in the form of `docs/release-0.2.0-evidence.md` |
| add | `docs/release-procedure-0.2.1.md` | the procedure for P-01, from `docs/release-procedure-0.2.0.md` |
| add | `docs/releases/github-release-notes-0.2.1.md` | the text of the GitHub release |
| add | `docs/releases/copilot/0.2.1/replay-sdd-mcp-server.json`, `docs/releases/copilot/0.2.1/replay-copilot-hooks.json` | the replay reports |

## Preconditions

- C021-T-008 done; no defect open; the tree equals the release commit but for `docs/`, `evals/results/`, `bench/results/` and `.sdd/`.

## Step outline (no production code)

1. Run `git diff --stat v0.2.0 HEAD -- plugins/architect`. Exactly the five files that C021-ADR-002 names are expected:
   `commands/archive.md`, `targets/copilot/install.md`, `.claude-plugin/plugin.json`, `scripts/sdd.mjs` and `README.md`, whose install
   step names the CLI version.
   Any other file: stop, the conductor asks P-01 about the Claude Code suites.
2. Read the host versions again (first reading: C021-T-007): `sdd host-version vscode`, and `--version` of the Copilot CLI in the side folder
   `C:\Sandbox\tools\copilot-1.0.98`, with `COPILOT_AUTO_UPDATE=false`. They have to be VS Code 1.145.2, Copilot Chat 0.73.0 and Copilot CLI
   1.0.98; P-01's own Copilot CLI is not changed. With another version, no paid run starts until the tested one is installed again, which the
   conductor arranges with P-01. Updates stay off until C021-T-010 is done. P-01 cannot accept another version (ERR-REL-006), and a change of
   `targets/copilot.json` at this point needs P-01's decision and a new release commit.
3. Run `npm run package` once. `dist/` then holds the two Claude Code zips, the Copilot zip and the npm tarball of 0.2.1, and the OpenCode
   package, which is built and not published. Record the SHA-256 of each zip and the integrity value of the tarball. From here on nothing
   is packaged again (C021-ADR-002, Order).
4. Claude Code zips: extract each into a new empty folder; version 0.2.1; CLI byte-identical to the tracked bundle; `claude plugin
   validate`; `marketplace.json` unchanged in the first zip and absent from the second.
5. npm: `npm run smoke:npm` and `node scripts/check/tarball.mjs dist/architect-sdd-0.2.1.tgz --spdx dist/copilot --spdx dist/opencode`.
6. Copilot: `npm run replay -- --mechanism sdd-mcp-server,copilot-hooks --target copilot`. A differing decision sets the task `blocked`.
7. Phase probe: in a demo repository with a change 004, run `sdd changes 004 --phase 30-build --since HEAD` with the CLI from each of the
   four packages. Each answers with ERR-CLI-003.
8. Write the release procedure and the release notes. The procedure has P-01 compare the asset list with the four names of C021-REQ-406
   before publishing the release: the first GitHub release of 0.2.0 lacked the plugin zip and held the npm tarball.
9. Commit the records.

## Verification

- `docs/release-0.2.1-evidence.md` gives a command, a result and a file hash for each check above
- The hashes of the files in `dist/` equal the recorded ones

## Done when

- [ ] The comparison with `v0.2.0` shows the five expected files and no other
- [ ] The host versions are recorded and equal the tested ones
- [ ] Every free check of C021-ADR-002 passed on the files to be published
- [ ] The release procedure and the release notes are written
