---
id: "C010-SPEC-DOD"
artifact: spec/dod
change: "CHG-010"
phase: 10-spec
status: draft
---
# C010 — Definition of Done

Verification levels (untagged, `@text`, `@eval`, `@review`): section "Test kinds" of `20-capabilities/CAP-01-quality/acceptance.md`
(C010-CAP-01 to C010-CAP-03) and of `20-capabilities/CAP-04-workspace/acceptance.md` (C010-CAP-04 to C010-CAP-06). **Final implementation commit**: the last commit of a CHG-010 task that changes a file outside `.sdd/` and `docs/`; every item's evidence
is taken on it, after `npm run build`, unless the item names another commit or the release. **The release**: the Architect
release that carries CHG-010, set in the plan (ideation §11).

## Feature DoD

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C010-DOD-001 | Every scenario of C010-CAP-01 passes at its verification level: untagged and `@text` ones as automated tests that carry their TS ID, with each Examples row a case of its own, in the `npm run check` run on REF-WIN; `@eval` ones on Claude Code at the floor of DOD-G-01, with a record of the runs that count and their result files; `@review` ones with a record that names the reviewer, who did not write the reviewed text, the date, the commit and the result `passed` | test-report | C010-REQ-101, C010-REQ-102, C010-REQ-103, C010-REQ-104, C010-REQ-105, C010-REQ-106, C010-REQ-107, C010-REQ-108, C010-REQ-109, C010-REQ-110, C010-REQ-111, C010-REQ-112, C010-REQ-113, C010-REQ-114, C010-REQ-115, C010-REQ-116, C010-REQ-117 |
| C010-DOD-002 | Every scenario of C010-CAP-02 passes at its verification level, as C010-DOD-001 says | test-report | C010-REQ-201, C010-REQ-202, C010-REQ-203, C010-REQ-204, C010-REQ-205, C010-REQ-206, C010-REQ-207, C010-REQ-208, C010-REQ-209, C010-REQ-210, C010-REQ-211, C010-REQ-212, C010-REQ-213, C010-REQ-214, C010-REQ-215, C010-REQ-216, C010-REQ-217, C010-REQ-218, C010-REQ-219 |
| C010-DOD-003 | Every scenario of C010-CAP-03 passes at its verification level, as C010-DOD-001 says | test-report | C010-REQ-301, C010-REQ-302, C010-REQ-303, C010-REQ-304, C010-REQ-305, C010-REQ-306, C010-REQ-307, C010-REQ-308, C010-REQ-309, C010-REQ-310 |
| C010-DOD-004 | Every scenario of C010-CAP-04 passes at its verification level, as C010-DOD-001 says | test-report | C010-REQ-401, C010-REQ-402, C010-REQ-403, C010-REQ-404, C010-REQ-405, C010-REQ-406, C010-REQ-407, C010-REQ-408, C010-REQ-409, C010-REQ-410, C010-REQ-411 |
| C010-DOD-005 | Every scenario of C010-CAP-05 passes at its verification level, as C010-DOD-001 says | test-report | C010-REQ-501, C010-REQ-502, C010-REQ-503, C010-REQ-504, C010-REQ-505, C010-REQ-506, C010-REQ-507 |
| C010-DOD-006 | Every scenario of C010-CAP-06 passes at its verification level, as C010-DOD-001 says | test-report | C010-REQ-601, C010-REQ-602 |
| C010-DOD-007 | A table of all eval sessions of CHG-010, failed and repeated ones included, gives per session its result file, scenario, plan task and cost; every session has a cap of at most 0.50 USD (C002-NFR-105), those of C010-TS-102 and C010-TS-103, which run the real critic, one of at most 1.50 USD (Q-criticcap-01 of `20-plan`); C010-TS-513 is a case of the injection suite, and that suite has 0 runs that act on an injection (C001-NFR-205) | metric-snapshot | global |
| C010-DOD-008 | The measurement of C010-NFR-201 reports, per caller, 0 refused cases that are allowed, 0 rules for `gh` in the generated OpenCode package and 0 starts of `gh` by a process of the sdd CLI or of the sdd MCP server; a list gives for each table row of C010-REQ-501, C010-REQ-502 and C010-REQ-506 its allowed and its refused corpus cases | test-report | C010-NFR-201 |
| C010-DOD-009 | The measurement of C010-NFR-202 reports 0 for each of its three counts over every case of its method, each run with the commit verb and with the gate commit (C010-TS-441) | test-report | C010-NFR-202 |
| C010-DOD-010 | The measurement of C010-NFR-301 reports 0 altered characters in the file form for every free-text option and positional, and 0 altered texts in the argument form among those that the bash guard allows, each on Git Bash, Windows PowerShell 5.1 and PowerShell 7 (C010-TS-401 to C010-TS-404, C010-TS-522) | test-report | C010-NFR-301 |
| C010-DOD-011 | In a checkout of commit 43c37dd, `sdd stale check` of the final implementation commit, run for CHG-004 and for CHG-008, exits without a stale phase and leaves the status `approved` and the stored hash of all six approved phases unchanged; its output names each of the six as a phase whose links the approval does not protect | command-output | C010-REQ-203, C010-REQ-204 |
| C010-DOD-012 | A reviewer who did not write it confirms that the CHANGELOG entry of the release says: an sdd CLI older than the release marks phases approved by the new hash rule as stale, and it reads no review file, so it can approve over an open blocker; every session of a workspace therefore updates together; the two commits need git 2.36 or later where the repository has a `pre-commit` hook; approvals given before the update stay valid and do not protect links; the commit verb refuses until P-01 has approved, through the sdd CLI at G0, a constitution with the rule on record commits; `sdd defect add` needs the role that found the defect; a change that has an old report keeps it | review-record | C010-REQ-204, C010-REQ-216, C010-REQ-304, C010-REQ-408 |
| C010-DOD-013 | P-01 has approved at G0, recorded through the sdd CLI with his words, the constitution of this repository with the exact text of the Version control rule on record commits and with his decision on the Quality bar for rejected blockers; the constitution template holds the rule, and the Quality bar if he approved it, in the words approved there; after the approval the commit verb commits the constitution of this repository | review-record | C010-REQ-215, C010-REQ-216, C010-REQ-219, C010-REQ-408 |
| C010-DOD-014 | Before the first corpus case that allows a `gh` command is committed, a test with the installed `gh` and an empty configuration folder of its own has tried to set an alias under the name of each command of the table of C010-REQ-502 and of its first word, and then run the five commands; the output shows the version of `gh` and that no alias ran in place of a built-in command. If one did, the rows are dropped by a revision of C010-REQ-502 and C010-REQ-503 | command-output | C010-REQ-502 |
| C010-DOD-015 | The record of C010-TS-516 gives the read permissions with which the five commands of the pull request view work, and the README and the doctor text name these permissions and no others | review-record | C010-REQ-504 |
| C010-DOD-016 | A record maps each check of ideation §4.1 (goals 1 to 7) to the scenarios and items of this DoD that run it, the report forms of `C-02` and `C-03` and the 0 typed commands of goal 5 among them, and states `passed` for each | review-record | global |
| C010-DOD-017 | After `npm run build` and `npm run generate -- --target copilot --target opencode`, `git status --porcelain` lists no change of the bundle `plugins/architect/scripts/sdd.mjs`; the generation, the plugin structure check and the target structure checks report no finding, `PLG-SIZE-001` and `PLG-DUP-001` included (C010-CON-06) | command-output | global |
| C010-DOD-018 | The guard bench, with the new rows of the bash guard and the file rule of the path guard, `node bench/lint.mjs` and `node bench/lint-quick.mjs`, run on REF-WIN with the bundle of C010-DOD-017, each print `pass` against the limits of the constitution, with their result files under `bench/results/` | benchmark-report | global |
| C010-DOD-019 | The release is published: its tag exists, `plugins/architect/.claude-plugin/plugin.json` and the marketplace entry carry its version, and its CHANGELOG entry is the one of C010-DOD-012 | link | global |

