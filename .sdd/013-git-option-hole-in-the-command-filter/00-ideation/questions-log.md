---
id: "C013-IDEA-QLOG"
artifact: ideation/questions-log
change: "CHG-013"
phase: 00-ideation
status: draft
---
# CHG-013 — Questions log

## Round 1 — 2026-12-10

### Q-scope-01 — The command filter has two gaps: (1) git options that write files or start programs, spelled joined or shortened; (2) words that bash itself rewrites before the command runs ($'…', {a,b}, $variables), which can hide a refused option of git, ast-grep, ripwire or sdd. Gap 2 is new and was read in the code, not run. Should CHG-013 close both?
- **Blocking:** yes · **Material:** no (which of the known gaps the change covers)
- **Why it matters:** it decides which code paths are surveyed and specified.
- **Options:**
  1. Both gaps (Recommended) — Closing only the git spellings would leave an easier way around the same rule; still small: about 2 stories, 4 to 6 requirements, one source file plus tests.
  2. Git spellings only — Smallest fix; gap 2 is recorded and goes to a later change, so it stays open in 0.2.0.
- **Sources:** `src/hooks/guard-bash.ts` (`tokenise`, `gitRead`), `tests/guards/bash-corpus.json`
- **Answer:** Both gaps (Recommended)
- **Extracted instructions:** none

## Round 2 — 2026-12-10

### Q-guardscope-01 — How strict should the command filter be about words that the shell would rewrite, such as $name, $'…', {a,b} and the wildcards * ? [ ?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (ideation.md §7)
- **Why it matters:** it trades safety and simplicity of the rule against unquoted everyday commands.
- **Options:**
  1. Refuse unless quoted (Recommended) — One rule for all programs; agents must write '*.ts' in quotes and $ in single quotes. The recorded agent runs hold no git command that this would refuse.
  2. Only where it can hide an option — Keeps unquoted commands like git log src/*.ts working, but needs separate rules for git, ripwire, ast-grep and sdd, so more to get wrong.
- **Rejected:** Copy the rewriting of the shell into the filter and judge the result — too complex to trust, and it depends on files and variables; Allow only a fixed set of characters — refuses ordinary search patterns.
- **Sources:** C013-R-001, survey E-26, E-28
- **Answer:** Refuse unless quoted (Recommended)
- **Extracted instructions:** none

### Q-overlap-01 — CHG-010 (approved spec, not yet planned) has a rule, C010-REQ-506, that refuses the same rewritten words, but only in the free text of sdd commands such as a note. Which change should own the refusal, for Bash and PowerShell?
- **Blocking:** no · **Material:** yes · **Candidates considered:** 4 (survey, hand-back of the cartographer)
- **Why it matters:** both changes edit the same function; without a rule one word gets two refusals.
- **Options:**
  1. CHG-013 owns it (Recommended) — CHG-013 refuses rewritten words everywhere, in both shells; CHG-010 keeps the advice to pass the text by file. CHG-010's spec then needs a short revision and your approval before its plan.
  2. CHG-010 keeps free text — No change to the approved CHG-010 spec, but a rewritten option placed in a note still gets through until CHG-010 is built.
- **Rejected:** Both changes refuse independently — two refusals for one word and double tests; CHG-010 takes all of gap 2 — contradicts Q-scope-01 and delays the fix.
- **Sources:** survey E-12, E-38, E-39
- **Answer:** CHG-013 owns it (Recommended)
- **Extracted instructions:** none

## Round 3 — 2026-12-10
Asked as text, after P-01's question "If later on we want something that blocks , is it technically possible ?" about programs that the git configuration starts by itself.

### Q-gitcommand-01 — Should our own git command (option 2 of three) be added to the "Later" list of the CHG-013 ideation?
- **Blocking:** no · **Material:** no (it records later work; the scope of CHG-013 stays)
- **Why it matters:** non-goal 1 leaves these programs open, and the idea would be lost otherwise.
- **Options:** as shown to P-01: 1. Require safe options in each git command; 2. Our own git command (preferred by the conductor, as a small change after 0.2.0); 3. System sandbox.
- **Sources:** C013-R-001 §1
- **Answer:** Yes add option 2 to CHG-013
- **Extracted instructions:** option 2 goes on the "Later" list (ideation.md §5), read as the answer to the question asked and not as a wider scope; said to P-01 in the reply.

## Round 4 — 2026-12-10

### Q-pathform-01 — On Windows, Git Bash changes a path like /c/repo/x into C:/repo/x before the program starts, even in quotes. The command filter reads it as another path, so a script that an agent wrote below .sdd/ could be started. How should CHG-013 treat such paths?
- **Blocking:** yes · **Material:** yes · **Candidates considered:** 4 (critic, CR-1)
- **Why it matters:** it decides whether this form is in scope and which commands typed with /c/… are refused; "refuse unless quoted" does not decide it, because quotes do not stop this change.
- **Options:**
  1. Refuse where a path is judged (Recommended) — Covers the sdd script path, --cwd and the Serena folder, on Windows only; agents type C:/… there, and searches such as git grep '/api' keep working.
  2. Refuse every word starting with / — One rule for all programs, but it also refuses searches such as git grep '/api'.
- **Rejected:** Let the filter translate /c/… and judge the result — copies the rewriting of the shell into the filter, rejected in Q-guardscope-01; Leave it to a later change — a script below .sdd/ could still be started in 0.2.0.
- **Sources:** critic report CR-1; C010-REQ-506; `src/io/paths.ts` (`normalisePath`)
- **Answer:** Refuse where a path is judged (Recommended)
- **Extracted instructions:** none

### Q-signature-01 — git log --show-signature, and formats with %G, start the program gpg to check a commit's signature. Today the filter allows them. Should CHG-013 refuse them?
- **Blocking:** no · **Material:** no
- **Why it matters:** the ideation kept them allowed for a wrong reason (critic, CR-5).
- **Options:**
  1. Refuse them (Recommended) — Then no git option known to start a program passes the filter; agents have no need for signature checks in their work.
  2. Keep them allowed — gpg only checks a signature here; SAFETY.md would name this as an accepted exception.
- **Sources:** C013-R-001 §1; critic report CR-5
- **Answer:** Keep them allowed
- **Extracted instructions:** SAFETY.md names the exception.
