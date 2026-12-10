---
id: "CHG-013"
artifact: ideation
change: "CHG-013"
phase: 00-ideation
status: draft
version: 0.3.0
created: "2026-12-10"
---
# Git option hole in the command filter — ideation

## 1. Document control
| Field | Value |
|---|---|
| Change | CHG-013 "Git option hole in the command filter" · lite · brownfield |
| Version | 0.3.0 |
| Date | 2026-12-10 |
| Status | draft |
| Authors | conductor (with sdd-researcher and sdd-cartographer) |
| Approver | P-01 (Jerome LACUBE) |

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1.0 | 2026-12-10 | conductor | Scaffold |
| 0.2.0 | 2026-12-10 | conductor | Rounds 1 and 2, research note and survey; all sections written |
| 0.3.0 | 2026-12-10 | conductor | Rounds 3 and 4; critic CR-1 to CR-8 addressed |

**Words used here.** "The filter" is the bash guard, `src/hooks/guard-bash.ts`. E-nn are the entries of `evidence/baseline-survey.md`.
"Gap 1" and "gap 2" are the two gaps of section 2.

## 2. Problem statement
Architect agents may run only a short list of read-only commands; the filter decides each command before it runs. It judges a command by its
words, and two kinds of spelling make it judge another command than the one that runs.

- **Gap 1, git options.** Options that write a file or start a program are refused only when a word starts with the listed option (E-10).
  `git grep` also accepts the option joined to other short options and shortened to a unique beginning (C013-R-001 §2 and §3). For `git log`,
  `show` and `diff` the sources disagree on shortened names (C013-R-001, Conflicting evidence).
- **Gap 2, words that the shell rewrites.** Bash replaces `$name`, `$'…'`, `{a,b}`, `*` and others before it starts the program
  (C013-R-001 §5). The filter refuses only `$(` and the backtick (E-01). A refused option, or the subcommand `install`, or the option
  `--cwd`, can therefore stand in a form that the filter does not recognise. The rules for `sdd`, ripwire, ast-grep and git are affected; version
  probes and pipe-only commands are not (E-03 to E-11). PowerShell rewrites words too, and there the `sdd` rules are affected (E-12).
  On Windows, Git Bash also turns a path such as `/c/repo/x` into `C:/repo/x`, in quotes or not. The filter reads it as another path, so it
  would accept a script below `.sdd/`, where agents may write, as the sdd CLI (critic report, CR-1).

Affected is every user of release 0.1.1: an agent that is misled by text it reads could write a file outside `.sdd/` or start a program.
Both gaps were found by reading; no such command was run, and no use of them is known. It matters now because the repository is public and
because CHG-008 will copy the filter as its reference (E-41).

## 3. Q&A decision record
Full entries with options, rejected candidates and verbatim answers: `questions-log.md`.

| ID | Question | Answer |
|---|---|---|
| Q-guardhole-01 | Where and when is the git hole fixed? (asked in CHG-010, `.sdd/010-reliable-records-and-role-tools/10-spec/questions-log.md`, round 2) | Small change, in 0.2.0 (Recommended) |
| new-change round | Profile and kind (`change.md`, Inherited scope) | lite, brownfield (Recommended) |
| Q-scope-01 | Does CHG-013 close both gaps? | Both gaps (Recommended) |
| Q-guardscope-01 | How strict is the filter about words that the shell would rewrite? | Refuse unless quoted (Recommended) |
| Q-overlap-01 | Which change owns that refusal, for Bash and PowerShell? | CHG-013 owns it (Recommended) |
| Q-gitcommand-01 | Is our own git command noted as later work? | Yes add option 2 to CHG-013 |
| Q-pathform-01 | How are paths treated that Git Bash changes? | Refuse where a path is judged (Recommended) |
| Q-signature-01 | Are the git options refused that start `gpg` to check a signature? | Keep them allowed |

## 4. Goals and non-goals
### 4.1 Goals
1. **G-1 (gap 1):** every option of the eight read verbs that the filter refuses today because it writes a file or starts a program is refused
   in each spelling that git accepts: joined, shortened, with `=` or with a separate value. Check: one corpus case per spelling and verb group.
2. **G-2 (gap 2, Bash):** a command from an Architect agent that holds a word which Bash would rewrite is refused, whatever program it names.
   Check: one corpus case per kind of rewriting, for each of `sdd`, ripwire, ast-grep and git. The path form of Git Bash is refused where the
   filter judges a path: the script of the sdd CLI, `--cwd` and the Serena folder (Q-pathform-01). Check: one case for each of the three, on Windows.
