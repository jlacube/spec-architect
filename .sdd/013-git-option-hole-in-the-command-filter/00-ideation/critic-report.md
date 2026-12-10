---
artifact: critic-report
change: CHG-013
phase: 00-ideation
reviewed_ids: all
---
# Critic report — CHG-013 00-ideation

First review on version 0.2.0 of `ideation.md`, re-review 1 on version 0.3.0. The line numbers in the evidence of CR-1 to CR-8 are those of
version 0.2.0; those in the status lines and in "Re-review 1" are those of version 0.3.0.

Basis: `ideation.md`, `questions-log.md`, C013-R-001, the baseline survey, `src/hooks/guard-bash.ts` at b72a877, C010-REQ-501,
C010-REQ-506 and C010-IF-011. `sdd lint 013 --phase 00-ideation`: 0 errors, 0 warnings for both versions. Nothing was run in a shell: every
statement on what the filter accepts is a reading of the code, and every statement on a shell that names no source is marked as untested.

## Summary
Open findings after re-review 1:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 0 |

8 findings in total (1 blocker, 5 major, 2 minor), all resolved; no new finding.

## Findings
### CR-1 — Git Bash rewrites a word that starts with `/`, and neither change refuses it
- **Severity:** blocker
- **Refs:** C010-REQ-506, C002-REQ-503, C002-REQ-517, C013-R-001
- **Evidence:** The design lists for Bash only "an unescaped `$` that starts a name, a number, a brace or a special parameter" and "`$` before a quote, `*`, `?`, `[`, a brace group with `,` or `..`, and `~` or `#` at the start of a word" — `00-ideation/ideation.md:106-107`. The table that CHG-013 takes over has one row more: "Bash, on Windows | a free text that starts with `/`, in quotes or not: Git Bash turns it into a Windows path" — `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/requirements.md:93`. The filter reads the script path without that rewriting: "const lexical = normalisePath(script, { cwd });" — `src/hooks/guard-bash.ts:155`
- **Why it matters:** This is the most harmful form of gap 2 and the ideation does not name it. On Windows `normalisePath` reads `/c/repo/.sdd/x/sdd.mjs` as `C:/c/repo/.sdd/x/sdd.mjs` (`src/io/paths.ts:76-79`), which is not below `.sdd/`, so the `node` entry accepts it; Git Bash hands `C:/repo/.sdd/x/sdd.mjs` to node. An agent may write below `.sdd/`, so a misled agent could start a script of its own, which `SAFETY.md:55-56` rules out. The Serena folder has the same fault: a folder inside the repository is read as one outside it. The corpus has no case with such a path. After the revision of CHG-010 that `ideation.md:81` announces ("take this refusal as given"), no change would own the row. P-01's rule "Refuse unless quoted" does not settle it, because quotes do not stop this rewriting.
- **Suggested fix:** Add the form to section 2, G-2 and section 8, and ask P-01 how it is treated (Q-pathform-01 in the hand-back). Recommended: in Bash on Windows, refuse a path that starts with `/` where the filter judges a path, that is the script word, `--cwd` and the Serena folder, joined by `=` or not; the message names the `C:/…` form; the row on free text stays in C010-REQ-506. Add one corpus case for each of the three places, limited to Windows, since `/c/…` is an ordinary path elsewhere.
- **Status:** resolved — P-01 answered Q-pathform-01 ("Refuse where a path is judged"). Section 2, G-2 with one case for each of the three places, section 7 and section 8 ("Bash on Windows") follow it, and section 5 leaves the row on free text with C010-REQ-506.

