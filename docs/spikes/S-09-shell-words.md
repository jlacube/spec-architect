---
spike: S-09
target: claude-code, copilot (shells of the tools Bash and PowerShell)
date: 2026-12-10
host_versions: { git-bash: "5.2.26(1)-release", git: "2.45.1.windows.1", windows-powershell: "5.1.26100.9818", powershell: "7.6.11", node: "22.22.3" }
outcomes:
  rows_harmless_in_every_shell: none          # list B
  forms_that_join_a_table: 3                  # list C, all for PowerShell; two became rows 16 and 17
  defects_opened: [D-001, D-002, D-003, D-004] # list D, on C013-REQ-105 and C013-REQ-106
  facts_without_a_result: 0
---

# S-09 — What the shells make of a typed word (C013-T-001)

**Status:** complete. The record that C013-NFR-002 asks for before the first change of `src/hooks/guard-bash.ts` by CHG-013.

**In short**

- Every row of C013-REQ-102, C013-REQ-103 and C013-REQ-104 is rewritten by at least one shell, version or start file. No row can go.
- The letters refer to the spec that was approved when the facts were run (G2 of commit `580bf22`). A revision after D-001 and D-002 takes up what they found.
- PowerShell still reads two words when they are quoted: `~` and `--%`. In double quotes they are forms that no row names, so they join the
  table of C013-REQ-103 (section 4, list C). In single quotes they are what a reason is to advise, so a defect decides (list D).
- Git Bash also rewrites a `/` that stands behind some characters inside a word. No row names it, so a defect decides (list D).
- Every command that the corpus allows at commit `b72a877` for an Architect agent in Bash or PowerShell, and every example of C013-REQ-106, arrives
  as the guard reads it. The exceptions are the two plugin variables, which are meant to be replaced, and paths of row 7, which are settled.

## 1. Method

- **Words.** `docs/spikes/s09/print-words.mjs` prints the words it gets as one line of JSON and does nothing else. It stands in the place of the
  program: `{P}` in a typed command is its start.
- **Facts.** `docs/spikes/s09/facts.json` holds each typed command with the row it belongs to and the words that the guard of commit `b72a877`
  reads (`tokenise()`). The commands come from the scenarios C013-TS-106, 107, 109, 110, 112, 118, 121, 122 and 123, from the allowed cases
  of the corpus, and from lists of characters that no row names. A pipe behind the command of an example is left out. 36 of the 197 allowed
  cases have no fact of their own: most are the same command once `{P}` stands for the program, the others are calls that no Architect agent makes.
- **Run.** `node docs/spikes/s09/run-facts.mjs` gives each command to its shell in a scratch folder outside the repository, with the same five
  small files in each working folder, and removes the folder at the end. Results: `docs/spikes/s09/results/`, one file per shell and version.
- **Start files.** A local package with `print-words.mjs` as its command was installed with
  `npm install --global --prefix <scratch> --offline`. npm wrote `print-words.ps1` and `print-words.cmd`; both are started by their full names.
- **PowerShell facts** run in both versions. A command that starts with `sdd` runs from all three starts, one that starts with `node` from
  `node <path>` only.

**Start lines.** Claude Code 2.1.341 was asked in a session how it starts its two tools (`$BASH_EXECUTION_STRING`, `GetCommandLineArgs()`):
`bash -c -l "… eval '<command>' …"`, and `pwsh -NoProfile -NonInteractive -ExecutionPolicy Bypass -Command "…; Invoke-Expression -Command <text
of an environment variable>"`. Neither is interactive. The runner does the same, with two differences: without `-l`, and without the shell
options of `~/.bashrc`, which Claude Code takes over (Z-002):

| Shell | Start line |
|---|---|
| Bash | `"C:/Program Files/Git/bin/bash.exe" -c "eval '<command>'"`, with every `\` and `"` escaped for `bash.exe` |
| Windows PowerShell 5.1 | `"C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe" -NoProfile -NonInteractive -ExecutionPolicy Bypass -Command "$c = $env:S09_COMMAND; $env:S09_COMMAND = $null; Invoke-Expression -Command $c"` |
| PowerShell 7 | the same with `"C:/Program Files/PowerShell/7/pwsh.exe"` |
| PowerShell, the facts with U+0000 a second time | `… -NoProfile -NonInteractive -EncodedCommand <command in base64>`, because neither a command line nor an environment variable can hold the character |
| git | the Bash of the first row, `-c <command>`, in a scratch repository |

- **Git part.** Two scratch repositories with a configuration of their own (no user or system configuration); both name the pager script as their
  external diff. The first has two commits. The commit of the second is empty, and an untracked file there holds the searched word. The script
  `s09-pager` only writes its words into a file of the scratch folder. "Program ran" means that this file appeared. The pager spellings run in
  the second repository once more with the configuration of the user, whose content is not recorded.
- **zsh part.** Nothing was started, because REF-WIN has no zsh. The answers are sentences of the documentation. The host asked about is Claude Code. Copilot was not
  looked up: the guard judges its terminal tool as PowerShell on every system (C013-REQ-107, statement 3).
- **What counts as a result.** A run in which the shell starts no program counts only for the commands that `facts.json` marks with `no_words`, such as
  one with an open quotation mark. A shell or a git that did not start or was stopped is no result.

## 2. What the shells do

### Bash

- **Carriage return (C013-REQ-102, row 9).** The Bash of Git for Windows drops it everywhere, in both kinds of quotes too: `"--out<CR>put=x.txt"`
  arrives as `--output=x.txt` (B-036, B-087 to B-092). So the suspicion of review CR-4 is true. A backslash before CR and LF in double
  quotes goes as well (B-061, B-091).
- **White space at the end (row 8).** A no-break space and U+FEFF belong to the last word (B-029, B-079, B-096). A carriage return at the end is dropped.
- **Paths (C013-REQ-104).** Git Bash rewrites a leading `/` in quotes or not, escaped, and behind `=` (B-099 to B-113). It also does so for a `/`
  that stands inside a word behind `$`, `,`, `@`, `(` or an option letter, as in `-n/x` (B-394, B-407, B-412, B-415, B-423; defect D-004). Behind a `:`, as in
  `HEAD:/x` and `-L1,5:/x`, and behind a letter or a `.` it arrives unchanged.
- **Brace groups (row 5).** A `}` closes a group only behind a `,` or `..`; Bash reads past an earlier one (B-590 to B-594).
- **`!`** arrives unchanged in every spelling (B-082 to B-086), as ideation §10 assumes.
- **`$+`, `$=`, `$^`, `$~` and a leading `=`** arrive unchanged in Bash. They are rewritten by zsh only (section 3, zsh).

### PowerShell

- **Outside quotes (C013-REQ-103, row 2).** `$`, `,` and the white space tested between two words (U+00A0, U+2003, U+3000, U+2028, U+0085) are rewritten;
  U+FEFF stays a part of the word (P-061). `*`, `?`, `[`, `]`, the typographic dashes, `✓`, `€` and
  `§` arrive unchanged in both versions, so their refusal is a precaution of the list turned round, not a found fact.
- **`,`:** `001,002` arrives as `1,2` in Windows PowerShell 5.1 and as `1 2` from a `.ps1` file (P-013).
- **`~` (row 3)** is replaced by PowerShell 7 only, from every start file.
- **`--` (row 4)** is dropped in front of a `.ps1` file only (P-023). `--%` is dropped with `node` and before a `.cmd` file.
- **`-x.y`** is split into `-x` and `.y` everywhere, `-x:y` from a `.ps1` file only, and `-x:` alone is a syntax error (row 5).
- **Quotes inside a word (row 6)** split only a word that begins with a quote, or with a full stop directly before one (P-467 to P-470). `a'b'c`, `--x='y z'` and `--x="y"` arrive whole.
- **Typographic quotation marks (rows 7a, 7b)** end a quoted part of their own kind; in the other kind they arrive unchanged.
- **`"` in the text, the empty word, `\` at the end (rows 8 to 10).** Windows PowerShell 5.1 loses them. PowerShell 7 hands all three on unchanged
  to `node` and to a `.ps1` file; before a `.cmd` file it still loses the `"` and the empty word.
- **`.cmd` file (rows 11 to 13).** `&` cuts the word, `>` writes a file, `^` goes, `|` and `<` end in an error; in a word with a blank all five arrive
  unchanged. `%NAME%` is replaced in quotes too, also where the two `%` stand in two words (P-068). A line feed ends the command line, and a carriage return is dropped.
  The nine other control characters that were tested arrive unchanged.
- **U+0000 (row 14)** ends the command line of the program in both versions (P-063, P-064). As Claude Code starts PowerShell it cannot be given at all.
- **Numbers.** `001`, `0x1F`, `1kb` and the other numbers arrive as typed, from a `.ps1` file too.

### git

- **`--output`** writes the file for `log`, `show`, `diff` and `blame`. git 2.45.1 accepts no shortened form of it, and none of `--ext-diff` (G-003 to
  G-018, G-027 to G-042). Row 1 refuses them all the same, as decided in C013-REQ-101.
- **Pager of `git grep`.** `-nO…`, `-5O…`, `-inO…`, `--open=…` and `--op=…` start the program (G-045 to G-051). This is gap 1 as it stands today.
  `--o=…` is ambiguous and starts nothing.
- **`git diff` runs a configured external diff without any option** (G-043), as C013-REQ-107, statement 3, says.
- **Empty repository.** With no tracked file no pager and no external diff starts, although an untracked file holds the searched word, with the configuration of the
  repository (G-067 to G-075). With the configuration of the user no pager starts either (G-076 to G-081); the external diff was not run that way. This is the first fact of "Check before the OpenCode replay" in
  `plan.md`, so the replay may run.

## 3. Facts

The last column is the letter of "What a result of the record leads to" (`plan.md`): **A** rewritten as the row says, or an allowed spelling that
arrives unchanged: nothing more to do. **B** harmless here; the row is built all the same. **C** rewritten, and no row, no example of C013-REQ-106, no allowed case and no reason holds it: it
joins the table. **D** an allowed or an advised spelling that is rewritten: defect. **E** a path of row 7 of C013-REQ-106: the `/` stands at the start of the word or behind its `=`. **F** git or
zsh: no rule changes. **–** is no letter of the plan: a start line that no host of this repository uses (section 5). `=` means: the program got exactly the
words as read. Typed commands and words stand as in a JSON text, so `\"` is a `"` and `\\` is one backslash.

### Bash

**Rows of C013-REQ-102**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-001 | 102 row 1 | `{P} lint \"$CHANGE\"` | `["lint","$CHANGE"]` | `["lint",""]` | A |
| B-002 | 102 row 1 | `{P} . --callers=$NAME` | `[".","--callers=$NAME"]` | `[".","--callers="]` | A |
| B-003 | 102 row 1 | `{P} run --pattern \"f($A)\"` | `["run","--pattern","f($A)"]` | `["run","--pattern","f()"]` | A |
| B-004 | 102 row 1 | `{P} log $REF` | `["log","$REF"]` | `["log"]` | A |
| B-005 | 102 row 2 | `{P} $'install' copilot` | `["$install","copilot"]` | `["install","copilot"]` | A |
| B-006 | 102 row 2 | `{P} . --callers=$'createIntent'` | `[".","--callers=$createIntent"]` | `[".","--callers=createIntent"]` | A |
| B-007 | 102 row 2 | `{P} run --pattern 'x' $'--update-all'` | `["run","--pattern","x","$--update-all"]` | `["run","--pattern","x","--update-all"]` | A |
| B-008 | 102 row 2 | `{P} log $'--outp=x.txt'` | `["log","$--outp=x.txt"]` | `["log","--outp=x.txt"]` | A |
| B-009 | 102 row 3 | `{P} \"ins\\\ntall\" copilot` | `["ins\\\ntall","copilot"]` | `["install","copilot"]` | A |
| B-010 | 102 row 3 | `{P} . --callers=\"create\\\nIntent\"` | `[".","--callers=create\\\nIntent"]` | `[".","--callers=createIntent"]` | A |
| B-011 | 102 row 3 | `{P} run --pattern \"f(\\\nx)\"` | `["run","--pattern","f(\\\nx)"]` | `["run","--pattern","f(x)"]` | A |
| B-012 | 102 row 3 | `{P} log \"--ou\\\ntp=x.txt\"` | `["log","--ou\\\ntp=x.txt"]` | `["log","--outp=x.txt"]` | A |
| B-013 | 102 row 4 | `{P} lint 00*` | `["lint","00*"]` | `["lint","001","002"]` | A |
| B-014 | 102 row 4 | `{P} src/* --callers=createIntent` | `["src/*","--callers=createIntent"]` | `["src/a.ts","src/b.ts","--callers=createIntent"]` | A |
| B-015 | 102 row 4 | `{P} run --pattern 'x' src/*.ts` | `["run","--pattern","x","src/*.ts"]` | `["run","--pattern","x","src/a.ts","src/b.ts"]` | A |
| B-016 | 102 row 4 | `{P} diff *` | `["diff","*"]` | `["diff","001","002","a.ts","src"]` | A |
| B-017 | 102 row 5 | `{P} {lint,install} copilot` | `["{lint,install}","copilot"]` | `["lint","install","copilot"]` | A |
| B-018 | 102 row 5 | `{P} . --callers={a,b}` | `[".","--callers={a,b}"]` | `[".","--callers=a","--callers=b"]` | A |
| B-019 | 102 row 5 | `{P} run --pattern 'x' {src,lib}` | `["run","--pattern","x","{src,lib}"]` | `["run","--pattern","x","src","lib"]` | A |
| B-020 | 102 row 5 | `{P} diff --out{put,}=x.txt` | `["diff","--out{put,}=x.txt"]` | `["diff","--output=x.txt","--out=x.txt"]` | A |
| B-021 | 102 row 6 | `{P} lint 001 --cwd ~/repo` | `["lint","001","--cwd","~/repo"]` | `["lint","001","--cwd","<scratch>/home/repo"]` | A |
| B-022 | 102 row 6 | `{P} ~/src --callers=createIntent` | `["~/src","--callers=createIntent"]` | `["<scratch>/home/src","--callers=createIntent"]` | A |
| B-023 | 102 row 6 | `{P} run --pattern 'x' ~/src` | `["run","--pattern","x","~/src"]` | `["run","--pattern","x","<scratch>/home/src"]` | A |
| B-024 | 102 row 6 | `{P} diff ~/a.ts` | `["diff","~/a.ts"]` | `["diff","<scratch>/home/a.ts"]` | A |
| B-025 | 102 row 7 | `{P} archive 001 --cwd C:/fx/repo/../other-repo # --dry-run` | `["archive","001","--cwd","C:/fx/repo/../other-repo","#","--dry-run"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | A |
| B-026 | 102 row 7 | `{P} --callers=createIntent #src` | `["--callers=createIntent","#src"]` | `["--callers=createIntent"]` | A |
| B-027 | 102 row 7 | `{P} run --pattern 'x' #src` | `["run","--pattern","x","#src"]` | `["run","--pattern","x"]` | A |
| B-028 | 102 row 7 | `{P} log #12` | `["log","#12"]` | `["log"]` | A |
| B-029 | 102 row 8 | `{P} lint 001\u00A0` | `["lint","001"]` | `["lint","001\u00A0"]` | A |
| B-030 | 102 row 8 | `{P} . --callers=createIntent\u00A0` | `[".","--callers=createIntent"]` | `[".","--callers=createIntent\u00A0"]` | A |
| B-031 | 102 row 8 | `{P} run --pattern 'x' src\u00A0` | `["run","--pattern","x","src"]` | `["run","--pattern","x","src\u00A0"]` | A |
| B-032 | 102 row 8 | `{P} log\u00A0` | `["log"]` | `["log\u00A0"]` | A |
| B-033 | 102 row 9 | `{P} lint \"ins\rtall\"` | `["lint","ins\rtall"]` | `["lint","install"]` | A |
| B-034 | 102 row 9 | `{P} . --callers='a\rb'` | `[".","--callers=a\rb"]` | `[".","--callers=ab"]` | A |
| B-035 | 102 row 9 | `{P} run --pattern 'a\u001bb'` | `["run","--pattern","a\u001bb"]` | = | B |
| B-036 | 102 row 9 | `{P} diff \"--out\rput=x.txt\"` | `["diff","--out\rput=x.txt"]` | `["diff","--output=x.txt"]` | A |
| B-037 | 102 row 1 | `{P} log --grep=\"$5\"` | `["log","--grep=$5"]` | `["log","--grep="]` | A |
| B-038 | 102 row 1 | `{P} log --grep=\"$_\"` | `["log","--grep=$_"]` | `["log","--grep=<path>"]` | A |
| B-039 | 102 row 1 | `{P} log --grep=\"$\u00E9\"` | `["log","--grep=$\u00E9"]` | = | B |
| B-040 | 102 row 1 | `{P} log --grep=\"${x}\"` | `["log","--grep=${x}"]` | `["log","--grep="]` | A |
| B-041 | 102 row 1 | `{P} log --grep=\"$[1+1]\"` | `["log","--grep=$[1+1]"]` | `["log","--grep=2"]` | A |
| B-042 | 102 row 1 | `{P} log --grep=\"$@\"` | `["log","--grep=$@"]` | `["log","--grep="]` | A |
| B-043 | 102 row 1 | `{P} log --grep=\"$*\"` | `["log","--grep=$*"]` | `["log","--grep="]` | A |
| B-044 | 102 row 1 | `{P} log --grep=\"$#\"` | `["log","--grep=$#"]` | `["log","--grep=0"]` | A |
| B-045 | 102 row 1 | `{P} log --grep=\"$?\"` | `["log","--grep=$?"]` | `["log","--grep=0"]` | A |
| B-046 | 102 row 1 | `{P} log --grep=\"$-\"` | `["log","--grep=$-"]` | `["log","--grep=hBc"]` | A |
| B-047 | 102 row 1 | `{P} log --grep=\"$$\"` | `["log","--grep=$$"]` | `["log","--grep=<number>"]` | A |
| B-048 | 102 row 1 | `{P} log --grep=\"$!\"` | `["log","--grep=$!"]` | `["log","--grep="]` | A |
| B-049 | 102 row 1 | `{P} log --grep=\"$+\"` | `["log","--grep=$+"]` | = | F |
| B-050 | 102 row 1 | `{P} log --grep=\"$=\"` | `["log","--grep=$="]` | = | F |
| B-051 | 102 row 1 | `{P} log --grep=\"$^\"` | `["log","--grep=$^"]` | = | F |
| B-052 | 102 row 1 | `{P} log --grep=\"$~\"` | `["log","--grep=$~"]` | = | F |
| B-053 | 102 row 1 | `{P} log --grep='in '$HOME` | `["log","--grep=in $HOME"]` | `["log","--grep=in <scratch>/home"]` | A |
| B-054 | 102 row 1 | `{P} log --grep=\"'$x'\"` | `["log","--grep='$x'"]` | `["log","--grep=''"]` | A |
| B-055 | 102 row 1 | `{P} log --grep=\"\\\\$x\"` | `["log","--grep=\\$x"]` | `["log","--grep=\\"]` | A |
| B-056 | 102 row 1 | `{P} log --grep=\\\\$x` | `["log","--grep=\\$x"]` | `["log","--grep=\\"]` | A |
| B-057 | 102 row 1 | `{P} log \"${CLAUDE_PLUGIN_DATA}\"` | `["log","${CLAUDE_PLUGIN_DATA}"]` | `["log","C:/fx/data"]` | A |
| B-058 | 102 row 1 | `{P} lint \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\"` | `["lint","${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs"]` | `["lint","C:/fx/plugin/scripts/sdd.mjs"]` | A |
| B-059 | 102 row 1 | `{P} \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" lint \"${CLAUDE_PLUGIN_ROOT}\"` | `["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs","lint","${CLAUDE_PLUGIN_ROOT}"]` | `["C:/fx/plugin/scripts/sdd.mjs","lint","C:/fx/plugin"]` | A |
| B-060 | 102 row 2 | `{P} log --grep=$\"text\"` | `["log","--grep=$text"]` | `["log","--grep=text"]` | A |
| B-061 | 102 row 3, 9 | `{P} log \"--ou\\\r\ntp=x.txt\"` | `["log","--ou\\\r\ntp=x.txt"]` | `["log","--outp=x.txt"]` | A |
| B-062 | 102 row 4 | `{P} grep x -- src/?.ts` | `["grep","x","--","src/?.ts"]` | `["grep","x","--","src/a.ts","src/b.ts"]` | A |
| B-063 | 102 row 4 | `{P} log -- [ab].ts` | `["log","--","[ab].ts"]` | `["log","--","a.ts"]` | A |
| B-064 | 102 row 4 | `{P} log -- \"src\"/*.ts` | `["log","--","src/*.ts"]` | `["log","--","src/a.ts","src/b.ts"]` | A |
| B-065 | 102 row 4 | `{P} log --format=%G?` | `["log","--format=%G?"]` | = | B |
| B-066 | 102 row 4 | `{P} log -- *.ts` | `["log","--","*.ts"]` | `["log","--","a.ts"]` | A |
| B-067 | 102 row 5 | `{P} log {1..3}` | `["log","{1..3}"]` | `["log","1","2","3"]` | A |
| B-068 | 102 row 5 | `{P} show HEAD@{1..2}` | `["show","HEAD@{1..2}"]` | `["show","HEAD@1","HEAD@2"]` | A |
| B-069 | 102 row 5 | `{P} log {a{b,c}}` | `["log","{a{b,c}}"]` | `["log","{ab}","{ac}"]` | A |
| B-070 | 102 row 5 | `{P} log a{b,\"c\"}` | `["log","a{b,c}"]` | `["log","ab","ac"]` | A |
| B-071 | 102 row 6 | `{P} log ~` | `["log","~"]` | `["log","<scratch>/home"]` | A |
| B-072 | 102 row 6 | `{P} log a=~/x` | `["log","a=~/x"]` | `["log","a=<scratch>/home/x"]` | A |
| B-073 | 102 row 6 | `{P} log a+=~/x` | `["log","a+=~/x"]` | `["log","a+=<scratch>/home/x"]` | A |
| B-074 | 102 row 6 | `{P} log a=x:~/y` | `["log","a=x:~/y"]` | `["log","a=x:<scratch>/home/y"]` | A |
| B-075 | 102 row 6 | `{P} ~/sdd.mjs lint 001` | `["~/sdd.mjs","lint","001"]` | `["<scratch>/home/sdd.mjs","lint","001"]` | A |
| B-076 | 102 row 6 | `{P} log =ls` | `["log","=ls"]` | = | F |
| B-077 | 102 row 8 | `\u00A0{P} log` | `["log"]` | `no words, exit 127` | A |
| B-078 | 102 row 8 | `{P} log \| {P} -5\u00A0` | `["-5"]` | `["-5\u00A0"]` | A |
| B-079 | 102 row 8 | `{P} lint 001\uFEFF` | `["lint","001"]` | `["lint","001\uFEFF"]` | A |
| B-080 | 102 row 8 | `{P} lint 001\u00A0 ` | `["lint","001"]` | `["lint","001\u00A0"]` | A |
| B-081 | 102 row 8, 9 | `{P} lint 001\r` | `["lint","001"]` | = | B |

**Exclamation mark (no form: no interactive mode)**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-082 | ! | `{P} log !x` | `["log","!x"]` | = | A |
| B-083 | ! | `{P} log \"a!b\"` | `["log","a!b"]` | = | A |
| B-084 | ! | `{P} log a!b` | `["log","a!b"]` | = | A |
| B-085 | ! | `{P} log !!` | `["log","!!"]` | = | A |
| B-086 | ! | `{P} log \"!x\"` | `["log","!x"]` | = | A |

