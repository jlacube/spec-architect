---
id: "CHG-013"
title: "Git option hole in the command filter"
kind: "brownfield"
profile: "lite"
status: archived
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:4968328e9c2fe164db8633bb637642907b0d5adcf29a86d118e3000c1052cb57", approved_at: 2026-12-10, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:f57a84afa3a0669edc5541f522cb642c93b7ab65503cb1f2cf7665feba2adcd8", approved_at: 2026-12-11, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:60242c9cea03f62f4ab1b070c72ada025bacbf3fd299e8ac8b040581f16abd55", approved_at: 2026-12-11, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C013-REQ-105, summary: "Row 8 advises single quotes for a ~ at the start of a word in PowerShell (form of row 3 of C013-REQ-103), but PowerShell 7 hands the quoted words '~', '~/x' and '~\\x' on as the home folder when sdd starts from its .ps1 file (S-09, P-292 to P-294; in double quotes P-318); they arrive unchanged in Windows PowerShell 5.1, from a .cmd file and with node <path>/sdd.mjs", reporter: "Jerome LACUBE", date: 2026-12-10, status: closed, resolution: "Q-quotedforms-01: row 16 of C013-REQ-103 refuses the word in every kind of quotes for the first word sdd; row 6 of C013-REQ-105 advises node <path>/sdd.mjs", closed_at: 2026-12-10 }
  - { id: D-002, ref: C013-REQ-105, summary: "Row 8 advises single quotes for --% in PowerShell (form of row 4 of C013-REQ-103), but the quoted word '--%' is dropped and the words behind it are split and their %NAME% replaced, in both PowerShell versions, with node <path> and from a .cmd file (S-09, P-299, P-302; in double quotes P-321); so a quoted word behind it can hide --cwd or install; no quotes keep the word", reporter: "Jerome LACUBE", date: 2026-12-10, status: closed, resolution: "Q-quotedforms-01: row 17 of C013-REQ-103 refuses the word --% in every kind of quotes; row 4 of C013-REQ-105 says that PowerShell has no spelling for it", closed_at: 2026-12-10 }
  - { id: D-003, ref: C013-REQ-105, summary: "Row 7 advises double quotes for a PowerShell word that begins with ~ and holds a mark of row 7a of C013-REQ-103, but PowerShell 7 hands \"~/it’s\" on with the home folder when sdd starts from its .ps1 file (S-09, P-455); same cause as D-001, and node <path>/sdd.mjs keeps it", reporter: "Jerome LACUBE", date: 2026-12-10, status: closed, resolution: "Q-quotedforms-01: same cause as D-001; row 16 of C013-REQ-103 covers the word, and row 6 of C013-REQ-105 comes before row 7", closed_at: 2026-12-10 }
  - { id: D-004, ref: C013-REQ-106, summary: "Git Bash also changes a / that stands inside a word, neither at its start nor behind its =, as in $/x, ,/x, @/x, -n/x and '(/x)' (S-09, B-394, B-407, B-412, B-415, B-423); C013-REQ-106 allows these spellings and its row 7 names a leading / only; does Q-pathform-01 settle them too?", reporter: "Jerome LACUBE", date: 2026-12-10, status: closed, resolution: "Q-midslash-01: C013-REQ-104 lets only plain paths pass where the guard judges a path; elsewhere row 7 of C013-REQ-106 allows these words", closed_at: 2026-12-10 }
  - { id: D-005, ref: C013-REQ-107, summary: "The sentence for the conventions skill says to put a word with $ in single quotes, but the line above it in the same section gives the CLI as node \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" in double quotes; an agent that follows the sentence types that word in single quotes, and the guard refuses it as not on the allowlist, without a hint; the sentence needs an exception for the path of the CLI (review in C013-T-006)", reporter: "Jerome LACUBE", date: 2026-12-11, status: closed, resolution: "C013-REQ-107: the sentence of the conventions excepts the path of the CLI itself, which is typed as the section gives it; C013-T-005 writes it", closed_at: 2026-12-11 }
waivers: []
---
# CHG-013 — Git option hole in the command filter

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-12-10 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Revise** | "D-001, D-002: Refuse both forms (Recommended)" | none | unavailable |
| 2026-12-10 | G3 (plan) | **Revise** | "D-001, D-002: Refuse both forms (Recommended)" | none | unavailable |
| 2026-12-10 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-10 | G3 (plan) | **Approved** | "Approve" | none | unavailable |
| 2026-12-11 | G2 (spec) | **Revise** | "D-005; A: in CHG-013 (Recommended)" | none | unavailable |
| 2026-12-11 | G3 (plan) | **Revise** | "D-005; A: in CHG-013 (Recommended)" | none | unavailable |
| 2026-12-11 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-11 | G3 (plan) | **Approved** | "Approve" | none | unavailable |

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-10. P-01 chose "Small change, in 0.2.0 (Recommended)" (Q-guardhole-01, `.sdd/010-reliable-records-and-role-tools/10-spec/questions-log.md`, round 2) and "lite, brownfield (Recommended)" for profile and kind.

- **Fault:** `gitRead` in `src/hooks/guard-bash.ts` refuses the git options that write a file or start a program (`GIT_OUTPUT_OPTIONS`) only when a word starts with them. A refused short option joined to other short options passes (`-nO<program>` of `git grep`), and so does a shortened long option (`--outp=<file>`). Read in the code, not run; whether git accepts each shortened form is to be checked.
- **Scope:** the refusal of these options in every spelling that git accepts, with guard corpus cases. The other rows of C010-REQ-501 stay in CHG-010, which then finds this part done.
- **Order:** beside CHG-004, whose tasks do not change `guard-bash.ts`; both add rows to `tests/guards/bash-corpus.json`, so the tasks must not run at the same time on that file.
- **CHG-008:** its comparison commit takes the guard and the corpus as they are then; it should be cut after this fix.
- **Publication:** the repository is public. The fix should be on `main` before or together with the push that publishes this description.