### CR-2 — A backslash before a line break inside double quotes is not in the list
- **Severity:** major
- **Refs:** C013-R-001, C002-REQ-503, C002-REQ-325
- **Evidence:** "Only then do the rules for the programs judge the words, which are now the words that run." — `00-ideation/ideation.md:102-103`. The filter keeps both characters, because its list of escapes inside double quotes lacks the line break: ``'"\\$`'.includes(cmd[j + 1]!)`` — `src/hooks/guard-bash.ts:89`. Outside quotes it refuses the same pair: "line continuation" — `src/hooks/guard-bash.ts:104`
- **Why it matters:** Inside double quotes Bash removes a backslash together with the line break after it (Bash manual, Double Quotes; untested here), and a line break inside quotes is no reason to refuse. A refused option, `install` or `--cwd` can so be broken in the middle: the filter sees a word that matches no rule, and the program gets the whole word. None of the forms of `ideation.md:106-108`, C013-R-001 section 5 or C010-REQ-506 covers it, so the quoted sentence would be false, and the risk measure "each kind listed in C013-R-001 §5 gets a case" (`ideation.md:124`) would not find it. It works for git, ripwire, ast-grep and `sdd` alike.
- **Suggested fix:** Add the pair to the Bash list of section 8, refused inside double quotes as it is outside, with one case per program. A plain line break inside quotes stays allowed. Name the form for the revision of C010-REQ-506.
- **Status:** resolved — the pair stands in the Bash list, refused outside single quotes (`ideation.md:123-124`). G-2 asks for a case per kind and program, and the risk measure now counts the kinds of section 8 (`ideation.md:147`).