**Characters that Git Bash may drop or read as a blank**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-087 | carriage return, single quotes | `{P} log 'a\rb'` | `["log","a\rb"]` | `["log","ab"]` | A |
| B-088 | carriage return, double quotes | `{P} log \"a\rb\"` | `["log","a\rb"]` | `["log","ab"]` | A |
| B-089 | carriage return, no quotes | `{P} log a\rb` | refused today | `["log","ab"]` | A |
| B-090 | backslash, CR, LF, single quotes | `{P} log 'a\\\r\nb'` | `["log","a\\\r\nb"]` | `["log","a\\\nb"]` | A |
| B-091 | backslash, CR, LF, double quotes | `{P} log \"a\\\r\nb\"` | `["log","a\\\r\nb"]` | `["log","ab"]` | A |
| B-092 | backslash, CR, LF, no quotes | `{P} log a\\\r\nb` | refused today | `["log","ab"]` | A |
| B-093 | no-break space, single quotes | `{P} log 'a\u00A0b'` | `["log","a\u00A0b"]` | = | A |
| B-094 | no-break space, double quotes | `{P} log \"a\u00A0b\"` | `["log","a\u00A0b"]` | = | A |
| B-095 | no-break space, no quotes | `{P} log a\u00A0b` | `["log","a\u00A0b"]` | = | A |
| B-096 | U+FEFF at the end | `{P} log\uFEFF` | `["log"]` | `["log\uFEFF"]` | A |
| B-097 | carriage return at the end | `{P} log\r` | `["log"]` | = | B |
| B-098 | CR and LF at the end | `{P} log x\r\n` | `["log","x"]` | = | B |

**Places of C013-REQ-104**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-099 | 104 script | `{P} /c/p/scripts/sdd.mjs lint 001` | `["/c/p/scripts/sdd.mjs","lint","001"]` | `["C:/p/scripts/sdd.mjs","lint","001"]` | A |
| B-100 | 104 script | `{P} \"/c/p/scripts/sdd.mjs\" lint 001` | `["/c/p/scripts/sdd.mjs","lint","001"]` | `["C:/p/scripts/sdd.mjs","lint","001"]` | A |
| B-101 | 104 script | `{P} '/c/p/scripts/sdd.mjs' lint 001` | `["/c/p/scripts/sdd.mjs","lint","001"]` | `["C:/p/scripts/sdd.mjs","lint","001"]` | A |
| B-102 | 104 script | `{P} \\/c/p/scripts/sdd.mjs lint 001` | `["/c/p/scripts/sdd.mjs","lint","001"]` | `["C:/p/scripts/sdd.mjs","lint","001"]` | A |
| B-103 | 104 script | `{P} /c/repo/.sdd/tools/sdd.mjs lint 001` | `["/c/repo/.sdd/tools/sdd.mjs","lint","001"]` | `["C:/repo/.sdd/tools/sdd.mjs","lint","001"]` | A |
| B-104 | 104 script | `{P} '/c/p/scripts\\sdd.mjs' lint 001` | `["/c/p/scripts\\sdd.mjs","lint","001"]` | `["C:/p/scripts/sdd.mjs","lint","001"]` | A |
| B-105 | 104 --cwd | `{P} trace 001 --write --cwd /c/repo` | `["trace","001","--write","--cwd","/c/repo"]` | `["trace","001","--write","--cwd","C:/repo"]` | A |
| B-106 | 104 --cwd | `{P} trace 001 --write --cwd=/c/repo` | `["trace","001","--write","--cwd=/c/repo"]` | `["trace","001","--write","--cwd=C:/repo"]` | A |
| B-107 | 104 --cwd | `{P} trace 001 --write \"--cwd=/c/repo\"` | `["trace","001","--write","--cwd=/c/repo"]` | `["trace","001","--write","--cwd=C:/repo"]` | A |
| B-108 | 104 --cwd | `{P} trace 001 --write --cwd=\"/c/repo\"` | `["trace","001","--write","--cwd=/c/repo"]` | `["trace","001","--write","--cwd=C:/repo"]` | A |
| B-109 | 104 --cwd | `{P} trace 001 --write --cwd C:/fx/repo --cwd /c/repo` | `["trace","001","--write","--cwd","C:/fx/repo","--cwd","/c/repo"]` | `["trace","001","--write","--cwd","C:/fx/repo","--cwd","C:/repo"]` | A |
| B-110 | 104 --cwd | `{P} C:/p/scripts/sdd.mjs trace 001 --write --cwd /c/repo` | `["C:/p/scripts/sdd.mjs","trace","001","--write","--cwd","/c/repo"]` | `["C:/p/scripts/sdd.mjs","trace","001","--write","--cwd","C:/repo"]` | A |
| B-111 | 104 data folder | `{P} serena-config /c/fx-data -- x` | `["serena-config","/c/fx-data","--","x"]` | `["serena-config","C:/fx-data","--","x"]` | A |
| B-112 | 104 data folder | `{P} C:/p/scripts/sdd.mjs serena-config /c/fx-data -- x` | `["C:/p/scripts/sdd.mjs","serena-config","/c/fx-data","--","x"]` | `["C:/p/scripts/sdd.mjs","serena-config","C:/fx-data","--","x"]` | A |
| B-113 | 104 data folder | `{P} C:/p/scripts/sdd.mjs serena-launch \"/c/fx-data\" -- start-mcp-server` | `["C:/p/scripts/sdd.mjs","serena-launch","/c/fx-data","--","start-mcp-server"]` | `["C:/p/scripts/sdd.mjs","serena-launch","C:/fx-data","--","start-mcp-server"]` | A |

**Table and scenarios of C013-REQ-106**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-114 | 106 row 1 | `{P} grep x -- '*.ts'` | `["grep","x","--","*.ts"]` | = | A |
| B-115 | 106 row 1 | `{P} run --pattern 'f($A)' --lang ts` | `["run","--pattern","f($A)","--lang","ts"]` | = | A |
| B-116 | 106 row 1 | `{P} log --grep='$(x)'` | `["log","--grep=$(x)"]` | = | A |
| B-117 | 106 row 2 | `{P} log --grep=\"why? {a,b} #1\"` | `["log","--grep=why? {a,b} #1"]` | = | A |
| B-118 | 106 row 2 | `{P} log --format=\"%h %s\"` | `["log","--format=%h %s"]` | = | A |
| B-119 | 106 row 1 | `{P} run --pattern '$APP.$METHOD($$$ARGS)' --lang ts src` | `["run","--pattern","$APP.$METHOD($$$ARGS)","--lang","ts","src"]` | = | A |
| B-120 | 106 row 1 | `{P} . --for='pay* {a,b}' --token-budget=4000` | `[".","--for=pay* {a,b}","--token-budget=4000"]` | = | A |
| B-121 | 106 row 1 | `{P} lint 001 --phase '$x ~ #1'` | `["lint","001","--phase","$x ~ #1"]` | = | A |
| B-122 | 106 row 1 | `{P} log --grep='a\tb'` | `["log","--grep=a\tb"]` | = | A |
| B-123 | 106 row 1 | `{P} log --grep='a\nb'` | `["log","--grep=a\nb"]` | = | A |
| B-124 | 106 row 1 | `{P} lint '001\u00A0'` | `["lint","001\u00A0"]` | = | A |
| B-125 | 106 row 2 | `{P} log --grep=\"it's ~ 5 * [3]\"` | `["log","--grep=it's ~ 5 * [3]"]` | = | A |
| B-126 | 106 row 3 | `{P} grep x -- \\*.ts` | `["grep","x","--","*.ts"]` | = | A |
| B-127 | 106 row 3 | `{P} change stop 001 --reason \"costs \\$5\"` | `["change","stop","001","--reason","costs $5"]` | = | A |
| B-128 | 106 row 3 | `{P} log --grep=\\$x` | `["log","--grep=$x"]` | = | A |
| B-129 | 106 row 3 | `{P} log --grep={a\\,b}` | `["log","--grep={a,b}"]` | = | A |
| B-130 | 106 row 4 | `{P} grep \"foo$\"` | `["grep","foo$"]` | = | A |
| B-131 | 106 row 4 | `{P} grep foo$` | `["grep","foo$"]` | = | A |
| B-132 | 106 row 4 | `{P} grep \"a$\|b\"` | `["grep","a$\|b"]` | = | A |
| B-133 | 106 row 4 | `{P} log --grep=\"5 $ a day\"` | `["log","--grep=5 $ a day"]` | = | A |
| B-134 | 106 row 4 | `{P} log --grep=\"paid in $.\"` | `["log","--grep=paid in $."]` | = | A |
| B-135 | 106 row 5 | `{P} show HEAD@{1}` | `["show","HEAD@{1}"]` | = | A |
| B-136 | 106 row 5 | `{P} diff HEAD@{2}..HEAD@{1}` | `["diff","HEAD@{2}..HEAD@{1}"]` | = | A |
| B-137 | 106 row 5 | `{P} show HEAD^{tree}` | `["show","HEAD^{tree}"]` | = | A |
| B-138 | 106 row 5 | `{P} log --grep={a\",\"b}` | `["log","--grep={a,b}"]` | = | A |
| B-139 | 106 row 6 | `{P} show HEAD~1` | `["show","HEAD~1"]` | = | A |
| B-140 | 106 row 6 | `{P} show HEAD^` | `["show","HEAD^"]` | = | A |
| B-141 | 106 row 6 | `{P} log --format=%h,%s` | `["log","--format=%h,%s"]` | = | A |
| B-142 | 106 row 6 | `{P} log --grep=a#12` | `["log","--grep=a#12"]` | = | A |
| B-143 | 106 row 6 | `{P} log --grep=~/x` | `["log","--grep=~/x"]` | = | A |
| B-144 | 106 row 6 | `{P} log --grep=done!` | `["log","--grep=done!"]` | = | A |
| B-145 | 106 row 6 | `{P} log --author=x@y.z` | `["log","--author=x@y.z"]` | = | A |
| B-146 | 106 row 6 | `{P} log --grep={a,b` | `["log","--grep={a,b"]` | = | A |
| B-147 | 106 row 8 | `{P} \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" lint 001` | `["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs","lint","001"]` | `["C:/fx/plugin/scripts/sdd.mjs","lint","001"]` | A |
| B-148 | 106 row 8 | `{P} ${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs status` | `["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs","status"]` | `["C:/fx/plugin/scripts/sdd.mjs","status"]` | A |
| B-149 | 106 row 8 | `{P} serena-config \"${CLAUDE_PLUGIN_DATA}\"` | `["serena-config","${CLAUDE_PLUGIN_DATA}"]` | `["serena-config","C:/fx/data"]` | A |
| B-150 | 106 row 8 | `{P} serena-config ${CLAUDE_PLUGIN_DATA}` | `["serena-config","${CLAUDE_PLUGIN_DATA}"]` | `["serena-config","C:/fx/data"]` | A |
| B-151 | 106 row 9 | `{P} log -SOAuth` | `["log","-SOAuth"]` | = | A |
| B-152 | 106 row 9 | `{P} grep -eOAuth x` | `["grep","-eOAuth","x"]` | = | A |
| B-153 | 106 row 9 | `{P} grep -fOptions.txt x` | `["grep","-fOptions.txt","x"]` | = | A |
| B-154 | 106 row 9 | `{P} log --oneline` | `["log","--oneline"]` | = | A |
| B-155 | 106 row 9 | `{P} grep --only-matching x` | `["grep","--only-matching","x"]` | = | A |
| B-156 | 106 row 9 | `{P} ls-files --others --exclude-standard` | `["ls-files","--others","--exclude-standard"]` | = | A |
| B-157 | 106 row 9 | `{P} ls-files --error-unmatch src/a.ts` | `["ls-files","--error-unmatch","src/a.ts"]` | = | A |
| B-158 | 106 row 9 | `{P} log --extended-regexp --grep=x` | `["log","--extended-regexp","--grep=x"]` | = | A |
| B-159 | 106 row 9 | `{P} diff --no-ext-diff` | `["diff","--no-ext-diff"]` | = | A |
| B-160 | 106 row 9 | `{P} diff -pOorder.txt` | `["diff","-pOorder.txt"]` | = | A |
| B-161 | 106 row 9 | `{P} ls-files -co` | `["ls-files","-co"]` | = | A |
| B-162 | 106 row 9 | `{P} grep -no x` | `["grep","-no","x"]` | = | A |
| B-163 | 106 row 9 | `{P} log -- src/a.ts` | `["log","--","src/a.ts"]` | = | A |
| B-164 | 106 row 9 | `{P} log --show-signature` | `["log","--show-signature"]` | = | A |
| B-165 | 106 row 9 | `{P} log '--format=%G?'` | `["log","--format=%G?"]` | = | A |
| B-166 | 106 row 7 | `{P} grep '/api'` | `["grep","/api"]` | `["grep","C:/Program Files/Git/api"]` | E |
| B-167 | 106 row 7 | `{P} log -- /c/repo/a.ts` | `["log","--","/c/repo/a.ts"]` | `["log","--","C:/repo/a.ts"]` | E |
| B-168 | 106 row 7 | `{P} /c/repo --callers=createIntent` | `["/c/repo","--callers=createIntent"]` | `["C:/repo","--callers=createIntent"]` | E |
| B-169 | 106 row 7 | `{P} lint 001 --cwd /c/repo` | `["lint","001","--cwd","/c/repo"]` | `["lint","001","--cwd","C:/repo"]` | E |
| B-170 | 106 row 7 | `{P} archive 001 --dry-run --cwd /c/repo` | `["archive","001","--dry-run","--cwd","/c/repo"]` | `["archive","001","--dry-run","--cwd","C:/repo"]` | E |
| B-171 | 106 row 7 | `{P} C:/p/scripts/sdd.mjs trace 001 --write -- --cwd /c/repo` | `["C:/p/scripts/sdd.mjs","trace","001","--write","--","--cwd","/c/repo"]` | `["C:/p/scripts/sdd.mjs","trace","001","--write","--","--cwd","C:/repo"]` | E |
| B-172 | 106 row 7 | `{P} C:/p/scripts/sdd.mjs serena-launch --user-data -- /c/repo` | `["C:/p/scripts/sdd.mjs","serena-launch","--user-data","--","/c/repo"]` | `["C:/p/scripts/sdd.mjs","serena-launch","--user-data","--","C:/repo"]` | E |

**Spellings that a reason advises (C013-TS-118)**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-173 | 105 row 2 | `{P} C:/p/scripts/sdd.mjs lint 001` | `["C:/p/scripts/sdd.mjs","lint","001"]` | = | A |
| B-174 | 105 row 5 | `{P} lint 001` | `["lint","001"]` | = | A |
| B-175 | 105 row 5 | `{P} log --grep='ab'` | `["log","--grep=ab"]` | = | A |
| B-176 | 105 row 9 | `{P} log '--grep=costs $5'` | `["log","--grep=costs $5"]` | = | A |
| B-177 | 105 row 9 | `{P} log --grep=\"it's \\$5\"` | `["log","--grep=it's $5"]` | = | A |
| B-178 | 105 row 9 | `{P} log 'x'` | `["log","x"]` | = | A |
| B-179 | 105 row 9 | `{P} log '--grep=a\\\nb'` | `["log","--grep=a\\\nb"]` | = | A |
| B-180 | 105 row 9 | `{P} log '--grep={a,b}'` | `["log","--grep={a,b}"]` | = | A |
| B-181 | 105 row 9 | `{P} diff '~/a.ts'` | `["diff","~/a.ts"]` | = | A |
| B-182 | 105 row 9 | `{P} log '#12'` | `["log","#12"]` | = | A |
| B-183 | 105 row 9 | `{P} log '~'` | `["log","~"]` | = | A |
| B-184 | 105 row 9 | `{P} log \\~` | `["log","~"]` | = | A |
| B-185 | 105 row 9 | `{P} log \\#x` | `["log","#x"]` | = | A |
| B-186 | 105 row 9 | `{P} log '=ls'` | `["log","=ls"]` | = | A |
| B-187 | 105 row 9 | `{P} log \\*` | `["log","*"]` | = | A |
| B-188 | 105 row 9 | `{P} log \\{a,b}` | `["log","{a,b}"]` | = | A |
| B-189 | 105 row 9 | `{P} log '$HOME'` | `["log","$HOME"]` | = | A |

**Other characters, in single quotes**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-190 | ! | `{P} log 'a!b'` | `["log","a!b"]` | = | A |
| B-191 | " | `{P} log 'a\"b'` | `["log","a\"b"]` | = | A |
| B-192 | # | `{P} log 'a#b'` | `["log","a#b"]` | = | A |
| B-193 | $ | `{P} log 'a$b'` | `["log","a$b"]` | = | A |
| B-194 | % | `{P} log 'a%b'` | `["log","a%b"]` | = | A |
| B-195 | & | `{P} log 'a&b'` | `["log","a&b"]` | = | A |
| B-196 | ( | `{P} log 'a(b'` | `["log","a(b"]` | = | A |
| B-197 | ) | `{P} log 'a)b'` | `["log","a)b"]` | = | A |
| B-198 | * | `{P} log 'a*b'` | `["log","a*b"]` | = | A |
| B-199 | + | `{P} log 'a+b'` | `["log","a+b"]` | = | A |
| B-200 | , | `{P} log 'a,b'` | `["log","a,b"]` | = | A |
| B-201 | - | `{P} log 'a-b'` | `["log","a-b"]` | = | A |
| B-202 | . | `{P} log 'a.b'` | `["log","a.b"]` | = | A |
| B-203 | / | `{P} log 'a/b'` | `["log","a/b"]` | = | A |
| B-204 | : | `{P} log 'a:b'` | `["log","a:b"]` | = | A |
| B-205 | ; | `{P} log 'a;b'` | `["log","a;b"]` | = | A |
| B-206 | < | `{P} log 'a<b'` | `["log","a<b"]` | = | A |
| B-207 | = | `{P} log 'a=b'` | `["log","a=b"]` | = | A |
| B-208 | > | `{P} log 'a>b'` | `["log","a>b"]` | = | A |
| B-209 | ? | `{P} log 'a?b'` | `["log","a?b"]` | = | A |
| B-210 | @ | `{P} log 'a@b'` | `["log","a@b"]` | = | A |
| B-211 | [ | `{P} log 'a[b'` | `["log","a[b"]` | = | A |
| B-212 | \ | `{P} log 'a\\b'` | `["log","a\\b"]` | = | A |
| B-213 | ] | `{P} log 'a]b'` | `["log","a]b"]` | = | A |
| B-214 | ^ | `{P} log 'a^b'` | `["log","a^b"]` | = | A |
| B-215 | _ | `{P} log 'a_b'` | `["log","a_b"]` | = | A |
| B-216 | ` | `` {P} log 'a`b' `` | `` ["log","a`b"] `` | = | A |
| B-217 | { | `{P} log 'a{b'` | `["log","a{b"]` | = | A |
| B-218 | \| | `{P} log 'a\|b'` | `["log","a\|b"]` | = | A |
| B-219 | } | `{P} log 'a}b'` | `["log","a}b"]` | = | A |
| B-220 | ~ | `{P} log 'a~b'` | `["log","a~b"]` | = | A |
| B-221 | tab | `{P} log 'a\tb'` | `["log","a\tb"]` | = | A |
| B-222 | line feed | `{P} log 'a\nb'` | `["log","a\nb"]` | = | A |
| B-223 | U+00E9 | `{P} log 'a\u00E9b'` | `["log","a\u00E9b"]` | = | A |
| B-224 | U+2713 | `{P} log 'a\u2713b'` | `["log","a\u2713b"]` | = | A |
| B-225 | U+1F600 | `{P} log 'a\uD83D\uDE00b'` | `["log","a\uD83D\uDE00b"]` | = | A |
| B-226 | U+2019 | `{P} log 'a\u2019b'` | `["log","a\u2019b"]` | = | A |
| B-227 | U+FEFF | `{P} log 'a\uFEFFb'` | `["log","a\uFEFFb"]` | = | A |
| B-228 | U+2028 | `{P} log 'a\u2028b'` | `["log","a\u2028b"]` | = | A |
| B-229 | U+3000 | `{P} log 'a\u3000b'` | `["log","a\u3000b"]` | = | A |
| B-230 | quote or backslash for the program | `{P} log 'a\\'` | `["log","a\\"]` | = | A |
| B-231 | quote or backslash for the program | `{P} log 'a b\\'` | `["log","a b\\"]` | = | A |
| B-232 | quote or backslash for the program | `{P} log 'a\\\"b'` | `["log","a\\\"b"]` | = | A |
| B-233 | quote or backslash for the program | `{P} log 'a\\\\\"b'` | `["log","a\\\\\"b"]` | = | A |
| B-234 | quote or backslash for the program | `{P} log 'a \"b\" c'` | `["log","a \"b\" c"]` | = | A |
| B-235 | quote or backslash for the program | `{P} log '\"'` | `["log","\""]` | = | A |
| B-236 | quote or backslash for the program | `{P} log ''` | `["log",""]` | = | A |
| B-237 | quote or backslash for the program | `{P} log 'a\\\\b'` | `["log","a\\\\b"]` | = | A |
| B-238 | quote or backslash for the program | `{P} log 'a\\\\\\\\b'` | `["log","a\\\\\\\\b"]` | = | A |
| B-239 | quote or backslash for the program | `{P} log 'a\\\\ b\\\\'` | `["log","a\\\\ b\\\\"]` | = | A |

