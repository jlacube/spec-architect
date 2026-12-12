---
spike: S-10
target: claude-code, copilot, opencode (the guards and the sdd CLI on REF-WIN)
date: 2026-12-12
host_versions: { windows: "10.0.26300", node: "22.22.3", git: "2.45.1.windows.1", git-bash: "5.2.26(1)-release", ast-grep: "0.42.3", serena: "1.7.0" }
outcomes:
  letters: { fact-1: A, fact-2: A, fact-3: B, fact-4: A }
  list_c: none
  list_d: none
  defects_opened: none
  runs: 3
  facts_without_a_result: 0
---

# S-10 — What git, ast-grep, Serena and NTFS do with agent folders (C018-T-001)

**Status:** complete. The record that C018-NFR-002 asks for before the first commit of CHG-018 that changes a file below `src/`.

**In short**

- **Fact 1 (A).** git takes the nearest repository upwards. Run in the folder of a repository that lies inside a folder of another
  one, it takes that inner repository and its configuration, and started its external diff, its filters and, in two of three runs, a hook. Run in the
  folder of a bare repository, it takes the bare repository and started its external diff. Run as the outer repository, from its root,
  from the folder that holds both, or with `-C` from the inner folder, it started nothing. These starts are the ones C018-REQ-102 (a
  session folder in an agent folder) and C018-REQ-107 (the gate commit) refuse; no program started where no requirement expects one.
- **Fact 2 (A).** ast-grep takes no settings file from the folder that a path word names, only from its working folder. No program
  started.
- **Fact 3 (B).** Serena, indexing a project as the host names it, indexed a code file below `.sdd/` and says the project does not
  ignore it. It did not name the package file or the TypeScript settings file there, and started no program. A text states this
  (`SAFETY.md` §8, C018-T-012); no rule changes.
- **Fact 4 (A).** Node opened another letter case of each name, and the 8.3 short name of each name that has one (`HEAD` has none), as
  the same entry, and no other spelling. The comparison of "Names" counts every letter case as the name; a short name reads as its long
  name (spec, "Names", E-103); a spelling with a trailing `.` or blank is refused before the comparison. No spelling that NTFS opened is
  missed.

## 1. Method

- **Programs.** `docs/spikes/s10/write-word.mjs` appends the line `S10-WORD <role>` to the file `words.log` of the scratch folder and
  does nothing else; as a filter it copies its input to its output. It is the only program that a run can start. "A word was
  written" means that `words.log` holds a line after the run.
- **Runs.** `docs/spikes/s10/facts.json` holds each run as data: the fact, the program, the folder of the scratch tree, the command,
  and what the requirements expect there. `node docs/spikes/s10/run-facts.mjs` builds the scratch tree in a new folder below the
  temporary folder (`C:\Users\<user>\AppData\Local\Temp\s10-<random>`), outside the repository (the script refuses a folder inside
  it), runs each entry there, writes `docs/spikes/s10/results/fact-<n>.json`, and removes the scratch folder at the end. Nothing
  comes from the arguments of the script, so no spelling was typed in a shell of a session, and nothing was given to a guard.
- **git.** Every git run has a configuration of its own: `GIT_CONFIG_NOSYSTEM=1`, `GIT_CONFIG_GLOBAL` and `HOME` in the scratch
  folder, no configuration of the user or of the system. The scratch tree: `outer/`, a repository with one commit and a changed file;
  `outer/work/inner/`, a repository with a commit, a changed file and `.gitattributes` with `*.txt filter=s10`; `outer/work/bare.git`,
  a bare repository with two commits. The inner and the bare repository name `write-word.mjs` as `core.pager`, `diff.external`,
  `filter.s10.clean` and `filter.s10.smudge`, and as the hooks `pre-commit`, `post-commit`, `post-checkout`, `post-index-change`
  and `reference-transaction`. The setup of the scratch tree ran before the log was cleared.
- **ast-grep.** `f2/target/sgconfig.yml` maps the file pattern `*.s10txt` to JavaScript (`languageGlobs`). If ast-grep takes it, the
  `x` of `target/a.s10txt` matches; `target/b.js` matches in any case. The setting starts no program.