### CR-3 — The PowerShell list is taken from a rule for free text and misses forms that matter for options
- **Severity:** major
- **Refs:** C010-REQ-506, C002-REQ-503, C002-REQ-325, C002-REQ-521
- **Evidence:** "The rows of C010-REQ-506 for PowerShell, for every word: `$`, the comma, wildcards, `--%`, typographic quotes, and words that Windows PowerShell 5.1 hands on split or not at all" — `00-ideation/ideation.md:109-110`. The survey adds nothing: "The rewrites of PowerShell are the rows of `C010-REQ-506` (E-38)." — `00-ideation/evidence/baseline-survey.md:58`. C013-R-001 asks and answers only for Bash and git.
- **Why it matters:** Those rows were written to keep a note unchanged, not to find a hidden option. Read against the code, G-3 stays open for these forms; a, b and d are general knowledge of PowerShell and npm and untested:
  - a. **The word `--`.** `sdd` is "the npm-installed CLI" (`SAFETY.md:62`), which npm starts on Windows through `sdd.ps1` or `sdd.cmd`. PowerShell drops an unquoted `--` when it starts a script. The filter stops judging there: "dashdash < 0 ? all : all.slice(0, dashdash)" (`src/hooks/guard-bash.ts:249`). `install` or `--cwd` after `--` is then not judged, yet reaches the CLI as its own word.
  - b. **Other blanks.** PowerShell also ends a word at a no-break space and other Unicode blanks; the filter splits only at a space and a tab (`src/hooks/guard-bash.ts:127`), so it judges one word where several run.
  - c. **`""` inside double quotes** is one `"` for PowerShell; the filter joins the two parts and sees no `"`. The check for "a `"` inside" has to look at the typed word, or 5.1 splits a word that looks whole.
  - d. **`%NAME%`.** When `sdd.cmd` is the start file, `cmd.exe` reads the line again (C010-R-001, Q4: batch files "receive raw command lines"). Quotes of PowerShell do not stop that.
  - e. **The exception for `${CLAUDE_PLUGIN_ROOT}`** (`ideation.md:111`) names no shell. In PowerShell this is a variable of PowerShell, not of the environment, so the word that runs is another one; today `sddCli` accepts it in both dialects (`src/hooks/guard-bash.ts:149`).
  - In the other direction, "a `\` at the end" for every word refuses `sdd status --cwd C:\repo\`, which 5.1 passes on unchanged, since it adds quotes only to a word with a blank (untested).
- **Suggested fix:** Before the spec, look up a to d in a short research note, or make them the first facts that the plan tests, and let the spec say, as C010-REQ-506 does, that a form shown to be altered joins the list. Write the default of `ideation.md:124` ("what a rule does not decide is refused") into section 8: outside quotes, a character that the PowerShell rule does not know is refused. Limit the first exception to Bash, and the `\` row to words with a blank. Cite the source for the 5.1 behaviour in section 12 (C010-R-001, Q4).
- **Status:** resolved — forms a to e, the default and the limit on the `\` row are in section 8 (`ideation.md:128-134`). Section 10 marks the added forms as an assumption that is tested before the rules, and section 12 cites C010-R-001, question 4. Two wordings are left for the spec (Verdict, hints 1 and 2).

### CR-4 — The new refused cases make the MCP server's replay differ, and that stops the release
- **Severity:** major
- **Refs:** C002-REQ-517, C002-REQ-503, C010-REQ-506
- **Evidence:** "The sdd MCP server refuses nothing new for gap 2: it starts the words it judged, without a shell (E-15)." — `00-ideation/ideation.md:73`, and "The corpus cases ask the filter for its decision and run nothing." — `00-ideation/ideation.md:116`. Against them: "Allowed commands run for real inside the replay fixture" — `tests/replay/adapters/sdd-mcp-server.ts:24-25`, and "ERR-REL-001: every replayed case whose actual decision differs from its expected one" — `scripts/release/replay.ts:172`
- **Why it matters:** The corpus is replayed against the MCP server, and a case without a rule of its own is expected to get the corpus value (`tests/replay/expect.ts:116`). Each gap 2 case says `deny`, the server allows it unless an old rule refuses it, so these cases differ and the release check refuses both targets. Section 5 lists regenerated reports, not a new expectation, and the survey (E-32, E-33) does not mention it. The second sentence is also wrong: the replay starts the allowed ones, in a sandbox, with the words taken literally.
- **Suggested fix:** Put into scope an expectation rule for `sdd-mcp-server`, like the one for the Serena folder at `tests/replay/expect.ts:112`, and the table behind it (C002-IF-009 §2.1): a case that is refused only for a rewritten word is expected as `allow` there. Choose a mark in the case for it, not a search in the command text. Correct the sentence on the tests, and choose the cases so that the literal words change nothing in the fixture.
- **Status:** resolved — the expectation rule is in scope with its reason (`ideation.md:88-90`), and the passage on tests now says that the replay runs the allowed commands and that the cases are chosen for it (`ideation.md:138-139`). The table and the mark are details for the spec (Verdict, hint 3).

### CR-5 — The assumption on signature checks contradicts the research note
- **Severity:** major
- **Refs:** C013-R-001, C010-REQ-501
- **Evidence:** "text conversion and signature checks need a configured program and stay allowed" — `00-ideation/ideation.md:135`. The note says "`--show-signature` (log, show) starts `gpg --verify`" and that the `%G` placeholders "also verify a signature without that option" — `00-ideation/research/R-001-option-spellings.md:22`, and "`--show-signature` and `%G` formats are the program-starting cases not yet listed" — `00-ideation/research/R-001-option-spellings.md:64`
- **Why it matters:** P-01 is asked to confirm an assumption whose reason does not hold: for a signed commit the option starts `gpg` without any configuration (the note rates this medium). Non-goal 1 (`ideation.md:69-70`) covers only programs started "without any option"; here the option stands in the command, where a filter on words can see it. Unnoticed, the filter and `SAFETY.md` would claim that no option that starts a program passes.
- **Suggested fix:** Give the true reason and choose: refuse `--show-signature` (with its beginnings) and `%G` in a format, as the note implies; or keep them allowed because they start one fixed program that only checks a signature, and say so in `SAFETY.md`. Text conversion does need a configured program; that half can stay.
- **Status:** resolved — P-01 answered Q-signature-01 ("Keep them allowed"). Non-goal 1 names the exception with its true reason and puts it into `SAFETY.md`, and the assumption now speaks of text conversion only (`ideation.md:158`).

### CR-6 — G-5 promises a way out that does not exist for every refused form
- **Severity:** major
- **Refs:** C010-REQ-505, C010-REQ-506
- **Evidence:** "the refusal names the form found and says that quoting it passes it on unchanged." — `00-ideation/ideation.md:66`, against "A text for PowerShell that holds `"` can no longer be passed at all until CHG-010" — `00-ideation/ideation.md:125`
- **Why it matters:** The advice is wrong for a `"` inside, a `\` at the end, an empty word and a typographic quote in PowerShell, and for the path form of CR-1. For a `$` in double quotes the word is quoted already; only single quotes help. An agent that follows wrong advice is refused again, which is the repeated trying that C010-REQ-505 wants to end.
- **Suggested fix:** Word G-5 as: the refusal names the form and the spelling that passes, or says that there is none in this shell and names the other way (the Bash tool, the `C:/…` form). Check: one message per group of forms.
- **Status:** resolved — G-5 names single quotes, `C:/…` for a path, or says that the shell has no such spelling and names the Bash tool, with one message per group as its check (`ideation.md:73-74`). Where that advice is wrong on Copilot: Verdict, hint 4.

### CR-7 — Two Bash forms of the sources are missing in the design
- **Severity:** minor
- **Refs:** C013-R-001, C010-REQ-506
- **Evidence:** "an unescaped `$` that starts a name, a number, a brace or a special parameter" and "`~` or `#` at the start of a word" — `00-ideation/ideation.md:106-107`. The sources have more: "`{`, `[` or one of `@ * # ? - $ !`" — `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/requirements.md:91`; "only at word start, or after `:` or the first `=` of an assignment" — `00-ideation/research/R-001-option-spellings.md:52`
- **Why it matters:** `"$[1+1]"` in double quotes and a word such as `a=~/x` are rewritten, and the list lets both pass, so G-2 is not met as written. Neither can spell an option (C013-R-001 section 5), so the harm is an altered text or path. C010-REQ-506 covers `$[` today and would lose it once it relies on this list.
- **Suggested fix:** Add `$[`, and `~` after the first `=` or a `:` of a word that begins like an assignment. `--cwd=~/x` is no assignment for Bash, and the `--cwd` rule refuses it already.
- **Status:** resolved — both forms are in the Bash list (`ideation.md:123-125`).