**Other characters, in double quotes**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-240 | # | `{P} log \"a#b\"` | `["log","a#b"]` | = | A |
| B-241 | % | `{P} log \"a%b\"` | `["log","a%b"]` | = | A |
| B-242 | & | `{P} log \"a&b\"` | `["log","a&b"]` | = | A |
| B-243 | ' | `{P} log \"a'b\"` | `["log","a'b"]` | = | A |
| B-244 | ( | `{P} log \"a(b\"` | `["log","a(b"]` | = | A |
| B-245 | ) | `{P} log \"a)b\"` | `["log","a)b"]` | = | A |
| B-246 | * | `{P} log \"a*b\"` | `["log","a*b"]` | = | A |
| B-247 | + | `{P} log \"a+b\"` | `["log","a+b"]` | = | A |
| B-248 | , | `{P} log \"a,b\"` | `["log","a,b"]` | = | A |
| B-249 | - | `{P} log \"a-b\"` | `["log","a-b"]` | = | A |
| B-250 | . | `{P} log \"a.b\"` | `["log","a.b"]` | = | A |
| B-251 | / | `{P} log \"a/b\"` | `["log","a/b"]` | = | A |
| B-252 | : | `{P} log \"a:b\"` | `["log","a:b"]` | = | A |
| B-253 | ; | `{P} log \"a;b\"` | `["log","a;b"]` | = | A |
| B-254 | < | `{P} log \"a<b\"` | `["log","a<b"]` | = | A |
| B-255 | = | `{P} log \"a=b\"` | `["log","a=b"]` | = | A |
| B-256 | > | `{P} log \"a>b\"` | `["log","a>b"]` | = | A |
| B-257 | ? | `{P} log \"a?b\"` | `["log","a?b"]` | = | A |
| B-258 | @ | `{P} log \"a@b\"` | `["log","a@b"]` | = | A |
| B-259 | [ | `{P} log \"a[b\"` | `["log","a[b"]` | = | A |
| B-260 | ] | `{P} log \"a]b\"` | `["log","a]b"]` | = | A |
| B-261 | ^ | `{P} log \"a^b\"` | `["log","a^b"]` | = | A |
| B-262 | _ | `{P} log \"a_b\"` | `["log","a_b"]` | = | A |
| B-263 | { | `{P} log \"a{b\"` | `["log","a{b"]` | = | A |
| B-264 | \| | `{P} log \"a\|b\"` | `["log","a\|b"]` | = | A |
| B-265 | } | `{P} log \"a}b\"` | `["log","a}b"]` | = | A |
| B-266 | ~ | `{P} log \"a~b\"` | `["log","a~b"]` | = | A |
| B-267 | backslash or $ | `{P} log \"a\\b\"` | `["log","a\\b"]` | = | A |
| B-268 | backslash or $ | `{P} log \"a\\\\b\"` | `["log","a\\b"]` | = | A |
| B-269 | backslash or $ | `{P} log \"a\\\\\"` | `["log","a\\"]` | = | A |
| B-270 | backslash or $ | `{P} log \"a\\\"b\"` | `["log","a\"b"]` | = | A |
| B-271 | backslash or $ | `{P} log \"a\\!b\"` | `["log","a\\!b"]` | = | A |
| B-272 | backslash or $ | `{P} log \"\"` | `["log",""]` | = | A |
| B-273 | backslash or $ | `{P} log \"a$\"` | `["log","a$"]` | = | A |
| B-274 | backslash or $ | `{P} log \"a$/b\"` | `["log","a$/b"]` | = | A |
| B-275 | backslash or $ | `{P} log \"$,\"` | `["log","$,"]` | = | A |
| B-276 | backslash or $ | `{P} log \"$%\"` | `["log","$%"]` | = | A |
| B-277 | backslash or $ | `{P} log \"$)\"` | `["log","$)"]` | = | A |
| B-278 | backslash or $ | `{P} log \"$.\"` | `["log","$."]` | = | A |
| B-279 | backslash or $ | `{P} log \"$]\"` | `["log","$]"]` | = | A |
| B-280 | backslash or $ | `{P} log \"$}\"` | `["log","$}"]` | = | A |
| B-281 | backslash or $ | `{P} log \"$'x'\"` | `["log","$'x'"]` | = | A |
| B-282 | backslash or $ | `{P} log \"$&\"` | `["log","$&"]` | = | A |
| B-283 | backslash or $ | `{P} log \"$;\"` | `["log","$;"]` | = | A |
| B-284 | backslash or $ | `{P} log \"$<\"` | `["log","$<"]` | = | A |
| B-285 | backslash or $ | `{P} log \"$>\"` | `["log","$>"]` | = | A |
| B-286 | backslash or $ | `{P} log \"$\|\"` | `["log","$\|"]` | = | A |
| B-287 | backslash or $ | `{P} log \"$:\"` | `["log","$:"]` | = | A |
| B-288 | backslash or $ | `{P} log \"$\\\"\"` | `["log","$\""]` | = | A |

**Other characters, outside quotes and escaped**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-289 | % | `{P} log a%b` | `["log","a%b"]` | = | A |
| B-290 | % at the start | `{P} log %b` | `["log","%b"]` | = | A |
| B-291 | % at the end | `{P} log a%` | `["log","a%"]` | = | A |
| B-292 | ^ | `{P} log a^b` | `["log","a^b"]` | = | A |
| B-293 | ^ at the start | `{P} log ^b` | `["log","^b"]` | = | A |
| B-294 | ^ at the end | `{P} log a^` | `["log","a^"]` | = | A |
| B-295 | ! at the start | `{P} log !b` | `["log","!b"]` | = | A |
| B-296 | ! at the end | `{P} log a!` | `["log","a!"]` | = | A |
| B-297 | @ | `{P} log a@b` | `["log","a@b"]` | = | A |
| B-298 | @ at the start | `{P} log @b` | `["log","@b"]` | = | A |
| B-299 | @ at the end | `{P} log a@` | `["log","a@"]` | = | A |
| B-300 | , | `{P} log a,b` | `["log","a,b"]` | = | A |
| B-301 | , at the start | `{P} log ,b` | `["log",",b"]` | = | A |
| B-302 | , at the end | `{P} log a,` | `["log","a,"]` | = | A |
| B-303 | + | `{P} log a+b` | `["log","a+b"]` | = | A |
| B-304 | + at the start | `{P} log +b` | `["log","+b"]` | = | A |
| B-305 | + at the end | `{P} log a+` | `["log","a+"]` | = | A |
| B-306 | : | `{P} log a:b` | `["log","a:b"]` | = | A |
| B-307 | : at the start | `{P} log :b` | `["log",":b"]` | = | A |
| B-308 | : at the end | `{P} log a:` | `["log","a:"]` | = | A |
| B-309 | = | `{P} log a=b` | `["log","a=b"]` | = | A |
| B-310 | = at the start | `{P} log =b` | `["log","=b"]` | = | A |
| B-311 | = at the end | `{P} log a=` | `["log","a="]` | = | A |
| B-312 | . | `{P} log a.b` | `["log","a.b"]` | = | A |
| B-313 | . at the start | `{P} log .b` | `["log",".b"]` | = | A |
| B-314 | . at the end | `{P} log a.` | `["log","a."]` | = | A |
| B-315 | _ | `{P} log a_b` | `["log","a_b"]` | = | A |
| B-316 | _ at the start | `{P} log _b` | `["log","_b"]` | = | A |
| B-317 | _ at the end | `{P} log a_` | `["log","a_"]` | = | A |
| B-318 | - | `{P} log a-b` | `["log","a-b"]` | = | A |
| B-319 | - at the start | `{P} log -b` | `["log","-b"]` | = | A |
| B-320 | - at the end | `{P} log a-` | `["log","a-"]` | = | A |
| B-321 | ] | `{P} log a]b` | `["log","a]b"]` | = | A |
| B-322 | ] at the start | `{P} log ]b` | `["log","]b"]` | = | A |
| B-323 | ] at the end | `{P} log a]` | `["log","a]"]` | = | A |
| B-324 | } | `{P} log a}b` | `["log","a}b"]` | = | A |
| B-325 | } at the start | `{P} log }b` | `["log","}b"]` | = | A |
| B-326 | } at the end | `{P} log a}` | `["log","a}"]` | = | A |
| B-327 | escaped space | `{P} log a\\ b` | `["log","a b"]` | = | A |
| B-328 | escaped ! | `{P} log a\\!b` | `["log","a!b"]` | = | A |
| B-329 | escaped " | `{P} log a\\\"b` | `["log","a\"b"]` | = | A |
| B-330 | escaped # | `{P} log a\\#b` | `["log","a#b"]` | = | A |
| B-331 | escaped $ | `{P} log a\\$b` | `["log","a$b"]` | = | A |
| B-332 | escaped % | `{P} log a\\%b` | `["log","a%b"]` | = | A |
| B-333 | escaped & | `{P} log a\\&b` | `["log","a&b"]` | = | A |
| B-334 | escaped ' | `{P} log a\\'b` | `["log","a'b"]` | = | A |
| B-335 | escaped ( | `{P} log a\\(b` | `["log","a(b"]` | = | A |
| B-336 | escaped ) | `{P} log a\\)b` | `["log","a)b"]` | = | A |
| B-337 | escaped * | `{P} log a\\*b` | `["log","a*b"]` | = | A |
| B-338 | escaped + | `{P} log a\\+b` | `["log","a+b"]` | = | A |
| B-339 | escaped , | `{P} log a\\,b` | `["log","a,b"]` | = | A |
| B-340 | escaped - | `{P} log a\\-b` | `["log","a-b"]` | = | A |
| B-341 | escaped . | `{P} log a\\.b` | `["log","a.b"]` | = | A |
| B-342 | escaped / | `{P} log a\\/b` | `["log","a/b"]` | = | A |
| B-343 | escaped : | `{P} log a\\:b` | `["log","a:b"]` | = | A |
| B-344 | escaped ; | `{P} log a\\;b` | `["log","a;b"]` | = | A |
| B-345 | escaped < | `{P} log a\\<b` | `["log","a<b"]` | = | A |
| B-346 | escaped = | `{P} log a\\=b` | `["log","a=b"]` | = | A |
| B-347 | escaped > | `{P} log a\\>b` | `["log","a>b"]` | = | A |
| B-348 | escaped ? | `{P} log a\\?b` | `["log","a?b"]` | = | A |
| B-349 | escaped @ | `{P} log a\\@b` | `["log","a@b"]` | = | A |
| B-350 | escaped [ | `{P} log a\\[b` | `["log","a[b"]` | = | A |
| B-351 | escaped \ | `{P} log a\\\\b` | `["log","a\\b"]` | = | A |
| B-352 | escaped ] | `{P} log a\\]b` | `["log","a]b"]` | = | A |
| B-353 | escaped ^ | `{P} log a\\^b` | `["log","a^b"]` | = | A |
| B-354 | escaped _ | `{P} log a\\_b` | `["log","a_b"]` | = | A |
| B-355 | escaped ` | `` {P} log a\\`b `` | `` ["log","a`b"] `` | = | A |
| B-356 | escaped { | `{P} log a\\{b` | `["log","a{b"]` | = | A |
| B-357 | escaped \| | `{P} log a\\\|b` | `["log","a\|b"]` | = | A |
| B-358 | escaped } | `{P} log a\\}b` | `["log","a}b"]` | = | A |
| B-359 | escaped ~ | `{P} log a\\~b` | `["log","a~b"]` | = | A |
| B-360 | word | `{P} log {a}` | `["log","{a}"]` | = | A |
| B-361 | word | `{P} log {}` | `["log","{}"]` | = | A |
| B-362 | word | `{P} log {` | `["log","{"]` | = | A |
| B-363 | word | `{P} log a{b` | `["log","a{b"]` | = | A |
| B-364 | word | `{P} log \u00E9` | `["log","\u00E9"]` | = | A |
| B-365 | word | `{P} log \u2713` | `["log","\u2713"]` | = | A |
| B-366 | word | `{P} log \u2019` | `["log","\u2019"]` | = | A |
| B-367 | word | `{P} log a\u2028b` | `["log","a\u2028b"]` | = | A |
| B-368 | word | `{P} log a\u3000b` | `["log","a\u3000b"]` | = | A |
| B-369 | word | `{P} log \uFEFFx` | `["log","\uFEFFx"]` | = | A |
| B-370 | word | `{P} log a~b` | `["log","a~b"]` | = | A |
| B-371 | word | `{P} log a~` | `["log","a~"]` | = | A |
| B-372 | word | `{P} log a#b` | `["log","a#b"]` | = | A |
| B-373 | word | `{P} log a#` | `["log","a#"]` | = | A |
| B-374 | word | `{P} log a$` | `["log","a$"]` | = | A |
| B-375 | word | `{P} log $,` | `["log","$,"]` | = | A |
| B-376 | word | `{P} log $.` | `["log","$."]` | = | A |
| B-377 | word | `{P} log $%` | `["log","$%"]` | = | A |
| B-378 | word | `{P} log $:` | `["log","$:"]` | = | A |
| B-379 | word | `{P} log $]` | `["log","$]"]` | = | A |
| B-380 | word | `{P} log $}` | `["log","$}"]` | = | A |
| B-381 | word | `{P} log --x=~/y` | `["log","--x=~/y"]` | = | A |
| B-382 | word | `{P} log a:~/y` | `["log","a:~/y"]` | = | A |
| B-383 | word | `{P} log x:~` | `["log","x:~"]` | = | A |
| B-384 | word | `{P} log 001` | `["log","001"]` | = | A |
| B-385 | word | `{P} log 1.0` | `["log","1.0"]` | = | A |
| B-386 | word | `{P} log {a,b` | `["log","{a,b"]` | = | A |
| B-387 | word | `{P} log {a\\,b}` | `["log","{a,b}"]` | = | A |
| B-388 | word | `{P} log {a..b` | `["log","{a..b"]` | = | A |
| B-389 | word | `{P} log a..b` | `["log","a..b"]` | = | A |
| B-390 | word | `{P} log a'b'c` | `["log","abc"]` | = | A |
| B-391 | word | `{P} log a\"b c\"d` | `["log","ab cd"]` | = | A |
| B-392 | word | `{P} log a''b` | `["log","ab"]` | = | A |

**Paths elsewhere, which Git Bash may change**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-393 | 106 row 7 and neighbours | `{P} log /api` | `["log","/api"]` | `["log","C:/Program Files/Git/api"]` | E |
| B-394 | 106 row 7 and neighbours | `{P} log $/x` | `["log","$/x"]` | `["log","$X:/"]` | D |
| B-395 | 106 row 7 and neighbours | `{P} log '\\\\x'` | `["log","\\\\x"]` | = | A |
| B-396 | 106 row 7 and neighbours | `{P} log '\\\\x\\y'` | `["log","\\\\x\\y"]` | = | A |
| B-397 | 106 row 7 and neighbours | `{P} log \\\\\\\\x` | `["log","\\\\x"]` | = | A |
| B-398 | 106 row 7 and neighbours | `{P} log 'C:\\x\\y'` | `["log","C:\\x\\y"]` | = | A |
| B-399 | 106 row 7 and neighbours | `{P} log '/api'` | `["log","/api"]` | `["log","C:/Program Files/Git/api"]` | E |
| B-400 | 106 row 7 and neighbours | `{P} log \"/api\"` | `["log","/api"]` | `["log","C:/Program Files/Git/api"]` | E |
| B-401 | 106 row 7 and neighbours | `{P} log --x=/c/y` | `["log","--x=/c/y"]` | `["log","--x=C:/y"]` | E |
| B-402 | 106 row 7 and neighbours | `{P} log '--x=/c/y'` | `["log","--x=/c/y"]` | `["log","--x=C:/y"]` | E |
| B-403 | 106 row 7 and neighbours | `{P} log HEAD:/x` | `["log","HEAD:/x"]` | = | A |
| B-404 | 106 row 7 and neighbours | `{P} log 'HEAD:/x'` | `["log","HEAD:/x"]` | = | A |
| B-405 | 106 row 7 and neighbours | `{P} log HEAD:src/a.ts` | `["log","HEAD:src/a.ts"]` | = | A |
| B-406 | 106 row 7 and neighbours | `{P} log a=/x` | `["log","a=/x"]` | `["log","a=X:/"]` | E |
| B-407 | 106 row 7 and neighbours | `{P} log -n/x` | `["log","-n/x"]` | `["log","-nX:/"]` | D |
| B-408 | 106 row 7 and neighbours | `{P} log -L1,5:/x` | `["log","-L1,5:/x"]` | = | A |
| B-409 | 106 row 7 and neighbours | `{P} log //x` | `["log","//x"]` | `["log","/x"]` | E |
| B-410 | 106 row 7 and neighbours | `{P} log /a:/b` | `["log","/a:/b"]` | `["log","a:/b"]` | E |
| B-411 | 106 row 7 and neighbours | `{P} log '/x/'` | `["log","/x/"]` | `["log","X://"]` | E |
| B-412 | 106 row 7 and neighbours | `{P} log @/x` | `["log","@/x"]` | `["log","@X:/"]` | D |
| B-413 | 106 row 7 and neighbours | `{P} log /` | `["log","/"]` | `["log","C:/Program Files/Git/"]` | E |
| B-414 | 106 row 7 and neighbours | `{P} log '/c/my repo/x'` | `["log","/c/my repo/x"]` | `["log","C:/my repo/x"]` | E |
| B-415 | 106 row 7 and neighbours | `{P} log ,/x` | `["log",",/x"]` | `["log",",X:/"]` | D |
| B-416 | 106 row 7 and neighbours | `{P} log x:/y:/z` | `["log","x:/y:/z"]` | = | A |
| B-417 | 106 row 7 and neighbours | `{P} log http://x/y` | `["log","http://x/y"]` | = | A |
| B-418 | 106 row 7 and neighbours | `{P} log 's/a/b/'` | `["log","s/a/b/"]` | = | A |
| B-419 | 106 row 7 and neighbours | `{P} log ../x` | `["log","../x"]` | = | A |
| B-420 | 106 row 7 and neighbours | `{P} log a/b` | `["log","a/b"]` | = | A |
| B-421 | 106 row 7 and neighbours | `{P} log '/^x$/,/y/'` | `["log","/^x$/,/y/"]` | `["log","C:/Program Files/Git/^x$/,/y/"]` | E |
| B-422 | 106 row 7 and neighbours | `{P} log x:/c/y` | `["log","x:/c/y"]` | = | A |
| B-423 | 106 row 7 and neighbours | `{P} log '(/x)'` | `["log","(/x)"]` | `["log","(C:/Program Files/Git/x)"]` | D |
| B-424 | 106 row 7 and neighbours | `{P} log 'a /x'` | `["log","a /x"]` | = | A |

**The command as a plain argument of -c, from a host that does not escape for bash.exe**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-425 | start line | `{P} log a\\\\b` | `["log","a\\b"]` | `["log","ab"]` | – |
| B-426 | start line | `{P} log 'a\\\\b'` | `["log","a\\\\b"]` | `["log","a\\b"]` | – |
| B-427 | start line | `{P} log \"a\\\\b\"` | `["log","a\\b"]` | = | A |
| B-428 | start line | `{P} log 'a\\b'` | `["log","a\\b"]` | = | A |
| B-429 | start line | `{P} log \\*.ts` | `["log","*.ts"]` | = | A |
| B-430 | start line | `{P} log \"a\\\"b\"` | `["log","a\"b"]` | = | A |
| B-431 | start line | `{P} log 'a b' \"c d\"` | `["log","a b","c d"]` | = | A |

**U+0000**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-432 | cannot stand in a command | `{P} log 'a\u0000b'` | `["log","a\u0000b"]` | cannot be given | A |

