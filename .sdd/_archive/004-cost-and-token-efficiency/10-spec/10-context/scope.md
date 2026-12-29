---
id: "C004-SPEC-CTX-03"
artifact: spec/context/scope
change: "CHG-004"
phase: 10-spec
status: draft
traces_to: [ideation §5, ideation §10, ideation §11]
---
# Scope, assumptions, constraints and dependencies

## 1. In scope

Source: [ideation §5](../../00-ideation/ideation.md); both profiles; the files named there.

| Item | Capability |
|---|---|
| Usage reading setting in the constitution template; usage verb (base: `scripts/measure/session-usage.mjs`, E-109 to E-112) with the assignment rule; usage record; estimate verb; the conductor's range and notice; the target and quality lines at G3 | C004-CAP-01 |
| README: usage reading, the sourced statement, the measured pair (OQ-10) | C004-CAP-01 |
| The next release with the release notes of CHG-004, CHG-006 and CHG-007 (version and evidence: OQ-5) | C004-CAP-01 |
| Round budget, scoped re-review, findings and questions once per round, one author for later fix rounds and alignments: the phase skills, `gate-protocol`, `critique-rubrics`, `interview-protocol`, the conductor and critic agents | C004-CAP-02 |
| Check command; the conductor runs it; no phase dispatches the auditor, which stays in the package | C004-CAP-02 |
| Correction path and one gate for all affected phases: `commands/revise.md`, `gate-protocol`, the revision kind, the impact list, the Usage cell, the gate summary lines | C004-CAP-03 |
| Batched `sdd id next`, changed-IDs verb, review baseline, input pack | C004-CAP-04 |
| Briefs with the input pack; author agents allocate IDs in one call and lint once at the end: `sdd-conventions`, the author agents and each further skill that states the one-ID-per-call or the lint rule (critic CR-5) | C004-CAP-05 |
| Docs that cite C001-NFR-106 as in force: `docs/dogfood.md` (E-84), `docs/nfr-results.md` (E-85) | C004-NFR-101; plan task |
| Tests and evals that pin the edited texts (E-121 to E-127), the cap exception of the critic evals (E-119), the planted-defect eval pair (E-116, E-117), the replay of the reports of CHG-005 to CHG-007, the rebuilt bundle, the regenerated host packages | all; plan tasks |
| One-time extraction of the baseline entries of CHG-005 to CHG-007 by the assignment rule of the usage verb, early in the implementation, committed with the usage record; afterwards each gate appends its own entries, so no old transcript is needed again (Q-stats-01; C004-AS-05). The G0 amendment that sets usage reading on in this repository's constitution, a gate of its own, comes when this task runs, before the release; the task then runs the usage verb for 005, 006 and 007 (Q-stats-02, which amends Q-optin-01). Until the release, only the CLI built in the implementation reads transcripts; the installed 0.1.1 CLI ignores the row | C004-REQ-111; plan task |
| Backup of this repository's own development transcripts: a script under `scripts/`, not shipped in the plugin, that packs them into a dated, compressed archive in a folder P-01 names outside the repository, run once early (Q-retention-01 as P-01 corrected it, Q-backup-01, Q-devbackup-01) | plan task only; no requirement |

## 2. Out of scope

