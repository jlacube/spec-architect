---
id: "CHG-017"
title: "User-driven ideation and spec"
kind: "brownfield"
profile: "full"
status: active
phase: 00-ideation
phases:
  00-ideation: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }
  10-spec: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }
  20-plan: { status: not-started, approved_hash: null, approved_at: null, approved_by: null }
implementation: { status: not-started }
stopped: null
owners: []
defects: []
waivers: []
---
# CHG-017 — User-driven ideation and spec

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-10 from P-01's request: "in ideation and spec phases, some users might want to drive the content more than letting the agents write everything. Let's see how we can assist with that". P-01 chose "New change, full (Recommended)", described to him as full and brownfield. Starting points, in his words: "Review by section, Start from my document, "I write, you assist", Protected text, Let's also consider TUI/UI options".

- **Today:** two ways of working, the interview and unattended drafting (interview-protocol §8). In both, the agents write every artifact. No rule found that keeps text a user wrote, takes a user's document as the start, or stops after each section.
- **Candidate directions** (the first four were described to P-01 as below; all five are his starting points):
  1. Review by section: the agents write one section or capability, the user corrects it, then the next starts.
  2. Start from my document: the agents sort notes, a PRD or a draft into the structure, keep the wording and list gaps and contradictions.
  3. I write, you assist: the user writes; the agents ask the next question and do IDs, sentence form, links, scenarios and checks.
  4. Protected text: text of the user is marked; the agents suggest changes and never rewrite it silently. The other three need it.
  5. TUI or UI options. Candidates to look at, none assessed: the user's own editor with the files as they are; the question dialog and previews of the host; a local page or terminal screen of our own; a page that the host can show.
- **To settle:**
  - Whether the level of control is chosen per change, per phase or per section, and where the choice is kept.
  - How user text is recognised: a mark in the file, the git author, or a comparison with the last version that an agent wrote.
  - What happens when user text fails a check (sentence form, weak words, missing number): suggest, correct or let pass.
  - How an edit by the user in an approved phase is treated: today the phase becomes stale.
  - Which options work on each host (Claude Code in terminal, desktop and VS Code; Copilot; OpenCode).
- **Limits to check:** IDEA-NG-06 of CHG-001 ("A GUI": the host is the UI) must be reversed on purpose before a screen of our own; the constitution forbids daemons and npm dependencies that are not bundled; only P-01 approves gates.
- **Neighbours:** CHG-010 changes the same texts (interview, role tools, free text in files) and comes first. CHG-015 owns the session state, so the place where the user stands in a section belongs there. CHG-009 and the other hosts limit what a screen can do.
- **Order:** after 0.2.0 and CHG-010 (proposed to P-01 in the round above).