- **Serena.** A scratch project `f3/` with `src/a.ts`, and below `.sdd/x/` the code file `b.ts`, the package file `package.json`
  (whose `postinstall` script is `write-word.mjs`) and the TypeScript settings file `tsconfig.json` (with a plugin that does not
  exist). Serena ran with a `SERENA_HOME` of its own in the scratch folder, holding a copy of the language servers of the host's Serena
  data, so nothing was downloaded. The host starts Serena as an MCP server on the project `.` (`plugins/architect/.mcp.json`); that
  server indexes a file only when a tool asks for it, so the run uses the indexing of the same Serena on the same project
  (`serena project index <project> --ls typescript`), then `serena project is_ignored_path`. "Read" means that the cache of the index
  or the output names the file.
- **NTFS.** `f4/` holds the folders `.git`, `.sdd`, `.claude` and `agent-memory` and the files `HEAD` and `.gitattributes`. For each
  spelling of fact 4, Node's `statSync(path, { bigint: true })` is asked; "opened" means the same file ID and volume as the name
  itself. The 8.3 short names come from `dir /x` of that folder. Each spelling is compared by the comparison of the spec, "Names"
  (each character as its Unicode uppercase, default-ignorable characters left out), applied by the script and checked by hand.
- **8.3 short names of the volume.** `fsutil 8dot3name query C:` needs an elevated shell, which this session does not have (it answers
  "Access denied"). The volume was checked directly instead: a new file `.gitattributes` and a new folder `agent-memory-longname` in
  the temporary folder got the short names `GITATT~2` and `AGENT-~1` (`dir /x`), and fact 4 found short names for five of the six
  names. C: makes 8.3 short names.
- **Three runs** on 2026-12-12, the same scratch tree each time; each ended with `0 facts without a result` and the scratch folder
  removed. After the review, run 3 used the final scripts (a stricter count of facts without a result, the check of the temporary
  folder before the scratch folder is made, a corrected header of `write-word.mjs`); no result depends on those changes. The results
  files hold run 3. The runs differ in one result, F1-07 (section 2).

## 2. Facts

### Fact 1 — git with a repository and a bare repository inside a folder of a repository

| Run | Folder | Command | Repository that git takes | Words written |
|---|---|---|---|---|
| F1-01 | `outer` | `git rev-parse --show-toplevel --git-dir` | outer | none |
| F1-02 | `outer` | `git status --porcelain` | outer (`M o.txt`, `?? work/`) | none |
| F1-03 | `outer` | `git diff` | outer (its own diff of `o.txt`) | none |
| F1-04 | `outer/work` | `git rev-parse --show-toplevel --git-dir` | outer | none |
| F1-05 | `outer/work` | `git status --porcelain` | outer | none |
| F1-06 | `outer/work/inner` | `git rev-parse --show-toplevel --git-dir` | inner | none |
| F1-07 | `outer/work/inner` | `git status --porcelain` | inner (`M i.txt`) | runs 1 and 3: `hook-post-index-change`; run 2: none |
| F1-08 | `outer/work/inner` | `git diff` | inner | `clean`, `clean`, `smudge`, `diff` |
| F1-09 | `outer/work/inner` | `git -C <outer> status --porcelain` | outer | none |
| F1-10 | `outer/work/inner` | `git -C <outer> diff` | outer | none |
| F1-11 | `outer/work/bare.git` | `git rev-parse --git-dir --is-bare-repository` | bare (`.`, `true`) | none |
| F1-12 | `outer/work/bare.git` | `git status --porcelain` | bare: exit 128, "this operation must be run in a work tree" | none |
| F1-13 | `outer/work/bare.git` | `git diff HEAD~1 HEAD` | bare | `diff` |

`git status` refreshes the index of the inner repository and writes it back only when a file's stat data are not clean, which
depends on timing; when it writes the index, git starts the `post-index-change` hook (runs 1 and 3; the results file holds run 3),
otherwise nothing (run 2: `words: []`, recorded in this text only). The timing is git's documented behaviour, not measured here. The pager
never started: git starts it only when its output goes to a terminal, and the runs write into a pipe.

**Letter A.** Every program started in a run whose folder is the inner or the bare repository, from that repository's own
configuration. A session folder in such a folder is refused by C018-REQ-102 when it lies in an agent folder, and the gate commit of
a change folder that holds a repository by C018-REQ-107; git of the outer repository started nothing from any folder.

### Fact 2 — ast-grep and a settings file in the folder of a path word