3. **G-3 (gap 2, PowerShell):** the same for the rewriting of PowerShell. Check: one corpus case per kind, for the `sdd` commands.
4. **G-4 (nothing useful lost):** every case that the corpus allows today stays allowed, and so do the quoted forms of everyday commands, such as
   `git grep x -- '*.ts'`, `git show HEAD@{1}` and `git log -SOAuth`. Check: the corpus, with these forms added as allowed cases.
5. **G-5 (clear refusal):** the refusal names the form found and the spelling that passes: single quotes, or `C:/…` for a path. Where this shell has
   no such spelling, it says so and names the Bash tool. Check: one message per group of forms.

### 4.2 Non-goals
1. Programs that the git configuration of the user starts without any option (an external diff, a text converter, a file
   monitor), and the index refresh of `git status`: a filter on words cannot see them (C013-R-001 §1). `SAFETY.md` names this limit.
   The options that start `gpg` to check a signature (`--show-signature`, `%G` in a format) stay allowed as an accepted exception, which
   `SAFETY.md` names too (Q-signature-01).
2. New allowed commands. `git grep -o` and the other new forms stay in C010-REQ-501.
3. The file form for free text and the message that names it stay in CHG-010 (Q-overlap-01).
4. The sdd MCP server refuses nothing new for gap 2: it starts the words it judged, without a shell (E-15). Gap 1 holds there too.
5. The native permission rules of OpenCode cannot follow these spellings; the recorded mode of that target uses the MCP server (E-33).
6. No release of its own and no patch of 0.1.1 (Q-guardhole-01).

## 5. Scope boundary
- **In scope:** `src/hooks/guard-bash.ts`; corpus cases and tests; the rebuilt bundle and the regenerated replay reports (E-32); an expectation
  rule of the replay for the MCP server, which allows what is refused only because a shell would rewrite it (`tests/replay/expect.ts`; without it
  the release check fails, CR-4); `SAFETY.md`; one sentence on quoting in the conventions that the agents read.
- **Out of scope:** section 4.2.
- **Later:** a short revision of CHG-010's spec before its plan, so that C010-REQ-506 and C010-IF-011 take this refusal as given
  (Q-overlap-01); C010-REQ-501 then names the requirement of this change. The row of C010-REQ-506 on a leading `/` in free text stays there.
- **Later, a change of its own after 0.2.0 (Q-gitcommand-01):** a git command of the sdd CLI for the read verbs. It starts git without a shell
  and with the programs of non-goal 1 switched off, and the filter then refuses plain `git`. To be checked first: which settings switch off
  each of these programs.
- **Size:** about 2 stories, 5 requirements and 1 source module, within the lite limits of 3, 10 and 2.
- **Hand-over to implementation:** at G3, through `20-plan/handoff.md`.

## 6. Research index
| Note | Question | Confidence |
|---|---|---|
| `research/R-001-option-spellings.md` (C013-R-001) | Which options write or start a program, in which spellings git, Bash and ast-grep accept them | medium: documentation and source, nothing run; low for a digit before a joined option |
| `evidence/baseline-survey.md` | Which filter rules are affected, what depends on them, what must stay allowed | high for the code read; medium for "accepted", since nothing was run |

## 7. Options and decisions index
Lite profile: verbatim answers and rejected candidates are in `questions-log.md`.

| OA / DEC | Decision | Outcome |
|---|---|---|
| Q-scope-01 | Gaps covered | Both |
| Q-guardscope-01 (4 candidates) | Treatment of rewritten words | Refuse every such word unless quoted. Judging only where it can hide an option needs a rule per program: a wildcard after `src/` is harmless for git, but `instal?` is not for `sdd` |
| Q-overlap-01 (4 candidates) | Owner of the refusal | CHG-013, in both shells; CHG-010 keeps the file form and its message |
| Q-pathform-01 (4 candidates) | Paths that Git Bash changes | Refused at the three places where a path is judged, on Windows only |
| Q-signature-01 | Signature checks of git | Stay allowed, named in `SAFETY.md` |

## 8. Design direction
- **Order of the checks.** The check for rewritten words comes first and looks at the words as typed, with their quotes. Only then do the
  rules for the programs judge the words, which are now the words that run. A compound command keeps its present refusal, a case that is refused
  today keeps its rule number, and the advice on quoting is given only when an entry has the first word.
- **Place.** It is a check of its own beside `tokenise()`, run only where the caller starts a shell. The MCP server calls `tokenise()` too (E-15),
  and C010-IF-011 relies on it staying as it is.
