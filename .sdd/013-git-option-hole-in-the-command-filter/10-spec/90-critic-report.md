---
artifact: critic-report
change: CHG-013
phase: 10-spec
reviewed_ids: [C013-REQ-101, C013-REQ-102, C013-REQ-103, C013-REQ-104, C013-REQ-105, C013-REQ-106, C013-REQ-107, C013-NFR-001, C013-NFR-002, C013-IF-001, C013-IF-002, C013-COMP-001, C013-COMP-002, C013-COMP-003, C013-US-101, C013-US-102, C013-AC-101.1, C013-AC-101.2, C013-AC-102.1, C013-AC-102.2, C013-AC-103.1, C013-AC-103.2, C013-AC-104.1, C013-AC-104.2, C013-AC-105.1, C013-AC-105.2, C013-AC-105.3, C013-AC-106.1, C013-AC-106.2, C013-AC-106.3, C013-AC-107.1, C013-TS-101, C013-TS-102, C013-TS-103, C013-TS-104, C013-TS-105, C013-TS-106, C013-TS-107, C013-TS-108, C013-TS-109, C013-TS-110, C013-TS-111, C013-TS-112, C013-TS-113, C013-TS-114, C013-TS-115, C013-TS-116, C013-TS-117, C013-TS-118, C013-TS-119, C013-TS-120, C013-TS-121, C013-TS-122, C013-TS-123, C013-TS-124, C013-TS-125, C013-TS-126, C013-TS-127, C013-TS-128, C013-TS-129, C013-TS-130, C013-DOD-001, C013-DOD-002, C013-DOD-003, C013-DOD-004]
---
# Critic report — CHG-013 10-spec

First review of `spec.md` and `dod.md` (all IDs), then re-review 1 of the fixes (the set in `reviewed_ids`). The line numbers in the evidence of
CR-1 to CR-11 and in "Checks of the first review" are those of the first version; those in the status lines, in CR-12, CR-13 and in "Re-review 1" are those of
the version of re-review 1.

Read against the ideation and its critic report, C013-R-001, the baseline survey, C010-R-001, C010-REQ-501, C010-REQ-505, C010-REQ-506, C010-IF-011,
`src/hooks/guard-bash.ts`, `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`, `src/io/paths.ts`, the shell corpus, its fixture and the replay
expectation. `src/` and `tests/` have no change since commit `b72a877`. `sdd lint 013 --phase 10-spec`: 0 errors, 0 warnings for both versions.

No command was run in a shell to test a spelling. A statement on the guard is a reading of its code. A statement on a shell that names no source is
general knowledge and marked "untested".

## Summary
Open findings after re-review 1:

| blocker | major | minor |
|---|---|---|
| 0 | 0 | 2 |

13 findings in total (0 blocker, 6 major, 7 minor). CR-1 to CR-11 are resolved. CR-12 and CR-13 are new; both come from the rule on a form that
joins a table.