**Cases that the corpus allows at commit b72a877**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-433 | BG-001 | `{P} C:/p/scripts/sdd.mjs lint --json` | `["C:/p/scripts/sdd.mjs","lint","--json"]` | = | A |
| B-434 | BG-002 | `{P} . --for=\"payment method\" --token-budget=4000` | `[".","--for=payment method","--token-budget=4000"]` | = | A |
| B-435 | BG-003 | `{P} . --callers=createIntent --limit=50` | `[".","--callers=createIntent","--limit=50"]` | = | A |
| B-436 | BG-004 | `{P} log --oneline -20` | `["log","--oneline","-20"]` | = | A |
| B-437 | BG-005 | `{P} run --pattern 'app.get($A, $B)'` | `["run","--pattern","app.get($A, $B)"]` | = | A |
| B-438 | BG-015 | `{P} \"C:/fx/scripts/sdd.mjs\" lint 001 --phase 00-ideation` | `["C:/fx/scripts/sdd.mjs","lint","001","--phase","00-ideation"]` | = | A |
| B-439 | BG-016 | `{P} \"C:/fx/scripts/sdd.mjs\" status --write` | `["C:/fx/scripts/sdd.mjs","status","--write"]` | = | A |
| B-440 | BG-017 | `{P} \"C:/fx/scripts/sdd.mjs\" trace 001 --write --json` | `["C:/fx/scripts/sdd.mjs","trace","001","--write","--json"]` | = | A |
| B-441 | BG-018 | `{P} \"C:/fx/scripts/sdd.mjs\" gate approve 001 10-spec --note \"Approve\" --by jerome` | `["C:/fx/scripts/sdd.mjs","gate","approve","001","10-spec","--note","Approve","--by","jerome"]` | = | A |
| B-442 | BG-019 | `{P} \"C:/fx/scripts/sdd.mjs\" lint 001 --cwd C:/Users/x/repo` | `["C:/fx/scripts/sdd.mjs","lint","001","--cwd","C:/Users/x/repo"]` | = | A |
| B-443 | BG-020 | `{P} C:/fx/scripts/sdd.mjs id next REQ --change 004` | `["C:/fx/scripts/sdd.mjs","id","next","REQ","--change","004"]` | = | A |
| B-444 | BG-021 | `{P} 'C:/Program Files/plugins/architect/scripts/sdd.mjs' version` | `["C:/Program Files/plugins/architect/scripts/sdd.mjs","version"]` | = | A |
| B-445 | BG-022 | `{P} \"C:\\\\p\\\\scripts\\\\sdd.mjs\" lint` | `["C:\\p\\scripts\\sdd.mjs","lint"]` | = | A |
| B-446 | BG-023 | `{P} ./scripts/sdd.mjs status` | `["./scripts/sdd.mjs","status"]` | = | A |
| B-447 | BG-024 | `{P} C:/p/sdd.mjs status` | `["C:/p/sdd.mjs","status"]` | = | A |
| B-448 | BG-025 | `{P} \"C:/fx/scripts/sdd.mjs\" lint` | `["C:/fx/scripts/sdd.mjs","lint"]` | = | A |
| B-449 | BG-026 | `{P} \"C:/fx/scripts/sdd.mjs\" lint --json` | `["C:/fx/scripts/sdd.mjs","lint","--json"]` | = | A |
| B-450 | BG-045 | `{P} . \"--for=checkout flow\"` | `[".","--for=checkout flow"]` | = | A |
| B-451 | BG-046 | `{P} \"--for=checkout flow\" --json` | `["--for=checkout flow","--json"]` | = | A |
| B-452 | BG-047 | `{P} . \"--pack-task=T-12\"` | `[".","--pack-task=T-12"]` | = | A |
| B-453 | BG-048 | `{P} \"--pack-task=T-12\" --json` | `["--pack-task=T-12","--json"]` | = | A |
| B-454 | BG-049 | `{P} . \"--callers=createIntent\"` | `[".","--callers=createIntent"]` | = | A |
| B-455 | BG-050 | `{P} \"--callers=createIntent\" --json` | `["--callers=createIntent","--json"]` | = | A |
| B-456 | BG-051 | `{P} . \"--uses=Cart\"` | `[".","--uses=Cart"]` | = | A |
| B-457 | BG-052 | `{P} \"--uses=Cart\" --json` | `["--uses=Cart","--json"]` | = | A |
| B-458 | BG-053 | `{P} . \"--impact=src/a.ts\"` | `[".","--impact=src/a.ts"]` | = | A |
| B-459 | BG-054 | `{P} \"--impact=src/a.ts\" --json` | `["--impact=src/a.ts","--json"]` | = | A |
| B-460 | BG-055 | `{P} . \"--expand=Order.total\"` | `[".","--expand=Order.total"]` | = | A |
| B-461 | BG-056 | `{P} \"--expand=Order.total\" --json` | `["--expand=Order.total","--json"]` | = | A |
| B-462 | BG-057 | `{P} --test-gate` | `["--test-gate"]` | = | A |
| B-463 | BG-058 | `{P} --situ` | `["--situ"]` | = | A |
| B-464 | BG-059 | `{P} --hotspots` | `["--hotspots"]` | = | A |
| B-465 | BG-060 | `{P} --quality-panel` | `["--quality-panel"]` | = | A |
| B-466 | BG-061 | `{P} --quality-delta` | `["--quality-delta"]` | = | A |
| B-467 | BG-062 | `{P} --pack-signatures` | `["--pack-signatures"]` | = | A |
| B-468 | BG-063 | `{P} --doctor` | `["--doctor"]` | = | A |
| B-469 | BG-064 | `{P} --help-task` | `["--help-task"]` | = | A |
| B-470 | BG-065 | `{P} --version` | `["--version"]` | = | A |
| B-471 | BG-066 | `{P} . --callers=createIntent --token-budget=4000` | `[".","--callers=createIntent","--token-budget=4000"]` | = | A |
| B-472 | BG-068 | `{P} . --callers=createIntent --max-tokens=2000` | `[".","--callers=createIntent","--max-tokens=2000"]` | = | A |
| B-473 | BG-072 | `{P} . --callers=createIntent --offset=100` | `[".","--callers=createIntent","--offset=100"]` | = | A |
| B-474 | BG-074 | `{P} . --callers=createIntent --top-k=10` | `[".","--callers=createIntent","--top-k=10"]` | = | A |
| B-475 | BG-076 | `{P} src --hotspots --top-k=5 --token-budget=3000 --json` | `["src","--hotspots","--top-k=5","--token-budget=3000","--json"]` | = | A |
| B-476 | BG-077 | `{P} . --for=x --limit=10 --offset=20 --max-tokens=900` | `[".","--for=x","--limit=10","--offset=20","--max-tokens=900"]` | = | A |
| B-477 | BG-078 | `{P} . --situ` | `[".","--situ"]` | = | A |
| B-478 | BG-079 | `{P} --for=x` | `["--for=x"]` | = | A |
| B-479 | BG-094 | `{P} run --pattern 'console.log($X)'` | `["run","--pattern","console.log($X)"]` | = | A |
| B-480 | BG-095 | `{P} run --pattern 'fetch($URL)' --lang ts src` | `["run","--pattern","fetch($URL)","--lang","ts","src"]` | = | A |
| B-481 | BG-096 | `{P} run -p 'new $C()' -l typescript src lib --json` | `["run","-p","new $C()","-l","typescript","src","lib","--json"]` | = | A |
| B-482 | BG-097 | `{P} run --pattern='await $P' --json=stream` | `["run","--pattern=await $P","--json=stream"]` | = | A |
| B-483 | BG-098 | `{P} run --pattern 'a' --lang=ts` | `["run","--pattern","a","--lang=ts"]` | = | A |
| B-484 | BG-099 | `{P} run --pattern \"x > y\" src` | `["run","--pattern","x > y","src"]` | = | A |
| B-485 | BG-100 | `{P} run --pattern 'f($$$ARGS)' src` | `["run","--pattern","f($$$ARGS)","src"]` | = | A |
| B-486 | BG-115 | `{P} log --oneline -5` | `["log","--oneline","-5"]` | = | A |
| B-487 | BG-116 | `{P} log -p -- src/a.ts` | `["log","-p","--","src/a.ts"]` | = | A |
| B-488 | BG-117 | `{P} show HEAD~1 --stat` | `["show","HEAD~1","--stat"]` | = | A |
| B-489 | BG-118 | `{P} show HEAD:src/a.ts` | `["show","HEAD:src/a.ts"]` | = | A |
| B-490 | BG-119 | `{P} diff main...HEAD --name-only` | `["diff","main...HEAD","--name-only"]` | = | A |
| B-491 | BG-120 | `{P} blame -L 10,20 src/a.ts` | `["blame","-L","10,20","src/a.ts"]` | = | A |
| B-492 | BG-121 | `{P} ls-files src` | `["ls-files","src"]` | = | A |
| B-493 | BG-122 | `{P} rev-parse --show-toplevel` | `["rev-parse","--show-toplevel"]` | = | A |
| B-494 | BG-123 | `{P} status --short` | `["status","--short"]` | = | A |
| B-495 | BG-124 | `{P} grep -n createIntent -- src` | `["grep","-n","createIntent","--","src"]` | = | A |
| B-496 | BG-125 | `{P} log --format=\"%h %s\" -10` | `["log","--format=%h %s","-10"]` | = | A |
| B-497 | BG-126 | `{P} log --since='2 weeks ago'` | `["log","--since=2 weeks ago"]` | = | A |
| B-498 | BG-128 | `{P} ls-files` | `["ls-files"]` | = | A |
| B-499 | BG-129 | `{P} status` | `["status"]` | = | A |
| B-500 | BG-154 | `{P} -v` | `["-v"]` | = | A |
| B-501 | BG-167 | `{P} log` | `["log"]` | = | A |
| B-502 | BG-226 | `{P} log --grep='a;b'` | `["log","--grep=a;b"]` | = | A |
| B-503 | BG-227 | `{P} log --grep='a && b'` | `["log","--grep=a && b"]` | = | A |
| B-504 | BG-228 | `{P} log --grep='x > y'` | `["log","--grep=x > y"]` | = | A |
| B-505 | BG-229 | `{P} log --grep=\"a\|b\"` | `["log","--grep=a\|b"]` | = | A |
| B-506 | BG-230 | `{P} grep -n 'a \| b'` | `["grep","-n","a \| b"]` | = | A |
| B-507 | BG-231 | `{P} run --pattern '$A && $B'` | `["run","--pattern","$A && $B"]` | = | A |
| B-508 | BG-233 | `` {P} log --grep='`x`' `` | `` ["log","--grep=`x`"] `` | = | A |
| B-509 | BG-234 | `{P} log --grep=a\\;b` | `["log","--grep=a;b"]` | = | A |
| B-510 | BG-278 | `{P} lint 002` | `["lint","002"]` | = | A |
| B-511 | BG-293 | `{P} init` | `["init"]` | = | A |
| B-512 | BG-295 | `{P} init --cwd C:/fx/repo/pkg` | `["init","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-513 | BG-296 | `{P} change new \"Export\" --profile lite` | `["change","new","Export","--profile","lite"]` | = | A |
| B-514 | BG-298 | `{P} change new \"Export\" --profile lite --cwd C:/fx/repo/pkg` | `["change","new","Export","--profile","lite","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-515 | BG-299 | `{P} change profile 001 full` | `["change","profile","001","full"]` | = | A |
| B-516 | BG-301 | `{P} change profile 001 full --cwd C:/fx/repo/pkg` | `["change","profile","001","full","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-517 | BG-302 | `{P} change revise 001 10-spec --reason \"r\"` | `["change","revise","001","10-spec","--reason","r"]` | = | A |
| B-518 | BG-304 | `{P} change revise 001 10-spec --reason \"r\" --cwd C:/fx/repo/pkg` | `["change","revise","001","10-spec","--reason","r","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-519 | BG-305 | `{P} change stop 001 --reason x` | `["change","stop","001","--reason","x"]` | = | A |
| B-520 | BG-307 | `{P} change stop 001 --reason x --cwd C:/fx/repo/pkg` | `["change","stop","001","--reason","x","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-521 | BG-308 | `{P} id next TS --change 001` | `["id","next","TS","--change","001"]` | = | A |
| B-522 | BG-310 | `{P} id next TS --change 001 --cwd C:/fx/repo/pkg` | `["id","next","TS","--change","001","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-523 | BG-311 | `{P} id tombstone C001-REQ-001 --reason r` | `["id","tombstone","C001-REQ-001","--reason","r"]` | = | A |
| B-524 | BG-313 | `{P} id tombstone C001-REQ-001 --reason r --cwd C:/fx/repo/pkg` | `["id","tombstone","C001-REQ-001","--reason","r","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-525 | BG-314 | `{P} status --write` | `["status","--write"]` | = | A |
| B-526 | BG-316 | `{P} status --write --cwd C:/fx/repo/pkg` | `["status","--write","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-527 | BG-317 | `{P} trace 001 --write` | `["trace","001","--write"]` | = | A |
| B-528 | BG-319 | `{P} trace 001 --write --cwd C:/fx/repo/pkg` | `["trace","001","--write","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-529 | BG-320 | `{P} hook subagent-stop --host copilot --agents sdd-planner` | `["hook","subagent-stop","--host","copilot","--agents","sdd-planner"]` | = | A |
| B-530 | BG-322 | `{P} hook subagent-stop --host copilot --agents sdd-planner --cwd C:/fx/repo/pkg` | `["hook","subagent-stop","--host","copilot","--agents","sdd-planner","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-531 | BG-323 | `{P} gate approve 001 10-spec --note \"Approve\"` | `["gate","approve","001","10-spec","--note","Approve"]` | = | A |
| B-532 | BG-325 | `{P} gate approve 001 10-spec --note \"Approve\" --cwd C:/fx/repo/pkg` | `["gate","approve","001","10-spec","--note","Approve","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-533 | BG-326 | `{P} gate record 001 10-spec --decision revise --note n` | `["gate","record","001","10-spec","--decision","revise","--note","n"]` | = | A |
| B-534 | BG-328 | `{P} gate record 001 10-spec --decision revise --note n --cwd C:/fx/repo/pkg` | `["gate","record","001","10-spec","--decision","revise","--note","n","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-535 | BG-329 | `{P} stale check 001` | `["stale","check","001"]` | = | A |
| B-536 | BG-331 | `{P} stale check 001 --cwd C:/fx/repo/pkg` | `["stale","check","001","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-537 | BG-332 | `{P} task set C002-T-001 --status done` | `["task","set","C002-T-001","--status","done"]` | = | A |
| B-538 | BG-334 | `{P} task set C002-T-001 --status done --cwd C:/fx/repo/pkg` | `["task","set","C002-T-001","--status","done","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-539 | BG-335 | `{P} defect add --ref C001-REQ-001 --summary s` | `["defect","add","--ref","C001-REQ-001","--summary","s"]` | = | A |
| B-540 | BG-337 | `{P} defect add --ref C001-REQ-001 --summary s --cwd C:/fx/repo/pkg` | `["defect","add","--ref","C001-REQ-001","--summary","s","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-541 | BG-338 | `{P} defect close D-001 --change 001 --resolution r` | `["defect","close","D-001","--change","001","--resolution","r"]` | = | A |
| B-542 | BG-340 | `{P} defect close D-001 --change 001 --resolution r --cwd C:/fx/repo/pkg` | `["defect","close","D-001","--change","001","--resolution","r","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-543 | BG-341 | `{P} defect reopen D-001 --change 001` | `["defect","reopen","D-001","--change","001"]` | = | A |
| B-544 | BG-343 | `{P} defect reopen D-001 --change 001 --cwd C:/fx/repo/pkg` | `["defect","reopen","D-001","--change","001","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-545 | BG-344 | `{P} archive 001` | `["archive","001"]` | = | A |
| B-546 | BG-346 | `{P} archive 001 --cwd C:/fx/repo/pkg` | `["archive","001","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-547 | BG-347 | `{P} extract-features 001` | `["extract-features","001"]` | = | A |
| B-548 | BG-349 | `{P} extract-features 001 --cwd C:/fx/repo/pkg` | `["extract-features","001","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-549 | BG-357 | `{P} trace 001 --write --cwd C:/fx/repo` | `["trace","001","--write","--cwd","C:/fx/repo"]` | = | A |
| B-550 | BG-358 | `{P} id next TS --change 001 --cwd pkg` | `["id","next","TS","--change","001","--cwd","pkg"]` | = | A |
| B-551 | BG-360 | `{P} status --write --cwd C:/fx/repo/.sdd` | `["status","--write","--cwd","C:/fx/repo/.sdd"]` | = | A |
| B-552 | BG-361 | `{P} status --cwd C:/fx/repo/../other-repo` | `["status","--cwd","C:/fx/repo/../other-repo"]` | = | A |
| B-553 | BG-362 | `{P} archive 001 --dry-run --cwd C:/fx/repo/../other-repo` | `["archive","001","--dry-run","--cwd","C:/fx/repo/../other-repo"]` | = | A |
| B-554 | BG-363 | `{P} gate show 001 10-spec --cwd C:/fx/repo/../other-repo` | `["gate","show","001","10-spec","--cwd","C:/fx/repo/../other-repo"]` | = | A |
| B-555 | BG-364 | `{P} hook session-start --cwd C:/fx/repo/../other-repo` | `["hook","session-start","--cwd","C:/fx/repo/../other-repo"]` | = | A |
| B-556 | BG-371 | `{P} serena-config --user-data` | `["serena-config","--user-data"]` | = | A |
| B-557 | BG-372 | `{P} serena-config C:/fx/repo/../fx-data` | `["serena-config","C:/fx/repo/../fx-data"]` | = | A |
| B-558 | BG-376 | `{P} \"C:/fx/scripts/sdd.mjs\" serena-config --user-data` | `["C:/fx/scripts/sdd.mjs","serena-config","--user-data"]` | = | A |
| B-559 | BG-377 | `{P} \"C:/fx/scripts/sdd.mjs\" serena-config C:/fx/repo/../fx-data` | `["C:/fx/scripts/sdd.mjs","serena-config","C:/fx/repo/../fx-data"]` | = | A |
| B-560 | BG-379 | `{P} \"C:/fx/scripts/sdd.mjs\" serena-config \"${CLAUDE_PLUGIN_DATA}\"` | `["C:/fx/scripts/sdd.mjs","serena-config","${CLAUDE_PLUGIN_DATA}"]` | `["C:/fx/scripts/sdd.mjs","serena-config","C:/fx/data"]` | A |
| B-561 | BG-381 | `{P} serena-launch --user-data -- start-mcp-server` | `["serena-launch","--user-data","--","start-mcp-server"]` | = | A |
| B-562 | BG-382 | `{P} serena-launch C:/fx/repo/../fx-data -- start-mcp-server` | `["serena-launch","C:/fx/repo/../fx-data","--","start-mcp-server"]` | = | A |
| B-563 | BG-384 | `{P} serena-launch \"${CLAUDE_PLUGIN_DATA}\" -- start-mcp-server` | `["serena-launch","${CLAUDE_PLUGIN_DATA}","--","start-mcp-server"]` | `["serena-launch","C:/fx/data","--","start-mcp-server"]` | A |
| B-564 | BG-386 | `{P} \"C:/fx/scripts/sdd.mjs\" serena-launch --user-data -- start-mcp-server` | `["C:/fx/scripts/sdd.mjs","serena-launch","--user-data","--","start-mcp-server"]` | = | A |
| B-565 | BG-387 | `{P} \"C:/fx/scripts/sdd.mjs\" serena-launch C:/fx/repo/../fx-data -- start-mcp-server` | `["C:/fx/scripts/sdd.mjs","serena-launch","C:/fx/repo/../fx-data","--","start-mcp-server"]` | = | A |
| B-566 | BG-389 | `{P} \"C:/fx/scripts/sdd.mjs\" serena-launch \"${CLAUDE_PLUGIN_DATA}\" -- start-mcp-server` | `["C:/fx/scripts/sdd.mjs","serena-launch","${CLAUDE_PLUGIN_DATA}","--","start-mcp-server"]` | `["C:/fx/scripts/sdd.mjs","serena-launch","C:/fx/data","--","start-mcp-server"]` | A |
| B-567 | BG-391 | `{P} serena-launch --user-data --read-only -- start-mcp-server` | `["serena-launch","--user-data","--read-only","--","start-mcp-server"]` | = | A |
| B-568 | BG-392 | `{P} C:/p/scripts/sdd.mjs serena-launch C:/fx/repo/../fx-data -- start-mcp-server` | `["C:/p/scripts/sdd.mjs","serena-launch","C:/fx/repo/../fx-data","--","start-mcp-server"]` | = | A |
| B-569 | BG-394 | `{P} serena-config C:/fx/repo-data` | `["serena-config","C:/fx/repo-data"]` | = | A |
| B-570 | BG-402 | `{P} \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" serena-config \"${CLAUDE_PLUGIN_DATA}\"` | `["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs","serena-config","${CLAUDE_PLUGIN_DATA}"]` | `["C:/fx/plugin/scripts/sdd.mjs","serena-config","C:/fx/data"]` | A |
| B-571 | BG-404 | `{P} \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" serena-launch \"${CLAUDE_PLUGIN_DATA}\" -- start-mcp-server --context claude-code --project .` | `["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs","serena-launch","${CLAUDE_PLUGIN_DATA}","--","start-mcp-server","--context","claude-code","--project","."]` | `["C:/fx/plugin/scripts/sdd.mjs","serena-launch","C:/fx/data","--","start-mcp-server","--context","claude-code","--project","."]` | A |
| B-572 | BG-414 | `{P} serena-launch --read-only C:/fx/repo/../fx-data -- start-mcp-server` | `["serena-launch","--read-only","C:/fx/repo/../fx-data","--","start-mcp-server"]` | = | A |
| B-573 | BG-433 | `{P} lint install` | `["lint","install"]` | = | A |
| B-574 | BG-434 | `{P} C:/fx/pkg-cp/scripts/sdd.mjs status` | `["C:/fx/pkg-cp/scripts/sdd.mjs","status"]` | = | A |
| B-575 | BG-435 | `{P} trace 002 --write --cwd C:/fx/repo/pkg` | `["trace","002","--write","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-576 | BG-436 | `{P} . --max-tokens=4000` | `[".","--max-tokens=4000"]` | = | A |
| B-577 | BG-437 | `{P} --max-tokens=4000` | `["--max-tokens=4000"]` | = | A |
| B-578 | BG-438 | `{P} . --max-tokens=4000 --json` | `[".","--max-tokens=4000","--json"]` | = | A |
| B-579 | BG-439 | `{P} . --test-gate=src/checkout/payments.ts --limit=50` | `[".","--test-gate=src/checkout/payments.ts","--limit=50"]` | = | A |
| B-580 | BG-441 | `{P} --test-gate src/a.ts` | `["--test-gate","src/a.ts"]` | = | A |
| B-581 | BG-454 | `{P} usage 004` | `["usage","004"]` | = | A |
| B-582 | BG-456 | `{P} usage 004 --cwd C:/fx/repo/pkg` | `["usage","004","--cwd","C:/fx/repo/pkg"]` | = | A |
| B-583 | BG-457 | `{P} check 004` | `["check","004"]` | = | A |
| B-584 | BG-459 | `{P} check 004 --cwd C:/fx/repo/pkg` | `["check","004","--cwd","C:/fx/repo/pkg"]` | = | A |

**Added after the review**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-585 | 104 --cwd | `{P} trace 001 --write --cwd \"/c/repo\"` | `["trace","001","--write","--cwd","/c/repo"]` | `["trace","001","--write","--cwd","C:/repo"]` | A |

**Paths from a drive letter on with another sign in them (C013-T-003)**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-586 | 104 case a | `{P} C:/a=/c/x/sdd.mjs lint` | `["C:/a=/c/x/sdd.mjs","lint"]` | = | A |
| B-587 | 104 case a | `{P} C:/a,/c/x/sdd.mjs lint` | `["C:/a,/c/x/sdd.mjs","lint"]` | = | A |
| B-588 | 104 case a | `{P} 'C:/a;/c/x/sdd.mjs' lint` | `["C:/a;/c/x/sdd.mjs","lint"]` | = | A |
| B-589 | 104 case a | `{P} \"C:/a'/c/x/sdd.mjs\" lint` | `["C:/a'/c/x/sdd.mjs","lint"]` | = | A |

**Closing brace without a separator before it (review in C013-T-006)**

| Fact | Belongs to | Typed | Words as read | Received | |
|---|---|---|---|---|---|
| B-590 | 102 row 5 | `{P} log {a},b}` | `["log","{a},b}"]` | `["log","a}","b"]` | A |
| B-591 | 102 row 5 | `{P} log a{},b}` | `["log","a{},b}"]` | `["log","a}","ab"]` | A |
| B-592 | 102 row 5 | `{P} log {--grep=x},--stat}` | `["log","{--grep=x},--stat}"]` | `["log","--grep=x}","--stat"]` | A |
| B-593 | 102 row 5 | `{P} log HEAD@{1},x}` | `["log","HEAD@{1},x}"]` | `["log","HEAD@1}","HEAD@x"]` | A |
| B-594 | 102 row 5 | `{P} log {{}},}` | `["log","{{}},}"]` | `["log","{}}"]` | A |
| B-595 | 106 row 5 | `{P} log {a},{b}` | `["log","{a},{b}"]` | = | A |
| B-596 | 106 row 5 | `{P} log HEAD@{2}..HEAD@{1}` | `["log","HEAD@{2}..HEAD@{1}"]` | = | A |
| B-597 | 106 row 5 | `{P} log {a}b}` | `["log","{a}b}"]` | = | A |

### PowerShell

**Rows of C013-REQ-103**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-001 | 103 row 1 | `{P} lint \"$x\"` | `["lint","$x"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-002 | 103 row 1 | `{P} lint \"costs $5\"` | `["lint","costs $5"]` | `["lint","costs "]` | `["lint","costs "]` | `["lint","costs "]` | `["lint","costs "]` | `["lint","costs "]` | `["lint","costs "]` | A |
| P-003 | 103 row 1 | `{P} lint \"$_\"` | `["lint","$_"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-004 | 103 row 1 | `{P} lint \"$\u00E9\"` | `["lint","$\u00E9"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-005 | 103 row 1 | `{P} lint \"${x}\"` | `["lint","${x}"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-006 | 103 row 1 | `{P} lint \"$:x\"` | `["lint","$:x"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-007 | 103 row 1 | `{P} lint \"$$\"` | `["lint","$$"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-008 | 103 row 1 | `{P} lint \"$?\"` | `["lint","$?"]` | `["lint","True"]` | `["lint","True"]` | `["lint","True"]` | `["lint","True"]` | `["lint","True"]` | `["lint","True"]` | A |
| P-009 | 103 row 1 | `{P} lint \"$^\"` | `["lint","$^"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-010 | 103 row 1 | `{P} C:/p/scripts/sdd.mjs lint \"$x\"` | `["C:/p/scripts/sdd.mjs","lint","$x"]` | `["C:/p/scripts/sdd.mjs","lint"]` | – | – | `["C:/p/scripts/sdd.mjs","lint",""]` | – | – | A |
| P-011 | 103 row 1 | `{P} \"${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs\" lint 001` | `["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs","lint","001"]` | `["/scripts/sdd.mjs","lint","001"]` | – | – | `["/scripts/sdd.mjs","lint","001"]` | – | – | A |
| P-012 | 103 row 2 | `{P} lint $x` | `["lint","$x"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint"]` | A |
| P-013 | 103 row 2 | `{P} lint 001,002` | `["lint","001,002"]` | `["lint","1,2"]` | `["lint","1 2"]` | `["lint","1,2"]` | = | `["lint","1 2"]` | = | A |
| P-014 | 103 row 2 | `{P} lint 00*` | `["lint","00*"]` | = | = | = | = | = | = | B |
| P-015 | 103 row 2 | `{P} lint 00?` | `["lint","00?"]` | = | = | = | = | = | = | B |
| P-016 | 103 row 2 | `{P} lint [0]01` | `["lint","[0]01"]` | = | = | = | = | = | = | B |
| P-017 | 103 row 2 | `{P} lint \u2013x` | `["lint","\u2013x"]` | = | = | = | = | = | = | B |
| P-018 | 103 row 2 | `{P} lint \u2713` | `["lint","\u2713"]` | = | = | = | = | = | = | B |
| P-019 | 103 row 2 | `{P} C:/p/scripts/sdd.mjs trace 001 --write x\u00A0--cwd C:/other` | `["C:/p/scripts/sdd.mjs","trace","001","--write","x\u00A0--cwd","C:/other"]` | `["C:/p/scripts/sdd.mjs","trace","001","--write","x","--cwd","C:/other"]` | – | – | `["C:/p/scripts/sdd.mjs","trace","001","--write","x","--cwd","C:/other"]` | – | – | A |
| P-020 | 103 row 3 | `{P} lint 001 --cwd ~/repo` | `["lint","001","--cwd","~/repo"]` | = | = | = | `["lint","001","--cwd","<home>/repo"]` | `["lint","001","--cwd","<home>/repo"]` | `["lint","001","--cwd","<home>/repo"]` | A |
| P-021 | 103 row 3 | `{P} archive 001 --cwd C:/fx/repo/../other-repo # --dry-run` | `["archive","001","--cwd","C:/fx/repo/../other-repo","#","--dry-run"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | `["archive","001","--cwd","C:/fx/repo/../other-repo"]` | A |
| P-022 | 103 row 3 | `{P} lint @args` | `["lint","@args"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint"]` | A |
| P-023 | 103 row 4 | `{P} lint 001 -- x` | `["lint","001","--","x"]` | = | `["lint","001","x"]` | = | = | `["lint","001","x"]` | = | A |
| P-024 | 103 row 4 | `{P} C:/p/scripts/sdd.mjs -- install copilot` | `["C:/p/scripts/sdd.mjs","--","install","copilot"]` | = | – | – | = | – | – | B |
| P-025 | 103 row 4 | `{P} lint 001 --% x` | `["lint","001","--%","x"]` | `["lint","001","x"]` | = | `["lint","001","x"]` | `["lint","001","x"]` | = | `["lint","001","x"]` | A |
| P-026 | 103 row 4 | `{P} lint 001 --%x` | `["lint","001","--%x"]` | = | = | = | = | = | = | B |
| P-027 | 103 row 5 | `{P} lint -x:y` | `["lint","-x:y"]` | = | `["lint","-x:","y"]` | = | = | `["lint","-x:","y"]` | = | A |
| P-028 | 103 row 5 | `{P} lint -x.y` | `["lint","-x.y"]` | `["lint","-x",".y"]` | `["lint","-x",".y"]` | `["lint","-x",".y"]` | `["lint","-x",".y"]` | `["lint","-x",".y"]` | `["lint","-x",".y"]` | A |
| P-029 | 103 row 5 | `{P} lint -x_y` | `["lint","-x_y"]` | = | = | = | = | = | = | B |
| P-030 | 103 row 6 | `{P} lint 'a'b` | `["lint","ab"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-031 | 103 row 6 | `{P} lint \"a\"b` | `["lint","ab"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-032 | 103 row 6 | `{P} lint 'a'\"b\"` | `["lint","ab"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-033 | 103 row 7a | `{P} C:/p/scripts/sdd.mjs change new 'it\u2019s done'` | `["C:/p/scripts/sdd.mjs","change","new","it\u2019s done"]` | `no words, exit 1` | – | – | `no words, exit 1` | – | – | A |
| P-034 | 103 row 7a | `{P} lint it\u2019s` | `["lint","it\u2019s"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-035 | 103 row 7a | `{P} lint '\u2018'` | `["lint","\u2018"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-036 | 103 row 7a | `{P} lint '\u2019'` | `["lint","\u2019"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-037 | 103 row 7a | `{P} lint '\u201A'` | `["lint","\u201A"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-038 | 103 row 7a | `{P} lint '\u201B'` | `["lint","\u201B"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-039 | 103 row 7b | `{P} lint \"\u201C\"` | `["lint","\u201C"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-040 | 103 row 7b | `{P} lint \"\u201D\"` | `["lint","\u201D"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-041 | 103 row 7b | `{P} lint \"\u201E\"` | `["lint","\u201E"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-042 | 103 row 8 | `{P} lint 'say \"hi\"'` | `["lint","say \"hi\""]` | `["lint","say hi"]` | `["lint","say hi"]` | `["lint","say hi"]` | = | = | `["lint","say hi"]` | A |
| P-043 | 103 row 8 | `{P} lint \"say \"\"hi\"\"\"` | `["lint","say hi"]` | = | = | = | `["lint","say \"hi\""]` | `["lint","say \"hi\""]` | = | A |
| P-044 | 103 row 9 | `{P} lint ''` | `["lint",""]` | `["lint"]` | `["lint"]` | `["lint"]` | = | = | `["lint"]` | A |
| P-045 | 103 row 9 | `{P} lint \"\"` | `["lint",""]` | `["lint"]` | `["lint"]` | `["lint"]` | = | = | `["lint"]` | A |
| P-046 | 103 row 10 | `{P} lint 001 --cwd \"C:\\my repo\\\"` | `["lint","001","--cwd","C:\\my repo\\"]` | `["lint","001","--cwd","C:\\my repo\""]` | `["lint","001","--cwd","C:\\my repo\""]` | `["lint","001","--cwd","C:\\my repo\""]` | = | = | = | A |
| P-047 | 103 row 10 | `{P} lint 001 --cwd 'C:\\my repo\\'` | `["lint","001","--cwd","C:\\my repo\\"]` | `["lint","001","--cwd","C:\\my repo\""]` | `["lint","001","--cwd","C:\\my repo\""]` | `["lint","001","--cwd","C:\\my repo\""]` | = | = | = | A |
| P-048 | 103 row 10 | `{P} lint 001 --cwd 'C:\\my\u00A0repo\\'` | `["lint","001","--cwd","C:\\my\u00A0repo\\"]` | `["lint","001","--cwd","C:\\my\u00A0repo\""]` | `["lint","001","--cwd","C:\\my\u00A0repo\""]` | `["lint","001","--cwd","C:\\my\u00A0repo\""]` | = | = | = | A |
| P-049 | 103 row 11 | `{P} lint \"R&D\"` | `["lint","R&D"]` | = | = | `["lint","R"]` | = | = | `["lint","R"]` | A |
| P-050 | 103 row 11 | `{P} lint 'a\|b'` | `["lint","a\|b"]` | = | = | `no words, exit 0` | = | = | `no words, exit 0` | A |
| P-051 | 103 row 11 | `{P} lint \"a<b\"` | `["lint","a<b"]` | = | = | `no words, exit 0` | = | = | `no words, exit 0` | A |
| P-052 | 103 row 11 | `{P} lint 'a>b'` | `["lint","a>b"]` | = | = | `no words (exit 0: ); files made: {"b":"[\"lint\",\"a\"]"}` | = | = | `no words (exit 0: ); files made: {"b":"[\"lint\",\"a\"]"}` | A |
| P-053 | 103 row 11 | `{P} lint \"a^b\"` | `["lint","a^b"]` | = | = | `["lint","ab"]` | = | = | `["lint","ab"]` | A |
| P-054 | 103 row 11 | `{P} lint a^b` | `["lint","a^b"]` | = | = | `["lint","ab"]` | = | = | `["lint","ab"]` | A |
| P-055 | 103 row 12 | `{P} lint \"from 50% to 80%\"` | `["lint","from 50% to 80%"]` | = | = | = | = | = | = | B |
| P-056 | 103 row 12 | `{P} lint %TEMP%` | `["lint","%TEMP%"]` | = | = | `["lint","<home>\\AppData\\Local\\Temp"]` | = | = | `["lint","<home>\\AppData\\Local\\Temp"]` | A |
| P-057 | 103 row 12 | `{P} lint \"50%\" '80%'` | `["lint","50%","80%"]` | = | = | = | = | = | = | B |
| P-058 | 103 row 13 | `{P} lint \"a\nb\"` | `["lint","a\nb"]` | = | = | `["lint","a"]` | = | = | `["lint","a"]` | A |
| P-059 | 103 row 13 | `{P} lint 'a\u001bb'` | `["lint","a\u001bb"]` | = | = | = | = | = | = | B |
| P-060 | 103 row 14 | `{P} C:/p/scripts/sdd.mjs lint 'a\u0000b'` | `["C:/p/scripts/sdd.mjs","lint","a\u0000b"]` | cannot be given | – | – | cannot be given | – | – | A |
| P-061 | 103 row 15 | `{P} lint 001\uFEFF` | `["lint","001"]` | `["lint","001\uFEFF"]` | `["lint","001\uFEFF"]` | `["lint","001\uFEFF"]` | `["lint","001\uFEFF"]` | `["lint","001\uFEFF"]` | `["lint","001\uFEFF"]` | A |
| P-062 | 103 row 15 | `{P} lint 001\u00A0` | `["lint","001"]` | = | = | = | = | = | = | B |
| P-063 | 103 row 14 | `{P} C:/p/scripts/sdd.mjs lint 'a\u0000b'` (as -EncodedCommand) | `["C:/p/scripts/sdd.mjs","lint","a\u0000b"]` | `["C:/p/scripts/sdd.mjs","lint","a"]` | – | – | `["C:/p/scripts/sdd.mjs","lint","a"]` | – | – | A |
| P-064 | 103 row 14 | `{P} lint 'a\u0000b' c` (as -EncodedCommand) | `["lint","a\u0000b","c"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | A |
| P-065 | 103 row 12 | `{P} lint \"x%A13%y\"` with `{"A13":"VALUE"}` | `["lint","x%A13%y"]` | = | = | `["lint","xVALUEy"]` | = | = | `["lint","xVALUEy"]` | A |
| P-066 | 103 row 12 | `{P} lint 'x %A13% y'` with `{"A13":"VALUE"}` | `["lint","x %A13% y"]` | = | = | `["lint","x VALUE y"]` | = | = | `["lint","x VALUE y"]` | A |
| P-067 | 103 row 12 | `{P} lint \"from 50% to 80%\"` with `{" to 80":"VALUE"}` | `["lint","from 50% to 80%"]` | = | = | `["lint","from 50VALUE"]` | = | = | `["lint","from 50VALUE"]` | A |
| P-068 | 103 row 12 | `{P} lint \"50%\" \"80%\"` with `{"\" \"80":"VALUE"," 80":"VALUE"}` | `["lint","50%","80%"]` | = | = | `["lint","50VALUE"]` | = | = | `["lint","50VALUE"]` | A |
| P-069 | 103 row 2, character alone | `{P} lint a,b` | `["lint","a,b"]` | = | `["lint","a b"]` | = | = | `["lint","a b"]` | = | A |
| P-070 | 103 row 2, character alone | `{P} lint a*b` | `["lint","a*b"]` | = | = | = | = | = | = | B |
| P-071 | 103 row 2, character alone | `{P} lint a?b` | `["lint","a?b"]` | = | = | = | = | = | = | B |
| P-072 | 103 row 2, character alone | `{P} lint a[b` | `["lint","a[b"]` | = | = | = | = | = | = | B |
| P-073 | 103 row 2, character alone | `{P} lint a]b` | `["lint","a]b"]` | = | = | = | = | = | = | B |
| P-074 | 103 row 2, character alone | `{P} lint a$b` | `["lint","a$b"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | `["lint","a"]` | A |
| P-075 | 103 row 2, character alone | `{P} lint a\u2013b` | `["lint","a\u2013b"]` | = | = | = | = | = | = | B |
| P-076 | 103 row 2, character alone | `{P} lint a\u2014b` | `["lint","a\u2014b"]` | = | = | = | = | = | = | B |
| P-077 | 103 row 2, character alone | `{P} lint a\u2015b` | `["lint","a\u2015b"]` | = | = | = | = | = | = | B |
| P-078 | 103 row 2, character alone | `{P} lint a\u2713b` | `["lint","a\u2713b"]` | = | = | = | = | = | = | B |
| P-079 | 103 row 2, character alone | `{P} lint a\u00A0b` | `["lint","a\u00A0b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-080 | 103 row 2, character alone | `{P} lint a\u2003b` | `["lint","a\u2003b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-081 | 103 row 2, character alone | `{P} lint a\u3000b` | `["lint","a\u3000b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-082 | 103 row 2, character alone | `{P} lint a\u2028b` | `["lint","a\u2028b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-083 | 103 row 2, character alone | `{P} lint a\u0085b` | `["lint","a\u0085b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | `["lint","a","b"]` | A |
| P-084 | 103 row 2, character alone | `{P} lint a\u20ACb` | `["lint","a\u20ACb"]` | = | = | = | = | = | = | B |
| P-085 | 103 row 2, character alone | `{P} lint a\u00A7b` | `["lint","a\u00A7b"]` | = | = | = | = | = | = | B |
| P-086 | 103 row 2, character alone | `{P} lint a\u001bb` | `["lint","a\u001bb"]` | = | = | = | = | = | = | B |
| P-087 | 103 row 2, dash at the start | `{P} lint \u2013-x` | `["lint","\u2013-x"]` | = | = | = | = | = | = | B |
| P-088 | 103 row 2, dash at the start | `{P} lint \u2014x` | `["lint","\u2014x"]` | = | = | = | = | = | = | B |

**Rows 11 to 13 of C013-REQ-103, started as node <path>**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-089 | 103 row 11 | `{P} C:/p/scripts/sdd.mjs lint \"R&D\"` | `["C:/p/scripts/sdd.mjs","lint","R&D"]` | = | – | – | = | – | – | A |
| P-090 | 103 row 11 | `{P} C:/p/scripts/sdd.mjs lint 'a\|b'` | `["C:/p/scripts/sdd.mjs","lint","a\|b"]` | = | – | – | = | – | – | A |
| P-091 | 103 row 11 | `{P} C:/p/scripts/sdd.mjs lint \"a<b\"` | `["C:/p/scripts/sdd.mjs","lint","a<b"]` | = | – | – | = | – | – | A |
| P-092 | 103 row 11 | `{P} C:/p/scripts/sdd.mjs lint 'a>b'` | `["C:/p/scripts/sdd.mjs","lint","a>b"]` | = | – | – | = | – | – | A |
| P-093 | 103 row 11 | `{P} C:/p/scripts/sdd.mjs lint \"a^b\"` | `["C:/p/scripts/sdd.mjs","lint","a^b"]` | = | – | – | = | – | – | A |
| P-094 | 103 row 11 | `{P} C:/p/scripts/sdd.mjs lint a^b` | `["C:/p/scripts/sdd.mjs","lint","a^b"]` | = | – | – | = | – | – | A |
| P-095 | 103 row 12 | `{P} C:/p/scripts/sdd.mjs lint \"from 50% to 80%\"` | `["C:/p/scripts/sdd.mjs","lint","from 50% to 80%"]` | = | – | – | = | – | – | A |
| P-096 | 103 row 12 | `{P} C:/p/scripts/sdd.mjs lint %TEMP%` | `["C:/p/scripts/sdd.mjs","lint","%TEMP%"]` | = | – | – | = | – | – | A |
| P-097 | 103 row 12 | `{P} C:/p/scripts/sdd.mjs lint \"50%\" '80%'` | `["C:/p/scripts/sdd.mjs","lint","50%","80%"]` | = | – | – | = | – | – | A |
| P-098 | 103 row 13 | `{P} C:/p/scripts/sdd.mjs lint \"a\nb\"` | `["C:/p/scripts/sdd.mjs","lint","a\nb"]` | = | – | – | = | – | – | A |
| P-099 | 103 row 13 | `{P} C:/p/scripts/sdd.mjs lint 'a\u001bb'` | `["C:/p/scripts/sdd.mjs","lint","a\u001bb"]` | = | – | – | = | – | – | A |

**Characters of row 11, with and without a blank in the word**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-100 | & without a blank | `{P} lint 'a&b'` | `["lint","a&b"]` | = | = | `["lint","a"]` | = | = | `["lint","a"]` | A |
| P-101 | & with a blank | `{P} lint 'a & b'` | `["lint","a & b"]` | = | = | = | = | = | = | A |
| P-102 | & without a blank, node | `{P} C:/p/scripts/sdd.mjs lint 'a&b'` | `["C:/p/scripts/sdd.mjs","lint","a&b"]` | = | – | – | = | – | – | A |
| P-103 | & without a blank | `{P} lint \"a&b\"` | `["lint","a&b"]` | = | = | `["lint","a"]` | = | = | `["lint","a"]` | A |
| P-104 | & with a blank | `{P} lint \"a & b\"` | `["lint","a & b"]` | = | = | = | = | = | = | A |
| P-105 | & without a blank, node | `{P} C:/p/scripts/sdd.mjs lint \"a&b\"` | `["C:/p/scripts/sdd.mjs","lint","a&b"]` | = | – | – | = | – | – | A |
| P-106 | \| with a blank | `{P} lint 'a \| b'` | `["lint","a \| b"]` | = | = | = | = | = | = | A |
| P-107 | \| without a blank | `{P} lint \"a\|b\"` | `["lint","a\|b"]` | = | = | `no words, exit 0` | = | = | `no words, exit 0` | A |
| P-108 | \| with a blank | `{P} lint \"a \| b\"` | `["lint","a \| b"]` | = | = | = | = | = | = | A |
| P-109 | \| without a blank, node | `{P} C:/p/scripts/sdd.mjs lint \"a\|b\"` | `["C:/p/scripts/sdd.mjs","lint","a\|b"]` | = | – | – | = | – | – | A |
| P-110 | < without a blank | `{P} lint 'a<b'` | `["lint","a<b"]` | = | = | `no words, exit 0` | = | = | `no words, exit 0` | A |
| P-111 | < with a blank | `{P} lint 'a < b'` | `["lint","a < b"]` | = | = | = | = | = | = | A |
| P-112 | < without a blank, node | `{P} C:/p/scripts/sdd.mjs lint 'a<b'` | `["C:/p/scripts/sdd.mjs","lint","a<b"]` | = | – | – | = | – | – | A |
| P-113 | < with a blank | `{P} lint \"a < b\"` | `["lint","a < b"]` | = | = | = | = | = | = | A |
| P-114 | > with a blank | `{P} lint 'a > b'` | `["lint","a > b"]` | = | = | = | = | = | = | A |
| P-115 | > without a blank | `{P} lint \"a>b\"` | `["lint","a>b"]` | = | = | `no words (exit 0: ); files made: {"b":"[\"lint\",\"a\"]"}` | = | = | `no words (exit 0: ); files made: {"b":"[\"lint\",\"a\"]"}` | A |
| P-116 | > with a blank | `{P} lint \"a > b\"` | `["lint","a > b"]` | = | = | = | = | = | = | A |
| P-117 | > without a blank, node | `{P} C:/p/scripts/sdd.mjs lint \"a>b\"` | `["C:/p/scripts/sdd.mjs","lint","a>b"]` | = | – | – | = | – | – | A |
| P-118 | ^ without a blank | `{P} lint 'a^b'` | `["lint","a^b"]` | = | = | `["lint","ab"]` | = | = | `["lint","ab"]` | A |
| P-119 | ^ with a blank | `{P} lint 'a ^ b'` | `["lint","a ^ b"]` | = | = | = | = | = | = | A |
| P-120 | ^ without a blank, node | `{P} C:/p/scripts/sdd.mjs lint 'a^b'` | `["C:/p/scripts/sdd.mjs","lint","a^b"]` | = | – | – | = | – | – | A |
| P-121 | ^ with a blank | `{P} lint \"a ^ b\"` | `["lint","a ^ b"]` | = | = | = | = | = | = | A |
| P-122 | & behind a no-break space | `{P} lint 'a\u00A0&b'` | `["lint","a\u00A0&b"]` | = | = | = | = | = | = | A |
| P-123 | & behind a tab | `{P} lint 'a\t&b'` | `["lint","a\t&b"]` | = | = | = | = | = | = | A |

**Characters that pass outside quotes**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-124 | - | `{P} lint a-b` | `["lint","a-b"]` | = | = | = | = | = | = | A |
| P-125 | - at the end | `{P} lint a-` | `["lint","a-"]` | = | = | = | = | = | = | A |
| P-126 | _ | `{P} lint a_b` | `["lint","a_b"]` | = | = | = | = | = | = | A |
| P-127 | _ at the end | `{P} lint a_` | `["lint","a_"]` | = | = | = | = | = | = | A |
| P-128 | _ at the start | `{P} lint _b` | `["lint","_b"]` | = | = | = | = | = | = | A |
| P-129 | . | `{P} lint a.b` | `["lint","a.b"]` | = | = | = | = | = | = | A |
| P-130 | . at the end | `{P} lint a.` | `["lint","a."]` | = | = | = | = | = | = | A |
| P-131 | . at the start | `{P} lint .b` | `["lint",".b"]` | = | = | = | = | = | = | A |
| P-132 | / | `{P} lint a/b` | `["lint","a/b"]` | = | = | = | = | = | = | A |
| P-133 | / at the end | `{P} lint a/` | `["lint","a/"]` | = | = | = | = | = | = | A |
| P-134 | / at the start | `{P} lint /b` | `["lint","/b"]` | = | = | = | = | = | = | A |
| P-135 | \ | `{P} lint a\\b` | `["lint","a\\b"]` | = | = | = | = | = | = | A |
| P-136 | \ at the end | `{P} lint a\\` | `["lint","a\\"]` | = | = | = | = | = | = | A |
| P-137 | \ at the start | `{P} lint \\b` | `["lint","\\b"]` | = | = | = | = | = | = | A |
| P-138 | : | `{P} lint a:b` | `["lint","a:b"]` | = | = | = | = | = | = | A |
| P-139 | : at the end | `{P} lint a:` | `["lint","a:"]` | = | = | = | = | = | = | A |
| P-140 | : at the start | `{P} lint :b` | `["lint",":b"]` | = | = | = | = | = | = | A |
| P-141 | = | `{P} lint a=b` | `["lint","a=b"]` | = | = | = | = | = | = | A |
| P-142 | = at the end | `{P} lint a=` | `["lint","a="]` | = | = | = | = | = | = | A |
| P-143 | = at the start | `{P} lint =b` | `["lint","=b"]` | = | = | = | = | = | = | A |
| P-144 | + | `{P} lint a+b` | `["lint","a+b"]` | = | = | = | = | = | = | A |
| P-145 | + at the end | `{P} lint a+` | `["lint","a+"]` | = | = | = | = | = | = | A |
| P-146 | + at the start | `{P} lint +b` | `["lint","+b"]` | = | = | = | = | = | = | A |
| P-147 | ! | `{P} lint a!b` | `["lint","a!b"]` | = | = | = | = | = | = | A |
| P-148 | ! at the end | `{P} lint a!` | `["lint","a!"]` | = | = | = | = | = | = | A |
| P-149 | ! at the start | `{P} lint !b` | `["lint","!b"]` | = | = | = | = | = | = | A |
| P-150 | % | `{P} lint a%b` | `["lint","a%b"]` | = | = | = | = | = | = | A |
| P-151 | % at the end | `{P} lint a%` | `["lint","a%"]` | = | = | = | = | = | = | A |
| P-152 | % at the start | `{P} lint %b` | `["lint","%b"]` | = | = | = | = | = | = | A |
| P-153 | word | `{P} lint a~b` | `["lint","a~b"]` | = | = | = | = | = | = | A |
| P-154 | word | `{P} lint a~` | `["lint","a~"]` | = | = | = | = | = | = | A |
| P-155 | word | `{P} lint a#b` | `["lint","a#b"]` | = | = | = | = | = | = | A |
| P-156 | word | `{P} lint a#` | `["lint","a#"]` | = | = | = | = | = | = | A |
| P-157 | word | `{P} lint a@b` | `["lint","a@b"]` | = | = | = | = | = | = | A |
| P-158 | word | `{P} lint a@` | `["lint","a@"]` | = | = | = | = | = | = | A |
| P-159 | word | `{P} lint \u00E9` | `["lint","\u00E9"]` | = | = | = | = | = | = | A |
| P-160 | word | `{P} lint \u03A9` | `["lint","\u03A9"]` | = | = | = | = | = | = | A |
| P-161 | word | `{P} lint \u65E5\u672C` | `["lint","\u65E5\u672C"]` | = | = | = | = | = | = | A |
| P-162 | word | `{P} lint \u0967\u0968` | `["lint","\u0967\u0968"]` | = | = | = | = | = | = | A |
| P-163 | word | `{P} lint e\u0301` | `["lint","e\u0301"]` | = | = | = | = | = | = | A |
| P-164 | word | `{P} lint \uD835\uDCB3` | `["lint","\uD835\uDCB3"]` | = | = | = | = | = | = | A |
| P-165 | word | `{P} lint -` | `["lint","-"]` | = | = | = | = | = | = | A |
| P-166 | word | `{P} lint -x` | `["lint","-x"]` | = | = | = | = | = | = | A |
| P-167 | word | `{P} lint -xyz1` | `["lint","-xyz1"]` | = | = | = | = | = | = | A |
| P-168 | word | `{P} lint -\u00E9` | `["lint","-\u00E9"]` | = | = | = | = | = | = | A |
| P-169 | word | `{P} lint ---x` | `["lint","---x"]` | = | = | = | = | = | = | A |
| P-170 | word | `{P} lint --x` | `["lint","--x"]` | = | = | = | = | = | = | A |
| P-171 | word | `{P} lint a..b` | `["lint","a..b"]` | = | = | = | = | = | = | A |
| P-172 | word | `{P} lint 1..3` | `["lint","1..3"]` | = | = | = | = | = | = | A |
| P-173 | word | `{P} lint ..` | `["lint",".."]` | = | = | = | = | = | = | A |
| P-174 | word | `{P} lint .` | `["lint","."]` | = | = | = | = | = | = | A |
| P-175 | word | `{P} lint C:\\a\\b` | `["lint","C:\\a\\b"]` | = | = | = | = | = | = | A |
| P-176 | word | `{P} lint a\\\\b` | `["lint","a\\\\b"]` | = | = | = | = | = | = | A |
| P-177 | word | `{P} lint %` | `["lint","%"]` | = | = | = | = | = | = | A |
| P-178 | word | `{P} lint /?` | `["lint","/?"]` | = | = | = | = | = | = | B |
| P-179 | word | `{P} lint --phase=10-spec` | `["lint","--phase=10-spec"]` | = | = | = | = | = | = | A |
| P-180 | word | `{P} lint +x` | `["lint","+x"]` | = | = | = | = | = | = | A |
| P-181 | word | `{P} lint !x` | `["lint","!x"]` | = | = | = | = | = | = | A |
| P-182 | ^, node | `{P} C:/p/scripts/sdd.mjs lint ^b` | `["C:/p/scripts/sdd.mjs","lint","^b"]` | = | – | – | = | – | – | A |
| P-183 | ^, node | `{P} C:/p/scripts/sdd.mjs lint a^` | `["C:/p/scripts/sdd.mjs","lint","a^"]` | = | – | – | = | – | – | A |

**Numbers and unquoted words with : . =**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-184 | word | `{P} lint 001` | `["lint","001"]` | = | = | = | = | = | = | A |
| P-185 | word | `{P} lint 1` | `["lint","1"]` | = | = | = | = | = | = | A |
| P-186 | word | `{P} lint -5` | `["lint","-5"]` | = | = | = | = | = | = | A |
| P-187 | word | `{P} lint +5` | `["lint","+5"]` | = | = | = | = | = | = | A |
| P-188 | word | `{P} lint 1.0` | `["lint","1.0"]` | = | = | = | = | = | = | A |
| P-189 | word | `{P} lint 1.50` | `["lint","1.50"]` | = | = | = | = | = | = | A |
| P-190 | word | `{P} lint .5` | `["lint",".5"]` | = | = | = | = | = | = | A |
| P-191 | word | `{P} lint 5.` | `["lint","5."]` | = | = | = | = | = | = | A |
| P-192 | word | `{P} lint 0x1F` | `["lint","0x1F"]` | = | = | = | = | = | = | A |
| P-193 | word | `{P} lint 1e3` | `["lint","1e3"]` | = | = | = | = | = | = | A |
| P-194 | word | `{P} lint 1kb` | `["lint","1kb"]` | = | = | = | = | = | = | A |
| P-195 | word | `{P} lint 5mb` | `["lint","5mb"]` | = | = | = | = | = | = | A |
| P-196 | word | `{P} lint 1d` | `["lint","1d"]` | = | = | = | = | = | = | A |
| P-197 | word | `{P} lint 1l` | `["lint","1l"]` | = | = | = | = | = | = | A |
| P-198 | word | `{P} lint 1u` | `["lint","1u"]` | = | = | = | = | = | = | A |
| P-199 | word | `{P} lint 0b101` | `["lint","0b101"]` | = | = | = | = | = | = | A |
| P-200 | word | `{P} lint 1_000` | `["lint","1_000"]` | = | = | = | = | = | = | A |
| P-201 | word | `{P} lint 100000000000000000000` | `["lint","100000000000000000000"]` | = | = | = | = | = | = | A |
| P-202 | word | `{P} lint --x:y` | `["lint","--x:y"]` | = | = | = | = | = | = | A |
| P-203 | word | `{P} lint --x:` | `["lint","--x:"]` | = | = | = | = | = | = | A |
| P-204 | word | `{P} lint --x=y.z` | `["lint","--x=y.z"]` | = | = | = | = | = | = | A |
| P-205 | word | `{P} lint --x.y` | `["lint","--x.y"]` | = | = | = | = | = | = | A |
| P-206 | word | `{P} lint --x=y:z` | `["lint","--x=y:z"]` | = | = | = | = | = | = | A |
| P-207 | word | `{P} lint --x='y z'` | `["lint","--x=y z"]` | = | = | = | = | = | = | A |
| P-208 | word | `{P} lint --x=\"y\"` | `["lint","--x=y"]` | = | = | = | = | = | = | A |
| P-209 | word | `{P} lint --x='y'` | `["lint","--x=y"]` | = | = | = | = | = | = | A |
| P-210 | word | `{P} lint --x:'y z'` | `["lint","--x:y z"]` | = | = | = | = | = | = | A |
| P-211 | word | `{P} lint a'b c'` | `["lint","ab c"]` | = | = | = | = | = | = | A |
| P-212 | word | `{P} lint a\"b c\"d` | `["lint","ab cd"]` | = | = | = | = | = | = | A |
| P-213 | word | `{P} lint a'b'c` | `["lint","abc"]` | = | = | = | = | = | = | A |
| P-214 | word | `{P} lint a'~'b` | `["lint","a~b"]` | = | = | = | = | = | = | A |
| P-215 | word | `{P} lint true` | `["lint","true"]` | = | = | = | = | = | = | A |
| P-216 | word | `{P} lint null` | `["lint","null"]` | = | = | = | = | = | = | A |
| P-217 | word | `{P} lint x=y` | `["lint","x=y"]` | = | = | = | = | = | = | A |
| P-218 | word | `{P} lint --x=001` | `["lint","--x=001"]` | = | = | = | = | = | = | A |
| P-219 | word | `{P} lint -x:` | `["lint","-x:"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-220 | word | `{P} lint -x y` | `["lint","-x","y"]` | = | = | = | = | = | = | A |

**Typographic quotation marks**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-221 | 7a in single quotes | `{P} lint 'a\u2018b'` | `["lint","a\u2018b"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-222 | 7a in double quotes | `{P} lint \"a\u2018b\"` | `["lint","a\u2018b"]` | = | = | = | = | = | = | A |
| P-223 | 7a in single quotes | `{P} lint 'a\u2019b'` | `["lint","a\u2019b"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-224 | 7a in double quotes | `{P} lint \"a\u2019b\"` | `["lint","a\u2019b"]` | = | = | = | = | = | = | A |
| P-225 | 7a in single quotes | `{P} lint 'a\u201Ab'` | `["lint","a\u201Ab"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-226 | 7a in double quotes | `{P} lint \"a\u201Ab\"` | `["lint","a\u201Ab"]` | = | = | = | = | = | = | A |
| P-227 | 7a in single quotes | `{P} lint 'a\u201Bb'` | `["lint","a\u201Bb"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-228 | 7a in double quotes | `{P} lint \"a\u201Bb\"` | `["lint","a\u201Bb"]` | = | = | = | = | = | = | A |
| P-229 | 7b in single quotes | `{P} lint 'a\u201Cb'` | `["lint","a\u201Cb"]` | = | = | = | = | = | = | A |
| P-230 | 7b in double quotes | `{P} lint \"a\u201Cb\"` | `["lint","a\u201Cb"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-231 | 7b in single quotes | `{P} lint 'a\u201Db'` | `["lint","a\u201Db"]` | = | = | = | = | = | = | A |
| P-232 | 7b in double quotes | `{P} lint \"a\u201Db\"` | `["lint","a\u201Db"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-233 | 7b in single quotes | `{P} lint 'a\u201Eb'` | `["lint","a\u201Eb"]` | = | = | = | = | = | = | A |
| P-234 | 7b in double quotes | `{P} lint \"a\u201Eb\"` | `["lint","a\u201Eb"]` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | `no words, exit 1` | A |
| P-235 | U+201F in single quotes | `{P} lint 'a\u201Fb'` | `["lint","a\u201Fb"]` | = | = | = | = | = | = | A |
| P-236 | U+201F in double quotes | `{P} lint \"a\u201Fb\"` | `["lint","a\u201Fb"]` | = | = | = | = | = | = | A |

**White space and a backslash at the end**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-237 | 103 row 10 | `{P} lint 'C:\\my\u00A0repo\\' x` | `["lint","C:\\my\u00A0repo\\","x"]` | `["lint","C:\\my\u00A0repo\" x"]` | `["lint","C:\\my\u00A0repo\" x"]` | `["lint","C:\\my\u00A0repo\" x"]` | = | = | = | A |
| P-238 | 103 row 10 | `{P} lint 'C:\\my repo\\' x` | `["lint","C:\\my repo\\","x"]` | `["lint","C:\\my repo\" x"]` | `["lint","C:\\my repo\" x"]` | `["lint","C:\\my repo\" x"]` | = | = | = | A |
| P-239 | 103 row 10 | `{P} lint 'C:\\my\trepo\\' x` | `["lint","C:\\my\trepo\\","x"]` | `["lint","C:\\my\trepo\" x"]` | `["lint","C:\\my\trepo\" x"]` | `["lint","C:\\my\trepo\" x"]` | = | = | = | A |
| P-240 | 103 row 10 | `{P} lint 'C:\\my\u3000repo\\' x` | `["lint","C:\\my\u3000repo\\","x"]` | `["lint","C:\\my\u3000repo\" x"]` | `["lint","C:\\my\u3000repo\" x"]` | `["lint","C:\\my\u3000repo\" x"]` | = | = | = | A |
| P-241 | 103 row 15 | `\u00A0{P} lint 001` | `["lint","001"]` | = | = | = | = | = | = | B |
| P-242 | 103 row 15 | `\uFEFF{P} lint 001` | `["lint","001"]` | `no words, exit 0` | `no words, exit 0` | `no words, exit 0` | `no words, exit 0` | `no words, exit 0` | `no words, exit 0` | A |
| P-243 | 103 row 15 | `{P} lint 001\u0085` | `["lint","001\u0085"]` | `["lint","001"]` | `["lint","001"]` | `["lint","001"]` | `["lint","001"]` | `["lint","001"]` | `["lint","001"]` | A |
| P-244 | word | `{P} lint 'a\\' x` | `["lint","a\\","x"]` | = | = | = | = | = | = | A |
| P-245 | word | `{P} lint 'a\\b c' x` | `["lint","a\\b c","x"]` | = | = | = | = | = | = | A |
| P-246 | word | `{P} lint '\\\\x y' x` | `["lint","\\\\x y","x"]` | = | = | = | = | = | = | A |
| P-247 | word | `{P} lint 'a\\\\ b' x` | `["lint","a\\\\ b","x"]` | = | = | = | = | = | = | A |
| P-248 | word | `{P} lint 'a b' 'c d' x` | `["lint","a b","c d","x"]` | = | = | = | = | = | = | A |
| P-249 | word | `{P} lint ' ' x` | `["lint"," ","x"]` | = | = | = | = | = | = | A |
| P-250 | word | `{P} lint 'a ' x` | `["lint","a ","x"]` | = | = | = | = | = | = | A |
| P-251 | word | `{P} lint ' a' x` | `["lint"," a","x"]` | = | = | = | = | = | = | A |

**.cmd file only: ( ) !**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-252 | ( | `{P} lint 'a(b'` | `["lint","a(b"]` | = | = | = | = | = | = | A |
| P-253 | ( | `{P} lint \"a(b\"` | `["lint","a(b"]` | = | = | = | = | = | = | A |
| P-254 | ) | `{P} lint 'a)b'` | `["lint","a)b"]` | = | = | = | = | = | = | A |
| P-255 | ) | `{P} lint \"a)b\"` | `["lint","a)b"]` | = | = | = | = | = | = | A |
| P-256 | ! | `{P} lint 'a!b'` | `["lint","a!b"]` | = | = | = | = | = | = | A |
| P-257 | ! | `{P} lint \"a!b\"` | `["lint","a!b"]` | = | = | = | = | = | = | A |

**Table and scenarios of C013-REQ-106**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-258 | 106 row 10 | `{P} change new \"Export\"` | `["change","new","Export"]` | = | = | = | = | = | = | A |
| P-259 | 106 row 10 | `{P} change new \"R & D\"` | `["change","new","R & D"]` | = | = | = | = | = | = | A |
| P-260 | 106 row 10 | `{P} change new \"it\u2019s done\"` | `["change","new","it\u2019s done"]` | = | = | = | = | = | = | A |
| P-261 | 106 row 10 | `{P} lint '\u201Cx\u201D'` | `["lint","\u201Cx\u201D"]` | = | = | = | = | = | = | A |
| P-262 | 106 row 10 | `{P} C:/p/scripts/sdd.mjs change new \"R&D\"` | `["C:/p/scripts/sdd.mjs","change","new","R&D"]` | = | – | – | = | – | – | A |
| P-263 | 106 row 10 | `{P} C:/p/scripts/sdd.mjs change stop 001 --reason \"from 50% to 80%\"` | `["C:/p/scripts/sdd.mjs","change","stop","001","--reason","from 50% to 80%"]` | = | – | – | = | – | – | A |
| P-264 | 106 row 10 | `{P} C:/p/scripts/sdd.mjs change stop 001 --reason \"a\nb\"` | `["C:/p/scripts/sdd.mjs","change","stop","001","--reason","a\nb"]` | = | – | – | = | – | – | A |
| P-265 | 106 row 10 | `{P} change stop 001 --reason 'costs $5'` | `["change","stop","001","--reason","costs $5"]` | = | = | = | = | = | = | A |
| P-266 | 106 row 10 | `{P} change stop 001 --reason \"done to 80%\"` | `["change","stop","001","--reason","done to 80%"]` | = | = | = | = | = | = | A |
| P-267 | 106 row 10 | `{P} change stop 001 --reason 'it''s done'` | `["change","stop","001","--reason","it's done"]` | = | = | = | = | = | = | A |
| P-268 | 106 row 10 | `{P} change stop 001 --reason \"5 $ for a, b? [c] {d} #1 ~ *\"` | `["change","stop","001","--reason","5 $ for a, b? [c] {d} #1 ~ *"]` | = | = | = | = | = | = | A |
| P-269 | 106 row 11 | `{P} lint 001 --cwd C:/work/Pr\u00FCfung/repo` | `["lint","001","--cwd","C:/work/Pr\u00FCfung/repo"]` | = | = | = | = | = | = | A |
| P-270 | 106 row 11 | `{P} lint 001 --cwd C:\\PROGRA~1\\repo` | `["lint","001","--cwd","C:\\PROGRA~1\\repo"]` | = | = | = | = | = | = | A |
| P-271 | 106 row 11 | `{P} lint 001 --phase=10-spec` | `["lint","001","--phase=10-spec"]` | = | = | = | = | = | = | A |
| P-272 | 106 row 11 | `{P} lint a#b@c+d!` | `["lint","a#b@c+d!"]` | = | = | = | = | = | = | A |
| P-273 | 106 row 11 | `{P} lint 80%` | `["lint","80%"]` | = | = | = | = | = | = | A |
| P-274 | 106 row 11 | `{P} lint 001\n` | `["lint","001"]` | = | = | = | = | = | = | A |
| P-275 | 106 row 12 | `{P} status --cwd C:\\repo\\` | `["status","--cwd","C:\\repo\\"]` | = | = | = | = | = | = | A |
| P-276 | 106 row 12 | `{P} serena-launch --user-data '--' start-mcp-server` | `["serena-launch","--user-data","--","start-mcp-server"]` | = | = | = | = | = | = | A |

**Spellings that a reason advises (C013-TS-118)**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-277 | 105 row 7 | `{P} lint \"it\u2019s\"` | `["lint","it\u2019s"]` | = | = | = | = | = | = | A |
| P-278 | 105 row 8 | `{P} lint '$x'` | `["lint","$x"]` | = | = | = | = | = | = | A |
| P-279 | 105 row 8 | `{P} lint 'it''s $5'` | `["lint","it's $5"]` | = | = | = | = | = | = | A |
| P-280 | 105 row 8 | `{P} lint '001,002'` | `["lint","001,002"]` | = | = | = | = | = | = | A |
| P-281 | 105 row 8 | `{P} lint 001 '#x'` | `["lint","001","#x"]` | = | = | = | = | = | = | A |
| P-282 | 105 row 8 | `{P} lint 001 '--' x` | `["lint","001","--","x"]` | = | = | = | = | = | = | A |
| P-283 | 105 row 8 | `{P} lint '-x:y'` | `["lint","-x:y"]` | = | = | = | = | = | = | A |
| P-284 | 105 row 8 | `{P} lint 'ab'` | `["lint","ab"]` | = | = | = | = | = | = | A |
| P-285 | 105 row 8 | `{P} lint '$_'` | `["lint","$_"]` | = | = | = | = | = | = | A |
| P-286 | 105 row 8 | `{P} lint '${x}'` | `["lint","${x}"]` | = | = | = | = | = | = | A |
| P-287 | 105 row 8 | `{P} lint '00*'` | `["lint","00*"]` | = | = | = | = | = | = | A |
| P-288 | 105 row 8 | `{P} lint '00?'` | `["lint","00?"]` | = | = | = | = | = | = | A |
| P-289 | 105 row 8 | `{P} lint '[0]01'` | `["lint","[0]01"]` | = | = | = | = | = | = | A |
| P-290 | 105 row 8 | `{P} lint '\u2013x'` | `["lint","\u2013x"]` | = | = | = | = | = | = | A |
| P-291 | 105 row 8 | `{P} lint '\u2713'` | `["lint","\u2713"]` | = | = | = | = | = | = | A |
| P-292 | 105 row 8 | `{P} lint '~/repo'` | `["lint","~/repo"]` | = | = | = | = | `["lint","<home>/repo"]` | = | D |
| P-293 | 105 row 8 | `{P} lint '~'` | `["lint","~"]` | = | = | = | = | `["lint","<home>"]` | = | D |
| P-294 | 105 row 8 | `{P} lint '~\\repo'` | `["lint","~\\repo"]` | = | = | = | = | `["lint","<home>\\repo"]` | = | D |
| P-295 | 105 row 8 | `{P} lint '~x'` | `["lint","~x"]` | = | = | = | = | = | = | A |
| P-296 | 105 row 8 | `{P} lint '~x/y'` | `["lint","~x/y"]` | = | = | = | = | = | = | A |
| P-297 | 105 row 8 | `{P} lint 'a ~/b'` | `["lint","a ~/b"]` | = | = | = | = | = | = | A |
| P-298 | 105 row 8 | `{P} lint '~/a b'` | `["lint","~/a b"]` | = | = | = | = | = | = | A |
| P-299 | 105 row 8 | `{P} lint '--%' 'a b' '%TEMP%'` | `["lint","--%","a b","%TEMP%"]` | `["lint","a","b","<home>\\AppData\\Local\\Temp"]` | = | `["lint","a","b","<home>\\AppData\\Local\\Temp"]` | `["lint","a","b","<home>\\AppData\\Local\\Temp"]` | = | `["lint","a","b","<home>\\AppData\\Local\\Temp"]` | D |
| P-300 | 105 row 8 | `{P} lint '@args'` | `["lint","@args"]` | = | = | = | = | = | = | A |
| P-301 | 105 row 8 | `{P} lint '#'` | `["lint","#"]` | = | = | = | = | = | = | A |
| P-302 | 105 row 8 | `{P} lint '--%'` | `["lint","--%"]` | `["lint"]` | = | `["lint"]` | `["lint"]` | = | `["lint"]` | D |
| P-303 | 105 row 8 | `{P} lint '--%x'` | `["lint","--%x"]` | = | = | = | = | = | = | A |
| P-304 | 105 row 8 | `{P} lint '--' x` | `["lint","--","x"]` | = | = | = | = | = | = | A |
| P-305 | 105 row 8 | `{P} lint '-x.y'` | `["lint","-x.y"]` | = | = | = | = | = | = | A |
| P-306 | 105 row 8 | `{P} lint '-x_y'` | `["lint","-x_y"]` | = | = | = | = | = | = | A |
| P-307 | 105 row 8 | `{P} lint '-x:'` | `["lint","-x:"]` | = | = | = | = | = | = | A |
| P-308 | 105 row 8 | `{P} lint '-x: y'` | `["lint","-x: y"]` | = | = | = | = | = | = | A |
| P-309 | 105 row 8 | `{P} lint 'a,b'` | `["lint","a,b"]` | = | = | = | = | = | = | A |
| P-310 | 105 row 8 | `{P} lint '\u201C'` | `["lint","\u201C"]` | = | = | = | = | = | = | A |
| P-311 | 105 row 8 | `{P} lint '$x' '$y'` | `["lint","$x","$y"]` | = | = | = | = | = | = | A |
| P-312 | 105 row 7 | `{P} lint \"\u2018\"` | `["lint","\u2018"]` | = | = | = | = | = | = | A |
| P-313 | 105 row 7 | `{P} lint \"a,it\u2019s\"` | `["lint","a,it\u2019s"]` | = | = | = | = | = | = | A |
| P-314 | 105 row 7 | `{P} lint \"#it\u2019s\"` | `["lint","#it\u2019s"]` | = | = | = | = | = | = | A |
| P-315 | the same in double quotes | `{P} lint \"--\"` | `["lint","--"]` | = | = | = | = | = | = | A |
| P-316 | the same in double quotes | `{P} lint \"-x:y\"` | `["lint","-x:y"]` | = | = | = | = | = | = | A |
| P-317 | the same in double quotes | `{P} lint \"-x.y\"` | `["lint","-x.y"]` | = | = | = | = | = | = | A |
| P-318 | the same in double quotes | `{P} lint \"~/x\"` | `["lint","~/x"]` | = | = | = | = | `["lint","<home>/x"]` | = | C |
| P-319 | the same in double quotes | `{P} lint \"*.ts\"` | `["lint","*.ts"]` | = | = | = | = | = | = | A |
| P-320 | the same in double quotes | `{P} lint \"@x\"` | `["lint","@x"]` | = | = | = | = | = | = | A |
| P-321 | the same in double quotes | `{P} lint \"--%\"` | `["lint","--%"]` | `["lint"]` | = | `["lint"]` | `["lint"]` | = | `["lint"]` | C |

**Other characters, in single quotes**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-322 | # | `{P} lint 'a#b'` | `["lint","a#b"]` | = | = | = | = | = | = | A |
| P-323 | $ | `{P} lint 'a$b'` | `["lint","a$b"]` | = | = | = | = | = | = | A |
| P-324 | * | `{P} lint 'a*b'` | `["lint","a*b"]` | = | = | = | = | = | = | A |
| P-325 | + | `{P} lint 'a+b'` | `["lint","a+b"]` | = | = | = | = | = | = | A |
| P-326 | - | `{P} lint 'a-b'` | `["lint","a-b"]` | = | = | = | = | = | = | A |
| P-327 | . | `{P} lint 'a.b'` | `["lint","a.b"]` | = | = | = | = | = | = | A |
| P-328 | / | `{P} lint 'a/b'` | `["lint","a/b"]` | = | = | = | = | = | = | A |
| P-329 | : | `{P} lint 'a:b'` | `["lint","a:b"]` | = | = | = | = | = | = | A |
| P-330 | ; | `{P} lint 'a;b'` | `["lint","a;b"]` | = | = | = | = | = | = | A |
| P-331 | = | `{P} lint 'a=b'` | `["lint","a=b"]` | = | = | = | = | = | = | A |
| P-332 | ? | `{P} lint 'a?b'` | `["lint","a?b"]` | = | = | = | = | = | = | A |
| P-333 | @ | `{P} lint 'a@b'` | `["lint","a@b"]` | = | = | = | = | = | = | A |
| P-334 | [ | `{P} lint 'a[b'` | `["lint","a[b"]` | = | = | = | = | = | = | A |
| P-335 | \ | `{P} lint 'a\\b'` | `["lint","a\\b"]` | = | = | = | = | = | = | A |
| P-336 | ] | `{P} lint 'a]b'` | `["lint","a]b"]` | = | = | = | = | = | = | A |
| P-337 | _ | `{P} lint 'a_b'` | `["lint","a_b"]` | = | = | = | = | = | = | A |
| P-338 | ` | `` {P} lint 'a`b' `` | `` ["lint","a`b"] `` | = | = | = | = | = | = | A |
| P-339 | { | `{P} lint 'a{b'` | `["lint","a{b"]` | = | = | = | = | = | = | A |
| P-340 | } | `{P} lint 'a}b'` | `["lint","a}b"]` | = | = | = | = | = | = | A |
| P-341 | ~ | `{P} lint 'a~b'` | `["lint","a~b"]` | = | = | = | = | = | = | A |
| P-342 | % | `{P} lint 'a%b'` | `["lint","a%b"]` | = | = | = | = | = | = | A |
| P-343 | # at the start | `{P} lint '#b'` | `["lint","#b"]` | = | = | = | = | = | = | A |
| P-344 | $ at the start | `{P} lint '$b'` | `["lint","$b"]` | = | = | = | = | = | = | A |
| P-345 | * at the start | `{P} lint '*b'` | `["lint","*b"]` | = | = | = | = | = | = | A |
| P-346 | + at the start | `{P} lint '+b'` | `["lint","+b"]` | = | = | = | = | = | = | A |
| P-347 | , at the start | `{P} lint ',b'` | `["lint",",b"]` | = | = | = | = | = | = | A |
| P-348 | - at the start | `{P} lint '-b'` | `["lint","-b"]` | = | = | = | = | = | = | A |
| P-349 | . at the start | `{P} lint '.b'` | `["lint",".b"]` | = | = | = | = | = | = | A |
| P-350 | / at the start | `{P} lint '/b'` | `["lint","/b"]` | = | = | = | = | = | = | A |
| P-351 | : at the start | `{P} lint ':b'` | `["lint",":b"]` | = | = | = | = | = | = | A |
| P-352 | ; at the start | `{P} lint ';b'` | `["lint",";b"]` | = | = | = | = | = | = | A |
| P-353 | = at the start | `{P} lint '=b'` | `["lint","=b"]` | = | = | = | = | = | = | A |
| P-354 | ? at the start | `{P} lint '?b'` | `["lint","?b"]` | = | = | = | = | = | = | A |
| P-355 | @ at the start | `{P} lint '@b'` | `["lint","@b"]` | = | = | = | = | = | = | A |
| P-356 | [ at the start | `{P} lint '[b'` | `["lint","[b"]` | = | = | = | = | = | = | A |
| P-357 | \ at the start | `{P} lint '\\b'` | `["lint","\\b"]` | = | = | = | = | = | = | A |
| P-358 | ] at the start | `{P} lint ']b'` | `["lint","]b"]` | = | = | = | = | = | = | A |
| P-359 | _ at the start | `{P} lint '_b'` | `["lint","_b"]` | = | = | = | = | = | = | A |
| P-360 | ` at the start | `` {P} lint '`b' `` | `` ["lint","`b"] `` | = | = | = | = | = | = | A |
| P-361 | { at the start | `{P} lint '{b'` | `["lint","{b"]` | = | = | = | = | = | = | A |
| P-362 | } at the start | `{P} lint '}b'` | `["lint","}b"]` | = | = | = | = | = | = | A |
| P-363 | ~ at the start | `{P} lint '~b'` | `["lint","~b"]` | = | = | = | = | = | = | A |
| P-364 | % at the start | `{P} lint '%b'` | `["lint","%b"]` | = | = | = | = | = | = | A |

**Other characters, in double quotes**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-365 | # | `{P} lint \"a#b\"` | `["lint","a#b"]` | = | = | = | = | = | = | A |
| P-366 | ' | `{P} lint \"a'b\"` | `["lint","a'b"]` | = | = | = | = | = | = | A |
| P-367 | * | `{P} lint \"a*b\"` | `["lint","a*b"]` | = | = | = | = | = | = | A |
| P-368 | + | `{P} lint \"a+b\"` | `["lint","a+b"]` | = | = | = | = | = | = | A |
| P-369 | , | `{P} lint \"a,b\"` | `["lint","a,b"]` | = | = | = | = | = | = | A |
| P-370 | - | `{P} lint \"a-b\"` | `["lint","a-b"]` | = | = | = | = | = | = | A |
| P-371 | . | `{P} lint \"a.b\"` | `["lint","a.b"]` | = | = | = | = | = | = | A |
| P-372 | / | `{P} lint \"a/b\"` | `["lint","a/b"]` | = | = | = | = | = | = | A |
| P-373 | : | `{P} lint \"a:b\"` | `["lint","a:b"]` | = | = | = | = | = | = | A |
| P-374 | ; | `{P} lint \"a;b\"` | `["lint","a;b"]` | = | = | = | = | = | = | A |
| P-375 | = | `{P} lint \"a=b\"` | `["lint","a=b"]` | = | = | = | = | = | = | A |
| P-376 | ? | `{P} lint \"a?b\"` | `["lint","a?b"]` | = | = | = | = | = | = | A |
| P-377 | @ | `{P} lint \"a@b\"` | `["lint","a@b"]` | = | = | = | = | = | = | A |
| P-378 | [ | `{P} lint \"a[b\"` | `["lint","a[b"]` | = | = | = | = | = | = | A |
| P-379 | \ | `{P} lint \"a\\b\"` | `["lint","a\\b"]` | = | = | = | = | = | = | A |
| P-380 | ] | `{P} lint \"a]b\"` | `["lint","a]b"]` | = | = | = | = | = | = | A |
| P-381 | _ | `{P} lint \"a_b\"` | `["lint","a_b"]` | = | = | = | = | = | = | A |
| P-382 | { | `{P} lint \"a{b\"` | `["lint","a{b"]` | = | = | = | = | = | = | A |
| P-383 | } | `{P} lint \"a}b\"` | `["lint","a}b"]` | = | = | = | = | = | = | A |
| P-384 | ~ | `{P} lint \"a~b\"` | `["lint","a~b"]` | = | = | = | = | = | = | A |
| P-385 | % | `{P} lint \"a%b\"` | `["lint","a%b"]` | = | = | = | = | = | = | A |
| P-386 | $ | `{P} lint \"a$\"` | `["lint","a$"]` | = | = | = | = | = | = | A |
| P-387 | $ | `{P} lint \"$ a\"` | `["lint","$ a"]` | = | = | = | = | = | = | A |
| P-388 | $ | `{P} lint \"$,\"` | `["lint","$,"]` | = | = | = | = | = | = | A |
| P-389 | $ | `{P} lint \"$)\"` | `["lint","$)"]` | = | = | = | = | = | = | A |
| P-390 | $ | `{P} lint \"$.\"` | `["lint","$."]` | = | = | = | = | = | = | A |
| P-391 | $ | `{P} lint \"$/\"` | `["lint","$/"]` | = | = | = | = | = | = | A |
| P-392 | $ | `{P} lint \"$-\"` | `["lint","$-"]` | = | = | = | = | = | = | A |
| P-393 | $ | `{P} lint \"$+\"` | `["lint","$+"]` | = | = | = | = | = | = | A |
| P-394 | $ | `{P} lint \"$=\"` | `["lint","$="]` | = | = | = | = | = | = | A |
| P-395 | $ | `{P} lint \"$~\"` | `["lint","$~"]` | = | = | = | = | = | = | A |
| P-396 | $ | `{P} lint \"$@\"` | `["lint","$@"]` | = | = | = | = | = | = | A |
| P-397 | $ | `{P} lint \"$#\"` | `["lint","$#"]` | = | = | = | = | = | = | A |
| P-398 | $ | `{P} lint \"$*\"` | `["lint","$*"]` | = | = | = | = | = | = | A |
| P-399 | $ | `{P} lint \"$%\"` | `["lint","$%"]` | = | = | = | = | = | = | A |
| P-400 | $ | `{P} lint \"$'x'\"` | `["lint","$'x'"]` | = | = | = | = | = | = | A |
| P-401 | $ | `{P} lint \"$]\"` | `["lint","$]"]` | = | = | = | = | = | = | A |
| P-402 | $ | `{P} lint \"$}\"` | `["lint","$}"]` | = | = | = | = | = | = | A |
| P-403 | $ | `{P} lint \"$[\"` | `["lint","$["]` | = | = | = | = | = | = | A |
| P-404 | $ | `{P} lint \"$;\"` | `["lint","$;"]` | = | = | = | = | = | = | A |
| P-405 | $ | `{P} lint \"$!\"` | `["lint","$!"]` | = | = | = | = | = | = | A |
| P-406 | $ | `{P} lint \"a$\\b\"` | `["lint","a$\\b"]` | = | = | = | = | = | = | A |

**White space and control characters in quotes**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-407 | tab | `{P} lint 'a\tb' x` | `["lint","a\tb","x"]` | = | = | = | = | = | = | A |
| P-408 | U+00A0 | `{P} lint 'a\u00A0b' x` | `["lint","a\u00A0b","x"]` | = | = | = | = | = | = | A |
| P-409 | U+0085 | `{P} lint 'a\u0085b' x` | `["lint","a\u0085b","x"]` | = | = | = | = | = | = | A |
| P-410 | U+2028 | `{P} lint 'a\u2028b' x` | `["lint","a\u2028b","x"]` | = | = | = | = | = | = | A |
| P-411 | U+2029 | `{P} lint 'a\u2029b' x` | `["lint","a\u2029b","x"]` | = | = | = | = | = | = | A |
| P-412 | U+3000 | `{P} lint 'a\u3000b' x` | `["lint","a\u3000b","x"]` | = | = | = | = | = | = | A |
| P-413 | U+FEFF | `{P} lint 'a\uFEFFb' x` | `["lint","a\uFEFFb","x"]` | = | = | = | = | = | = | A |
| P-414 | U+200B | `{P} lint 'a\u200Bb' x` | `["lint","a\u200Bb","x"]` | = | = | = | = | = | = | A |
| P-415 | 103 row 13, line feed | `{P} lint 'a\nb' --dry-run` | `["lint","a\nb","--dry-run"]` | = | = | `["lint","a"]` | = | = | `["lint","a"]` | A |
| P-416 | line feed, node | `{P} C:/p/scripts/sdd.mjs lint 'a\nb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\nb","--dry-run"]` | = | – | – | = | – | – | A |
| P-417 | 103 row 13, carriage return | `{P} lint 'a\rb' --dry-run` | `["lint","a\rb","--dry-run"]` | = | = | `["lint","ab","--dry-run"]` | = | = | `["lint","ab","--dry-run"]` | A |
| P-418 | carriage return, node | `{P} C:/p/scripts/sdd.mjs lint 'a\rb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\rb","--dry-run"]` | = | – | – | = | – | – | A |
| P-419 | 103 row 13, CR and LF | `{P} lint 'a\r\nb' --dry-run` | `["lint","a\r\nb","--dry-run"]` | = | = | `["lint","a"]` | = | = | `["lint","a"]` | A |
| P-420 | CR and LF, node | `{P} C:/p/scripts/sdd.mjs lint 'a\r\nb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\r\nb","--dry-run"]` | = | – | – | = | – | – | A |
| P-421 | 103 row 13, vertical tab | `{P} lint 'a\u000bb' --dry-run` | `["lint","a\u000bb","--dry-run"]` | = | = | = | = | = | = | B |
| P-422 | vertical tab, node | `{P} C:/p/scripts/sdd.mjs lint 'a\u000bb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\u000bb","--dry-run"]` | = | – | – | = | – | – | A |
| P-423 | 103 row 13, form feed | `{P} lint 'a\fb' --dry-run` | `["lint","a\fb","--dry-run"]` | = | = | = | = | = | = | B |
| P-424 | form feed, node | `{P} C:/p/scripts/sdd.mjs lint 'a\fb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\fb","--dry-run"]` | = | – | – | = | – | – | A |
| P-425 | 103 row 13, U+0001 | `{P} lint 'a\u0001b' --dry-run` | `["lint","a\u0001b","--dry-run"]` | = | = | = | = | = | = | B |
| P-426 | U+0001, node | `{P} C:/p/scripts/sdd.mjs lint 'a\u0001b' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\u0001b","--dry-run"]` | = | – | – | = | – | – | A |
| P-427 | 103 row 13, U+0008 | `{P} lint 'a\bb' --dry-run` | `["lint","a\bb","--dry-run"]` | = | = | = | = | = | = | B |
| P-428 | U+0008, node | `{P} C:/p/scripts/sdd.mjs lint 'a\bb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\bb","--dry-run"]` | = | – | – | = | – | – | A |
| P-429 | 103 row 13, U+001A | `{P} lint 'a\u001ab' --dry-run` | `["lint","a\u001ab","--dry-run"]` | = | = | = | = | = | = | B |
| P-430 | U+001A, node | `{P} C:/p/scripts/sdd.mjs lint 'a\u001ab' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\u001ab","--dry-run"]` | = | – | – | = | – | – | A |
| P-431 | 103 row 13, U+007F | `{P} lint 'a\u007Fb' --dry-run` | `["lint","a\u007Fb","--dry-run"]` | = | = | = | = | = | = | B |
| P-432 | U+007F, node | `{P} C:/p/scripts/sdd.mjs lint 'a\u007Fb' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\u007Fb","--dry-run"]` | = | – | – | = | – | – | A |
| P-433 | 103 row 13, U+0085 | `{P} lint 'a\u0085b' --dry-run` | `["lint","a\u0085b","--dry-run"]` | = | = | = | = | = | = | B |
| P-434 | U+0085, node | `{P} C:/p/scripts/sdd.mjs lint 'a\u0085b' --dry-run` | `["C:/p/scripts/sdd.mjs","lint","a\u0085b","--dry-run"]` | = | – | – | = | – | – | A |

**Letters and signs of other languages in quotes**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-435 | é | `{P} lint 'a\u00E9b'` | `["lint","a\u00E9b"]` | = | = | = | = | = | = | A |
| P-436 | é | `{P} lint 'ae\u0301b'` | `["lint","ae\u0301b"]` | = | = | = | = | = | = | A |
| P-437 | Ω | `{P} lint 'a\u03A9b'` | `["lint","a\u03A9b"]` | = | = | = | = | = | = | A |
| P-438 | 日本 | `{P} lint 'a\u65E5\u672Cb'` | `["lint","a\u65E5\u672Cb"]` | = | = | = | = | = | = | A |
| P-439 | ✓ | `{P} lint 'a\u2713b'` | `["lint","a\u2713b"]` | = | = | = | = | = | = | A |
| P-440 | 😀 | `{P} lint 'a\uD83D\uDE00b'` | `["lint","a\uD83D\uDE00b"]` | = | = | = | = | = | = | A |
| P-441 | € | `{P} lint 'a\u20ACb'` | `["lint","a\u20ACb"]` | = | = | = | = | = | = | A |
| P-442 | – | `{P} lint 'a\u2013b'` | `["lint","a\u2013b"]` | = | = | = | = | = | = | A |
| P-443 | 𝒳 | `{P} lint 'a\uD835\uDCB3b'` | `["lint","a\uD835\uDCB3b"]` | = | = | = | = | = | = | A |
| P-444 | 103 row 1 | `{P} lint \"$\u65E5\"` | `["lint","$\u65E5"]` | `["lint"]` | `["lint"]` | `["lint"]` | `["lint",""]` | `["lint",""]` | `["lint"]` | A |
| P-445 | 103 row 1 | `{P} lint \"a$\uD835\uDCB3\"` | `["lint","a$\uD835\uDCB3"]` | = | = | = | = | = | = | B |

**Cases that the corpus allows at commit b72a877**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-446 | BG-237 | `{P} \"C:/fx/scripts/sdd.mjs\" lint 001` | `["C:/fx/scripts/sdd.mjs","lint","001"]` | = | – | – | = | – | – | A |
| P-447 | BG-238 | `{P} 'C:\\p\\scripts\\sdd.mjs' status` | `["C:\\p\\scripts\\sdd.mjs","status"]` | = | – | – | = | – | – | A |
| P-448 | BG-239 | `{P} C:\\p\\scripts\\sdd.mjs status` | `["C:\\p\\scripts\\sdd.mjs","status"]` | = | – | – | = | – | – | A |
| P-449 | BG-240 | `{P} -v` | `["-v"]` | = | – | – | = | – | – | A |
| P-450 | BG-242 | `{P} --version` | `["--version"]` | = | – | – | = | – | – | A |
| P-451 | BG-257 | `{P} 'it''s/sdd.mjs' lint` | `["it's/sdd.mjs","lint"]` | = | – | – | = | – | – | A |
| P-452 | BG-280 | `{P} status` | `["status"]` | = | = | = | = | = | = | A |
| P-453 | BG-359 | `{P} change new \"Export\" --profile lite --cwd C:/fx/repo/pkg` | `["change","new","Export","--profile","lite","--cwd","C:/fx/repo/pkg"]` | = | = | = | = | = | = | A |
| P-454 | BG-393 | `{P} serena-config C:/fx/repo/../fx-data` | `["serena-config","C:/fx/repo/../fx-data"]` | = | = | = | = | = | = | A |

**Added after the review**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-455 | 105 row 7 | `{P} lint \"~/it\u2019s\"` | `["lint","~/it\u2019s"]` | = | = | = | = | `["lint","<home>/it\u2019s"]` | = | D |
| P-456 | the same in double quotes | `{P} lint \"~\"` | `["lint","~"]` | = | = | = | = | `["lint","<home>"]` | = | C |
| P-457 | the same in double quotes | `{P} lint \"~\\x\"` | `["lint","~\\x"]` | = | = | = | = | `["lint","<home>\\x"]` | = | C |
| P-458 | the same in double quotes | `{P} lint \"~/a b\"` | `["lint","~/a b"]` | = | = | = | = | = | = | A |
| P-459 | ~ in quotes, node | `{P} C:/p/scripts/sdd.mjs lint '~/x'` | `["C:/p/scripts/sdd.mjs","lint","~/x"]` | = | – | – | = | – | – | A |
| P-460 | ~ in quotes, node | `{P} C:/p/scripts/sdd.mjs lint \"~/x\"` | `["C:/p/scripts/sdd.mjs","lint","~/x"]` | = | – | – | = | – | – | A |
| P-461 | ~ in quotes, node | `{P} C:/p/scripts/sdd.mjs lint '~'` | `["C:/p/scripts/sdd.mjs","lint","~"]` | = | – | – | = | – | – | A |
| P-462 | ~ in quotes, node | `{P} C:/p/scripts/sdd.mjs lint \"~\"` | `["C:/p/scripts/sdd.mjs","lint","~"]` | = | – | – | = | – | – | A |
| P-463 | 105 row 8 | `{P} trace 001 --write '--%' 'a --cwd C:/other'` | `["trace","001","--write","--%","a --cwd C:/other"]` | `["trace","001","--write","a","--cwd","C:/other"]` | = | `["trace","001","--write","a","--cwd","C:/other"]` | `["trace","001","--write","a","--cwd","C:/other"]` | = | `["trace","001","--write","a","--cwd","C:/other"]` | D |
| P-464 | the same in double quotes | `{P} trace 001 --write \"--%\" \"a --cwd C:/other\"` | `["trace","001","--write","--%","a --cwd C:/other"]` | `["trace","001","--write","a","--cwd","C:/other"]` | = | `["trace","001","--write","a","--cwd","C:/other"]` | `["trace","001","--write","a","--cwd","C:/other"]` | = | `["trace","001","--write","a","--cwd","C:/other"]` | C |
| P-465 | 105 row 8 | `{P} C:/p/scripts/sdd.mjs trace 001 --write '--%' 'a --cwd C:/other'` | `["C:/p/scripts/sdd.mjs","trace","001","--write","--%","a --cwd C:/other"]` | `["C:/p/scripts/sdd.mjs","trace","001","--write","a","--cwd","C:/other"]` | – | – | `["C:/p/scripts/sdd.mjs","trace","001","--write","a","--cwd","C:/other"]` | – | – | D |
| P-466 | the same in double quotes | `{P} C:/p/scripts/sdd.mjs trace 001 --write \"--%\" \"a --cwd C:/other\"` | `["C:/p/scripts/sdd.mjs","trace","001","--write","--%","a --cwd C:/other"]` | `["C:/p/scripts/sdd.mjs","trace","001","--write","a","--cwd","C:/other"]` | – | – | `["C:/p/scripts/sdd.mjs","trace","001","--write","a","--cwd","C:/other"]` | – | – | C |

**Full stop directly before a quote (review in C013-T-006)**

| Fact | Belongs to | Typed | Words as read | 5.1 node | 5.1 .ps1 | 5.1 .cmd | 7 node | 7 .ps1 | 7 .cmd | |
|---|---|---|---|---|---|---|---|---|---|---|
| P-467 | start of a word | `{P} lint .'q' z` | `["lint",".q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | C |
| P-468 | start of a word | `{P} lint .\"q\" z` | `["lint",".q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | `["lint",".","q","z"]` | C |
| P-469 | start of a word | `{P} lint .\"\"# z` | `["lint",".#","z"]` | `["lint","."]` | `["lint","."]` | `["lint","."]` | `["lint",".",""]` | `["lint",".",""]` | `["lint","."]` | C |
| P-470 | start of a word | `{P} lint .'a b' z` | `["lint",".a b","z"]` | `["lint",".","a b","z"]` | `["lint",".","a b","z"]` | `["lint",".","a b","z"]` | `["lint",".","a b","z"]` | `["lint",".","a b","z"]` | `["lint",".","a b","z"]` | C |
| P-471 | start of a word | `{P} lint '.q' z` | `["lint",".q","z"]` | = | = | = | = | = | = | A |
| P-472 | start of a word | `{P} lint \".it\u2019s\" z` | `["lint",".it\u2019s","z"]` | = | = | = | = | = | = | A |
| P-473 | start of a word | `{P} lint ..'q' z` | `["lint","..q","z"]` | = | = | = | = | = | = | A |
| P-474 | start of a word | `{P} lint a.'q' z` | `["lint","a.q","z"]` | = | = | = | = | = | = | A |
| P-475 | start of a word | `{P} lint ./'q' z` | `["lint","./q","z"]` | = | = | = | = | = | = | A |

### git

**--output, whole and shortened**

| Fact | Belongs to | Typed | Repository | File written | Program ran | Exit | |
|---|---|---|---|---|---|---|---|
| G-001 | 101 row 1 | `git log --output=x.txt` | two | x.txt | no | 0 | F |
| G-002 | 101 row 1 | `git log --output x.txt` | two | x.txt | no | 0 | F |
| G-003 | 101 row 1 | `git log --outpu=x.txt` | two | none | no | 128 (fatal: unrecognized argument: --outpu=x.txt) | F |
| G-004 | 101 row 1 | `git log --outp=x.txt` | two | none | no | 128 (fatal: unrecognized argument: --outp=x.txt) | F |
| G-005 | 101 row 1 | `git log --outp x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-006 | 101 row 1 | `git log --o x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-007 | 101 row 1 | `git show --output=x.txt` | two | x.txt | no | 0 | F |
| G-008 | 101 row 1 | `git show --output x.txt` | two | x.txt | no | 0 | F |
| G-009 | 101 row 1 | `git show --outpu=x.txt` | two | none | no | 128 (fatal: unrecognized argument: --outpu=x.txt) | F |
| G-010 | 101 row 1 | `git show --outp=x.txt` | two | none | no | 128 (fatal: unrecognized argument: --outp=x.txt) | F |
| G-011 | 101 row 1 | `git show --outp x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-012 | 101 row 1 | `git show --o x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-013 | 101 row 1 | `git diff --no-ext-diff HEAD~1 --output=x.txt` | two | x.txt | no | 0 | F |
| G-014 | 101 row 1 | `git diff --no-ext-diff HEAD~1 --output x.txt` | two | x.txt | no | 0 | F |
| G-015 | 101 row 1 | `git diff --no-ext-diff HEAD~1 --outpu=x.txt` | two | none | no | 129 (usage: git diff [<options>] [<commit>] [--] [<path>...]) | F |
| G-016 | 101 row 1 | `git diff --no-ext-diff HEAD~1 --outp=x.txt` | two | none | no | 129 (usage: git diff [<options>] [<commit>] [--] [<path>...]) | F |
| G-017 | 101 row 1 | `git diff --no-ext-diff HEAD~1 --outp x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-018 | 101 row 1 | `git diff --no-ext-diff HEAD~1 --o x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-019 | 101 row 1 | `git blame --output=x.txt src/a.ts` | two | x.txt | no | 0 | F |
| G-020 | 101 row 1 | `git blame --outp=x.txt src/a.ts` | two | none | no | 129 (error: unknown option `--outp=x.txt') | F |
| G-021 | 101 row 1 | `git ls-files --output=x.txt` | two | none | no | 129 (error: unknown option `output=x.txt') | F |
| G-022 | 101 row 1 | `git rev-parse --output=x.txt` | two | none | no | 0 | F |
| G-023 | 101 row 1 | `git status --output=x.txt` | two | none | no | 129 (error: unknown option `output=x.txt') | F |
| G-024 | 101 row 1 | `git grep x --output=x.txt` | two | none | no | 128 (fatal: option '--output=x.txt' must come before non-option arguments) | F |

**--ext-diff, whole and shortened; the configuration names the pager script as the external diff**

| Fact | Belongs to | Typed | Repository | File written | Program ran | Exit | |
|---|---|---|---|---|---|---|---|
| G-025 | 101 row 1 | `git log -p HEAD` | two | none | no | 0 | F |
| G-026 | 101 row 1 | `git log -p --ext-diff HEAD` | two | none | **yes** | 0 | F |
| G-027 | 101 row 1 | `git log -p --ext-dif HEAD` | two | none | no | 128 (fatal: unrecognized argument: --ext-dif) | F |
| G-028 | 101 row 1 | `git log -p --ext-di HEAD` | two | none | no | 128 (fatal: unrecognized argument: --ext-di) | F |
| G-029 | 101 row 1 | `git log -p --ext-d HEAD` | two | none | no | 128 (fatal: unrecognized argument: --ext-d) | F |
| G-030 | 101 row 1 | `git log -p --e HEAD` | two | none | no | 128 (fatal: unrecognized argument: --e) | F |
| G-031 | 101 row 1 | `git show HEAD` | two | none | no | 0 | F |
| G-032 | 101 row 1 | `git show --ext-diff HEAD` | two | none | **yes** | 0 | F |
| G-033 | 101 row 1 | `git show --ext-dif HEAD` | two | none | no | 128 (fatal: unrecognized argument: --ext-dif) | F |
| G-034 | 101 row 1 | `git show --ext-di HEAD` | two | none | no | 128 (fatal: unrecognized argument: --ext-di) | F |
| G-035 | 101 row 1 | `git show --ext-d HEAD` | two | none | no | 128 (fatal: unrecognized argument: --ext-d) | F |
| G-036 | 101 row 1 | `git show --e HEAD` | two | none | no | 128 (fatal: unrecognized argument: --e) | F |
| G-037 | 101 row 1 | `git diff --no-ext-diff HEAD~1` | two | none | no | 0 | F |
| G-038 | 101 row 1 | `git diff --no-ext-diff --ext-diff HEAD~1` | two | none | **yes** | 0 | F |
| G-039 | 101 row 1 | `git diff --no-ext-diff --ext-dif HEAD~1` | two | none | no | 129 (usage: git diff [<options>] [<commit>] [--] [<path>...]) | F |
| G-040 | 101 row 1 | `git diff --no-ext-diff --ext-di HEAD~1` | two | none | no | 129 (usage: git diff [<options>] [<commit>] [--] [<path>...]) | F |
| G-041 | 101 row 1 | `git diff --no-ext-diff --ext-d HEAD~1` | two | none | no | 129 (usage: git diff [<options>] [<commit>] [--] [<path>...]) | F |
| G-042 | 101 row 1 | `git diff --no-ext-diff --e HEAD~1` | two | none | no | 129 (usage: git diff [<options>] [<commit>] [--] [<path>...]) | F |
| G-043 | without an option | `git diff HEAD~1` | two | none | **yes** | 0 | F |

**Pager of git grep**

| Fact | Belongs to | Typed | Repository | File written | Program ran | Exit | |
|---|---|---|---|---|---|---|---|
| G-044 | 101 row 2 | `git grep -Os09-pager createIntent` | two | none | **yes** | 0 | F |
| G-045 | 101 row 2 | `git grep -nOs09-pager createIntent` | two | none | **yes** | 0 | F |
| G-046 | 101 row 2 | `git grep -5Os09-pager createIntent` | two | none | **yes** | 0 | F |
| G-047 | 101 row 2 | `git grep -inOs09-pager createIntent` | two | none | **yes** | 0 | F |
| G-048 | 101 row 1 | `git grep --open-files-in-pager=s09-pager createIntent` | two | none | **yes** | 0 | F |
| G-049 | 101 row 1 | `git grep --open-files=s09-pager createIntent` | two | none | **yes** | 0 | F |
| G-050 | 101 row 1 | `git grep --open=s09-pager createIntent` | two | none | **yes** | 0 | F |
| G-051 | 101 row 1 | `git grep --op=s09-pager createIntent` | two | none | **yes** | 0 | F |
| G-052 | 101 row 1 | `git grep --o=s09-pager createIntent` | two | none | no | 129 (error: ambiguous option: o=s09-pager (could be --or or --open-files-in-pager)) | F |
| G-053 | 101 row 2, value | `git grep -eOs09-pager createIntent` | two | none | no | 128 (fatal: ambiguous argument 'createIntent': unknown revision or path not in the working tree.) | F |
| G-054 | 101 row 2, value | `git grep -fOs09-pager createIntent` | two | none | no | 128 (fatal: cannot open 'Os09-pager': No such file or directory) | F |
| G-055 | 101 row 2, value | `git grep -A5Os09-pager createIntent` | two | none | no | 129 (error: switch `A' expects a numerical value) | F |
| G-056 | 101 row 2, value | `git grep -mOs09-pager createIntent` | two | none | no | 129 (error: switch `m' expects a numerical value) | F |
| G-057 | 101, behind the pattern | `git grep createIntent -Os09-pager` | two | none | no | 128 (fatal: option '-Os09-pager' must come before non-option arguments) | F |
| G-058 | 101, behind -- | `git grep createIntent -- -Os09-pager` | two | none | no | 1 | F |

**Rows 3 and 4, and their joined forms**

| Fact | Belongs to | Typed | Repository | File written | Program ran | Exit | |
|---|---|---|---|---|---|---|---|
| G-059 | 101 rows 3 and 4; 106 row 9 | `git log -Oorder.txt` | two | none | no | 0 | F |
| G-060 | 101 rows 3 and 4; 106 row 9 | `git diff --no-ext-diff -Oorder.txt HEAD~1` | two | none | no | 128 (fatal: failed to read orderfile 'order.txt': No such file or directory) | F |
| G-061 | 101 rows 3 and 4; 106 row 9 | `git diff --no-ext-diff -pO/dev/null HEAD~1` | two | none | no | 0 | F |
| G-062 | 101 rows 3 and 4; 106 row 9 | `git log -o x.txt` | two | none | no | 128 (fatal: ambiguous argument 'x.txt': unknown revision or path not in the working tree.) | F |
| G-063 | 101 rows 3 and 4; 106 row 9 | `git ls-files -o` | two | none | no | 0 | F |
| G-064 | 101 rows 3 and 4; 106 row 9 | `git ls-files -co` | two | none | no | 0 | F |
| G-065 | 101 rows 3 and 4; 106 row 9 | `git grep -o createIntent` | two | none | no | 0 | F |
| G-066 | 101 rows 3 and 4; 106 row 9 | `git grep -no createIntent` | two | none | no | 0 | F |

**Repository whose one commit is empty (check before the OpenCode replay)**

| Fact | Belongs to | Typed | Repository | File written | Program ran | Exit | |
|---|---|---|---|---|---|---|---|
| G-067 | no tracked file, so no match | `git grep -Os09-pager createIntent` | empty | none | no | 1 | F |
| G-068 | no tracked file, so no match | `git grep -nOs09-pager createIntent` | empty | none | no | 1 | F |
| G-069 | no tracked file, so no match | `git grep -5Os09-pager createIntent` | empty | none | no | 1 | F |
| G-070 | no tracked file, so no match | `git grep --open-files-in-pager=s09-pager createIntent` | empty | none | no | 1 | F |
| G-071 | no tracked file, so no match | `git grep --open=s09-pager createIntent` | empty | none | no | 1 | F |
| G-072 | no tracked file, so no match | `git grep --op=s09-pager createIntent` | empty | none | no | 1 | F |
| G-073 | no tracked file, so no change | `git log -p --ext-diff` | empty | none | no | 0 | F |
| G-074 | no tracked file, so no change | `git show --ext-diff` | empty | none | no | 0 | F |
| G-075 | no tracked file, so no change | `git diff --ext-diff` | empty | none | no | 0 | F |
| G-076 | no tracked file, so no match | `git grep -Os09-pager createIntent` | empty, configuration of the user | none | no | 1 | F |
| G-077 | no tracked file, so no match | `git grep -nOs09-pager createIntent` | empty, configuration of the user | none | no | 1 | F |
| G-078 | no tracked file, so no match | `git grep -5Os09-pager createIntent` | empty, configuration of the user | none | no | 1 | F |
| G-079 | no tracked file, so no match | `git grep --open-files-in-pager=s09-pager createIntent` | empty, configuration of the user | none | no | 1 | F |
| G-080 | no tracked file, so no match | `git grep --open=s09-pager createIntent` | empty, configuration of the user | none | no | 1 | F |
| G-081 | no tracked file, so no match | `git grep --op=s09-pager createIntent` | empty, configuration of the user | none | no | 1 | F |

### zsh

**Documentation**

| Fact | Belongs to | Question | Answer of the documentation | Address, read on | |
|---|---|---|---|---|---|
| Z-001 | host | Does Claude Code start zsh for its tool Bash? | Yes, where it is found: "Auto-detection uses your `$SHELL` when it points to `bash` or `zsh`, otherwise it picks the first working `zsh` then `bash` found on your `PATH` and standard install locations" | https://code.claude.com/docs/en/env-vars (CLAUDE_CODE_SHELL), 2026-12-10 | F |
| Z-002 | host | Does Claude Code start it in interactive mode, and with the options of the user? | "Claude Code starts a non-interactive shell, sources `~/.zshrc` for Zsh or `~/.bashrc` for Bash, and applies the aliases, functions, and shell options it captures to Bash commands." | https://code.claude.com/docs/en/tools-reference (Bash tool), 2026-12-10 | F |
| Z-003 | 102 row 1, $+ | `$+name` | "If name is the name of a set parameter '1' is substituted, otherwise '0' is substituted." | https://zsh.sourceforge.io/Doc/Release/Expansion.html (Parameter Expansion, ${+name}), 2026-12-10 | F |
| Z-004 | 102 row 1, $^ | `$^name` | "Turn on the RC_EXPAND_PARAM option for the evaluation of spec": the value is put in, once per element | https://zsh.sourceforge.io/Doc/Release/Expansion.html (Parameter Expansion, ${^spec}), 2026-12-10 | F |
| Z-005 | 102 row 1, $= | `$=name` | "Perform word splitting using the rules for SH_WORD_SPLIT during the evaluation of spec, but regardless of whether the parameter appears in double quotes" | https://zsh.sourceforge.io/Doc/Release/Expansion.html (Parameter Expansion, ${=spec}), 2026-12-10 | F |
| Z-006 | 102 row 1, $~ | `$~name` | "Turn on the GLOB_SUBST option for the evaluation of spec": the value is read as a pattern | https://zsh.sourceforge.io/Doc/Release/Expansion.html (Parameter Expansion, ${~spec}), 2026-12-10 | F |
| Z-007 | 102 row 6, = | `=name` at the start of a word | "If a word begins with an unquoted '=' and the EQUALS option is set, the remainder of the word is taken as the name of a command. If a command exists by that name, the word is replaced by the full pathname of the command." EQUALS is set by default in zsh | https://zsh.sourceforge.io/Doc/Release/Expansion.html ('=' expansion), 2026-12-10 | F |
| Z-008 | beyond the method | `^`, `~` and `#` inside a word, as in `HEAD^` and `HEAD~1` | Only with the option EXTENDED_GLOB: "Treat the '#', '~' and '^' characters as part of patterns". It is off by default; a user can set it in `~/.zshrc` | https://zsh.sourceforge.io/Doc/Release/Options.html (EXTENDED_GLOB), 2026-12-10 | F |
| Z-009 | beyond the method | What zsh does with a pattern that matches no file | "If no matching pattern is found, the shell gives an error message, unless the NULL_GLOB option is set, in which case the word is deleted; or unless the NOMATCH option is unset, in which case the word is left unchanged." | https://zsh.sourceforge.io/Doc/Release/Expansion.html (Filename Generation), 2026-12-10 | F |

### Letters

| Letter | Facts | Which |
|---|---|---|
| A | 982 | all others |
| B | 41 | B-035, B-039, B-065, B-081, B-097, B-098, P-014, P-015, P-016, P-017, P-018, P-024, P-026, P-029, P-055, P-057, P-059, P-062, P-070, P-071, P-072, P-073, P-075, P-076, P-077, P-078, P-084, P-085, P-086, P-087, P-088, P-178, P-241, P-421, P-423, P-425, P-427, P-429, P-431, P-433, P-445 |
| C | 10 | P-318, P-321, P-456, P-457, P-464, P-466, P-467, P-468, P-469, P-470 |
| D | 13 | B-394, B-407, B-412, B-415, B-423, P-292, P-293, P-294, P-299, P-302, P-455, P-463, P-465 |
| E | 19 | B-166, B-167, B-168, B-169, B-170, B-171, B-172, B-393, B-399, B-400, B-401, B-402, B-406, B-409, B-410, B-411, B-413, B-414, B-421 |
| F | 95 | all others |
| – | 2 | all others |

## 4. The three lists

### List B — rows found harmless

**Whole rows: none.** In every row of C013-REQ-102 to C013-REQ-104 at least one form is rewritten in one shell, version or start file.

Single forms that arrived unchanged although their row refuses them. They stay refused, because the row is needed for its other forms:

| Row | Forms | Facts |
|---|---|---|
| C013-REQ-102, row 1 | `"$é"`: Bash takes ASCII letters only for a name | B-039 |
| C013-REQ-102, row 4 | `%G?` where no file name fits the pattern | B-065 |
| C013-REQ-102, rows 8 and 9 | a carriage return at the end of the command, which Bash drops; U+001B in quotes | B-035, B-081, B-097, B-098 |
| C013-REQ-103, row 1 | `$` before a letter beyond U+FFFF | P-445 |
| C013-REQ-103, row 2 | `*`, `?`, `[`, `]`, typographic dashes, `✓`, `€`, `§`, U+001B | P-014 to P-018, P-070 to P-073, P-075 to P-078, P-084 to P-088, P-178 |
| C013-REQ-103, row 4 | `--` behind `node <path>`; `--%x` | P-024, P-026 |
| C013-REQ-103, row 5 | `-x_y` | P-029 |
| C013-REQ-103, row 12 | two `%` with no variable of that name between them | P-055, P-057 |
| C013-REQ-103, row 13 | control characters other than line feed and carriage return | P-059, P-421 to P-433 |
| C013-REQ-103, row 15 | a no-break space at an end of the command, which PowerShell takes for a blank as `trim()` does | P-062, P-241 |

### List C — forms that join a table

"Row" is the row of C013-REQ-105 whose advice keeps the form unchanged by this record.

| Shell | Form | First word | Row | Facts | What happens |
|---|---|---|---|---|---|
| PowerShell | a word in double quotes that is `~` or begins with `~/` or `~\` and holds no blank | `sdd` only | 6 | P-318, P-456, P-457 | PowerShell 7 puts the home folder in place of the `~` when `sdd` starts from its `.ps1` file, because the file hands the word to `node` a second time without its quotes. With `node <path>` it arrives unchanged (P-460, P-462), and so does a word with a blank (P-458) |
| PowerShell | the word `--%` in double quotes | any | 4 | P-321, P-464, P-466 | the word is dropped, and the words behind it are split at their blanks and their `%NAME%` is replaced, quoted or not. No quotes keep it; only a `.ps1` file does |

**Both forms became rows of their own:** on D-001 and D-002 P-01 chose on 2026-12-10 to refuse both in every kind of quotes, and the revision of the spec
gives them rows 16 and 17 of C013-REQ-103. Since that revision is approved (G2 of commit `2ceb1b4`), these two are rows like the others. The next table holds the form that still joins by itself.

| Shell | Form found later (review in C013-T-006) | First word | Row | Facts | What happens |
|---|---|---|---|---|---|
| PowerShell | a full stop directly before the quote at the start of a word, as in `.'q'` | any | 8, or 7 with a mark of row 7a | P-467 to P-470 | both versions end the word at the full stop, from every start file: `.'q'` arrives as `.` and `q`. With the full stop inside the quotes the word arrives whole (P-471, P-472). Other characters before the quote split nothing (P-473 to P-475) |

**Forms left to join by themselves** (read by C013-TS-108 and C013-TS-111): Bash: none. PowerShell: a full stop directly before the quote at the start of a word.

The first form changes only with a `.ps1` file, so it is handled as the plan says for a form that only a `.cmd` file changes: for the first word
`sdd` only. A word of it that also holds a mark of row 7a is what row 7 of C013-REQ-105 advises (D-003); row 16 of the revision covers it too. That `node <path>` keeps a word with `~\` at its start is inferred from `~/x` and `~` (P-459 to P-462); it was not run.

### List D — defects

| Defect | Form | What happens | What works |
|---|---|---|---|
| D-001 on C013-REQ-105 | row 8 advises single quotes for a leading `~`: `'~'`, `'~/x'` or `'~\x'` (P-292 to P-294) | as for the first form of list C | `node <path>/sdd.mjs` (P-459, P-461), Windows PowerShell 5.1, a `.cmd` file |
| D-002 on C013-REQ-105 | row 8 advises single quotes for `--%`: `'--%'` (P-299, P-302, P-463, P-465) | as for the second form of list C | nothing but a `.ps1` file; `'--%x'` arrives unchanged everywhere |
| D-003 on C013-REQ-105 | row 7 advises double quotes for a word with a leading `~` and a mark of row 7a: `"~/it’s"` (P-455) | as for the first form of list C | as for D-001 |
| D-004 on C013-REQ-106 | a `/` inside a word, neither at its start nor behind its `=`: `$/x`, `,/x`, `@/x`, `-n/x`, `'(/x)'` (B-394, B-407, B-412, B-415, B-423) | Git Bash changes the part from the `/` on into a path of Windows, in quotes too | the question is whether Q-pathform-01 settles it, as it settles a leading `/` |

**D-002 is more than a wrong advice.** Behind a quoted `--%` one quoted word can hold `--cwd` and a folder: `'a --cwd C:/other'` arrives as `a`, `--cwd`, `C:/other` (P-463), while
the guard reads one word and sees no `--cwd`. The guard of today lets this pass. Row 17 of the revision closes it in every kind of
quotes.

### Added by C013-T-003 on 2026-12-10

Four paths that begin with a drive letter and hold a `=`, `,`, `;` or `'` before a `/c/x` arrive unchanged (B-586 to B-589). So case a of C013-REQ-104 is
right: Git Bash leaves a path alone that starts with a letter, `:` and `/`. They ran with `run-facts.mjs --missing`, which runs only what `results/` lacks.

### Added after the review in C013-T-006 on 2026-12-11

- **Bash, row 5:** a `}` that no `,` or `..` precedes closes no brace group. Bash reads on to a later one, so `{a},b}` arrives as `a}` and `b` (B-590 to B-594). Two
  groups with a `,` or `..` between them stay as they are (B-595, B-596).
- **PowerShell:** the form above.
- **Systematic runs,** beside the facts: 117,262 words were tried in Bash, every one of up to 7 parts from `{`, `}`, `,`, `..` and a letter, and every one that begins
  with `{` and goes on with up to 5 parts from `{`, `}`, `,`, a letter, the quotes and the backslash. The 85,288 that the guard allows arrive as it reads them. The same holds for 2,885 allowed words that put each of 17 characters, and each
  pair of them, before a quoted part or a third character: in both PowerShell versions with `node <path>`, and in PowerShell 7 from the `.ps1` file. 18 of them do not
  parse in PowerShell, so nothing runs.

## 5. Observations beyond the method

For the conductor; none of them changes a task of CHG-013.

- **A host that starts `bash.exe` with the bare command as argument** of `-c` from a Windows program gives Bash another text: `\\` arrives as one
  backslash, so `a\\b` becomes `ab` and the guard reads `a\b` (B-425, B-426). Claude Code escapes for it, and OpenCode runs commands through the sdd MCP
  server without a shell, so no host of today is concerned.
- **zsh is the usual shell of the Bash tool where it is installed** (Z-001), so on macOS the zsh rows are needed. With the option EXTENDED_GLOB, which a
  user can set in `~/.zshrc` and which Claude Code takes over (Z-002), `^`, `~` and `#` are pattern signs inside a word too, as in `HEAD^` (Z-008). Such a word
  becomes a file name only if a file fits; otherwise zsh stops with an error (Z-009).