- **Bash.** Refused outside single quotes: an unescaped `$` that starts a name, a number, a brace, a `[` or a special parameter, and a backslash
  before a line break, which Bash removes inside double quotes too. Refused outside all quotes: `$` before a quote, `*`, `?`, `[`, a brace group
  with `,` or `..`, and `~` or `#` at the start of a word, the `~` also after the `=` or a `:` of an assignment. A `#` counts because the rest
  of the line does not run, while the filter would still read a `--dry-run` there.
- **Bash on Windows.** Where the filter judges a path, a path that starts with `/` is refused, joined by `=` or not.
- **PowerShell.** The rows of C010-REQ-506 for PowerShell, for every word: `$`, the comma, wildcards, `--%`, typographic quotes, and words that Windows
  PowerShell 5.1 hands on split or not at all (a `"` in the word as typed or as read, a `\` at the end of a word with a blank, an empty word).
  Added to them: an unquoted `--`, which PowerShell drops before a script; blanks other than space and tab; and `%NAME%`, which `cmd.exe`
  reads again when the CLI starts from a `.cmd` file. Outside quotes, a character that the rule does not know is refused, so a form that no list
  has does not pass.
- **Two exceptions,** as today: the plugin's own `${CLAUDE_PLUGIN_ROOT}` before the script, in Bash only, and `${CLAUDE_PLUGIN_DATA}` as the
  Serena folder (E-21, E-22). Agents cannot set these variables. In PowerShell the first one is another variable, so it is refused there.
- **Git options.** The list that C010-IF-011 §1 already describes: a long option is refused when its name is the beginning of a refused
  option or begins with one; for `git grep`, also an `O` in a joined word before the first letter that takes a value. Shortened names are
  refused for every verb, so the disagreement of the sources does not matter.
- **Tests.** The corpus asks the filter for its decision. The replay for the MCP server also runs the commands that it allows, in its sandbox and
  without a shell, so the new cases are chosen to change nothing there. Facts about git and the shells are tested first, in a scratch folder,
  with a harmless script; a form shown to be rewritten joins the list.

## 9. Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Agents write unquoted wildcards or `$` in double quotes and are refused more often | medium | low: one more try | the message says how to quote (G-5); the conventions say it too; no recorded git command would be refused (E-28) |
| A free text with `$` in double quotes is refused before CHG-010 brings the file form | medium | low: single quotes work in Bash; today such a text is silently changed | the message; C010-REQ-506 |
| A spelling or a kind of rewriting is missed | medium | high: the gap stays open in part | each kind named in section 8 gets a case; the shell facts are tested before the rules are written; in PowerShell an unknown character is refused |
| A text for PowerShell that holds `"` can no longer be passed at all until CHG-010 | low | medium | the Bash tool takes it; PowerShell is only a second way to the CLI |
| Corpus edits collide with C004-T-012 or C004-T-013 | medium | low | one after the other (E-40) |
| The description is pushed before the fix | low | high: a public recipe for 0.1.1 | P-01 pushes only with or after the fix (`change.md`, Publication) |
| The case counts in the CHG-008 texts go stale | high | low | its comparison commit is cut after this fix and counts then (E-41) |

## 10. Assumptions
| Assumption | If wrong |
|---|---|
| [ASSUMPTION: shell start] the hosts start Bash without interactive mode, so `!` is not rewritten (C013-R-001 §5) | `!` joins the refused forms |
| [ASSUMPTION: plugin variables] the host sets the two plugin variables and an agent cannot change them between calls | the two exceptions need a check of the value |
| [ASSUMPTION: refused list] the git options refused today are the right list; text conversion needs a configured program and stays allowed (C013-R-001 §1) | it joins the list, with its own corpus cases |
| [ASSUMPTION: PowerShell facts] the PowerShell forms that section 8 adds to C010-REQ-506 come from general knowledge of PowerShell and npm, not from a source | the test before the rules removes a form or adds one |

## 11. Open questions
| Question | Owner | Needed by |
|---|---|---|
| Does a digit before a joined `O` start the pager in `git grep`, and does `git blame --output` write? Refused in either case; the test only records the fact | implementer | implementation |
| Which PowerShell versions split or drop which words? | implementer, in the first task | implementation |
| Is the refusal a rule number of its own or `GUARD-BASH-001`, which C010-REQ-506 uses? | spec-writer | 10-spec |

## 12. Sources
External sources with their dates: C013-R-001 (git documentation and source, GNU Bash manual, ast-grep and clap documentation, all 2026-12-10).
Internal: `evidence/baseline-survey.md` (commit b72a877); `.sdd/010-reliable-records-and-role-tools/10-spec/` (C010-REQ-501, C010-REQ-506,
C010-IF-011; read 2026-12-10) and C010-R-001, question 4, for Windows PowerShell 5.1 and `.cmd` files.