### CR-8 — The place of the new check among the old refusals is open
- **Severity:** minor
- **Refs:** C010-REQ-505, C001-REQ-1107
- **Evidence:** "The check for rewritten words comes first and looks at the words as typed, with their quotes." — `00-ideation/ideation.md:102`; the open question asks only for the number: "Is the refusal a rule number of its own or `GUARD-BASH-001`, which C010-REQ-506 uses?" — `00-ideation/ideation.md:142`
- **Why it matters:** Two effects are not named. A rule number of its own changes the expected rule of cases that are refused today, such as BG-032, BG-035 and BG-036 (`tests/guards/bash-corpus.json:264-307`, all `GUARD-BASH-001`); G-4 protects only the allowed cases. And a command that no entry admits, such as `rm *.log`, would get the advice to quote and be refused again for `rm`.
- **Suggested fix:** Say in section 8 that a compound command keeps `GUARD-BASH-002`, that the refused cases of today keep their rule, and that the advice is given only where the first word has an entry. The decision stays a refusal in each case.
- **Status:** resolved — the first point of section 8 says all three (`ideation.md:119-120`). The number itself stays an open question for the spec-writer, which does no harm now.

## Re-review 1
Version 0.3.0 of 2026-12-10. Read again: CR-1 to CR-8; in `ideation.md` section 2 (gap 2), section 3 (three new rows), G-2, G-5, non-goals 1
and 4, sections 5, 7, 8, 9, 10 and 12; rounds 3 and 4 of the questions log; and what these passages touch: the filter, its corpus and fixture,
the replay expectations, the Copilot hook and its table, C010-REQ-506 and C010-R-001, question 4.

- **Earlier findings:** all 8 are resolved. Section 3 repeats the three answers of rounds 3 and 4 word for word, and they are applied as given.
- **New findings:** none. Why not, by changed passage:
  - **Goals and non-goals.** Each goal keeps its check. The signature exception stands beside G-1 without a contradiction, because G-1 speaks of
    the options that are refused today. "`git grep '/api'`" stays possible, as the option text of Q-pathform-01 promised.
  - **Scope.** The expectation rule belongs to tests, so the number of source modules stays 1. Q-gitcommand-01 stands under "Later" and adds
    nothing to goals or size. The log shows how P-01's words "Yes add option 2 to CHG-013" were read and that he was told.
  - **Design against G-4.** The allowed corpus cases were held against the forms that are new in 0.3.0. No command of the corpus has a word that
    starts with `/`, and none of the allowed ones has `$[`, a backslash before a line break, `~` in an assignment, `%NAME%`, a bare `--` in
    PowerShell or another blank. The ten allowed PowerShell cases pass, if hint 2 is read as meant. No allowed case uses
    `${CLAUDE_PLUGIN_ROOT}` in PowerShell, so the limit of that exception to Bash costs none.
  - **Risks, assumptions, sources.** The PowerShell forms without a source are marked as an assumption with a test before the rules; the source
    for 5.1 and `.cmd` files is cited and says what the text uses.

## Rubric
State after re-review 1.

