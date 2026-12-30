---
id: C021-T-011
title: "Publish 0.2.1 with P-01 and check the published packages"
change: CHG-021
phase: 20-plan
artifact: plan/task
milestone: C021-M-06
status: todo
depends_on: [C021-T-010]
implements: [C021-REQ-406]
satisfies_ac: [C021-AC-406.1]
verified_by: [C021-TS-408, C021-TC-073, C021-TC-074]
components: [C021-COMP-007]
risk_refs: [C021-RISK-013]
estimate: S
report: { commit: null, completed_at: null, notes: null }
---

# C021-T-011 — Publish 0.2.1 with P-01 and check the published packages

## Intent

P-01 publishes 0.2.1 in the packages of C021-REQ-406, with a go-ahead for each publication (C021-CON-06). The implementer prepares, checks and
records, and publishes nothing. npm comes first, because the host packages ask for the exact CLI version.

## Targets

| Kind | Target | Change |
|---|---|---|
| add | `docs/releases/architect-sdd/0.2.1.md` | the npm release record |
| add | `docs/releases/copilot/0.2.1/release.json`, `docs/releases/copilot/0.2.1/zip.sha256` | the Copilot release record and the hash of the zip |
| modify | `docs/release-0.2.1-evidence.md` | P-01's quoted go-aheads, the links, the record of C021-TS-408 |

## Preconditions

- C021-T-010 done: C021-DOD-010 is met. `dist/` still holds the checked files with the recorded hashes.
- The conductor has shown P-01 the state of the release checks.

## Step outline (no production code)

1. The conductor asks P-01 for the go-ahead for npm. **P-01** publishes the checked tarball with the command of
   `docs/release-procedure-0.2.1.md`. The implementer compares the published integrity value with the recorded one and writes the npm record.
2. Run `node scripts/release-check.mjs --target copilot` for real; it writes `release.json` with the outcome `released`. Write `zip.sha256` with
   a Unix line ending and check it. Commit both.
3. Before the push, read everything that `origin/main..HEAD` would make public, files and commit messages, for secrets and private data, and
   report the result to the conductor.
4. Prepare the release and check the asset list against the four names of C021-REQ-406 before the go-ahead: `architect-0.2.1.zip`,
   `architect-0.2.1-plugin.zip`, `architect-copilot-0.2.1.zip`, `zip.sha256`; no npm tarball.
5. The conductor asks P-01 for the go-ahead for the push, the tag and the GitHub release. **P-01** pushes `main`, makes the tag `v0.2.1` on a
   commit whose `src/`, `scripts/` and `plugins/` equal the release commit, and publishes the release.
6. Ask the conductor for the reviewer of C021-TS-408, whom the conductor then appoints: never the author of the texts, the code or the
   packages. The reviewer runs C021-TS-408: asset list, each package downloaded into a new empty folder, hash of the Copilot zip, versions, and the
   phase probe with the CLI of each of the four packages.
7. Quote each go-ahead of P-01 with its date, add the links and commit.

If a published package turns out wrong, nothing is deleted or replaced by the implementer. The conductor takes it to P-01 with the rollback
table of the release procedure.

## Verification

- `npm view architect-sdd@0.2.1 version` prints `0.2.1`
- The record of C021-TS-408 gives a result per step
- Demo run: perform the Steps of the row whose After names this task, in the demo table of this plan (`20-plan/10-strategy.md`; lite change: `20-plan/plan.md`), in their order; compare what they give with its Expected result; record the transcript or the screenshot in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-011/`, without secrets such as passwords, tokens and keys.

## Done when

- [ ] The evidence links the tag, the GitHub release and the npm version, and quotes P-01's go-ahead for each publication (C021-DOD-011)
- [ ] The record of C021-TS-408 says `passed`
- [ ] Demo run gave its Expected result; evidence is in `docs/demos/021-0-2-1-fixes-from-the-0-2-0-interface-rev/C021-T-011/`