## Findings
### CR-1 — The path rule finds the script by a narrower test than the entry that admits it
- **Severity:** major
- **Refs:** C013-REQ-104, C013-IF-001, C013-TS-112
- **Evidence:** "the word after `node`, when its last part is `sdd.mjs`" — `10-spec/spec.md:196`, and "It finds the command of the sdd CLI by its words: `sdd`, or `node` before a word whose last part is" — `10-spec/spec.md:1025`. The entry accepts more: "word.toLowerCase() === `${name}.exe`" — `src/io/paths.ts:171`, and it cuts the path at both separators: "script.split(/[\\/]/).pop()" — `src/hooks/guard-bash.ts:151`. The corpus allows "node.exe C:/p/sdd.mjs status" — `tests/guards/bash-corpus.json:201`.
- **Why it matters:** Built as written, step 2 skips `node.exe /c/repo/.sdd/tools/sdd.mjs lint 001`, and step 3 admits it, because the guard reads `C:/c/repo/…`. Git Bash hands on `C:/repo/.sdd/…`, so a script that an agent wrote below `.sdd/` runs. This is the form that was the blocker of the ideation (its CR-1), open again for the price of `.exe`. The same holds for a quoted path whose last separator is a backslash, if "last part" is read as the part after the last `/`. The seven rows of C013-TS-112 that name a script all type `node` and `/`, so the tests would pass.
- **Suggested fix:** Say in step 2 and in the table of C013-REQ-104 that the script word is found by the test of the sdd CLI entry itself: `node` or `node.exe` in any letter case, last part after `/` or `\`. Add the rows `node.exe /c/p/scripts/sdd.mjs lint 001` and `node '/c/p/scripts\sdd.mjs' lint 001` to C013-TS-112. Use the same words for "directly after `node`" in the exceptions of C013-REQ-102.
- **Status:** resolved — "Script word" is defined by the test of the entry (`spec.md:1113`), and C013-REQ-104, the exceptions of C013-REQ-102 and step 2 use the term. Steps 2 and 3 call one function (`spec.md:1174-1176`). Five new rows of C013-TS-112 hold `node.exe`, `NODE.EXE` and the backslash, also for `--cwd` and the data folder.

### CR-2 — The guard removes a no-break space at the end of a command before it judges the words
- **Severity:** major
- **Refs:** C013-REQ-102, C013-IF-001, C013-CAP-01
- **Evidence:** "`tokenise()` can split wrongly only behind a form" — `10-spec/spec.md:1033`, and the aim "a command that the bash guard allows runs with the words" "that the bash guard judged" — `10-spec/spec.md:20-21`. The code judges a shortened command: "const t = tokenise(cmd.trim(), dialect);" — `src/hooks/guard-bash.ts:410`
- **Why it matters:** `trim()` of JavaScript removes more than space, tab and line feed: also the no-break space, the other Unicode blanks, U+FEFF and a carriage return. For Bash only space and tab are blanks, so such a character belongs to the last word. `sdd init --cwd {repo}{NBSP}` is judged as `--cwd {repo}`, the root itself, and passes C002-REQ-521; the CLI gets a folder beside the repository whose name ends in U+00A0 and creates `.sdd/` there (`src/workspace/init.ts:40`, with `recursive`). BG-294 refuses exactly this kind of write. No row of C013-REQ-102 names the character, and step 6 cannot see it, because it gets the words after `trim()`.
- **Suggested fix:** State in C013-IF-001 that a Bash command which begins or ends with a character that `trim()` removes, other than space, tab and line feed, is refused (as a row of C013-REQ-102, with the reason of row 6 of C013-REQ-105), and that this is read from the command before `trim()`. Add one refused case, for example `sdd lint 001{NBSP}`. That keeps `tokenise()` and the second `trim()` at `src/mcp/tools/shell.ts:248` as they are.
- **Status:** resolved — row 8 of C013-REQ-102 and row 15 of C013-REQ-103, read from the command as it came in, later parts of a pipe included (`spec.md:1184-1185`). On the sdd MCP server nothing is lost, because both places remove the same characters (`spec.md:1186-1188`). Cases in C013-TS-106, C013-TS-107, C013-TS-110, C013-TS-125 and C013-TS-128.

### CR-3 — "A letter" after `$` is not defined, and one reading leaves PowerShell open
- **Severity:** major
- **Refs:** C013-REQ-103, C013-REQ-102, C013-TS-109
- **Evidence:** "`$` before a letter, a digit, `_`, `{`, `:`, `$`, `?` or `^`" — `10-spec/spec.md:160`, beside "letters of every language with their accents, digits" — `10-spec/spec.md:174`. C013-REQ-102 says "before a letter, a digit" — `10-spec/spec.md:132`. The examples hold `$x`, `$5` and `$_` only (`10-spec/spec.md:494-501`).
- **Why it matters:** PowerShell takes letters and digits of every language into the name of a variable (untested). An implementer who reads "letter" as `A-Z a-z`, the usual pattern, lets `"$é"` pass inside double quotes. Then `sdd "install$é" copilot` is judged as the unknown word `install$é`, and PowerShell hands on `install`; `"--cwd$é"` hides `--cwd` in the same way. No example and no entry of the method of C013-NFR-002 would show it. In C013-REQ-102 the same word matters for zsh, which can take such letters too (untested).
- **Suggested fix:** Define under Domain notes: letter and digit mean those of every language, in both `$` rows. Add `sdd lint "$é"` to C013-TS-109 and to the method of C013-NFR-002.
- **Status:** resolved — defined for every table (`spec.md:1117`), with the single letters of C013-REQ-101 row 2 kept apart. `"$é"` stands in C013-TS-107, C013-TS-109 and the facts of C013-NFR-002.

### CR-4 — The Bash list lets everything else pass, and the test before the rules looks only at what is already listed
- **Severity:** major
- **Refs:** C013-NFR-002, C013-REQ-102, C013-TS-108
- **Evidence:** "or another form that the record of C013-NFR-002 shows to be rewritten by Bash" — `10-spec/spec.md:124`, against the method: "**Bash** (Git Bash, started as the host starts it): each row of C013-REQ-102, `!`, and each place of C013-REQ-104 with and without quotes and behind `=`." — `10-spec/spec.md:955`. Row 3: "a backslash that is not escaped, directly before a line break" — `10-spec/spec.md:134`; "line break" is defined nowhere, and every example has `{LF}`. C013-REQ-106 allows "every character in single quotes" — `10-spec/spec.md:236`.
- **Why it matters:** A record that tests known rows cannot show an unknown one, so C013-TS-108 will "count as passed" whatever is missing. One candidate is concrete: the Bash of Git for Windows carries a change of its own for Windows line ends and may drop a carriage return from the command (untested). If it does, `git diff "--out{CR}put=x"` is judged as a harmless word and runs as `--output=x`, and a backslash before CR LF in double quotes disappears as row 3 says, while a check for LF alone does not see it. The guard allows a CR in quotes today (`src/hooks/guard-bash.ts:71-95`). PowerShell has row 13 for control characters; Bash has nothing.
- **Suggested fix:** (1) Define "line break" as LF, CR or CR LF. (2) Refuse in Bash, in quotes too, every control character except tab and line feed; no everyday command holds one, and the gap is closed whatever the test says. (3) Add to the Bash part of the method: CR alone, a backslash before CR LF, and a no-break space, each in single quotes, in double quotes and unquoted. (4) Add to the `.cmd` part: `(`, `)` and `!` in a word without a blank.
- **Status:** resolved — all four parts: the definition (`spec.md:1119`), row 9 of C013-REQ-102 (`spec.md:143`), the facts (`spec.md:1095`, `spec.md:1097`) and cases for `sdd`, ripwire, ast-grep and `git` in C013-TS-106.

### CR-5 — A typographic apostrophe in double quotes is refused without need, with a reason that is not true
- **Severity:** major
- **Refs:** C013-REQ-103, C013-REQ-105, C013-REQ-106, C013-TS-110, C013-TS-115
- **Evidence:** "| 7 | anywhere | a typographic quotation mark: `‘` `’` `‚` `‛` `“` `”` `„` | read as a quote | documented |" — `10-spec/spec.md:166`; "node C:/p/scripts/sdd.mjs change new "it’s done"" — `10-spec/spec.md:534`; "PowerShell has no spelling that passes `<form>` on unchanged; write the text without it" — `10-spec/spec.md:1055`. The source says only "Typographic quotes count as normal quotes in PowerShell" — `.sdd/010-reliable-records-and-role-tools/00-ideation/research/R-001-review-records-and-agent-tools.md:65`.
- **Why it matters:** A normal `'` inside double quotes is text, so by that source `’` inside double quotes is text as well, and `"it’s done"` reaches the CLI unchanged (untested). The guard splits it in the same way, so there is nothing to misjudge. Titles and notes with `’` are everyday text, above all in French, and pass today, so the row works against G-4. The message sends the agent to rewrite P-01's words although double quotes are the spelling that passes. The mark does harm only outside quotes or inside quotes of its own kind. The way out of line 182 does not help, because row 7 as a whole is not harmless.
- **Suggested fix:** Split row 7: `‘ ’ ‚ ‛` outside quotes and in single quotes; `“ ” „` outside quotes and in double quotes. Move `"it’s done"` to row 10 of C013-REQ-106 and C013-TS-123. Change the kind of quotes in the four rows of C013-TS-110 for `‘`, `‚`, `‛` and `„` and in row 7 of C013-TS-115. Let the reason for a single mark name double quotes as the way, and the other way round. Add both kinds of marks in both kinds of quotes to the method of C013-NFR-002. If the wide rule is kept on purpose, say so and correct the reason. Note the row for the revision of C010-REQ-506, which has the same "anywhere".
- **Status:** resolved — rows 7a and 7b (`spec.md:171-172`), double quotes as the advice for a single mark, single quotes for a double mark (`spec.md:230-231`), and a rule for the word that no kind of quotes keeps (`spec.md:235-236`). The note for C010-REQ-506 stands in `spec.md:1363-1365`.

### CR-6 — `SAFETY.md` would claim more than the rule does, and the DoD item cannot be met
- **Severity:** major
- **Refs:** C013-REQ-107, C013-REQ-101, C013-REQ-106, C013-TS-121, C013-TS-127, C013-DOD-004
- **Evidence:** "2. The refused git options are refused in every spelling that git accepts." — `10-spec/spec.md:262`, against the allowed example "git diff -pOorder.txt" — `10-spec/spec.md:811`. The research note: "Joining holds for the diff family too (`-pO<file>` works inside `diff_opt_parse`), but `-O` there is the order file: read only" — `00-ideation/research/R-001-option-spellings.md:36`
- **Why it matters:** `-O` is refused for `diff` by row 3 of C013-REQ-101 and passes joined. `-o` is refused for `ls-files` by row 4 and passes as `-co`. Both are harmless, but the public sentence is then false, and the reviewer of C013-DOD-004 has to find it "with no contradiction" (`10-spec/dod.md:17`). C013-REQ-106, row 9, calls `-pO…` "an option that only looks like a refused one", which it is not. The title of C013-REQ-101 has the same fault.
- **Suggested fix:** Write in line 262 and in C013-TS-127: the git options that write a file or start a program are refused in every spelling that git accepts. Add to the rationale of C013-REQ-101 that rows 3 and 4 keep today's refusal of harmless options as typed alone, and that their joined forms pass on purpose. Give `-pOorder.txt` its true reason in row 9.
- **Status:** resolved — the sentence names its options (`spec.md:281`, `spec.md:1045`), the rationale of C013-REQ-101 says what rows 3 and 4 refuse beyond the title, and row 9 of C013-REQ-106 gives the true reason. Naming the options also keeps the sentence true beside `--textconv`, which stays allowed.

### CR-7 — C013-REQ-106 gives way by its own condition, where its rationale promises a contradiction that a defect decides
- **Severity:** minor
- **Refs:** C013-REQ-106, C013-REQ-103, C013-NFR-001, C013-NFR-002
- **Evidence:** "a command that no other requirement on the bash guard refuses" — `10-spec/spec.md:228`, against "the two requirements contradict each other and a defect of this spec decides" — `10-spec/spec.md:229`
- **Why it matters:** If the record shows that an allowed spelling is rewritten, C013-REQ-103 orders the refusal by its statement, and C013-REQ-106 does not apply, so there is no contradiction. The case is near: the method tests "numbers without quotes such as `001`" (`10-spec/spec.md:955`), because a `.ps1` file may get `1` (untested). An implementer who follows the statement then refuses `sdd lint 001` in PowerShell, the most common command, and breaks BG-237 and the rows of C013-TS-123; one who follows the rationale stops and opens a defect.
- **Suggested fix:** Say in C013-REQ-102 and C013-REQ-103 that a form from the record joins by itself only if no row of C013-REQ-106 and no allowed case of commit `b72a877` holds it, and that a defect decides otherwise.
- **Status:** resolved — the rule is the term "Form that joins a table" (`spec.md:1115`); both statements, the rationale of C013-REQ-106, C013-TS-108, C013-TS-111 and C013-DOD-003 use it. The case `001` has one answer now. Two edges of the new rule are CR-12 and CR-13.

### CR-8 — Rows 11 to 13 refuse texts for `node <path>/sdd.mjs` that no `.cmd` file ever reads
- **Severity:** minor
- **Refs:** C013-REQ-103, C013-REQ-105, C013-TS-110
- **Evidence:** "because the bash guard cannot know which start file runs or which PowerShell the host uses. So every row holds for `sdd …` and for `node <path>/sdd.mjs …`" — `10-spec/spec.md:153`; the three rows begin "if the CLI starts from a `.cmd` file" — `10-spec/spec.md:170-172`
- **Why it matters:** With `node <path>/sdd.mjs` the start file is in the command, and it is the form that the agents are told to type (`plugins/architect/skills/sdd-conventions/SKILL.md:13`). A quoted `"R&D"`, "from 50% to 80%" or a note of two lines arrives unchanged there (untested), yet is refused, and the reason says that PowerShell has no spelling for it. The option that P-01 chose reads "Refuse unless quoted". The rule of line 182 will not lift it, because it asks that every start file is harmless. The harm is one more try in the Bash tool, or a lost text where the session has none.
- **Suggested fix:** Limit rows 11 to 13 to a command whose first word is `sdd`. Or give the reason that does hold (`node` itself may be a `.cmd` file on some machines) and accept the loss knowingly.
- **Status:** resolved — the three rows hold for the first word `sdd` only (`spec.md:176-178`), the reason names `node <path>/sdd.mjs` as the way (`spec.md:229`), and row 14 keeps U+0000 refused for both. What is given up, `node` as a `.cmd` file, is stated in C013-REQ-103 and goes into `SAFETY.md` (`spec.md:190-191`, `spec.md:282`).

### CR-9 — What follows where the shell is neither Bash nor PowerShell as judged is not said
- **Severity:** minor
- **Refs:** C013-REQ-102, C013-REQ-107, C013-NFR-002, C013-COMP-002
- **Evidence:** "A host may start zsh for its tool `Bash` (general knowledge, to be" "checked with C013-NFR-002)" — `10-spec/spec.md:142-143`; "**zsh:** whether a host starts it for the tool `Bash`, from the documentation" — `10-spec/spec.md:955`; "the tool named `Bash` is judged as PowerShell" — `10-spec/spec.md:206`
- **Why it matters:** The record will answer yes or no, and nothing depends on it. The statement takes only forms "rewritten by Bash", so a zsh form cannot join; one is known and missing: an unquoted word that starts with `=` becomes the path of a program (untested). The other case is the Copilot fallback on macOS and Linux, where the terminal tool runs Bash or zsh (untested) and the guard applies the PowerShell table: `sdd "install$@" copilot` passes row 1 there, and Bash hands on `install`. Both systems are "prepared, untested" (`README.md:15`) and the fallback is not the recorded mode, hence minor; but `SAFETY.md` would claim the refusal for "Bash and PowerShell" without this limit.
- **Suggested fix:** Let C013-REQ-102 speak of "Bash, or zsh if a host starts it for that tool" and add the leading `=` to a row, or name zsh as a limit. Add to statement 3 of C013-REQ-107 that the Copilot fallback judges commands as PowerShell and is sound on Windows only.
- **Status:** resolved — C013-REQ-102 covers zsh, whatever the record says about its use (`spec.md:147-148`); the leading `=` is in row 6 and in C013-TS-107; the limit of the Copilot fallback is in `SAFETY.md` by C013-REQ-107 (`spec.md:282`) and C013-TS-127.

### CR-10 — Row 10 looks for a space or a tab, while Windows PowerShell 5.1 looks for any white space
- **Severity:** minor
- **Refs:** C013-REQ-103, C013-TS-110
- **Evidence:** "a word as read that holds a blank and ends with `\`" — `10-spec/spec.md:169`, with "| Blank | A space or a tab |" — `10-spec/spec.md:974`
- **Why it matters:** PowerShell puts a word into double quotes when it holds white space of any kind, the no-break space included (untested). `'C:\my{NBSP}repo\'` is then a word of row 10 for the shell, not for the guard: the closing quote is lost, and a following `--dry-run` is drawn into the path, while the guard judges a dry run. For row 11 the narrow meaning is the safe one.
- **Suggested fix:** Let row 10 say "white space of any kind", keep "blank" in row 11, and add the case to the method of C013-NFR-002.
- **Status:** resolved — row 10 (`spec.md:175`) with "White space" defined (`spec.md:1118`), a case in C013-TS-110 and a fact in C013-NFR-002. Row 11 keeps "blank".

### CR-11 — Count (c) asks for an allowed case that row 13 of C013-REQ-106 cannot have
- **Severity:** minor
- **Refs:** C013-NFR-001, C013-REQ-106, C013-DOD-002
- **Evidence:** "for C013-REQ-106 an allowed case per row" — `10-spec/spec.md:943`, and row 13: "command tool of the sdd MCP server" — `10-spec/spec.md:248`
- **Why it matters:** The corpus has one `expect` for all callers. The row on the server is proved by refused cases with `form_only`, never by an allowed one. Counted as written, (c) is at least 1, and C013-DOD-002 asks for 0.
- **Suggested fix:** Add: "for row 13, a case with `form_only` for C013-REQ-102, C013-REQ-103 and C013-REQ-104".
- **Status:** resolved — as suggested (`spec.md:1076`). The added conditions (first word `sdd` for rows 11 to 13, `node` and `node.exe` for the script) are met by the example rows.

### CR-12 — The path form that P-01 left allowed must get a defect by the new rule
- **Severity:** minor
- **Refs:** C013-DOD-003, C013-REQ-106, C013-REQ-104, C013-NFR-002
- **Evidence:** "Any other spelling that the record shows to be rewritten, and that no table of C013-REQ-102 to C013-REQ-104 names, has a defect of this spec" — `10-spec/dod.md:16`, and "Otherwise the command stays allowed, and a defect of this spec decides" — `10-spec/spec.md:1115`. The method tests "each example of C013-REQ-106 that the shell gets" — `10-spec/spec.md:1098`, and one of them is "`git grep '/api'`, `sdd lint 001 --cwd /c/repo`" — `10-spec/spec.md:261`. That Git Bash rewrites both is known: "Git Bash (MSYS2) converts arguments that look like Unix paths when it starts a native Windows program" — `.sdd/010-reliable-records-and-role-tools/00-ideation/research/R-001-review-records-and-agent-tools.md:68`.
- **Why it matters:** The record will show the two examples as rewritten, and no table names them, because C013-REQ-104 names three places only. By the DoD item a defect of this spec is then due, and by "What the plan must know" the work on that form stops until it is decided (`10-spec/spec.md:1358-1359`). But P-01 has decided it: by the option chosen in Q-pathform-01 "searches such as git grep '/api' keep working" (`00-ideation/questions-log.md:63`). The implementer either opens a defect with nothing to decide, or leaves it out and fails C013-DOD-003.
- **Suggested fix:** Add to "Form that joins a table" and to C013-DOD-003: except a path with a leading `/` at another place than those of C013-REQ-104, which row 7 of C013-REQ-106 allows although Git Bash changes it (Q-pathform-01); the record notes the fact, and no defect follows.
- **Status:** open

### CR-13 — Whether a rewritten text in quotes joins in PowerShell can be read both ways
- **Severity:** minor
- **Refs:** C013-REQ-106, C013-REQ-103, C013-REQ-105, C013-TS-111, C013-DOD-003
- **Evidence:** "a title or note in quotes without a form of C013-REQ-103" — `10-spec/spec.md:264`; "A spelling in the tables of C013-REQ-102 to C013-REQ-104, or one that joins a table" — `10-spec/spec.md:1114`; "It joins only if no row of C013-REQ-106 and no case that the corpus allows at commit `b72a877` holds it" — `10-spec/spec.md:1115`. The method looks for such forms: "`(`, `)` and `!`, each in a quoted word without a blank" — `10-spec/spec.md:1097`.
- **Why it matters:** The definitions go in a circle. A form joins if row 10 does not hold it, and row 10 does not hold it if it is a form, that is, if it joins. Suppose the record shows that `sdd lint "a(b)"` is changed by a `.cmd` file. One implementer refuses it, as C013-TS-111 and the words "row 6 for another start file" (`10-spec/spec.md:240-241`) suggest; another leaves it allowed and opens a defect. C013-DOD-003 asks for a refused case in the first reading and for a defect in the second. If row 10 does hold every quoted text, nothing is left in PowerShell that could join. A second point is open: if the form joins for every command, `node <path>/sdd.mjs lint "a(b)"` is refused too, although the reason just advised it.
- **Suggested fix:** Say in "Form that joins a table" that row 10 of C013-REQ-106 holds only its examples and the texts of C013-TS-123, so that another quoted text can join. Add that a form which only the `.cmd` file changes joins for the first word `sdd` only, as rows 11 to 13 do.
- **Status:** open

## Re-review 1
Version of 2026-12-10 after the fixes. Reviewed: the IDs of the brief and those linked to them (`reviewed_ids`). Not read again: the stories
beyond their links, C013-DOD-005 and C013-DOD-006. Result: CR-1 to CR-11 resolved, 0 blocker, 0 major and 2 minor new.

What the brief asked to look at in particular:

- **Reasons in rows 4 to 9 of C013-REQ-105.** Each form of both tables lands in exactly one row: rows 1 to 7 of C013-REQ-102 in row 9, its rows 8
  and 9 in row 5; rows 1 to 6 and 7b of C013-REQ-103 in row 8, 7a in row 7, 8 to 10 in row 4, 11 to 13 in row 6, 14 and 15 in row 5. The mixed
  words are covered: 7a with one of rows 2 to 6 in row 7, 7a with 7b, `$x`, `$(` or a backtick in row 4. Typing the command again as advised ends in an allowed
  command in each combination tried, also where two rows apply one after the other, such as `sdd lint 'it’s&x'` (row 6, then row 7).
- **Considered and not a finding.** The sentence that a word with a mark of row 7a and a `$x` "has no spelling" is not true for a word that begins
  without a quote and mixes both kinds, such as `--x="it’s "'$5'`. No decision and no test depends on it, and the advice still leads to a command that passes.
- **Rows 11 to 13 for the first word `sdd`.** No everyday text is refused for `node <path>/sdd.mjs` any more. What becomes possible needs a `node` that is a
  `.cmd` file; the spec accepts this limit and names it in `SAFETY.md`. For the conductor: P-01 should hear it at G2, since it narrows "Refuse unless
  quoted" by a case that the guard cannot see.
- **Row 14.** Needed, because row 13 leaves `node …` out and excepts U+0000. Its reason (row 5) stands before rows 6 to 8, so `'a{NUL}b'` never gets the
  advice to change the quotes. On the server the case starts no process and is read as allowed (`tests/replay/adapters/sdd-mcp-server.ts:176`).
- **Rows read before `trim()`.** The definition of white space agrees with what `trim()` removes; U+0085, which it keeps, is refused by row 9 of C013-REQ-102 and
  by rows 2 and 15 of C013-REQ-103. A backslash before the end of a Bash command stays a "line continuation" (`src/hooks/guard-bash.ts:104`). A line break at the end
  is no form in either shell, as today. The two checks of step 6 do not touch `tokenise()`.
- **"Form that joins a table".** Agrees in both statements, C013-REQ-106, C013-REQ-105, the two scenarios, C013-NFR-002, C013-DOD-003 and the plan notes. Its
  edges are CR-12 and CR-13. A rewritten spelling that stays allowed cannot ship unseen, because DOD-G-07 asks for no open defect.
- **Example rows.** Each changed or new row of C013-TS-106 to C013-TS-130 was followed through the six steps: decision, number, reason and shown form agree with the
  tables. The new refused rows that run on the server change nothing: `lint`, an unknown word, an unknown git option, a script that does not exist, or no start at
  all. `form_only` fits each of them.
- **Allowed cases of today.** The rows that are new in this version (rows 8 and 9 and the added characters of rows 1 and 6 in C013-REQ-102; rows 14 and 15 in
  C013-REQ-103) were held against the allowed corpus cases: none is refused.
- **CHG-010.** `spec.md:1363-1365` names what rows 7a and 7b change for C010-REQ-506.

## Checks of the first review
- **Allowed corpus cases.** The count of 197 at `b72a877` is right. The allowed Bash cases were held against C013-REQ-101, C013-REQ-102 and C013-REQ-104, the ten allowed PowerShell cases against C013-REQ-103: none is refused. Closest are BG-234 (`a\;b`), BG-257 (`'it''s/sdd.mjs'`, closing quote last), BG-379 and BG-402 to BG-404 (both exceptions).
- **Example rows.** The rows of C013-TS-101 to C013-TS-126 were followed through the six steps. Decision, number and reason agree with the tables, except those that CR-5 changes. The refused rows that run on the server change nothing: unknown word, usage error or a script that does not exist.
- **Order of the steps.** It gives the first row of C013-REQ-105 in every combination tried, pipes included: step 2 is skipped before a bad later part, and step 3 gives `GUARD-BASH-002` before a pipe.
- **"Step 6 misses no form."** Holds for the splitting: every quote, escape and comment found that `tokenise()` reads differently stands behind a form of either table, and the pipe-only entries compare whole words. It does not hold for what is cut off before `tokenise()` (CR-2) or for characters that no Bash row names (CR-4).
- **`form_only` and the second decision.** Consistent. Every refused case of today stays refused with `expands: false`; the PowerShell case with the plugin variable is allowed then, as the mark says; the `--cwd` case is rightly unmarked. A command with a form and the variable of the Serena folder is refused on the server too, so it stays unmarked, and the row order in `expectationOf()` fits.
- **CHG-010.** Row lists, the name and value of `caller` and the unchanged `GIT_OUTPUT_OPTIONS` fit C010-IF-011 §1 and §6. No number or reason of C010-REQ-506 is blocked by step 6 if its check runs before it.

## Rubric
State after re-review 1. "First review" marks a row that the fixes do not touch.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona defined | pass: first review |
| stories | S2 Value stated | pass: first review |
| stories | S3 INVEST | pass: first review |
| stories | S4 At least one requirement | pass |
| stories | S5 Out of scope stated | pass: first review |
| stories | S6 Traces to the ideation | pass: first review |
| requirements | R1 Singular outcome | pass |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-13; CR-1, CR-3, CR-4 and CR-10 resolved |
| requirements | R4 EARS pattern | pass |
| requirements | R5 Implementation-free | pass: code names stand in rationale, notes and interfaces only |
| requirements | R6 Complete | pass: CR-2, CR-4 and CR-9 resolved |
| requirements | R7 Consistent | CR-12; CR-6 and CR-7 resolved |
| requirements | R8 Feasible | pass |
| requirements | R9 Necessary | pass: CR-5 and CR-8 resolved |
| requirements | R10 Units and limits | pass: the only values are counts |
| requirements | R11 Delta and evidence | pass: all ADDED; no living statement becomes false by the fixes |
| requirements | R12 Priority | pass |
| NFRs | N1 Category | pass |
| NFRs | N2 Metric with unit | pass: CR-11 resolved |
| NFRs | N3 Threshold | pass |
| NFRs | N4 Method and environment feasible | pass: CR-4 resolved; zsh from documentation, as REF-WIN has none |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Criterion and scenario for each requirement | pass |
| acceptance | A2 Observable and concrete | pass: characters that do not show have names |
| acceptance | A3 One behaviour per scenario | pass: one outline for each row of reasons |
| acceptance | A4 Error and abuse cases | pass: CR-1, CR-2 and CR-3 resolved |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities | n/a: no entity |
| domain, interfaces, architecture | D2 Lifecycles | n/a: no state machine |
| domain, interfaces, architecture | D3 Interfaces parse and name errors | pass: CR-1 and CR-2 resolved |
| domain, interfaces, architecture | D4 Components | pass |
| domain, interfaces, architecture | D5 Decisions with alternatives | pass: "Points settled in this spec" and Q-ids, enough for the lite profile |
| DoD and index | O1 Every REQ and NFR covered | pass: C013-DOD-001 counts the three new scenarios |
| DoD and index | O2 Evidence types fit | CR-12: C013-DOD-003 asks for a defect where nothing is to decide; CR-6 and CR-11 resolved |
| DoD and index | O3 Global items referenced | pass |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index |

## Why no further findings
- **Stories.** Their requirement lists did not change, and the fixes add no outcome that no story has. The value of C013-US-102 grows with CR-5 and CR-8.
- **Requirements.** Each new row was read in three ways: does it refuse a word that runs as judged, does it let a rewritten word pass, does another statement
  disagree. The added zsh characters and the wide meaning of "letter" refuse slightly more than Bash needs, with working advice and no everyday command lost. The
  two statements on forms, the table of reasons and C013-REQ-106 give one answer for every form that a row names; only forms that the record may add leave the
  question of CR-13.
- **NFRs.** The counts can be met by the example rows. The method names shells, start files and characters one by one, and a character that a shell cannot be given
  counts as a result, so 0 open facts is reachable.
- **Acceptance.** Every new or changed row of a table has a refused example and a neighbour that passes, and each row of reasons has an outline and a repeated command
  in C013-TS-118 (row 4 has none, rightly: it names no spelling for this shell).
- **Interfaces and architecture.** The options of `decideBash()`, the step numbers, the mark `form_only` and the replay row did not change their meaning. The lines of
  code that the fixes cite say what the text says.
- **DoD.** C013-DOD-001 and C013-DOD-003 follow the new scenarios and the new rule; besides CR-12 no item asks for something that the spec does not give.
