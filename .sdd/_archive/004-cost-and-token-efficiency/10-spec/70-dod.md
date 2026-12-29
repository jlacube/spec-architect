---
id: "C004-SPEC-DOD"
artifact: spec/dod
change: "CHG-004"
phase: 10-spec
status: draft
---
# C004 — Definition of Done

Verification levels (untagged, `@eval`, `@review`): the head of each capability's `acceptance.md`. **Final implementation
commit**: the last commit of a CHG-004 task that changes a file outside `.sdd/` and `docs/`; every item's evidence is taken
on it, after `npm run build`, unless the item names the release. **The release**: the next Architect release, whose version
and release evidence the plan sets (OQ-5). C004-NFR-101 to C004-NFR-103 and C004-NFR-301 are measured on the next full and
the next lite change after CHG-004 is archived (DEC-004; `30-nfr/nfr.md`); this DoD proves their measuring path and the
record of their method, not their results.

## Feature DoD

| ID | Statement | Evidence type | Covers |
|---|---|---|---|
| C004-DOD-001 | Every untagged scenario of C004-CAP-01 is an automated test that carries its TS ID, with each Examples row a case of its own, and passes in the `npm run check` run on REF-WIN | test-report | C004-REQ-101, C004-REQ-102, C004-REQ-103, C004-REQ-104, C004-REQ-105, C004-REQ-106, C004-REQ-107, C004-REQ-108, C004-REQ-109, C004-REQ-110, C004-REQ-111, C004-REQ-112, C004-REQ-113, C004-REQ-115, C004-REQ-116, C004-REQ-117, C004-REQ-118, C004-REQ-119, C004-REQ-120, C004-REQ-122 |
| C004-DOD-002 | Every `@eval` scenario of C004-CAP-01 (C004-TS-133, C004-TS-134, C004-TS-136, C004-TS-147) passes on Claude Code through the eval runner with `--auth subscription` at the floor of DOD-G-01; a record gives per scenario its runs, their result files and which runs count | test-report | C004-REQ-114, C004-REQ-116, C004-REQ-121 |
| C004-DOD-003 | A record for each `@review` scenario of C004-CAP-01 (C004-TS-145, C004-TS-149) names the reviewer, who did not write the reviewed text, the date and the commit, and gives the result per source or item; every result is `passed` | review-record | C004-REQ-119, C004-REQ-122 |
| C004-DOD-004 | Every scenario of C004-CAP-02 passes at its verification level: untagged ones in the run of C004-DOD-001, `@eval` ones at the floor of DOD-G-01 with a record as in C004-DOD-002 (C004-TS-208 and C004-TS-209 as C004-DOD-012 says), `@review` ones with an executed record as in C004-DOD-003 | test-report | C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-205, C004-REQ-206, C004-REQ-207, C004-REQ-208, C004-REQ-209, C004-REQ-210, C004-REQ-211, C004-REQ-212, C004-REQ-213 |
| C004-DOD-005 | Every scenario of C004-CAP-03 passes at its verification level, as C004-DOD-004 says | test-report | C004-REQ-301, C004-REQ-302, C004-REQ-303, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309, C004-REQ-310, C004-REQ-311, C004-REQ-312, C004-REQ-313 |
| C004-DOD-006 | Every scenario of C004-CAP-04 passes at its verification level, as C004-DOD-004 says | test-report | C004-REQ-401, C004-REQ-402, C004-REQ-403, C004-REQ-404, C004-REQ-405, C004-REQ-406 |
| C004-DOD-007 | Every scenario of C004-CAP-05 passes at its verification level, as C004-DOD-004 says | test-report | C004-REQ-501, C004-REQ-502, C004-REQ-503, C004-REQ-504 |
| C004-DOD-008 | The measuring path of the later targets passes in the run of C004-DOD-001: baseline entries by the assignment rule, appended once per change, with Revise events decided at a gate, and none for a change without gate commits, without a time for a row of its Gate log or without requests (C004-TS-121, C004-TS-126, C004-TS-127, C004-TS-151, C004-TS-153, C004-TS-155, C004-TS-159, C004-TS-164), the target line at G3 for both profiles against the pinned baseline changes (C004-TS-138 to C004-TS-140, C004-TS-152), ranges and thresholds read from the usage record alone (C004-TS-154) and the quality line with its counting rule (C004-TS-141 to C004-TS-143) | test-report | C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301 |
| C004-DOD-009 | `docs/nfr-results.md` has a row for each of C004-NFR-101, C004-NFR-102, C004-NFR-103 and C004-NFR-301 with its metric, threshold and method, the result `pending`, and the note that it is measured from the usage record at the last G3 approval (C004-NFR-301: at the archive) of the next full and the next lite change after CHG-004 is archived, with usage reading on since the G0 amendment made when the one-time extraction runs (Q-optin-01 as amended by Q-stats-02); `docs/dogfood.md` and `docs/nfr-results.md` name C004-NFR-101 at each place that cited C001-NFR-106 as in force (E-84, E-85); from the G3 approval commit to the final implementation commit, the 0.1.0 entry of `CHANGELOG.md` is unchanged and `git diff --stat` lists no file under `.sdd/_archive/001-architect-agent-suite/` (E-86, E-87) | review-record | C004-NFR-101, C004-NFR-102, C004-NFR-103, C004-NFR-301 |
| C004-DOD-010 | A table of all eval sessions of CHG-004, failed and repeated ones included, extended after each call of the runner and checked in the done-check of each plan task that runs evals, gives per session its result file, scenario, plan task, auth mode, `caps.usd` and `cost_usd`, and the sum per plan task; every session of the planted-defect pair case file (C004-TS-208, C004-TS-209) has `caps.usd` 1.50, given by a cap exception row in `evals/harness/caps.mjs` that its pinning test holds; every other session has `caps.usd` at most 0.50 (a lower cap set by its case file stands, Q-ts219cap-01); the plan task of the pair sums to at most 8 USD, the plan task of the Claude Code injection suite to at most 7.50 USD (Q-injspend-01), and every other plan task to at most 5 USD | metric-snapshot | C004-NFR-104 |
| C004-DOD-011 | C004-TS-113 passes in the run of C004-DOD-001 with 0 marker strings in written files, and the network check of C001-NFR-202 in that run covers `sdd usage`, `sdd estimate` and `sdd gate show` with usage reading on and reports 0 connections | test-report | C004-NFR-201 |
| C004-DOD-012 | On the one planted-defect fixture of C004-NFR-302 (a fix round changed IDs; one defect in a changed ID and one in a linked ID of another file), run three times with the scoped brief and three times with the whole-phase brief in one plan task: the sum of planted defects found over the three scoped runs is at least the sum over the three whole-phase runs (C004-TS-209), and C004-TS-208 passes in 3 of 3 scoped runs; a 2 of 3 result of C004-TS-208 is presented to P-01 at the gate as a proposed waiver, with no ten-run check (Q-evalspend-01); a record gives per brief the runs, their result files and the defects found | test-report | C004-NFR-302 |
| C004-DOD-013 | The tracked bundle `plugins/architect/scripts/sdd.mjs` is rebuilt: after `npm run build`, `git status --porcelain plugins/architect/scripts` prints nothing, and that bundle prints the help of `sdd check`, `sdd changes`, `sdd pack`, `sdd review-baseline`, `sdd usage` and `sdd estimate` and accepts `sdd id next … --count`, `sdd change revise … --kind` and `sdd gate record … --kind`, each with exit code 0 | command-output | global |
| C004-DOD-014 | The host packages are regenerated with `npm run generate -- --target copilot --target opencode`: the command and the target structure checks report no finding; the generated conductor of each package holds the range rules (C004-REQ-114 to C004-REQ-116) with the mark of C004-REQ-115, and each package still holds the auditor agent (C004-CON-06) | command-output | C004-REQ-115, C004-REQ-212, C004-REQ-213 |
| C004-DOD-015 | The plugin structure check and the target structure checks report no `PLG-SIZE-001` and no `PLG-DUP-001` finding in the run of C004-DOD-001 for the edited skills, agents and commands (C001-NFR-105; C004-CON-04) | command-output | global |
| C004-DOD-016 | `node bench/lint.mjs`, `node bench/lint-quick.mjs` and the guard bench, run on REF-WIN with the bundle of C004-DOD-013, each print `pass` against C001-NFR-101 to C001-NFR-103, with their result files under `bench/results/` | benchmark-report | global |
| C004-DOD-017 | The release is published: its tag exists, `plugins/architect/.claude-plugin/plugin.json` and the marketplace entry carry its version, and its CHANGELOG entry is the one of C004-TS-148 and C004-TS-149 | link | C004-REQ-122 |
| C004-DOD-018 | The release evidence that the plan sets for the release (OQ-5) is recorded and met, the release-tier evals of C001-ADR-003 among them at the floor of DOD-G-01, with the bundle of C004-DOD-013 and the packages of C004-DOD-014 | test-report | C004-REQ-122 |
| C004-DOD-019 | A record of the replay of the critic reports and fix rounds of CHG-005 to CHG-007 under the round budget and the scoped re-review names the reviewer, the date and the commit of the replayed rules, and lists each re-review of those changes with the result `kept` or `dropped` by the budget, its blocker and major findings and, for a kept one, its scoped set; it passes by the rule of C004-GOAL-01: no dropped re-review holds a blocker or major finding, and no finding of a kept re-review lies outside its scoped set; the record states `passed` or `failed`, the condition of C004-REQ-209 together with C004-DOD-012 | review-record | C004-REQ-201, C004-REQ-202, C004-REQ-203, C004-REQ-204, C004-REQ-206, C004-REQ-209 |
| C004-DOD-020 | A record of the replay of the CHG-007 correction that C004-GOAL-02 names (E-130) on the correction path names the reviewer, the date and the commit of the replayed rules, and shows each step: the revise with the kind `correction` on the earliest phase that states the old values, one author's replacement in every artifact that states them, no critic dispatch, the remaining places of the old values shown, `sdd check` and the correction check `pass` before the gate, and one gate that re-approves every affected phase in phase order with P-01's words; it passes, and states `passed`, when every step holds | review-record | C004-REQ-301, C004-REQ-303, C004-REQ-304, C004-REQ-305, C004-REQ-306, C004-REQ-307, C004-REQ-308, C004-REQ-309 |