- C004-NG-01 … C004-NG-07 (`problem-and-goals.md` §4).
- The cause of the 13 s per `sdd` call: not measurable under the bash guard (E-104 to E-108); the number of calls is the lever (DEC-002; C004-AS-03).
- Reading usage on OpenCode and Copilot VS Code: their actual stays `unavailable` (DEC-003).
- Keeping or copying session transcripts in the plugin: the usage record keeps extracted figures only (P-01's correction of round 5, `questions-log.md`; C004-CON-08).
- Renaming the change (OQ-9: the title stays).
- Ideation §5, Later: structural cuts of the first drafts, the deferred measurements, effort by kind of dispatch.
- The CHANGELOG entry of 0.1.0 and the archive of CHG-001, which cite C001-NFR-106 as history (E-86, E-87).

## 3. Assumptions
| ID | Assumption | If wrong |
|---|---|---|
| C004-AS-01 | One full change (CHG-007) and two lite changes (CHG-005, CHG-006) represent coming changes (ideation §10, row 1) | the targets of C004-NFR-101 to C004-NFR-103 miss; they are reviewed after the next full and lite change |
| C004-AS-02 | The total is a usable unit although it leaves out cache reads (ideation §10, row 2) | the target could improve while price does not; the cache reads and output shown beside it show it |
| C004-AS-03 | The 13 s of an `sdd` call are spent around the CLI, not in it (ideation §10, row 3; E-105, E-107) | fewer calls save less working time than estimated |
| C004-AS-04 | Claude Code keeps writing session transcripts as local JSONL files with the usage fields that E-109 and E-110 name; Claude Code does not document this format | the usage verb reads less or nothing; C004-REQ-106 shows what it could not read |
| C004-AS-05 | The session transcripts of CHG-005 to CHG-007 still exist when their one-time extraction runs, early in the implementation and right after the G0 amendment that sets usage reading on (§1; Q-stats-02): P-01 raises `cleanupPeriodDays` in the Claude Code user settings (Q-retention-01), which otherwise deletes transcripts after 30 days (R-001) | that change gets no baseline entries, with a warning (C004-REQ-111), and counts in no range and in no profile baseline; the target and quality lines name only the baseline changes with entries, and show nothing for a profile with none |

## 4. Constraints
| ID | Constraint | Source |
|---|---|---|
| C004-CON-01 | Every gate stays P-01's; lint and trace stay complete; the CLI never requires a critic pass and the conductor never skips a gate | constitution, principle 1; DEC-001 consequences; E-97 |
| C004-CON-02 | The sdd CLI opens no network connection and starts no daemon; the usage verb reads local files only | constitution, Forbidden technologies; C001-NFR-202; E-113 |
| C004-CON-03 | Each phase skill keeps exactly the headings Step 1 … Step 8, and the conductor's preloaded skill list stays as it is; the new rules fit into existing steps, commands or agents | DEC-004 item 3 (incremental now); tests E-121, E-122 |
| C004-CON-04 | Edited skills and agents stay within the size budget of C001-NFR-105; text moved between a command and an agent passes `PLG-DUP-001` | E-126, E-127 |
| C004-CON-05 | A new writing `sdd` subcommand gets its row in `WRITING_COMMANDS` and in the table of C002-IF-008 §1.2; a read-only one needs none | E-100, E-114 |
| C004-CON-06 | The auditor agent stays in the package and in the three host packages; only the phases stop dispatching it | DEC-002 consequences; Q-auditor-01; E-125 |

## 5. External dependencies
| Dependency | Version policy | Required? | Used by | License |
|---|---|---|---|---|
| Claude Code session transcripts (local JSONL files) | none: read as found, format undocumented (C004-AS-04) | No: only with usage reading on | usage verb (C004-CAP-01) | not applicable (local data of P-01) |
| git | as today (C001-REQ-816 already runs it) | No: only for a commit baseline and for baseline entries | changed-IDs verb, usage verb (C004-REQ-402, C004-REQ-111) | external tool, not bundled |

## 6. Open questions of the ideation

| Question | Where it is settled |
|---|---|
| OQ-3 auditor | Q-auditor-01; C004-REQ-211 to C004-REQ-213 |
| OQ-4 cost of an `sdd` call | not measured (E-104 to E-108); C004-AS-03; C004-NFR-103 counts calls |
| OQ-5 release evidence, spend, version | 20-plan |
| OQ-6 record and replacement of C001-NFR-106 | Q-record-01 (usage record, also for the checks of G-3 and G-7); Q-stats-01 (baseline extracted once); C004-NFR-101 |
| OQ-7 cap, small round, correction criteria | Q-cap-01, Q-small-01; C004-REQ-201 to C004-REQ-204, C004-REQ-209; correction criteria in the glossary delta, C004-REQ-301, C004-REQ-302 |
| OQ-8 assignment rule | C004-REQ-107 to C004-REQ-111 |
| OQ-9 title | kept (no answer at G1) |
| OQ-10 measured pair | 20-plan; measured with the version that the next release ships (C004-REQ-120) |
| OQ-11 pass line | Q-quality-01; C004-NFR-301 (counting rule: Q-quality-02), C004-NFR-302 |
| OQ-12 setting text, this repository's setting, living requirements | C004-REQ-101; Q-optin-01 as amended by Q-stats-02 (C004-NFR-101; §1); `current-state.md` |
