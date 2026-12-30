---
id: "C021-SPEC-CTX-03"
artifact: spec/context/scope
change: "CHG-021"
phase: 10-spec
status: draft
traces_to: [ideation §5, ideation §8, ideation §10, ideation §11]
---
# Scope, assumptions, constraints and dependencies

## 1. In scope

Source: [ideation §5](../../00-ideation/ideation.md), which names the code, tests and texts.

| Item | Capability |
|---|---|
| Figures of a later phase during a correction (D2) | C021-CAP-01 |
| Phase of a Stop (D3); revise and repeated stop of a stopped or `archived` change (D4) | C021-CAP-01 |
| Overlap line in the gate summary of the spec and of the plan | C021-CAP-01 |
| Overlap warning of `sdd archive`, its warning code, the text of the archive command | C021-CAP-02 |
| Check of every phase value; the folder of an input pack (D1) | C021-CAP-03 |
| `CHANGELOG.md`, the Copilot install notes, the version locations, the packages of 0.2.1 | C021-CAP-04 |
| Interface texts of this change, W1 to W3 included (C021-GOAL-06) | all; `50-interfaces/` |

**Living requirements that change:** C020-REQ-113 (by C021-REQ-103) and C004-REQ-122 (by C021-REQ-401), no other. This settles the
list that ideation §5 left to be confirmed: C020-REQ-113 is missing there, while C001-REQ-815 and the requirements of CHG-004 behind
D1 to D3 stay as they are (`current-state.md`, Implications for the spec).

**Size against the estimate.** Ideation §5 gives about 2 stories, 6 to 8 requirements and 4 modules. That estimate dates from the
creation of the change, before question rounds 1 to 4 (`questions-log.md` of the ideation). The spec has 7 stories and 16 requirements:

| Part | Stories | Requirements | Reason |
|---|---|---|---|
| Fixes of D1 to D4 | 3 | 7 | one story per deviation, D3 and D4 joined (C021-CON-03); C021-REQ-103 is there only because C021-REQ-104 would make its living entry false |
| Overlap warning at archive | 1 | 2 | C021-REQ-202 is needed because the archive command shows the planned operations only |
| Overlap line at the gates | 1 | 1 | Q-overlap-01 |
| Release texts, version and packages | 2 | 6 | Q-scope-01, Q-scope-02, Q-release-01, Q-copilot-02; C021-REQ-401 is there because the new version makes its living entry false |

The code to change is five components, C021-COMP-001 to C021-COMP-005; C021-COMP-006 and C021-COMP-007 hold texts and the version.

## 2. Out of scope

- C021-NG-01 to C021-NG-06 (`problem-and-goals.md` §4).
- Publishing the OpenCode package, which is built only (ideation §5).

## 3. Assumptions
| ID | Assumption | If wrong |
|---|---|---|
| C021-AS-01 | D1 to D3 behave as read from the code; nothing was executed (ideation §10, item 1) | the first test of that fix does not fail before the fix; the requirement is reported as a spec defect |
| C021-AS-02 | The VS Code list shows the commands as the manual check of 0.2.0 saw them (ideation §10, item 2; survey E-37) | the sentence added to the Copilot install notes names a form that the list does not show |
| C021-AS-03 | The Deltas of every active change can be read without the lint engine (ideation §10, item 3; survey E-32) | the overlap check would need the lint engine, which C021-NG-03 excludes, so the scope goes back to P-01 |

## 4. Constraints
| ID | Constraint | Source |
|---|---|---|
| C021-CON-01 | The archived files of CHG-004 are not edited; the corrected contract texts are interface files of this change | ideation §8, Contracts |
| C021-CON-02 | 0.2.1 works in existing 0.2.0 workspaces; the usage record and its schema do not change | C021-OA-001 and C021-OA-002, section Problem; ideation §8, D2 |
| C021-CON-03 | The fixes of D3 and D4 ship together, and the shipped Stop procedure of two commands goes on working | C021-DEC-002; ideation §9; survey E-22, E-27 |
| C021-CON-04 | A new warning code is the first one that no catalogue holds, those of CHG-010 included | C021-DEC-001 |
| C021-CON-05 | The overlap line at the gates is an added requirement; C001-REQ-801 is not modified, since C010-REQ-208 already modifies it | C021-DEC-001 |
| C021-CON-06 | Publishing is P-01's own step, with a go-ahead each time | C021-DEC-003 |

## 5. External dependencies

None: the ideation names no new dependency.

## 6. Open points of the ideation

| Point | Where it is settled |
|---|---|
| Lint of a spec correction while the plan is a draft (§11) | a later change (C021-NG-03) |
| Stopped-change check in the other writing commands (§11) | a later change (C021-NG-05) |
| Second check on the final path of an input pack (§11) | `60-architecture/` |
| What a Stop prints when the command names another phase (§11) | the requirements of C021-CAP-01 and `50-interfaces/` |
| Time limit for reading older transcripts at `gate show` (§9) | `30-nfr/` |
| Checks and paid runs per package; the four results waived for CHG-004 (§11) | `20-plan` |