## Inherited global items

- **DOD-G-01** — applies to every scenario of the five capabilities; C004-DOD-001 to C004-DOD-007 are its instances. The
  release ADR of the plan classes the high-risk scenarios; eval sessions stay within C004-NFR-104 (C004-DOD-010). The
  planted-defect pair runs three times per brief; a 2 of 3 result of C004-TS-208 goes to P-01 as a proposed waiver at the
  gate instead of the ten-run check, and C004-TS-209 passes or fails on its sums (Q-evalspend-01; C004-DOD-012).
- **DOD-G-02** — applies on the final implementation commit and again on the commit of the release (C004-DOD-018).
- **DOD-G-03** — applies to this repository's `.sdd/`, CHG-003 and CHG-004 included.
- **DOD-G-04** — applies to the contracts of `50-interfaces/`: `sdd check`, `sdd changes`, `sdd pack`,
  `sdd review-baseline`, `sdd id next … --count`, `sdd usage`, `sdd estimate`, `sdd change revise … --kind`,
  `sdd gate record … --kind`, `.sdd/usage.jsonl`, the `## Usage`
  table of the constitution, the gate summary lines; each writing verb has its row in `WRITING_COMMANDS` and in the table
  of C002-IF-008 §1.2, and no read-only verb has one (C004-CON-05).
- **DOD-G-05** — applies in full to C004-NFR-104 (C004-DOD-010), C004-NFR-201 (C004-DOD-011), C004-NFR-302
  (C004-DOD-012) and the inherited limits of `30-nfr/nfr.md`: skill and agent size (C004-DOD-015), lint and hook times
  (C004-DOD-016), no network (C004-DOD-011), the usage cell of C001-NFR-701 (C004-DOD-005), the eval cap of C002-NFR-105
  (C004-DOD-010). For C004-NFR-101 to C004-NFR-103 and C004-NFR-301 it applies to the method only (C004-DOD-008,
  C004-DOD-009); their recorded result belongs to the next full and lite change (DEC-004), which needs P-01's waiver of the
  result part of this item (Q-waiver-01).
- **DOD-G-06** — applies: `sdd archive 004` creates `_living/CAP-cost-and-token-efficiency.md`, replaces C001-REQ-109,
  C001-REQ-714, C001-REQ-715, C001-REQ-805, C001-REQ-812 and C001-REQ-813 by their MODIFIED requirements, adds the ADDED
  ones and merges `40-domain/glossary-delta.md` into `_constitution/glossary.md`.
- **DOD-G-07** — applies to the defects of CHG-004 at the close of the change.
