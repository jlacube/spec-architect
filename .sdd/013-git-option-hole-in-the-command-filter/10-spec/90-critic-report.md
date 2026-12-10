---
artifact: critic-report
change: CHG-013
phase: 10-spec
reviewed_ids: [C013-REQ-104, C013-REQ-106, C013-REQ-108, C013-NFR-001, C013-IF-001, C013-IF-002, C013-COMP-001, C013-US-101, C013-AC-104.1, C013-AC-104.2, C013-AC-106.1, C013-AC-106.2, C013-AC-108.1, C013-TS-107, C013-TS-112, C013-TS-113, C013-TS-114, C013-TS-118, C013-TS-121, C013-TS-122, C013-TS-124, C013-TS-131, C013-DOD-001, C013-DOD-002]
---
# Critic report — CHG-013 10-spec

First review of `spec.md` and `dod.md` (all IDs), then re-review 1 of the fixes (its set of IDs: this file at commit `580bf22`), then Revision 1, the focused
review of rows 16 and 17 of C013-REQ-103, then the re-review of Revision 1 (CR-14 to CR-17 and the answer to D-004), then the closing check of Revision 1: the two decisions of round 2 in
`questions-log.md` and CR-18 to CR-20 (the set in `reviewed_ids`).

**Line numbers.** Evidence of CR-1 to CR-11: first version. Status lines of CR-1 to CR-11, evidence of CR-12 and CR-13: version of re-review 1. Status lines of CR-12 and CR-13, evidence of CR-14 to CR-17 and
"Revision 1": version of that review. Status lines of CR-14 to CR-17, evidence of CR-18 to CR-20 and "Revision 1, re-review": version of that re-review. Status lines of CR-18 to CR-20, CR-21 to CR-23 and
"Revision 1, closing check": the version now in revision.

Read against the ideation and its critic report, C013-R-001, the baseline survey, C010-R-001, C010-REQ-501, C010-REQ-505, C010-REQ-506, C010-IF-011,
`src/hooks/guard-bash.ts`, `src/hooks/copilot.ts`, `src/mcp/tools/shell.ts`, `src/io/paths.ts`, the shell corpus, its fixture and the replay
expectation. `src/` and `tests/` have no change since commit `b72a877`. `sdd lint 013 --phase 10-spec`: 0 errors, 0 warnings for both versions, and `sdd lint 013`
the same for each version in revision.

No command was run in a shell to test a spelling. A statement on the guard is a reading of its code. A statement on a shell that names no source is
general knowledge and marked "untested".

## Summary
Open findings after the closing check of Revision 1:

| blocker | major | minor |
|---|---|---|
| 0 | 1 | 2 |

23 findings in total (0 blocker, 9 major, 14 minor). CR-1 to CR-20 are resolved. CR-21 to CR-23 are new: two concern cases a and b of C013-REQ-104, one the places that C013-REQ-108 has not reached.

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
- **Status:** resolved — as suggested, in "Form that joins a table" (`spec.md:1138`, last sentence) and in C013-DOD-003 ("a path that row 7 of C013-REQ-106 allows needs none", `dod.md:16`). Fixed before G2; checked in Revision 1.

### CR-13 — Whether a rewritten text in quotes joins in PowerShell can be read both ways
- **Severity:** minor
- **Refs:** C013-REQ-106, C013-REQ-103, C013-REQ-105, C013-TS-111, C013-DOD-003
- **Evidence:** "a title or note in quotes without a form of C013-REQ-103" — `10-spec/spec.md:264`; "A spelling in the tables of C013-REQ-102 to C013-REQ-104, or one that joins a table" — `10-spec/spec.md:1114`; "It joins only if no row of C013-REQ-106 and no case that the corpus allows at commit `b72a877` holds it" — `10-spec/spec.md:1115`. The method looks for such forms: "`(`, `)` and `!`, each in a quoted word without a blank" — `10-spec/spec.md:1097`.
- **Why it matters:** The definitions go in a circle. A form joins if row 10 does not hold it, and row 10 does not hold it if it is a form, that is, if it joins. Suppose the record shows that `sdd lint "a(b)"` is changed by a `.cmd` file. One implementer refuses it, as C013-TS-111 and the words "row 6 for another start file" (`10-spec/spec.md:240-241`) suggest; another leaves it allowed and opens a defect. C013-DOD-003 asks for a refused case in the first reading and for a defect in the second. If row 10 does hold every quoted text, nothing is left in PowerShell that could join. A second point is open: if the form joins for every command, `node <path>/sdd.mjs lint "a(b)"` is refused too, although the reason just advised it.
- **Suggested fix:** Say in "Form that joins a table" that row 10 of C013-REQ-106 holds only its examples and the texts of C013-TS-123, so that another quoted text can join. Add that a form which only the `.cmd` file changes joins for the first word `sdd` only, as rows 11 to 13 do.
- **Status:** resolved — both sentences stand in "Form that joins a table" (`spec.md:1138`). The record shows `(`, `)` and `!` unchanged (S-09, P-252 to P-257), so the example case did not arise. Fixed before G2; checked in Revision 1.