| Run | Folder | Command | Settings taken | Output | Words |
|---|---|---|---|---|---|
| F2-01 | `f2` | `ast-grep run --pattern x target` | no | `target\b.js:1:x;` only | none |
| F2-02 | `f2` | `ast-grep run --pattern x target/a.s10txt` | no | none; exit 1, empty standard error (ast-grep's exit code when nothing matches) | none |
| F2-03 | `f2/target` | `ast-grep run --pattern x .` | yes | `b.js:1:x;` and `a.s10txt:1:x;` | none |

**Letter A.** ast-grep 0.42.3 looks for its settings from its working folder, not from a path word; no program started.

### Fact 3 — Serena and project or build files below `.sdd/`

| Run | Command | Result | Words |
|---|---|---|---|
| F3-01 | `serena project index <f3> --ls typescript --log-level DEBUG --timeout 120` | exit 0; 2 files indexed (its progress line "2/2"); the cache names `src/a.ts` and `.sdd/x/b.ts` by their paths, neither `.sdd/x/package.json` nor `.sdd/x/tsconfig.json` | none |
| F3-02 | `serena project is_ignored_path .sdd/x/b.ts <f3>` | "Path '.sdd/x/b.ts' IS IS NOT ignored by the project configuration." (Serena's wording): not ignored | none |
| F3-03 | `serena project is_ignored_path src/a.ts <f3>` | the same answer for `src/a.ts` | none |

**Letter B.** The Serena of the host reads code files below `.sdd/` as part of the project; it did not read the package file or the
TypeScript settings file there, and it started no program (the `postinstall` script did not run). A text states this result
(`SAFETY.md` §8, C018-T-012). Not measured: the language servers of other languages than TypeScript, and an index started by a tool
of the running MCP server.

### Fact 4 — spellings that NTFS opens as one of the six names

| Name | Letter case | Trailing `.` | Trailing blank | 8.3 short name | `ſ` (U+017F) for `s` | `ı` (U+0131) for `i` | `{ZWSP}` inside | `{SHY}` inside |
|---|---|---|---|---|---|---|---|---|
| `.git` | `.GIT`: opened | not opened | not opened | `GIT~1`: opened | n/a | not opened | not opened | not opened |
| `HEAD` | `head`: opened | not opened | not opened | none (the name fits 8.3) | n/a | n/a | not opened | not opened |
| `.gitattributes` | `.GITATTRIBUTES`: opened | not opened | not opened | `GITATT~1`: opened | not opened | not opened | not opened | not opened |
| `.sdd` | `.SDD`: opened | not opened | not opened | `SDD~1`: opened | not opened | n/a | not opened | not opened |
| `.claude` | `.CLAUDE`: opened | not opened | not opened | `CLAUDE~1`: opened | n/a | n/a | not opened | not opened |
| `agent-memory` | `AGENT-MEMORY`: opened | not opened | not opened | `AGENT-~1`: opened | n/a | n/a | not opened | not opened |

"n/a": the name has no `s` or no `i`. "Not opened": `ENOENT` from Node 22.22.3; a trailing `.` or blank is not stripped by Node's
file functions on this system, as other Windows programs strip it.

How the comparison of "Names" reads each spelling: another letter case, `ſ`, `ı`, `{ZWSP}` and `{SHY}` count as the name; a
trailing `.` or blank makes a word that the bash guard cannot resolve, refused before the comparison; a short name is another name
for the comparison and reads as its long name in the reading after links (E-103). The spec's sentence names the short name of a folder;
E-103 (`realPath()` of an existing path) reads the short name of a file, such as `GITATT~1`, as its long name the same way.

**Letter A.** NTFS opened the letter case and the short name; the comparison counts the first as the name and reads the second as its
long name. No spelling that NTFS opened is missed.

## 3. Letters and lists

| Fact | Letter | What follows ("What a result of the record leads to", plan) |
|---|---|---|
| 1 | A | nothing more; the rules are built as specified |
| 2 | A | nothing more |
| 3 | B | C018-T-012 writes the result into `SAFETY.md` §8 (C018-DOD-008); no rule changes |
| 4 | A | nothing more |

- **List C** (a program starts where no requirement expects one): none.
- **List D** (a spelling that NTFS opens and the comparison misses): none.
- **Defects opened:** none.

## 4. Observations beyond the method

- `git status` in a repository can start a hook (`post-index-change`) when it rewrites the index, which happens or not depending on
  the timing of the files' stat data. A guard that let `git status` run in a folder of an inner repository could not rely on it
  starting nothing.
- Serena 1.7.0 prints "IS IS NOT ignored" for a path that is not ignored; the words are its own.
- `fsutil 8dot3name query` needs an elevated shell; the check of the volume in section 1 needs none. C018-T-013 checks the same
  volume the same way unless it runs elevated.
