---
id: "C021-CAP-04"
artifact: spec/requirements
change: "CHG-021"
phase: 10-spec
status: draft
capability: "packaging-safety"
---
# C021-CAP-04 — Requirements

"Survey" is `00-ideation/evidence/baseline-survey.md` (E-01 to E-40); entries from E-41 on are in `evidence/spec-evidence.md`.

### C021-REQ-401 — Release notes of three changes in the 0.2.0 entry
- **Delta:** MODIFIED C004-REQ-122
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL hold the release notes of CHG-004, CHG-006 and CHG-007 in the 0.2.0 entry of `CHANGELOG.md`.
- **Rationale:** ideation §5, §9. **Changed:** the release is named. The replaced statement says "the next release notes", which was 0.2.0 and would now be 0.2.1, and its test reads the entry of the version in `plugin.json` (survey E-39), so both become false with the new version. **From C004-REQ-122, unchanged:** the three changes and the origin of their texts, in CHG-004: Q-release-01, C004-DEC-004 item 4, and ideation §11 (OQ-1, OQ-2 for the texts of CHG-006 and CHG-007; OQ-5 for version and evidence).
- **Stories:** C021-US-402
- **Priority:** Must
- **Acceptance:** C021-AC-401.1
- **Evidence:** E-41 — `.sdd/_living/CAP-cost-and-token-efficiency.md:906-930` › `C004-REQ-122` ("THE next release notes"; layer: grep); survey E-39 — `tests/integration/chg004/C004-TS-148.test.ts:21-27` (reads the entry of the current version; layer: grep)
### C021-REQ-402 — Changelog headings without the words `not yet tagged`
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL NOT use the words `not yet tagged` in a heading of `CHANGELOG.md`.
- **Rationale:** C021-DEC-003; Q-scope-02 ("Correct all three"). The headings of 0.1.0, 0.1.1 and 0.2.0 hold these words today, although all three tags exist (survey E-35); no living text sets these headings (E-61). The rule includes a version that is not published yet: its entry, that of 0.2.1 too, is written before its tag, and the words would be false as soon as the tag exists. A comparison of headings with git tags stays out (C021-DEC-003, rejected).
- **Stories:** C021-US-401
- **Priority:** Must
- **Acceptance:** C021-AC-402.1

### C021-REQ-403 — What 0.2.0 changes in an existing workspace
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL state in the 0.2.0 entry of `CHANGELOG.md` that usage reading stays off in an existing workspace until it opts in, and that the new checks of 0.2.0 apply there at once.
- **Rationale:** C021-DEC-003. The entry says today that such a workspace keeps the behaviour of 0.1.1 at every gate until it opts in, which the published release notes of 0.2.0 contradict (survey E-36).
- **Stories:** C021-US-401
- **Priority:** Must
- **Acceptance:** C021-AC-403.1

### C021-REQ-404 — Displayed command names in the Copilot install notes
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE Copilot target package SHALL state in its install notes, beside the typed form `/architect:<name>`, that the command list of VS Code shows a command as `architect <name>.prompt`.
- **Rationale:** Q-copilot-02 ("Show both names"); C021-DEC-003. C002-REQ-304 and C002-TS-306 require the typed form and exclude no further sentence, so they stay as they are (E-60). The displayed form is the one that `VSC-12` recorded for 0.2.0 (survey E-37) and rests on C021-AS-02.
- **Stories:** C021-US-401
- **Priority:** Must
- **Acceptance:** C021-AC-404.1

### C021-REQ-405 — Changelog entry of 0.2.1
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE repository SHALL hold in `CHANGELOG.md` a 0.2.1 entry that describes the fixes of D1 to D4, the overlap warning at archive, the overlap line at the gates and the corrected release texts.
- **Rationale:** ideation §4.1 (G-7); C021-DEC-003 (content of 0.2.1). Once C021-REQ-401 names 0.2.0, no requirement asks for an entry of the new version. The entry describes the effects for a reader who does not know the names D1 to D4 (ideation §1).
- **Stories:** C021-US-402
- **Priority:** Must
- **Acceptance:** C021-AC-405.1

### C021-REQ-406 — Packages of 0.2.1
- **Delta:** ADDED
- **Pattern:** ubiquitous
- **Statement:** THE suite SHALL be published at version 0.2.1 in the packages in which 0.2.0 was published: `architect-0.2.1.zip`, `architect-0.2.1-plugin.zip`, `architect-copilot-0.2.1.zip` and `zip.sha256` on the GitHub release, and `architect-sdd` on npm.
- **Rationale:** Q-release-01 ("Same as 0.2.0"); C021-DEC-003; ideation §5. Each of these packages carries the CLI that has D1. C005-REQ-118 and C005-REQ-119 name 0.1.1 only and stay (spec evidence §1). P-01 publishes, with a go-ahead each time (C021-CON-06); the OpenCode package is built and not published (ideation §5). The release checks per package: `20-plan` (ideation §11).
- **Stories:** C021-US-402
- **Priority:** Must
- **Acceptance:** C021-AC-406.1
