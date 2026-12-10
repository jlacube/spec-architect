---
id: "C013-SPEC-QLOG"
artifact: spec/questions-log
change: "CHG-013"
phase: 10-spec
status: draft
---
# CHG-013 — Questions log (10-spec)

## Round 1 — 2026-12-10

### Q-quotedforms-01 — CHG-013: how should its spec settle the two defects found by the shell tests? PowerShell drops the word '--%' even in quotes and re-splits what follows, which can hide --cwd from the guard (D-002). PowerShell 7 turns a quoted '~/x' into the home folder when sdd starts from its .ps1 file (D-001).
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** C013-REQ-105, row 8, advises single quotes for both forms, and the record of C013-NFR-002 shows that quotes do not keep them.
- **Options:**
  1. Refuse both forms (Recommended) — '--%' is refused in quotes too, and a quoted '~' or '~/…' in commands that start with sdd, with advice to use node <path>/sdd.mjs; closes both gaps for one short spec revision and new G2 and G3 approvals.
  2. Refuse '--%' only — Closes the gap that can hide an option and corrects the advice for '~', but a quoted '~/x' can still arrive as the home folder and stays a known limit.
  3. Decide later — Nothing is revised now; the PowerShell task C013-T-004 has to wait, and T-002 and T-003 can go on.
- **Rejected:** change the advice only — the quoted '--%' would go on to hide --cwd from the guard.
- **Sources:** defects D-001 and D-002; `docs/spikes/S-09-shell-words.md`, section 4, list D
- **Answer:** Refuse both forms (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-10

### Q-nodeoption-01 — The guard has a third gap, found by reading and not run: in "node --import=./.sdd/tools/sdd.mjs" it takes the node option for the path of the sdd script and allows the command. Node would then run a file from .sdd/, where every agent may write. It exists today in all shells and on the sdd MCP server. Where should the fix go?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** The gap is outside the goals of the ideation, and it lets an agent run a program of its own.
- **Options:**
  1. Into CHG-013 (Recommended) — One more short requirement and scenario in the same file and release: a script word that starts with "-" is refused for every caller; it costs a few hours at most and the gap closes with the others in 0.2.0.
  2. A change of its own — CHG-013 keeps its approved scope, but a new lite change needs its own three gates, and the no-push rule has to wait for it as well.
- **Rejected:** into CHG-010 — it ships after 0.2.0; leave it as a known limit — it runs any program.
- **Sources:** critic, re-review of revision 1; `src/hooks/guard-bash.ts:145-157`
- **Answer:** Into CHG-013 (Recommended)
- **Extracted instructions:** none

### Q-midslash-01 — D-004: Git Bash also changes a "/" in the middle of a word, as in "@/x" or "(/x)". How should CHG-013 treat it?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4
- **Why it matters:** Where the guard judges a path, the program could use another folder than the one judged.
- **Options:**
  1. Refuse only in paths (Recommended) — Refused where the guard judges a path (script, --cwd, Serena data folder), since the program could use another folder there; allowed elsewhere, where only a search or text can be spoiled.
  2. Refuse everywhere — No changed word gets through at all, but harmless searches with such a word are refused on Windows too, against your earlier decision on a leading "/".
  3. Allow everywhere — No rule is added, but a --cwd that looks inside the repository could lead to a folder beside it.
- **Rejected:** rebuild the change that Git Bash makes inside the guard — its rules are not documented well enough to copy.
- **Sources:** defect D-004; `docs/spikes/S-09-shell-words.md`, B-393 to B-424
- **Answer:** Refuse only in paths (Recommended)
- **Extracted instructions:** none
