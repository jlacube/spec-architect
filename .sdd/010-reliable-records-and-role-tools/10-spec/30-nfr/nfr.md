---
id: "C010-SPEC-NFR"
artifact: spec/nfr
change: "CHG-010"
phase: 10-spec
status: draft
id_block: { NFR: "101-899 by category, as in CHG-001: 1xx performance and cost, 2xx security, 3xx reliability" }
---
# C010 — Non-functional requirements

The constitution's NFR defaults and the NFRs of the earlier changes apply unchanged. Those that bind CHG-010 without a
threshold of their own here:

| What CHG-010 adds | Bound by |
|---|---|
| guard rows and the file rule of the path guard | hook decision time (constitution; C001-NFR-103); path guard, 0 false allows (constitution; C001-NFR-201) |
| approval checks before the gate is shown | full lint time (constitution; C001-NFR-101) |
| texts in skills and agents | skill size (constitution; C001-NFR-105; C010-CON-06) |
| clock, commit and record verbs | no network (constitution; C001-NFR-202, C002-NFR-205) |
| state log, overview page, records of tasks and defects | crash-safe state files (C001-NFR-301), UTF-8 with line feeds (C001-NFR-404); two calls at the same time: C010-REQ-112 |
| text of pull requests read by the conductor | 0 instructions acted upon (C001-NFR-205); its corpus gains cases whose instruction stands in `gh` output |
| duties that only an agent can keep (C010-REQ-102, C010-REQ-108, C010-REQ-207, C010-REQ-211, C010-REQ-214, C010-REQ-217, C010-REQ-409, C010-REQ-503, C010-REQ-602) | the eval floor of DOD-G-01 |

No threshold for performance or cost differs, so the block 1xx is empty. All NFRs below are `Delta: ADDED`. Terms:
`../40-domain/glossary-delta.md`.

## 1. Security

### C010-NFR-201 — No wrong allow of the bash guard
- **Category:** Security / integrity
- **Statement:** WHEN the bash guard decides a command that the shell corpus marks as refused for the caller in question, THE bash guard SHALL deny it.
- **Metric:** (a) refused cases that are allowed, counted for each caller: the hook of Claude Code in Bash and in PowerShell form, the Copilot guard hook, the sdd MCP server; (b) rules for `gh` in the generated OpenCode package; (c) starts of `gh` by a process of the sdd CLI or of the sdd MCP server
- **Threshold:** (a) 0, (b) 0, (c) 0; over a corpus that holds, for each row of the tables of C010-REQ-501, C010-REQ-502 and C010-REQ-506, at least one allowed case where the row admits something, one refused case for each word, spelling and caller that the row or its requirement names as refused, and every case from before CHG-010, those of CHG-013 included, that the new rows do not change. For rows 1 and 2 of C010-REQ-506 one refused case per row is enough, because C013-NFR-001 counts the forms themselves
- **Method:** corpus test under `tests/guards/` and the corpus replay suite (C002-REQ-606); a search of the generated package; a stub `gh` on PATH that records each start, in the tests of the sdd CLI and of the sdd MCP server
- **Environment:** REF-WIN, test suite, Git Bash and PowerShell 7
- **Rationale:** the constitution sets this limit for the path guard only, and C002-NFR-202 for the generated targets; the new rows bring the first commands that reach a network. Ideation §9 (a wrong entry in the guard); C010-CON-03; C010-CON-07; finding F-9
- **DoD:** the item of `../70-dod.md` that names this NFR

### C010-NFR-202 — Nothing but records in a record commit
- **Category:** Security / integrity
- **Statement:** WHILE a second session has staged and unstaged work in the same working tree, WHEN the commit verb or `sdd gate approve --commit` runs, THE sdd CLI SHALL keep that work out of the commit.
- **Metric:** (a) paths and changed lines in the commit that C010-REQ-407 or C010-REQ-410 does not take; (b) paths outside the commit whose staged or unstaged content the command changed; (c) pushes and amended commits
- **Threshold:** (a) 0, (b) 0, (c) 0 over all cases of the method; a refused call counts as met
- **Method:** integration tests in temporary git repositories, each case run with both commands: staged code, unstaged code, a staged part of a named file, edited prose in `change.md`, a task file with a changed step beside its status, a changed Gate log row, a draft beside the phase folders, a link below `.sdd/` that leads outside, a file that changes between check and commit, a commit of the second session between check and commit, a commit hook that stages another file, an index lock held by another process, an index that cannot be replaced after the branch has moved
- **Environment:** REF-WIN, test suite, the installed git
- **Rationale:** ideation §9 ("The commit verb commits work of the implementer session", impact high); C010-CON-04; C010-GOAL-05, whose check runs with a second session at work
- **DoD:** the item of `../70-dod.md` that names this NFR

## 2. Reliability

### C010-NFR-301 — Free text unchanged on every shell
- **Category:** Reliability / functional correctness
- **Statement:** WHEN a command takes free text in the file form, THE sdd CLI SHALL record it unchanged under each shell of the environment.
- **Metric:** (a) characters by which the text read back from the record differs from the text of the file, after the points that C010-REQ-401 names; (b) texts in the argument form that the bash guard allows and the shell alters
- **Threshold:** (a) 0 for every option and positional that takes free text; (b) 0 over allowed texts, for each row of the table of C010-REQ-506 at least one that stands just outside it
- **Method:** test run that starts the sdd CLI from each shell with one set of texts: `$0`, `$HOME`, `$5`, backticks, single, double and typographic quotes, backslashes, `!`, `#`, `|`, `*`, a leading `/`, several lines, letters outside ASCII and characters outside the Basic Multilingual Plane; files in UTF-8 with and without a byte order mark and in UTF-16 with one, with both forms of line ends, written by the Write tool and by each shell
- **Environment:** REF-WIN: Git Bash, Windows PowerShell 5.1 and PowerShell 7
- **Rationale:** the check of ideation goal 6; C010-AS-04; `B-09`. C010-R-001 (Q4) found no source for letters outside ASCII in Git Bash arguments, so part (b) tests them. C013-NFR-002 records what each shell makes of the forms; part (b) repeats none of it and checks from end to end what the bash guard allows
- **DoD:** the item of `../70-dod.md` that names this NFR