| Rubric | Item | Result |
|---|---|---|
| ideation | I1 Problem stated and evidenced | pass: the path form is added to gap 2 |
| ideation | I2 Goals measurable | pass: CR-6 resolved |
| ideation | I3 Non-goals and boundary explicit | pass: CR-4 resolved |
| ideation | I4 Material decisions with at least two options | pass: Q-pathform-01 with 4 candidates, 2 presented; CR-1 resolved |
| ideation | I5 Open questions classified, with an owner | pass: none blocks G1; CR-1 resolved |
| ideation | I6 Risks and assumptions listed | pass: CR-5 resolved |
| ideation | I7 Baseline survey exists and is cited | pass |
| ideation | I8 Sources for external claims | pass: CR-3 resolved; what has no source is marked as an assumption |
| ideation | I9 Answers logged verbatim | pass, rounds 3 and 4 included |
| ideation | I10 Profile confirmed by P-01 | pass: `change.md:30` |
| design (brief) | Gap 1 closed | pass, see below |
| design (brief) | Gap 2 closed, Bash | pass: CR-1, CR-2 and CR-7 resolved |
| design (brief) | Gap 2 closed, PowerShell | pass as a direction: CR-3 resolved; the list is completed in the spec (hint 1) |
| design (brief) | Nothing in daily use refused that it claims to keep | pass, see below and hint 2 |
| design (brief) | Fits C010-IF-011 and C010-REQ-501 | pass: each row of C010-REQ-506 has an owner |

**Gap 1.** The list of C010-IF-011 §1 was held against C013-R-001 sections 1 to 4: `=` and separate values, shortened names for every verb,
joined short options with and without a digit before the `O`, options after paths and after `--`. Each is refused. The six letters that take
a value match the note; a letter that git adds later is refused, not let through. The exception for the word `--` stands in C010-IF-011 §1 and
holds by reference. Which options are on the list is settled by P-01's answer to Q-signature-01.

**Daily use.** The allowed Bash cases of the corpus that hold a special character were held against the Bash list: none is refused, the two
exceptions for the plugin variables included. `git show HEAD~1`, `HEAD@{1}`, `HEAD@{2}..HEAD@{1}`, `--format="%h %s"`, `'$(x)'`, `a\;b`, a pattern
that ends in `$` and `-SOAuth` pass, if the `..` is looked for inside one brace group.

## Verdict
**go**

- No finding is open. P-01's answer to Q-pathform-01 settles the blocker CR-1, and the design closes the form at the three places where the
  filter judges a path.
- Both gaps have a direction that closes them, each goal has a check, and the size stays within the limits of a lite change.

Hints for the spec; none needs an answer of P-01, and none holds up gate G1:

1. **What `cmd.exe` reads again is more than `%NAME%`.** Section 8 ends with "so a form that no list has does not pass" (`ideation.md:131-132`),
   but that default works only outside quotes. If the CLI starts from a `.cmd` file, `cmd.exe` also acts on `&`, `|`, `<`, `>` and `^` in a word
   that PowerShell had in quotes and that holds no blank, because such a word is handed on without quotes (general knowledge, untested;
   C010-R-001, question 4: batch files "receive raw command lines"). An `&` there would start a second command, which is worse than a hidden
   option. The spec should refuse these characters in PowerShell in quotes too, and the first task should test them with `%NAME%`.
2. **"a `"` in the word as typed" (`ideation.md:129`)** must mean a doubled `""` inside a double-quoted word. Read literally it refuses every
   double-quoted word, such as the allowed `sdd change new "Export"` (BG-359, `tests/guards/bash-corpus.json:3159`). The list of known
   characters should hold letters of every language and `~` inside a word, so that an unquoted path of a home folder passes.
3. **Corpus and replay.** A shell case has no field for a platform yet (`tests/guards/fixture.ts:40` and `:79`), and the Windows cases of G-2
   need one, beside the mark for the MCP server. The table of C002-IF-009 §2.1 changes with `tests/replay/expect.ts`. Of the three path cases,
   the one for `--cwd` is refused today already, as a folder outside the repository, so the MCP server is expected to refuse it as well.
4. **Copilot.** Under the hooks fallback the tool named `Bash` is judged as PowerShell (`plugins/architect/targets/copilot.json:282`), so a
   message that names the Bash tool as the way out (G-5) is wrong there.