### CR-14 — The sentence for the agents still says that single quotes keep a leading `~`
- **Severity:** major
- **Refs:** C013-REQ-107, C013-TS-127, C013-DOD-004, C013-REQ-103
- **Evidence:** "One sentence: put a word with `$`, `*`, `?`, `[`, `{`, or a leading `~` or `#` in single quotes, and on Windows type a path as `C:/…`." — `10-spec/spec.md:290`, and "in one sentence, that a word with "$", "*", "?", "[", "{", or a leading "~" or "#" goes in single quotes" — `10-spec/spec.md:1073`; against row 16: "first word `sdd`; a word as read without a blank, in quotes or not" — `10-spec/spec.md:181`, and its example "sdd lint '~/repo'" — `10-spec/spec.md:610`
- **Why it matters:** The sentence goes into the skill that every Architect agent reads before its first command. With `sdd` as the first word in PowerShell, the spelling that it teaches is the one that row 16 refuses. The agents of the Copilot package type exactly this: "`sdd` is the bare `sdd` command of the `architect-sdd` package on PATH" (`plugins/architect/targets/copilot/wiring/cli-conventions.md:1`). On Claude Code the sentence holds, because `sdd` stands for `node <path>/sdd.mjs` there. C013-DOD-004 asks the reviewer to compare the sentence with the proved behaviour "with no contradiction" (`10-spec/dod.md:17`), so the item cannot be met as written. No other sentence of the spec has this fault (see "Revision 1").
- **Suggested fix:** Take the `~` out of the list for single quotes and give it an advice that holds in both shells and for both ways to start the CLI, in both places: "put a word with `$`, `*`, `?`, `[`, `{` or a leading `#` in single quotes, and type a path in full, not with `~`; on Windows as `C:/…`". This keeps one sentence and names no host tool, as the checks of the skill text ask.
- **Status:** resolved — as suggested, in both places (`spec.md:301`, `spec.md:1095`).

### CR-15 — Row 16 also decides D-003, but nothing says so and no example shows it
- **Severity:** minor
- **Refs:** C013-REQ-103, C013-REQ-105, C013-TS-110, C013-TS-129, C013-TS-118
- **Evidence:** "**Rows 16 and 17** come from the record of C013-NFR-002, `docs/spikes/S-09-shell-words.md` (D-001, D-002; Q-quotedforms-01)." — `10-spec/spec.md:194`; the open defect: "Row 7 advises double quotes for a PowerShell word that begins with ~ and holds a mark of row 7a of C013-REQ-103, but PowerShell 7 hands \"~/it’s\" on with the home folder" — `change.md:18`; the record: "so it stays allowed until that defect is decided" — `docs/spikes/S-09-shell-words.md:1487`
- **Why it matters:** `"~/it’s"` is a word as read without a blank that begins with `~/`, so row 16 refuses it behind `sdd`. Row 6 of C013-REQ-105 stands before row 7, so the reason names `node <path>/sdd.mjs`, and typed that way the word arrives unchanged (P-460). The answer of P-01 covers it too: "a quoted '~' or '~/…' in commands that start with sdd" (`10-spec/questions-log.md:16`). But the spec names two defects only, and the third stays open with a text that says the opposite. It is also the one word for which rows 6 and 7 of C013-REQ-105 compete because of this revision, and no example fixes which row wins.
- **Suggested fix:** Name D-003 in line 194 and P-455 to P-457 in the basis of row 16. Add `sdd lint "~/it’s"` as a row 16 of C013-TS-110, to C013-TS-129 ("16, also 7a", form `~`) and to C013-TS-118 (row 6, typed again with `node C:/p/scripts/sdd.mjs`). Close D-003 with this revision. The plan side is CR-10 of `20-plan/90-critic-report.md`.
- **Status:** resolved — D-003 and its word stand in `spec.md:194-197`, the facts in the basis of row 16 (`spec.md:181`), and the three examples in C013-TS-110, C013-TS-129 and C013-TS-118 (`spec.md:625`, `:786`, `:865`) give the expected result. The record says so too (`docs/spikes/S-09-shell-words.md:1493`). The defect itself is still open in `change.md`.

### CR-16 — Row 17 leaves out that a `.ps1` file hands the word on unchanged
- **Severity:** minor
- **Refs:** C013-REQ-103
- **Evidence:** "the word is dropped, and the words behind it are split at their blanks and their `%NAME%` replaced, in quotes or not" — `10-spec/spec.md:182`; the record: "No quotes keep it; only a `.ps1` file does" — `docs/spikes/S-09-shell-words.md:1484` (P-299, P-302, P-321: unchanged from `.ps1` in both versions)
- **Why it matters:** The rows with a limited effect name their condition, such as "if `sdd` starts from a `.cmd` file" or "Windows PowerShell 5.1 drops it". Row 17 does not, so it is the one new row that refuses a spelling which the record shows unchanged without saying so. `sdd lint '--%'` behind `sdd.ps1` is such a case. The refusal is right all the same, because the guard cannot know the start file, and `node <path>` drops the word in both versions. A later reader of the living spec cannot see that from the row.
- **Suggested fix:** Begin the cell with "with `node <path>` and from a `.cmd` file, in both versions:" and add P-463 and P-465 to the basis. They are the facts for the example in line 616.
- **Status:** resolved — as suggested, with "Only a `.ps1` file hands it on unchanged" at the end of the cell (`spec.md:182`).

### CR-17 — The rule for `<form>` gives another text for row 16 than the examples
- **Severity:** minor
- **Refs:** C013-IF-001, C013-REQ-103, C013-TS-129, C013-TS-115
- **Evidence:** "else the character or the pair that the row names" — `10-spec/spec.md:1247`; row 16 names "`~` alone, or `~/` or `~\` at its start" — `10-spec/spec.md:181`; the example expects "| 16              | sdd lint '~/x'                 | ~           |" — `10-spec/spec.md:766`
- **Why it matters:** By the interface the form of `'~/x'` is the pair `~/`; by C013-TS-129 it is `~`. For row 17 the list says "one that begins with `--%`", as typed; the word `'--%'` begins with a quote as typed, and C013-TS-115 expects `--%` without it, while the empty word is shown with its quotes. The tests decide both, so the cost is one failed run, but C013-IF-001 stays as the contract on which CHG-010 builds.
- **Suggested fix:** Add to the list in lines 1245 to 1248: the `~` of a word of row 16; the word `--%` of row 17 without its quotes.
- **Status:** resolved — as suggested (`spec.md:1269`). The rows of C013-TS-115 and C013-TS-129 agree with it.

### CR-18 — Cases a to c name each recorded shape, but not two of them in one path
- **Severity:** major
- **Refs:** C013-REQ-104, C013-TS-112, C013-NFR-002
- **Evidence:**
  - "a. has a `/` with no letter, digit, `.`, `:` or `~` before it" — `10-spec/spec.md:219`; "b. starts with `-` and holds a `/`; or" — `:220`; "c. holds a `/` directly behind `=` or `,` and does not start with a letter and `:`." — `:221`
  - The record shows three effects one by one: a sign at the start is passed over (`$/x`, `@/x`, `,/x`, `'(/x)'`: B-394, B-412, B-415, B-423, `docs/spikes/S-09-shell-words.md:560`, `:578`, `:581`, `:589`), the text behind a `=` is read anew (`--x=/c/y`, `a=/x`: B-401, B-406, `:567`, `:572`), and a `/` behind `-` and a letter is changed (`-n/x`: B-407, `:573`).
  - "by reading, `(/c/../../other` is `other` in the working folder for the bash guard, and a folder beside the repository once `/c` has become `C:`" — `10-spec/spec.md:224`
- **Why it matters:** Put together, these effects give paths that no case names: `(-n/c/../../other` (a letter stands before the `/`, the path starts with `(`, no `=`), `a=(/c/../../other` (the `/` stands behind `(`, not behind `=`) and `a=-n/c/../../other`. The guard reads each as `other` in the
  working folder, and nothing else refuses them: `unresolvable()` looks for `~`, `$%*?[]`, a backtick and a colon only (`src/hooks/guard-bash.ts:199`). If Git Bash changes them as it changes the parts, `sdd trace 001 --write --cwd` writes beside the repository, and the same trick on the script word reaches a file below
  `.sdd/`. That is the gap which the revision closes for `(/c/../../other`, and C013-TS-112 would pass with it open. That the combined words are changed follows from the facts; it is not recorded, and nobody ran it. By general knowledge (untested) three more kinds belong here: a quotation mark inside the word, as in
  `'x"/c/x'`; and for the script word, which no check for a colon protects, a list of paths such as `src/x:/c/x`, which C010-REQ-506 already wants tested, and `C:a=/c/x`, which case c excepts because it starts with a letter and `:`.
- **Suggested fix:** Judge the path in parts in place of a to c: "Cut the path behind each `=`, `,`, `'` and `"`, and take from each part the leading characters other than a letter, a digit, `.`, `:`, `~`, `/` and `-`. Git Bash can change the path if a part then starts with `/`, or starts with `-` and holds a `/`, or if a `:` stands behind a `/`. A path that
  starts with a letter, `:` and `/` or `\` is left alone." This names every recorded change, keeps `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs`, `../x`, `my-repo/x` and `C:/Program Files (x86)/x` allowed, and settles CR-19. Add `'(-n/c/../../other'` and `'a=(/c/../../other'` behind `--cwd` to C013-TS-112. Let C013-T-001, which is still running, give the six words to the print
  script; if one arrives unchanged, its part of the rule can go.
- **Status:** resolved — by another way than suggested, and a simpler one: cases a to c now name what passes (`spec.md:218-226`). Each of the six words is refused: `(-n/c/…` starts with a sign, the others hold `=`, `"` or `:` and do not start with a drive letter and a separator. The two example rows stand in C013-TS-112 (`spec.md:683-684`). Two kinds of path at the edge of
  cases a and b are CR-21 and CR-22.

### CR-19 — "Before it" in case a can mean directly before or anywhere before
- **Severity:** minor
- **Refs:** C013-REQ-104, C013-REQ-106, C013-TS-121, C013-TS-124
- **Evidence:** "has a `/` with no letter, digit, `.`, `:` or `~` before it" — `10-spec/spec.md:219`, beside "holds a `/` directly behind `=` or `,`" — `:221`, and "No everyday path has one of these shapes." — `:225`. The twin rule says which: "a `/` with no letter, digit, `.`, `:` or `~` before it in the text" — `.sdd/010-reliable-records-and-role-tools/10-spec/20-capabilities/CAP-05-packaging-safety/requirements.md:98`.
- **Why it matters:** Read as "directly before", case a refuses `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001`, because a `}` stands before the `/`. That is the command of the agents, allowed by row 8 of C013-REQ-106, C013-TS-121, BG-027 and BG-028, and those tests would show the mistake. They would not show it for `C:/Program Files (x86)/…/sdd.mjs`, `C:/work_/repo` or
  `C:/repo//pkg`: each is refused with the advice to type it from its drive letter on, which it already is. Read as "anywhere before", all of them pass, and the facts `'a /x'` and `"a$/b"`, which arrive unchanged (B-424, B-274), agree.
- **Suggested fix:** Write "anywhere before it in the path", and add an allowed row with `C:/Program Files (x86)/p/sdd.mjs` as the script to C013-TS-122. With the fix of CR-18 the first part is not needed.
- **Status:** resolved — the words are gone; the cases look at the start of the path and at single characters in it. The allowed row stands in C013-TS-122, with a second one for `../p/scripts/sdd.mjs` (`spec.md:1001-1002`).

### CR-20 — Two sentences on the marked cases do not fit the new `--cwd` rows
- **Severity:** minor
- **Refs:** C013-NFR-001, C013-IF-002, C013-TS-112
- **Evidence:**
  - "The `--cwd` case of C013-REQ-104 is not marked, because the server refuses it too, by C002-REQ-521." — `10-spec/spec.md:1123`, against "The refused rows" "with the folder `/c/repo` alone behind `--cwd` have none" — `:313-314`
  - "If its subcommand writes, it names the script" "`C:/p/scripts/sdd.mjs`, which does not exist, or ends in a usage error, or the sdd MCP server refuses it as well." — `:316-317`, against "sdd trace 001 --write --cwd '(/c/../../other'" — `:668` and "sdd trace 001 --write --cwd a=/c/repo" — `:670`
- **Why it matters:** Three of the new rows with `--cwd` lie inside the repository as read, so the server allows them and they need the mark (`:668` to `:670`). The method of C013-NFR-001 still says that such a case has none. The second decision of the corpus test finds a wrong mark, so the cost is one failed run. The second sentence
  promises more than two of these rows keep: they start the real CLI on the server with a writing subcommand and valid options. The CLI looks for the workspace upward and finds that of the fixture. Nothing is written only because the fixture has no change 001 (`tests/guards/path-corpus.json:19-27`), so the CLI stops with "Change not found". `-n/c/repo` (`:669`) does end in a usage error.
- **Suggested fix:** Let C013-NFR-001 say "A `--cwd` case with the folder `/c/repo` alone is not marked". Type the two rows with `node C:/p/scripts/sdd.mjs trace …`, as C013-TS-110 does for row 17, so that the rule on harmless cases holds without a condition on the fixture.
- **Status:** resolved — both parts as suggested: the method says "with the folder `/c/repo` alone" (`spec.md:1159`), and the five `--cwd` rows that the server allows name the script that does not exist (`spec.md:680-684`).

### CR-21 — "A letter" in cases a and b takes in letters that Git Bash may pass over
- **Severity:** major
- **Refs:** C013-REQ-104, C013-TS-112
- **Evidence:**
  - "b. starts with a letter, a digit or `.`, and holds none of `=`, `,`, `;`, `:`, `'` and `"`, as `pkg/x` and `../x` do; or" — `10-spec/spec.md:221`
  - "A letter or digit of every language, in every table of this spec" — `10-spec/spec.md:1198`
  - The record: Git Bash passes over a sign in front of a path (`@/x`, `'(/x)'`: B-412, B-423, `docs/spikes/S-09-shell-words.md:578`, `:589`). The words with a letter before the `/` that arrive unchanged all begin with a to z (B-418, B-420, `:584`, `:586`). The letter `é` was given without a `/` only (B-223, B-364, `:374`, `:525`).
- **Why it matters:** By the definition `é/c/../../other` starts with a letter, so case b lets it pass. By general knowledge (untested) Git Bash looks at single bytes and takes only A to Z, a to z and 0 to 9 for letters and digits, so it passes over `é` as it passes over `(`. Then the path is the twin of the refused
  `'(/c/../../other'`: `other` in the working folder for the guard, a folder beside the repository for the CLI. In the same way `node 'é/c/../.sdd/tools/sdd.mjs' lint 001` reaches a program below `.sdd/`. Nothing else refuses the two: no later check looks at such a letter (`src/hooks/guard-bash.ts:151-156`, `:199`). C013-TS-112 passes with this open, because none of
  its rows begins with such a letter. The list is meant to pass only what is known ("nobody has tested how these shapes combine", `10-spec/spec.md:226`), and this letter is not known. In case a only A to Z can be a drive letter.
- **Suggested fix:** Add below the cases: "Here a letter is one of A to Z in either case, and a digit one of 0 to 9", and except the three cases in the definition of "Letter, digit". Add the row `node C:/p/scripts/sdd.mjs trace 001 --write --cwd 'é/c/../../other'` to C013-TS-112, with the mark; the outlines of the plan then have 317 rows. No test of the shell is needed. The cost: a
  relative path that begins with such a letter is typed from its drive letter on, as for `_x/y`. No allowed case of today has one.
- **Status:** open

### CR-22 — Case a lets a path with a drive letter pass whatever stands behind it, and no fact covers that
- **Severity:** minor
- **Refs:** C013-REQ-104, C013-NFR-002
- **Evidence:** "a. starts with a letter, `:` and `/` or `\`, as `C:/repo/x` does;" — `10-spec/spec.md:220`, beside "nobody has tested how these shapes combine" — `:226`. The record shows that the text behind a `=` is read anew (`a=/x`: B-406, `docs/spikes/S-09-shell-words.md:572`). Its words with a drive letter are plain paths, `x:/y:/z` and `x:/c/y` (B-110, B-416, B-422, `:246`, `:582`, `:588`); none holds `=`, `,`, `;` or a quotation mark.
- **Why it matters:** `--cwd '{repo}/a=/c/../../other'` is `other` in the repository for the guard. If Git Bash read the text behind the `=` anew here too, it would be a folder beside the repository. By general knowledge (untested) Git Bash leaves a path with a drive letter alone, and the two facts with a second colon support that; hence minor. But the rule rests on it at all three
  places, and the spec states it as if it were recorded.
- **Suggested fix:** Give four words to the print script of S-09, now or as the first step of C013-T-003: `C:/x/a=/c/y`, `C:/x/a,/c/y`, `'C:/x/a;/c/y'` and `"C:/x/a'/c/y"`. If all arrive unchanged, name the facts in the text below the cases. If one changes, case a excludes that character behind the drive letter. Excluding all of them without a test would cost paths that have no other spelling.
- **Status:** open

### CR-23 — The story and the component still speak of two gaps
- **Severity:** minor
- **Refs:** C013-US-101, C013-COMP-001, C013-REQ-108
- **Evidence:** "closes gap 1 and gap 2 (ideation §2) before 0.2.0, and gives CHG-008 a reference without the two gaps" — `10-spec/spec.md:72`; "ideation §2, §4.1 G-1 to G-3, §8; Q-scope-01, Q-guardscope-01, Q-overlap-01, Q-pathform-01;" — `:77`; "refuse in every spelling the git options that write a file or start a program, the paths" — `:1361`
- **Why it matters:** C013-REQ-108 stands in both lists of IDs, but the want, the value and the sources of the story do not hold it, and the responsibility of the component leaves it out. The goal table says that the gap was found after the ideation, so the story is the place where P-01 sees at G2 that the scope has grown. The decisions Q-quotedforms-01 and Q-midslash-01 are missing
  among the sources too.
- **Suggested fix:** Add "or an option of node in the place of the script" to the want, "and the gap of Q-nodeoption-01" to the value, the three question IDs to "Traces to", and "a command with an option of node in the place of the script" to the responsibility of C013-COMP-001.
- **Status:** open

## Revision 1, closing check
Version of 2026-12-10 after round 2 of the questions log (Q-nodeoption-01, Q-midslash-01). Reviewed: cases a to c of C013-REQ-104, C013-REQ-108, CR-18 to CR-20 and the IDs linked to them (`reviewed_ids`). Result: CR-18 to CR-20 resolved; new are 0 blocker, 1 major and 2 minor.

- **Another path judged than the one used, Bash on Windows.** At the three places two kinds are left: a path that begins with a letter outside A to Z (CR-21), and, less likely, one with a drive letter and a `=`, `,`, `;` or quotation mark behind it (CR-22). Held against every changed word of the record: each starts with `/`, `-` or a sign, or holds `=`, so none passes a or b.
  `$/x` passes by case c, and other checks refuse it at each place: the script by `src/hooks/guard-bash.ts:150`, the two folders by `:199`. For `~` the record agrees (B-143, B-181). In `--cwd=<path>` the part behind the `=` is judged, and Git Bash reads that part anew, so both look at the same text.
- **A path without a `/`.** `'\\x'`, `'\\x\y'` and `'C:\x\y'` arrive unchanged (B-395, B-396, B-398), so the condition "holds a `/`" loses nothing.
- **Allowed cases of today.** None fails. The Bash cases with a script or a folder hold `C:/…`, `C:\…`, `{sdd}`, `{repo}…` (case a), `./scripts/sdd.mjs` (case b), the two plugin variables (case c) or a name without `/`. Of C013-REQ-108 only `node -v` and `node --version` have a `-` there, and both are version probes.
- **Example rows.** All give their result. C013-TS-112: 26 rows refused; the rows for `'(-n/c/…'` and `'a=(/c/…'` fail case b by their first character and by the `=`. C013-TS-122: 11 rows allowed, the two new ones by cases a and b. `~/sdd.mjs`, `~/data` and `~/repo` in C013-TS-107 and C013-TS-114 pass case c and keep the reason of step 5 or the form of step 6.
  C013-TS-121 with the plugin variables passes by case c, C013-TS-113 does not reach the rule.
- **The gap of C013-REQ-108.** Closed for every option: node takes options only before the script, each begins with `-`, and `-` and `--` alone are covered too. Behind the script every word belongs to the script. `NODE_OPTIONS=… node …` is refused as today, because its first word is not `node`. A word that the shell first turns into an option (`$'--import=…'`, a brace group) is refused by
  step 3 or by C013-REQ-102. The six rows of C013-TS-131 give their rule number, before a pipe and in PowerShell too; none needs the mark.
- **Other programs of the allowlist.** None is open in this way, by reading. ripwire and ast-grep refuse each unknown word with `-` (`src/hooks/guard-bash.ts:331`, `:355`); the one word that ast-grep does not check, the one behind `--pattern`, is taken as the pattern or ends in an error. `git` needs its verb as the second word, the version probes and the pipe entries compare whole words, and the
  folder of the Serena commands takes no word with `-` (`:227`).
- **Numbers.** 316 rows is right: C013-TS-101 32, C013-TS-102 10, C013-TS-103 4, C013-TS-106 36, C013-TS-107 46, C013-TS-109 32, C013-TS-110 38, C013-TS-112 26, C013-TS-121 52, C013-TS-122 11, C013-TS-123 23, C013-TS-131 6. 84 places is right: 9 + 36 + 18 + 4 + 2 + 12 + 3.
- **Places of C013-REQ-108.** Goal table, callers, rule numbers, row 3 of C013-REQ-105, coverage, C013-NFR-001, "Script word", step 3, C013-DOD-001 and DOD-G-06 agree. What is missing is CR-23.

For the conductor, no findings:

- D-001 to D-004 are still open in `change.md`; Q-midslash-01 is the answer for D-004. The record still asks "whether Q-pathform-01 settles it" (`docs/spikes/S-09-shell-words.md:1502`).
- Case b of C010-REQ-506 excepts "letter" in the same way as CR-21. There only a text can be spoiled, so nothing follows for safety.

## Revision 1, re-review
Version of 2026-12-10 after the fixes of Revision 1, with the answer to D-004. Reviewed: CR-14 to CR-17, cases a to c of C013-REQ-104, row 7 of C013-REQ-106 and the IDs linked to them.
Result: CR-14 to CR-17 resolved; new are 0 blocker, 1 major and 2 minor.

- **Changed words of the record.** All fall under a case, read with "anywhere before it". Case a: B-099 to B-113 (for `--cwd=` the part behind the `=` is judged), B-166 to B-172, B-393, B-399, B-400, B-409 to B-411, B-413, B-414, B-421, and beyond a leading `/` B-394, B-412, B-415, B-423.
  Case b: B-401, B-402, B-407. Case c: B-401, B-402, B-406, B-415. At other places row 7 covers each of them. What the record does not hold is CR-18.
- **Unchanged words.** `HEAD:/x`, `x:/y:/z`, `s/a/b/`, `../x`, `a/b` and `'a /x'` pass at the three places too. `-L1,5:/x` and `--x=~/y` fall under case b there; no path looks like this, so nothing is lost.
- **Example rows with a path.** All give their result and reason. `~/repo`, `~/data` and `~/sdd.mjs` in C013-TS-107 and C013-TS-114 are no path of C013-REQ-104, because case a excepts the `~`, so they keep the reason of step 5 or the form of step 6. `{repo}` is a path with a drive letter. The four rows of C013-TS-113
  do not reach step 2 or are judged with `windows: false`. The nine rows of C013-TS-122 name none of the three places. The six new rows of C013-TS-112 fall under a (four), b and c (one each).
- **The mark `form_only`.** The opening of Acceptance (`spec.md:313-314`) agrees with C013-IF-002: the two script rows and the three `--cwd` rows are allowed without a shell and get the mark; `@/c/fx-data` lies inside the repository as read, so C002-REQ-517 refuses it and it has none. C013-NFR-001 lags behind (CR-20).
- **Allowed cases of today.** None falls under a, b or c at one of the three places, if "before it" means anywhere (CR-19).
- **Number of rows.** 306 is right: C013-TS-101 32, C013-TS-102 10, C013-TS-103 4, C013-TS-106 36, C013-TS-107 46, C013-TS-109 32, C013-TS-110 38, C013-TS-112 24, C013-TS-121 52, C013-TS-122 9, C013-TS-123 23.

For the conductor, no findings (both settled in round 2 of the questions log):

- D-004 had no answer in the questions log of this phase.
- **A gap outside that review, by reading, not run.** The test of the script word takes `--import=./.sdd/tools/sdd.mjs` for a script, because only the part behind the last `/` counts, and looks for it in a folder named `--import=.`, not in `.sdd/` (`src/hooks/guard-bash.ts:147-156`). Node.js would load the file below `.sdd/`.
  `--require=` has the same shape. It deserved a decision of its own, which is now C013-REQ-108.

## Revision 1
Version of 2026-12-10 in revision, after "Refuse both forms" (Q-quotedforms-01). Reviewed: rows 16 and 17 of C013-REQ-103 and the IDs linked to them: C013-REQ-103, C013-REQ-105 to C013-REQ-107, C013-NFR-001, C013-IF-001, C013-US-101, C013-US-102,
C013-AC-103.1, C013-AC-103.2, C013-AC-105.1 to C013-AC-105.3, C013-AC-106.1, C013-AC-107.1, C013-TS-109 to C013-TS-111, C013-TS-115, C013-TS-116, C013-TS-118, C013-TS-120, C013-TS-123, C013-TS-125, C013-TS-127, C013-TS-129, C013-TS-130, C013-DOD-001 to C013-DOD-004.
Result: CR-12 and CR-13 resolved; new are 0 blocker, 1 major and 3 minor.

- **Facts of letters C and D.** All facts of PowerShell are covered: P-292 to P-294, P-318 and P-455 to P-457 by row 16, P-299, P-302, P-321 and P-463 to P-466 by row 17. The
  five facts of D-004 (B-394, B-407, B-412, B-415, B-423) concern Git Bash and are not part of this revision. The neighbours that arrive unchanged pass: `'~x'`, `'~x/y'`, `'~/a b'`,
  `'a ~/b'`, `'--%x'` (P-295 to P-298, P-303, P-458), and `'~/x'` with `node <path>` (P-459 to P-462).
- **Refused although unchanged in places.** Row 16 says it ("if `sdd` starts from a `.ps1` file, PowerShell 7"). Row 17 does not (CR-16).
- **New example rows.** All 17 give the expected result and reason. C013-TS-110: 7 rows denied with `GUARD-BASH-001` in step 6; step 5 finds no `--cwd` in the last one, because
  `x --cwd C:/other` is one word as read. C013-TS-115: row 4 stands before rows 6 and 8, so `--%` is named in each of the three. C013-TS-129: row 6 before row 8.
  C013-TS-118: both words typed again pass, since row 16 does not hold for `node`. C013-TS-123: none of the three words is a form.
- **Existing rows with `~` or `--%`.** C013-TS-109 asserts no reason, so its rows 3 and 4 stay true. C013-TS-116 holds `#` for row 3 and `--` for row 4, not the two words. C013-TS-120, C013-TS-125 and
  C013-TS-130 hold neither. The `~` in C013-TS-123 stands inside a word or a text with blanks. `sdd lint 001 --%x` keeps the advice of row 8, and `'--%x'` works (P-303).
- **Sentences on single quotes.** Searched in `spec.md`, `dod.md`, `plan.md` and `handoff.md`. Row 8 of C013-REQ-105 is reached by neither word behind `sdd`, and by `~` only behind
  `node <path>`, where the quotes keep it. Only C013-REQ-107 with C013-TS-127 is wrong (CR-14).
- **C010-REQ-506 and C010-TS-520.** They agree and need no change. Row 2 there takes every row of C013-REQ-103 "its rows 9, 14 and 15 excepted", so rows 16 and 17 come in by themselves and get
  the file form. `--%` as the note stays "file form"; `a --% b` is "the row that C013-REQ-105 gives", now row 4; `'a --% b'` stays allowed, because the word as read is not `--%`.
- **Counts.** None of the 197 allowed cases holds one of the two words in PowerShell. Count (c) asks for row 16 with the first word `sdd`, and C013-TS-110 has it.
- **Considered and not a finding.** An unquoted `~/x` behind `sdd` now takes two tries: first `node <path>`, then single quotes. The spec says so (`spec.md:244-245`), and other
  commands with two forms behave alike (C013-TS-119).

## Re-review 1 and checks of the first review
Both sections stand unchanged in this file at commit `580bf22`, the version that P-01 approved with G2, under "Re-review 1" and "Checks of the first review".

## Rubric
State after the closing check of Revision 1. "First review" marks a row that neither the fixes nor the revision touch.

| Rubric | Item | Result |
|---|---|---|
| stories | S1 Persona defined | pass: first review |
| stories | S2 Value stated | CR-23 |
| stories | S3 INVEST | pass: first review |
| stories | S4 At least one requirement | pass |
| stories | S5 Out of scope stated | pass: first review |
| stories | S6 Traces to the ideation | CR-23 |
| requirements | R1 Singular outcome | pass: C013-REQ-108 has one outcome, the refusal, with the two numbers of today |
| requirements | R2 Testable | pass |
| requirements | R3 Unambiguous | CR-21; CR-1, CR-3, CR-4, CR-10, CR-13, CR-17 and CR-19 resolved |
| requirements | R4 EARS pattern | pass |
| requirements | R5 Implementation-free | pass: code names stand in rationale, notes and interfaces only |
| requirements | R6 Complete | CR-21, CR-22; CR-2, CR-4, CR-9 and CR-18 resolved |
| requirements | R7 Consistent | pass: CR-6, CR-7, CR-12, CR-14, CR-15 and CR-20 resolved |
| requirements | R8 Feasible | pass: cases a to c and C013-REQ-108 compare text only |
| requirements | R9 Necessary | pass: CR-5 and CR-8 resolved; C013-REQ-108 rests on Q-nodeoption-01, cases a to c on Q-midslash-01 |
| requirements | R10 Units and limits | pass: the only values are counts |
| requirements | R11 Delta and evidence | pass: CR-16 resolved; all ADDED, no living statement becomes false, C013-REQ-108 included |
| requirements | R12 Priority | pass |
| NFRs | N1 Category | pass |
| NFRs | N2 Metric with unit | pass: CR-11 resolved; count (c) names C013-REQ-108 |
| NFRs | N3 Threshold | pass |
| NFRs | N4 Method and environment feasible | pass: CR-4 and CR-20 resolved; zsh from documentation, as REF-WIN has none |
| NFRs | N5 Covered by a DoD item | pass |
| acceptance | A1 Criterion and scenario for each requirement | pass: C013-AC-108.1 with C013-TS-131 |
| acceptance | A2 Observable and concrete | pass: characters that do not show have names |
| acceptance | A3 One behaviour per scenario | pass: one outline for each row of reasons |
| acceptance | A4 Error and abuse cases | CR-21 (no row that begins with such a letter); CR-1, CR-2, CR-3, CR-15 and CR-18 resolved |
| acceptance | A5 `n/a` cells justified | pass |
| domain, interfaces, architecture | D1 Entities | n/a: no entity |
| domain, interfaces, architecture | D2 Lifecycles | n/a: no state machine |
| domain, interfaces, architecture | D3 Interfaces parse and name errors | pass: CR-1, CR-2 and CR-17 resolved; step 3 holds C013-REQ-108 |
| domain, interfaces, architecture | D4 Components | CR-23 |
| domain, interfaces, architecture | D5 Decisions with alternatives | pass: "Points settled in this spec" and Q-ids, enough for the lite profile |
| DoD and index | O1 Every REQ and NFR covered | pass: C013-DOD-001 counts C013-TS-131 and covers C013-REQ-108 |
| DoD and index | O2 Evidence types fit | pass: CR-6, CR-11, CR-12 and CR-14 resolved |
| DoD and index | O3 Global items referenced | pass: DOD-G-06 counts eight requirements |
| DoD and index | X1 Index is navigation only | n/a: a lite change has no index |
