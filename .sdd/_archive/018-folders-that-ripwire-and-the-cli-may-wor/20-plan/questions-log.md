---
id: "C018-PLAN-QLOG"
artifact: plan/questions-log
change: "CHG-018"
phase: 20-plan
status: draft
---
# CHG-018 — Questions log (20-plan)

## Round 1 — 2026-12-12

### Q-linkgap-01 — Revise the approved spec for the link gap of refusal row 9?
- **Blocking:** yes · **Material:** yes (scope of C018-REQ-103, G-2)
- **Why it matters:** On Linux and macOS ripwire follows a symbolic link before `..`, so `ripwire link/../x` through a link that P-01 placed in the repository can open a folder outside the repository, against G-2; row 9 checks the path as written and after links only. Agent folders stay refused in every reading (row 8); Windows is not affected. Source: architect, step 2 hand-back (item 7), C018-ADR-001/002 work.
- **Options:**
  1. Revise spec now (Recommended) — Add the physical-path check to row 9 and re-present G2 (about 30-45 min); it refuses when in doubt (C018-CON-05) and the plan continues on a correct spec.
  2. Known limit for now — Keep the approved spec, record a defect, and fix it in a later change; ripwire could read outside the repository through a user's own link on Linux/macOS until then.
- **Sources:** architect hand-back of 20-plan step 2; C018-REQ-103; C018-IF-001 refusal row 9; C018-CON-05
- **Answer:** Revise spec now (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-12

### Q-linkgap-02 — Should the bash guard also read a --cwd word, and find the workspace root of the node form, from the session folder after links?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 5
- **Why it matters:** On Linux and macOS the sdd CLI reads a leading `..` and finds its workspace from `process.cwd()`, the session folder after links (`src/cli.ts:6`, `src/cli/run.ts:151`); the bash guard starts from the hook cwd as the host gives it. If a host gives a session folder that holds a link, `sdd <writing subcommand> --cwd ../x` can pass the repository rule of C018-REQ-101 while the CLI works outside the repository, and C018-REQ-102 can test another workspace root. No evidence records whether any host does this.
- **Options:**
  1. Check both folders (Recommended) — On Linux/macOS the guard checks from the folder as given and after links; it only refuses more and closes the gap now, at the cost of more edits in this revision (C018-REQ-101/102, their tests, the Places table).
  2. Record host fact first — Add a check of each host's session folder to the facts recorded before coding (C018-NFR-002), and revise again only if a host gives a linked folder; nothing changes now but a second revision may follow.
  3. Known limit — Leave C018-REQ-101/102 as they are and state the limit in SAFETY.md; no cost, but a session started through a linked folder is judged differently from what the CLI uses.
- **Rejected:** Rule in the sdd CLI (resolve --cwd against the hook folder) — against non-goal 3 and C018-CON-03; Refuse every --cwd that starts with '..' — loses kept uses of reading subcommands outside the repository (non-goal 4) and misses the workspace lookup of the node form.
- **Sources:** spec-writer hand-back of the D-001 revision; D-001, Q-linkgap-01, C018-REQ-101, C018-REQ-102, C018-CON-03, C018-CON-05, `src/cli.ts:6`, `src/cli/run.ts:151`, `src/workspace/find.ts:6`
- **Answer:** Check both folders (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-12

### Q-linkgap-03 — Should the two starts of Q-linkgap-02 also apply to the data folder of sdd serena-config and to the script word of node <path>/sdd.mjs?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** On Linux and macOS the sdd CLI resolves the serena-config data folder from the session folder after links (`src/cli/commands.ts:543`, `src/cli.ts:6`), and Node loads the script from that folder too, while the guard judges both from the folder as given; `sdd serena-config ../x` in a session folder reached through a link can pass as outside the repository and write Serena's config inside it.
- **Options:**
  1. Extend both (Recommended) — Same mechanism you already accepted for --cwd; it only refuses more, at the cost of a few more edits and Linux test rows in this revision.
  2. Known limit — No more edits now; SAFETY.md states that on Linux/macOS a session started through a linked folder can put Serena's config inside the repository.
- **Rejected:** Extend serena-config only — leaves the script word with the same kind of gap at almost the same cost; Record a defect and fix in a later change — costs another spec revision later for a change that fits this one.
- **Sources:** architect hand-back of the D-001 revision; Q-linkgap-02, C018-REQ-105, C013-REQ-109, C018-IF-001, `src/cli/commands.ts:543`, `src/cli.ts:6`, `src/hooks/guard-bash.ts:264`
- **Answer:** Extend both (Recommended)
- **Extracted instructions:** none
