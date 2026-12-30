---
id: C021-ADR-002
artifact: plan/adr
change: CHG-021
phase: 20-plan
status: accepted
---
# C021-ADR-002 — Release checks of 0.2.1 per package

## Context and problem

C021-DOD-010 needs a list of release checks per package of C021-REQ-406. Without one, the tasks have no spending limit, and nobody can say
when P-01 may be asked for a go-ahead (C021-CON-06). The forces, the figures of 0.2.0 and their sources are in
[C021-OA-003](OA-003-release-checks-per-package.md), section Problem.

## Considered options

From [C021-OA-003](OA-003-release-checks-per-package.md); all three include the full Copilot evidence.

1. B — what the rules force, and one Claude Code session of the Stop procedure (recommended, 4.10).
2. A — only what the rules force (3.80).
3. C — everything that 0.2.0 ran (3.60).

## Decision outcome

Option B, chosen by P-01 on 2026-12-30 (`../questions-log.md`, Q-relcheck-01).

| Package | Checks on the files to be published | Forced by | Rests on 0.2.0 |
|---|---|---|---|
| all | `npm run check` and a clean bundle on the release commit; the phase probe of C021-TS-408 with the CLI of the package before it is published, answered with ERR-CLI-003 | DOD-G-02, C021-DOD-009, C021-REQ-301 | nothing |
| `architect-0.2.1.zip`, `architect-0.2.1-plugin.zip` | extract; version 0.2.1; CLI equal to the tracked bundle; `claude plugin validate`; `marketplace.json` unchanged in the first and absent from the second | C021-REQ-406 | nothing |
| the same, Claude Code, paid | one run of `TS-817-stop` on the release commit | none: chosen for C021-REQ-105 | regression, routing and injection results, as supporting evidence of one run per case for texts that did not change |
| `architect-copilot-0.2.1.zip` | replay report; 24 runner rows; full VS Code checklist; release check, first as a dry run and then for real; `zip.sha256` | C002-REQ-617, C002-REQ-618, C002-REQ-621 | nothing: the records name the version of the package |
| `architect-sdd` 0.2.1 (npm) | smoke test; tarball check with the licence lists; the published integrity value equal to that of the checked tarball | C002-REQ-501, C002-REQ-502 | nothing |
| OpenCode package | build and the structure tests of `npm run check` | not published (C002-REQ-619) | nothing is claimed for it |

**Order.** Release commit, packaging once, free checks, paid checks, npm, then the GitHub release, each publication with its own go-ahead.
npm comes before the host packages because their doctor asks for the exact CLI version
([release procedure of 0.2.0](../../../../docs/release-procedure-0.2.0.md)). After the first evidence nothing is packaged again. If a
file of a package has to change, the checks of that package start again.

**Condition for resting on 0.2.0.** Compared with the tag `v0.2.0`, `plugins/architect/` differs in five files only:
`commands/archive.md`, `targets/copilot/install.md`, `.claude-plugin/plugin.json`, `scripts/sdd.mjs` and `README.md` (the version in the
install line). The first release task checks
this with `git diff --stat`. Any other changed text of an agent, a skill or a hook ends the comparison, and the question of the Claude Code
suites goes back to P-01.

**Host versions.** The release check takes the tested versions from `targets/copilot.json`, VS Code 1.145.2 and Copilot Chat 0.73.0, and
refuses a checklist record with any other (ERR-REL-006; `scripts/release/check.ts:135`, `:258`). P-01 cannot accept another version either.
The injection rows are held to Copilot CLI 1.0.98 in the same way, by the record `docs/spikes/S-08-copilot-vscode.md` (`:289-297`); a side
copy outside the repository supplies it. The versions are read before C021-T-007, the first task of the release commit, and again before the
first paid run. With another version of VS Code or Copilot Chat there are two outcomes:

1. The tested version is installed again, and updates stay off.
2. `targets/copilot.json` gets the installed versions. This is a sixth file, so it goes back to P-01 before the release commit. No text that
   Claude Code loads changes with it; P-01 decides whether the Claude Code results of 0.2.0 still count. The `README.md` of the plugin,
   `docs/checklists/vscode-copilot.md` and `tests/integration/cap01/tables.test.ts` name the versions too and have to follow, or
   `npm run check` fails. After the release commit, this outcome needs a new release commit and new packages, whose checks start again.

**Limits and stops.**

- At most 0.50 USD per session, on Claude Code and in the Copilot runner.
- P-01 reads the Copilot billing page before the runner rows and again before the first chat turn of the checklist. Work stops when less
  than 10 EUR of the monthly overage limit remain.
- One replacement run for an injection case that never showed its bait to the model. A case that is acted upon blocks the version;
  a repeat that passes does not lift the block.
- A failed run of `TS-817-stop` is examined first: a fault of the 0.2.1 answer is a defect of CHG-021 and blocks the version. It is not
  repeated without P-01's consent.

## Consequences

- Good: the Copilot package meets its living rules without a waiver, and the one shipped procedure whose answer changes is seen with a real
  conductor.
- Bad: the Copilot part costs about 10.1 USD in credits and up to about 10 h elapsed again, for a small change. The rules force this for
  every version. Making a fix release cheaper needs a changed retake rule (C002-IF-009 §4) in a later change.
- Bad: one run of `TS-817-stop` is a regression check. It is not the floor of DOD-G-01 and must not be reported as one.
- The overlap warning of the archive has no run with a real conductor; `acceptance.md` of CAP-02 says so and asks for none. Its evidence is
  the automated tests of C021-DOD-002.
- Risk for `70-risks.md`: an update of VS Code before the checklist is complete makes the paid checklist useless, because the release check
  refuses it. On 2026-12-30 `sdd host-version vscode` printed VS Code 1.145.2 and Copilot Chat 0.73.0, the tested versions, and the side copy
  of Copilot CLI 1.0.98 was in its folder. So neither outcome of "Host versions" is needed as of that day.
- Risk for `70-risks.md`: the first GitHub release of 0.2.0 lacked the plugin zip and held the npm tarball by mistake. The asset list of
  C021-TS-408 is checked before the go-ahead too.
- Components: C021-COMP-007 (packages), C021-COMP-006 and C021-COMP-001 (what the checks look at). Constraints: C021-CON-06, C021-CON-03.