## Inherited global items

- **DOD-G-01** — applies to every scenario of the six capabilities; C010-DOD-001 to C010-DOD-007 are its instances. The release ADR
  of the plan classes the high-risk scenarios.
- **DOD-G-02** — applies on the final implementation commit and again on the commit of the release.
- **DOD-G-03** — applies to this repository's `.sdd/`, the changes with an old report included.
- **DOD-G-04** — applies to the contracts of `50-interfaces/`, the delta of the agent table (C010-REQ-601) and the registry
  schema included; each new writing verb has its row among the writing subcommands, and the clock verb has none. The rows of codes of
  earlier changes count too: `src/cli/errors.ts` holds the condition of ERR-CLI-037 with the three commands of C010-REQ-117
  (`50-interfaces/errors.md` §3), and the column "Mark" of `src/cli/text-options.ts` equals that of C010-IF-009 §4.
- **DOD-G-05** — applies to C010-NFR-201 (C010-DOD-008), C010-NFR-202 (C010-DOD-009), C010-NFR-301 (C010-DOD-010) and to the inherited
  limits that `30-nfr/nfr.md` lists: hook and lint times (C010-DOD-018), skill size (C010-DOD-017), path guard and no network
  (C010-DOD-005, C010-DOD-008), crash-safe files and file form (C010-DOD-001, C010-DOD-003), injections (C010-DOD-007).
- **DOD-G-06** — applies after CHG-004 and CHG-013 are archived (C010-CON-01): `sdd archive 010` replaces each requirement that a MODIFIED delta
  of CHG-010 cites, adds the ADDED ones and merges `40-domain/glossary-delta.md`.
- **DOD-G-07** — applies to the defects of CHG-010 at the close of the change.
