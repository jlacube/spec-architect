---
id: "C018-SPEC"
artifact: spec/lite
change: "CHG-018"
phase: 10-spec
status: draft
capability: "packaging-safety"
---
# CHG-018 — Specification (lite)

<!-- Guidance: a lite change covers exactly one capability; IDs follow the same scheme as a full change. -->

## Context

Problem (routes 1 to 5): `../00-ideation/ideation.md` §2, approved at G1 on 2026-12-11. Goals G-1 to G-7: ideation §4.1; non-goals:
§4.2; design direction: §8; risks and assumptions: §9 and §10. P-01's six answers stand in `../00-ideation/questions-log.md` and are
not reopened here; the one answer of this phase, Q-nestedrepo-02, stands in `questions-log.md`. "E-nn" is an entry of
`../00-ideation/evidence/baseline-survey.md` (E-01 to E-68, read at commit `b538fe4`) or of `evidence/spec-evidence.md` (E-69 to
E-131, read at commit `be27acb`), "critic CR-n" a finding of `../00-ideation/critic-report.md`. "The filter" of the ideation is the bash guard here, and "the write rule" is the
path guard. "Agent folder" and "session folder" mean what ideation §1 defines.

### C018-CAP-01 — Folders that ripwire and the CLI may work in
The only capability of this lite change, ID block 01. Its aim in one sentence: a program that an Architect agent starts through an
allowed command works in no agent folder, and nothing that an agent writes becomes a git repository or a file outside `.sdd/`.

| Goal (ideation §4.1) | Route (ideation §2) | Story | Living requirements that change (Delta in Requirements) |
|---|---|---|---|
| G-1 | 1 | C018-US-101 | C002-REQ-521, C013-REQ-104 |
| G-2 | 2 | C018-US-101 | C013-REQ-104 |
| G-4 | 4 | C018-US-101 | C002-REQ-517 |
| G-3 | 3 | C018-US-102 | none; C001-REQ-817 stays (below, "Left to CHG-010") |
| G-5 | 5 | C018-US-102 | none |
| G-6 | none | C018-US-103 | C013-REQ-106 (rows 7 and 12; C013-AC-106.2); C002-REQ-607 (its `serena-launch` cases, also the check of G-4) |
| G-7 | none | C018-US-103 | none |

**Living requirements checked.** Requirements, table "Living requirements checked and left as they are", names each living requirement
that this change reads and leaves as it is, with the reason. Two differ from the lists of ideation §5: C002-REQ-607 is modified
(C018-REQ-110), because its `serena-launch` cases expect `allow` (E-121), and C001-REQ-817 is left as it is (next paragraph).

**Left to CHG-010.** C010-REQ-411 of CHG-010 modifies C001-REQ-817 (E-119), whose refusal C018-REQ-107 widens, and C010-REQ-501
modifies C002-REQ-503 (E-117), whose entries C018-REQ-102 and C018-REQ-103 narrow. A MODIFIED requirement replaces the living entry
it cites under its own ID (C001-REQ-915), so a MODIFIED of either entry here would leave whichever change is archived second citing an
entry that is gone. The rules of this change therefore stand as ADDED requirements beside the two entries, which stay as they are.

**Requirement budget.** C018-US-101 has five requirements (C018-REQ-101 to C018-REQ-105), C018-US-102 three (C018-REQ-106 to
C018-REQ-108) and C018-US-103 two (C018-REQ-109, C018-REQ-110): ten in all, five MODIFIED and five ADDED (the Delta of each). Ten is the
count of the critic (round 3, "Size") and the limit of the lite profile (constitution, Profile thresholds). G-7 and the texts of
ideation §5 (`SAFETY.md`, E-40, E-63) get no requirement of their own: the reasons of G-7 are part of C018-REQ-101, C018-REQ-102,
C018-REQ-103 and C018-REQ-105, with their texts in Interfaces, and the texts of ideation §5 are items of `dod.md`.

**Living home.** At the archive the ADDED requirements go to `../../_living/CAP-packaging-safety.md`, beside C013-REQ-109, whose test for
an agent folder they share (ideation §8). The archive takes that home from the frontmatter key `capability: "packaging-safety"` of this
file (critic CR-1). Each MODIFIED requirement replaces the entry it cites, in that entry's own living file (C001-REQ-915).

### Personas and actors
Persona numbers keep their CHG-001 meaning (`../../_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`);
CHG-002 added the maintainer role of P-01 (`../../_archive/002-multi-platform-targets/10-spec/10-context/stakeholders-and-personas.md`).

#### P-01 — Spec owner and maintainer
- **Role in CHG-018:** works with Architect agents in repositories of their own, as every user of release 0.1.1 does, and runs git in
  the terminal of those repositories; maintains the guards, their corpora and `SAFETY.md`; approves the gates; pushes `main` at the
  release of 0.2.0 and not before (Q-fixrelease-01).
- **Base:** CHG-001 P-01; maintainer role from CHG-002 P-01.

Other stakeholders, with no story of their own:

| Stakeholder | Interest in CHG-018 | Engagement |
|---|---|---|
| P-02 implementer | keeps its uses of `--cwd` (E-41 to E-44), because the bash guard does not judge it (ideation §4.2 item 7); records the facts of ideation §11 before its first change below `src/` (C018-NFR-002) | hand-off at G3 (ideation §5) |
| P-03 adopter | every user of release 0.1.1 is affected (ideation §2); gets the fixes with 0.2.0 (Q-fixrelease-01) | release notes and `SAFETY.md` of 0.2.0 |
| CHG-004, CHG-008, CHG-010 | edit the same files, or start git as well (E-52 to E-54, E-66) | order: ideation §5 "Later" and §9; `../change.md`, Inherited scope |

Actors that are no personas: the Architect agent that types a command; the host, which runs it in the session folder; the sdd MCP
server, whose folder is always the workspace root (E-31). The bash guard, the path guard and the sdd CLI are system names of the
glossary.

### Scope
- **In scope:** ideation §5, with its lists of living requirements as corrected above ("Living requirements checked"). P-01 kept the
  lite profile with four source modules (Q-archivepath-01, Q-nestedrepo-01; ideation §5, "Size").
- **Out of scope:** ideation §4.2, non-goals 1 to 8.
- **Later:** C004-IF-006, a draft of CHG-004, keeps the `--cwd` of `changes` and `estimate` unrestricted (E-122), which C018-REQ-101
  makes false for agent folders; it is corrected at the next revision of CHG-004, not in this change (ideation §5, "Later").
- **Later, CHG-010:** CHG-010 is approved at G2 and G3, and its code comes after this change (`../change.md`, Inherited scope, "Order").
  Four of its texts no longer hold once this change is built (`90-critic-report.md`, CR-2). They are corrected in CHG-010 before its tasks
  on `src/hooks/guard-bash.ts` and `src/gate/commit.ts` start, not in this change:
  1. the "Allowed: part" of C010-IF-011 §5 allows `serena-launch` with `--user-data` or a data folder outside the repository and names no
     agent folder, against C018-REQ-105, C018-REQ-101 to C018-REQ-103 and C018-IF-001, "Summary after "Allowed:"";
  2. C010-REQ-505 and the step-3 reasons of C010-IF-011 §5 ask a reason to name the first word, option or character that no allowed form
     admits, against rows 1 to 14 of the refusal texts (Interfaces), which name a folder, a session folder, a path word or a subcommand
     (row 5 names the session folder);
  3. C010-REQ-411 asks one `ERR-CLI-018` that names each cause that stops the gate commit, while the walk of C018-IF-003 runs first and
     ends at its first entry (C018-REQ-107), and its list of causes does not name the walk;
  4. C010-REQ-410 takes only the folders of approved phases and the record files into the gate commit, so the glossary row "Gate commit"
     (Domain notes), which names the change folder, no longer describes that commit exactly.

  The two archives work in either order (above, "Left to CHG-010").
- **Release:** 0.2.0; `main` is not pushed before it (Q-fixrelease-01; ideation §9).

### Current state
Read at commit `b538fe4`; the one later commit, `66bef70`, is the G1 commit of this change. Survey §1 lists where an allowed command
picks a folder, §2 where the sdd CLI starts git, §3 the writers, §4 the uses that must keep working.

| Place (route of ideation §2) | Judged today | Evidence | Living statement of today's rule |
|---|---|---|---|
| Callers of the bash guard and the path guard | one core for the Claude Code hook, the Copilot guard hook and the sdd MCP server; the OpenCode rules are generated from the same lists | E-01 to E-04, E-17 | C002-REQ-503 |
| `--cwd` of a writing subcommand (1) | inside the repository, agent folders included | E-05, E-06, E-09, E-33 | C002-REQ-521 (E-56); glossary rows "Repository root" and "`--cwd` option" (E-63) |
| `--cwd` of another subcommand, or after `--` (1) | not judged | E-07, E-08, E-46 | C002-REQ-521, rationale |
| Workspace found from `--cwd` (1) | the nearest folder that holds `.sdd/`, a nested one included | E-18, E-19, E-33 | none |
| Session folder (1, 2) | not judged | E-16; critic CR-3, CR-14 | none |
| ripwire path word (2) | not read; a web address passes | E-10, E-49, E-64 | none of its own (E-64) |
| ast-grep path words | not read | E-11, E-50 | none |
| Names written in agent folders (3) | no test of a name in any of the three writers | E-34 to E-38 | C001-REQ-1103 (E-58) |
| Paths of the gate commit (3) | the whole change folder; hooks and signing run | E-21 to E-24, E-39 | C001-REQ-816, C001-REQ-817 |
| Words after `--` of `sdd serena-launch` (4) | not read | E-13, E-29 | C002-REQ-517 (E-57) |
| Name of the living file of a lite change (5) | not checked | critic CR-1 | C001-REQ-914, C001-REQ-917, C005-REQ-112 |
| Paths that Git Bash changes | judged at three places | E-55, E-59 | C013-REQ-104, C013-REQ-106 |
| Script of the sdd CLI in an agent folder (the precedent of ideation §8) | refused by name, as written and after links are resolved | E-14 | C013-REQ-109 |

Corpus size, replay reports and bundle: E-65, E-68. Later changes on the same files: E-52 to E-54, E-66.

### Carried into this spec
Items that the requirements settle (`../change.md`, "Carried into the specification"; ideation §11):

| Item | Source | Story |
|---|---|---|
| ast-grep paths are places of C013-REQ-104 too; the rule goes one step beyond the option chosen in Q-scope-01 | critic CR-17 | C018-US-101 |
| `sdd serena-config` is the one writer with a fixed file outside the repository | critic CR-16 (a) | C018-US-101 |
| `HEAD` at the gate commit: a file or link only, or a folder too; the spellings of `HEAD` and `.gitattributes` | critic CR-18 | C018-US-102 |
| Spellings of `.git`, `.sdd`, `.claude` and `agent-memory` that Windows and macOS treat as one name | ideation §11, owner spec-writer | C018-US-101, C018-US-102 |
| Every fixture that decides `BG-076` and `BG-441` (four, not one) | critic CR-16 (b) | C018-US-103 |
| `BG-360` is one of the 197 cases of C013-TS-124, so C013-AC-106.2 changes | `../change.md`, carried notes | C018-US-103 |
| The way out for `sdd task set`, which has no `--change`: the full ID | critic CR-11, status | C018-US-103 |

## Stories

### C018-US-101 — No allowed command works in an agent folder
- **As a** P-01 spec owner and maintainer
- **I want** the bash guard to refuse each command of an Architect agent that would make the sdd CLI, ripwire or ast-grep work in an agent folder, ripwire outside the repository, or any program but the `node` form of the sdd CLI run in a session folder that lies in one, and each start of Serena through `sdd serena-launch`
- **So that** an agent that is misled by text it reads cannot make git or another program obey settings, hooks or attributes that agents wrote
- **Value / outcome:** closes routes 1, 2 and 4 (ideation §2) for every caller of the bash guard; the checks of G-1, G-2 and G-4 pass
- **Priority:** Must · **Size hint:** M · **Capability:** C018-CAP-01
- **Context & notes:** Q-scope-01, Q-cwdrule-01 and Q-ripwirepath-01 are decided. The places judged are `--cwd`, path words and the session folder (G-1, G-2); on Windows the paths that Git Bash changes are judged at the same places (C018-REQ-104). One test for an agent folder serves every place, widened from the script test of C013-REQ-109 to the folder itself (ideation §8; E-14; critic CR-8). In a session folder that is an agent folder only the `node <path>/sdd.mjs` form passes (ideation §8; critic CR-14). The ripwire path must exist inside the repository (critic CR-9). The facts of ideation §11 are recorded before the first change below `src/` (C018-NFR-002); no rule waits for them. OpenCode: a pattern where one can hold the rule, else a row of its gap table (ideation §5; E-17; critic CR-11). Carried items: Context, "Carried into this spec".
- **Out of scope:** a rule on `--cwd` inside the sdd CLI, folders outside the repository as `--cwd` of a reading subcommand, the Serena that the host starts, and callers that are no Architect agents (ideation §4.2 items 3, 4, 6 and 7).
- **Requirements:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-104, C018-REQ-105
- **Traces to:** ideation §2 routes 1, 2 and 4; §4.1 G-1, G-2, G-4; §8; Q-scope-01, Q-cwdrule-01, Q-ripwirepath-01 (`../00-ideation/questions-log.md`); critic CR-3, CR-4, CR-8, CR-9, CR-14, CR-17

### C018-US-102 — What agents write becomes no git repository and no file outside `.sdd/`
- **As a** P-01 spec owner and maintainer
- **I want** the path guard to refuse each write of an Architect agent to a name that git takes for a repository or for attributes, the gate commit to refuse a change folder that holds a repository, and `sdd archive` to refuse a living file that does not lie directly in `_living/`
- **So that** no commit records a repository that a plain `git status` in my own terminal would then enter, and no command writes a `.md` file outside `.sdd/` that other sessions obey
- **Value / outcome:** closes routes 3 and 5 (ideation §2); the checks of G-3 and G-5 pass; the two checks in the sdd CLI hold for every caller, whoever made the repository or the name (ideation §4.2 item 3)
- **Priority:** Must · **Size hint:** S · **Capability:** C018-CAP-01
- **Context & notes:** Q-nestedrepo-01, Q-nestedrepo-02 and Q-archivepath-01 are decided. All three requirements are ADDED; C001-REQ-817 stays as it is (Context, "Left to CHG-010"). The names and the reason for each: ideation §8, "Names refused in writes", and §10, assumption "repository names" (C018-R-001). The three writers share one check (E-34 to E-36); the generated OpenCode rules are a fourth reader (critic CR-11). The gate commit refuses before the approval is recorded (E-24), and the archive check is part of the plan, so `--dry-run` reports it (critic report, "Answers from round 2", item 2). Carried items: Context, "Carried into this spec".
- **Out of scope:** programs that the user has set up, the hooks and signing of the real repository included, and `.gitattributes` files on the way to a path in a session folder that is no agent folder (ideation §4.2 items 1 and 5).
- **Requirements:** C018-REQ-106, C018-REQ-107, C018-REQ-108
- **Traces to:** ideation §2 routes 3 and 5; §4.1 G-3, G-5; §8; §10; Q-nestedrepo-01, Q-archivepath-01 (`../00-ideation/questions-log.md`); Q-nestedrepo-02 (`questions-log.md`); C018-R-001; critic CR-1, CR-2, CR-5, CR-12, CR-18

### C018-US-103 — Everyday work goes on, and a refusal says what passes
- **As a** P-01 spec owner and maintainer
- **I want** the uses that ideation §4.1 G-6 keeps to work as today, and each new refusal to name the folder, the reason and what passes instead
- **So that** my sessions lose only what G-6 names as lost on purpose, and a refused agent knows the command that passes instead of guessing
- **Value / outcome:** the checks of G-6 and G-7 pass: the corpus with the list of the cases that change (C018-NFR-001), which also holds the `serena-launch` cases that check G-4 (C018-REQ-110); `SAFETY.md`, the sentence of the conventions skill (E-40) and the glossary row (E-63) state the new rules and their limits (ideation §5)
- **Priority:** Must · **Size hint:** M · **Capability:** C018-CAP-01
- **Context & notes:** The allowed cases that change: `evidence/spec-evidence.md` §4 (E-98, E-110, E-111; critic CR-4; correction to round 1 in `../00-ideation/questions-log.md`), with rows 7 and 12 of C013-REQ-106 and C013-AC-106.2 (C018-REQ-109) and the `serena-launch` cases of C002-REQ-607 (C018-REQ-110). The uses to keep: survey §4 (E-40 to E-50), and the `node` form of the sdd CLI in a session started in a change folder (ideation §8; C018-REQ-102). The deny message and the tests that pin its text: E-67, E-131. Each added case needs the replay reports regenerated and the bundle rebuilt (E-65); corpus edits run one task at a time beside CHG-004 (E-66). `SAFETY.md` states the limit of non-goal 1 with its advice (critic CR-6), and the answer to the Serena question of ideation §11. Carried items: Context, "Carried into this spec".
- **Out of scope:** the wording of refusals that this change neither adds nor changes, and the rule that a reason names the first word, option or character that no allowed form admits: C010-US-503 and C010-REQ-505 of CHG-010. How that rule meets the reasons of this change is settled in CHG-010 (Context, Scope, "Later, CHG-010", item 2).
- **Requirements:** C018-REQ-109, C018-REQ-110; the reasons of G-7 are part of C018-REQ-101, C018-REQ-102, C018-REQ-103 and C018-REQ-105
- **Traces to:** ideation §4.1 G-4, G-6, G-7; §4.2 item 1; §5; §9; Q-cwdrule-01 (`../00-ideation/questions-log.md`); critic CR-4, CR-6, CR-11, CR-15, CR-16

## Requirements

**Words.** "Agent folder" and "session folder": ideation §1 (Context). A path, joined to a start (below), has three **readings**, those in
which the path guard reads a write target (C001-REQ-1104): **as written**, where each `..` takes away the segment written before it; **after
links**, the reading as written with its symbolic links, junctions and short names resolved; and **physical**, where the segments are taken one
at a time from the session folder with its links resolved, and each link is resolved when it is met, so that a `..` after a link leads to the
parent of the link's target, as Linux and macOS open a path: `link/../x` names `x` beside the target of `link` (D-001). A path **lies in an
agent folder** when one of its readings has a segment `.sdd`, or a segment `agent-memory` directly after a segment `.claude`; the agent folder
itself counts. This is the test of C013-REQ-109, widened from a file below such a folder
to the folder itself (ideation §8; critic CR-8; E-14, E-116). The **workspace root** of a command of the sdd CLI is the folder that holds the
`.sdd/` folder that the sdd CLI finds for the command, from its `--cwd`, else from the session folder (E-18, E-19), looked for from each
start. **Path words** of ripwire and ast-grep: C018-REQ-103.

A reading starts from the session folder as given. On Linux and macOS the sdd CLI takes the session folder after links as its own folder
(`process.cwd()`), applies a `--cwd` word to it, resolves the data folder of `sdd serena-config` against it and looks for its workspace
from there (`src/cli.ts:6`, `src/cli/run.ts:151`, `src/cli/commands.ts` › `serenaDataDir()`, `src/workspace/find.ts:6`), and `node`
loads the script word of `node <path>/sdd.mjs` from that folder too (Q-linkgap-03). So there four things have two **starts**, the session
folder as given and that folder after links: the readings of a `--cwd` word (C018-REQ-101), the search for the workspace root
(C018-REQ-102), the readings of the data folder of `sdd serena-config` (C018-REQ-105) and those of the script word of
`node <path>/sdd.mjs` (C013-REQ-109). A test that refuses from one start refuses the command (Q-linkgap-02, Q-linkgap-03): a `--cwd`
folder or the script word lies in an agent folder, a `--cwd` folder of a writing subcommand lies outside the repository root, and a data
folder of `sdd serena-config` lies inside the repository, when it does from one start, and a workspace root must be found from each start.
Each reading from a start is compared with the repository root in the reading that C018-IF-001 gives ("Starts", "Root"), so that the
comparison refuses no `--cwd` folder that lies inside the repository and lets no data folder of `sdd serena-config` that lies inside it
pass (`90-critic-report.md`, CR-15). Where the session folder holds no link, the two starts are one. On Windows, and for the path words
of ripwire and ast-grep, the session folder as given is the one start; the physical reading starts from the session folder after links in
every case.

A word that **the bash guard cannot resolve** is, on Windows, one that is drive-relative (`C:x`) or a device path (`\\.\x`), or that has a
segment, the drive letter apart, that holds a `:`, ends in `.` or a blank, or is a reserved device name such as `NUL`, `CON` or `COM1`, in
any letter case and also with an extension (`nul.txt`). Windows opens such a word as another path than the one written, as `src.` opens
`src`, or as a device; the path guard refuses the same paths for every write (E-102). On other systems no word belongs to this set. For the
`--cwd` of a writing subcommand, C002-IF-008 §1.2 rule 2 names further words that cannot be resolved, as today.

**Names.** `.sdd`, `.claude`, `agent-memory`, `.git`, `HEAD` and `.gitattributes` match a path segment in any letter case: each character
counts as its Unicode uppercase (simple case mapping), and a character that Unicode marks as default-ignorable counts as absent. The
comparison is the same on every system by construction, whatever the file system there takes for one name. It is a design choice of this
spec, the mitigation that ideation §9 names for the risk on macOS spellings, and no measured property of a file system. Today's comparison
ignores letter case on Windows only (E-100, E-101); the rule that allows a write keeps it, and the rules that refuse use this one (ideation
§9). This answers the question on spellings of ideation §11 for the rules of this change that refuse (critic CR-8, CR-18), on Windows and
macOS as follows:

- **Windows.** A word that the bash guard cannot resolve (Words) is refused before a name is compared, at the places of C018-REQ-101 and
  C018-REQ-103, as the path guard refuses such a path for every write (E-102); so `.git.`, `HEAD ` and `.sdd.` never reach the comparison.
  The short name of an existing folder reads as its long name (E-103). Fact 4 of C018-NFR-002 records which spellings NTFS opens as one
  name; a spelling of fact 4 that this comparison misses is a defect of this spec (ideation §8).
- **macOS.** No spelling is measured and no source is recorded (`evidence/spec-evidence.md`, "Gaps stated"). A spelling that a file system
  of macOS opens as one of these names and that this comparison misses would be a false allow that no record of this change reveals; for
  such a spelling the risk of ideation §9 stays open.

**Callers.** The rules on the bash guard hold for every caller of its core, the Claude Code hook, the Copilot guard hook and the command tool
of the sdd MCP server (E-01 to E-04), in Bash and in PowerShell; C018-REQ-104 holds for a Bash command on Windows only, as before (E-86).
C018-REQ-106 holds for the three writers that share the path guard core (E-34 to E-36). The generated OpenCode permission rules hold a rule
where a glob can hold it, else their table of gaps names it; OpenCode runs with the sdd MCP server, where the core decides (ideation §5;
critic CR-11; E-17, E-124).

**Codes.** The refusals use codes that exist today; the texts of their reasons are in Interfaces (G-7). The first check that refuses a
command, in the order of C018-IF-001, gives the code and the reason. A refusal of a requirement in the table below is one that its own check
makes, where no earlier check refuses the command first.

| Code | Used for |
|---|---|
| `GUARD-BASH-001` | every refusal of C018-REQ-101 to C018-REQ-105, the next row excepted |
| `GUARD-BASH-002` | a refusal of C018-REQ-102 or C018-REQ-103 where a pipe follows the command (step 3 of C018-IF-001), as for C013-REQ-109 |
| `GUARD-PATH-001` | the refusal of C018-REQ-106, as of C001-REQ-1103 |
| `ERR-CLI-018` | the refusal of C018-REQ-107, as of C001-REQ-817; the error takes a reason (E-119) |
| `ERR-CLI-009` | the refusal of C018-REQ-108, as of C005-REQ-112; the error lists every unmet precondition (E-120, E-130) |

**Living requirements checked and left as they are.** Each stays true beside the requirement named in the last column.

| Living requirement | Stays because | Beside |
|---|---|---|
| C001-REQ-816 | the gate commit still takes the change folder, and the hooks and the signing of the repository still run (G-6) | C018-REQ-107 |
| C001-REQ-817 | its two conditions stay; C010-REQ-411 of CHG-010 modifies this entry, its code comes after this change (`../change.md`, Inherited scope, "Order"), and the two archives work in either order (Context, "Left to CHG-010"; Scope, "Later, CHG-010", item 3) | C018-REQ-107 |
| C001-REQ-914, C001-REQ-917 | they write to the living file of the capability, which C018-REQ-108 keeps directly in `_living/` (E-120) | C018-REQ-108 |
| C005-REQ-112 | its preconditions stay; the same error lists the value that C018-REQ-108 refuses (E-120, E-130) | C018-REQ-108 |
| C001-REQ-1103 | it allows a write only in the allowed folders, and C018-REQ-106 refuses names inside them (E-118) | C018-REQ-106 |
| C002-REQ-503 | "only if it matches an entry" stays true when an entry admits less; C010-REQ-501 of CHG-010 modifies this entry (E-117) | C018-REQ-102, C018-REQ-103 |
| C013-REQ-105 | row 2 names the paths of C013-REQ-104, which C018-REQ-104 replaces; row 3 names C002-REQ-517 and C002-REQ-521, which C018-REQ-105 and C018-REQ-101 replace, and a command that no entry of the allowlist admits, which a command refused by C018-REQ-102 or C018-REQ-103 is, as these two narrow the entries of the allowlist (E-94) | C018-REQ-101 to C018-REQ-105 |
| C013-REQ-107 | its statements 1, 3 and 5 hold with the wider places; the new texts of `SAFETY.md`, of the conventions skill (E-40) and of the glossary rows (E-63) are items of `dod.md` (Context, "Requirement budget"; E-115) | none |
| C013-REQ-109 | its text stays; its test grows to the folder itself (E-116), and on Linux and macOS it reads the script word of `node <path>/sdd.mjs` from both starts ("Words"; Q-linkgap-03): the second start resolves the symbolic links of the session folder, which its text names, and only refuses more | C018-REQ-101, C018-REQ-102, C018-REQ-103 |

### C018-REQ-101 — `--cwd` of an `sdd` subcommand: no agent folder, and the repository for a writing one
- **Delta:** MODIFIED C002-REQ-521
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests an `sdd` subcommand, as a bare `sdd` command or through `node <path>/sdd.mjs`, with an option `--cwd` before the first word `--` whose word the bash guard cannot resolve, or whose folder, read from one of its starts (Words), lies in an agent folder or, for a writing subcommand, resolves neither to the repository root nor to a folder under it, THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001` and a reason that names the folder, or the word that it cannot resolve, and, for an agent folder, what passes instead.
- **Rationale:** G-1; Q-cwdrule-01 ("Refuse agent folders"); ideation §8, "`--cwd`": the test for an agent folder holds for every subcommand and for each `--cwd`, written `--cwd <dir>` or `--cwd=<dir>`, and the rule of C002-REQ-521 for a writing subcommand stays beside it (Q-guards-05 of CHG-002). The writing subcommands, the repository root and the resolution of a folder are those of C002-IF-008 §1.1 and §1.2 (E-112). With an agent folder as `--cwd`, git would run in a folder that agents write, and a nested `.sdd/` there would become the workspace (E-33; `../change.md`, Inherited scope). The sentence of C002-REQ-521 "Subcommands that write no file keep `--cwd` unrestricted" no longer holds for agent folders; C004-IF-006, a draft of CHG-004, says the same of `changes` and `estimate` (E-122) and is corrected at its next revision (ideation §5, "Later"). A reading subcommand keeps folders outside the repository (non-goal 4); its `--cwd` is judged as it stands once its quotes are taken away, and C013-REQ-102 and C013-REQ-103 refuse what a shell or the start file of `sdd` would rewrite. On Windows a `--cwd` word that the bash guard cannot resolve ("Words") is refused for every subcommand, also outside the repository, as `sdd lint 001 --cwd C:/work/notes.`: Windows opens such a word as another path than the one written, and the path guard refuses such a path for a write (E-102). The sdd CLI has no rule of its own (non-goal 3; E-18). On Linux and macOS it applies a leading `..` to the session folder after links (`src/cli.ts:6`, `src/cli/run.ts:151`), so a session folder that holds a link could make `--cwd ../x` lie inside the repository from the folder as given and outside it from the folder that the sdd CLI uses; the folder is therefore read from both starts ("Words"; Q-linkgap-02), which only refuses more. A folder inside the repository from both starts stays allowed, also where the session folder is given through a link: each reading is compared with the repository root in the reading that C018-IF-001 gives ("Starts", "Root"), so `sdd trace 001 --write --cwd /tmp/repo/src` in a session folder given as `/tmp/repo` on macOS, which links `/tmp` to `/private/tmp`, passes as today (`90-critic-report.md`, CR-15). What passes instead (G-7; texts in Interfaces): `--change <NNN>` in place of a change folder, and the full ID for `sdd task set`, which has no `--change` (critic CR-11). The allowed case that flips: `BG-360` (E-110). Paths that Git Bash changes: C018-REQ-104. Corpus cases: C018-NFR-001.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-101.1, C018-AC-101.2, C018-AC-101.3
- **Evidence:** E-112 — `.sdd/_living/CAP-cli-distribution.md:153` › `C002-REQ-521` (layer: grep); E-06 — `src/hooks/guard-bash.ts:301` › `cwdViolation` (only a row with guard `cwd`, folder inside the root; layer: grep); E-07 — `src/hooks/guard-bash.ts:287` › `cwdWords` (words cut at the first `--`; layer: grep); E-08 — `src/hooks/guard-bash.ts:207` › `writingCommand` (a reading subcommand has no row, so its `--cwd` is not read; layer: grep)

### C018-REQ-102 — A session in an agent folder keeps only the `node` form of the sdd CLI
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a command while the session folder lies in an agent folder, and the first program of the command is other than the sdd CLI started as `node <path>/sdd.mjs` with a workspace root, found from each start (Words), that lies in no agent folder, THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it, and a reason that names the session folder and says that a session started in the repository root passes.
- **Rationale:** G-1 and G-2 on the session folder; ideation §8, "Session folder"; critic CR-3: git, ripwire without a path, ast-grep and `sdd` work in the session folder, which no rule judges today (E-16). A bare `sdd` is refused there, because on Windows its start file can look for `node` in the session folder first, where agents write (critic CR-14). A session started in a change folder keeps the `node` form, since the workspace root found from there is the repository (critic report, "Answers from round 2", item 1), and loses git, ast-grep, ripwire and the version probes, as G-6 names on purpose (critic CR-15). A command for which no workspace root is found from one of its starts is refused here. On Linux and macOS the sdd CLI looks for its workspace from the session folder after links (`src/cli.ts:6`, `src/workspace/find.ts:6`), so the root is looked for from both starts and each root found is tested ("Words"; Q-linkgap-02); the script word of the `node` form takes the test of C013-REQ-109 from both starts as well (Q-linkgap-03; table above). In a session folder that lies in no agent folder nothing changes, also without a workspace (ideation §8). The sdd MCP server works in the workspace root (E-31), so there this rule refuses only a workspace root inside an agent folder. The rule narrows the entries of the allowlist and stands beside C002-REQ-503 (table above). Rule numbers as in C013-REQ-109. Corpus cases: C018-NFR-001.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-102.1, C018-AC-102.2, C018-AC-102.3, C018-AC-102.4

### C018-REQ-103 — Path words of ripwire and ast-grep
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a ripwire command whose path word is a web address, is a word that the bash guard cannot resolve, or in one of its readings (Words) names no existing file or folder that lies inside the repository root and in no agent folder ("Path words"), or an ast-grep command with a path word that the bash guard cannot resolve or that lies in an agent folder, THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001`, or with rule `GUARD-BASH-002` where a pipe follows it, and a reason that names the path word and the cause.
- **Rationale:** G-2; Q-ripwirepath-01 ("Inside repository"); ideation §8, "ripwire" and "ast-grep". ripwire runs git in the folder that it is given and downloads a repository for a web address (C018-R-001 §4); the bash guard reads no path word today (E-10, E-97). Inside the repository means inside in every reading in which ripwire may open the path word, the physical one included, which it opens on Linux and macOS ("Words", "Path words"; D-001, Q-linkgap-01 in `../20-plan/questions-log.md`); refusal row 9 of Interfaces gives the reason. A word whose physical reading meets a name that does not exist or an entry that the bash guard cannot resolve names nothing ("Path words"), and refusal row 10 refuses it, as the guards refuse when in doubt (C018-CON-05). A web address ("Path words") is refused as such, before the file system is read, so also where a folder of that spelling exists, as for `git@github.com:x/../src` or `github.com:x/../src` with `src` present on Linux or macOS, where no later check refuses it (critic CR-9, CR-13). Its forms hold the four prefixes that C018-R-001 §4 records for ripwire 0.6.5: `https://`, `http://`, `ssh://` and `git@`. That note did not read the argument parser of ripwire (confidence medium), so it does not show which other words ripwire takes for an address. The forms therefore take, by C018-CON-05, every word that git reads as a remote address: a scheme before `://`, and the ssh form without a scheme, `[<user>@]<host>:<path>`, which git takes for ssh when no `/` stands before the first `:`, with or without a user name (critic CR-13, which takes the rule from git-clone, "GIT URLS"). The text before the `:` needs two characters, so that a drive letter of Windows, as in `C:/repo/src`, makes no web address. A folder whose name holds a `:`, which Linux and macOS allow, stays reachable through a word with a `/` before that `:`, as `./a:b`, the spelling that git reads as a local path. On Windows the third form of "Path words" refuses one kind of word that the other checks let pass: a word with the prefix `\\?\` before a drive letter, `:` and a separator, as `\\?\C:\repo\src`, which `ambiguousWindowsPath()` does not flag and `normalisePath()` reads without the prefix, so that only refusal row 6 refuses it (Interfaces). The form keeps that word, since the guards refuse when in doubt (C018-CON-05), and the agent can give the same path without the prefix. Each other word of the third form is a word that the bash guard cannot resolve ("Words"). No allowed case is lost: no ripwire path word of the corpora holds a `:` (critic CR-13; critic report, Points of re-review 2, item 1). On Windows a path word that the bash guard cannot resolve ("Words") is refused before a name is compared, also where it lies in the repository and in no agent folder, as `src.` with `src` present: Windows opens it as `src`, and the path guard refuses such a path for a write (E-102). The rule on ast-grep goes one step beyond the option chosen in Q-scope-01: it takes ast-grep from the candidate rejected there, whose reason is untested for ast-grep (critic CR-13, CR-17; E-84). No allowed ast-grep case is lost, since all name `src` or `lib` (E-90). `BG-076` and `BG-441` stay allowed: every fixture that decides them holds `src` and `src/a.ts` (critic CR-16 b; E-69 to E-74, E-77). The archived C001-IF-07 §3.1 says that the bash guard cannot tell a file from a folder (E-123); the Interfaces of this spec state what changes. The rule narrows the ripwire and ast-grep entries of the allowlist (table above). Paths that Git Bash changes: C018-REQ-104. OpenCode: a row of the table of gaps, since a glob cannot know the repository root (E-17). Corpus cases: C018-NFR-001.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-103.1, C018-AC-103.2, C018-AC-103.3, C018-AC-103.4, C018-AC-103.5

Path words, as this requirement reads them:

- For ripwire, the path word is the one word that is not empty and does not start with `-` (C001-IF-07 §3.1; E-97); the value of an option such as `--test-gate=<file>` is none. In each of its three readings (Words), as written, after links and physical, it must name an existing file or folder that lies inside the repository root. The physical reading counts, since ripwire opens it on Linux and macOS: with `link` a link in the repository to a folder outside it, `link/../x` lies inside the repository as written and after links, and opens a folder outside it (D-001; refusal row 9). A path word **names nothing** when its reading after links does not exist, or when its physical reading, taking the segments one at a time, meets a name that does not exist, not even as a link, or an entry that the bash guard cannot resolve, such as a link whose target is missing, a loop of links or an entry that the guard may not read: the bash guard cannot show that such a word leads to an existing place of the repository, and refuses it (refusal row 10; C018-CON-05). So `missing/../src`, where `missing` does not exist, names nothing, although it reads `src` as written and after links. The rule goes beyond that of a `--cwd` folder of a writing subcommand, which is tested as written and after links, from each of its starts (C002-IF-008 §1.2, rule 1; C018-REQ-101). The three readings are tested on every system, as the path guard tests them; on Windows, which takes each `..` away before it follows a link, the physical reading can only refuse more: a word with a `..` after a link, a junction, a name that does not exist or an entry that the bash guard cannot resolve, in the word or in the session folder, which Windows would open as an existing place inside the repository. No ripwire path word of the corpora holds a `..`. Without a path word ripwire works in the session folder, which C018-REQ-102 judges.
- For ast-grep, a path word is each word after `ast-grep run` that is no option and no value of `--pattern`, `-p`, `--lang` or `-l` (E-84).
- A path word is judged as it stands once its quotes and escapes are taken away, so `ripwire 'app/[id]'` passes where that folder exists (ideation §8; critic CR-9).
- A **web address** is a path word in one of these three forms, each told from the word alone:
  - it starts with a scheme followed by `://`, as `https://github.com/example/repo` does; the scheme has at least two characters: a
    letter, then one or more letters, digits, `+`, `-` or `.`;
  - it starts with `git@`, whatever follows, as `git@github.com:example/repo.git` does;
  - it holds a `:`, and the text before its first `:` has at least two characters and holds no `/`, as `deploy@example.com:repo.git` and
    `github.com:example/repo.git` do: the ssh form without a scheme, `[<user>@]<host>:<path>`, with or without a user name.

  A word may fit more than one form. The third takes every word of the first, and each word of the second that holds a `:` with no `/`
  before it; the second keeps the other words that start with `git@`, as `git@example.com/repo`, web addresses as before.

  So `C://repo/src` and `C:/repo/src`, whose `C` is a drive letter on Windows, are no web address: the text before their first `:` is the
  one letter `C`. Nor is a word with a `/` before its first `:`, as `./a:b` or `src/x@y:z`. They are judged as path words by the other
  checks (Interfaces, refusal rows 7 to 10).

### C018-REQ-104 — Paths that Git Bash changes
- **Delta:** MODIFIED C013-REQ-104
- **Pattern:** unwanted-behaviour
- **Statement:** IF a Bash command on Windows that C001-REQ-1107 does not refuse names, at a place of the table below, a path that Git Bash can change (see below the table), THEN THE bash guard SHALL deny the command with rule `GUARD-BASH-001`.
- **Rationale:** The rationale of C013-REQ-104 holds (`.sdd/_archive/013-git-option-hole-in-the-command-filter/10-spec/spec.md`): Git Bash turns `/c/repo/x` into `C:/repo/x`, in quotes or not and also behind a `=`, while the bash guard reads `C:/c/repo/x` (`src/io/paths.ts:76`), so the folder that runs is not the one judged; elsewhere a leading `/` is text. This change makes each `--cwd` of every subcommand, the ripwire path word and each ast-grep path word places, because the bash guard now judges a path there (ideation §8, "Paths that Git Bash changes"; critic CR-4, CR-17; E-85, E-91). The data folder of `serena-launch` is no place any more: C018-REQ-105 refuses that subcommand whatever its folder, and its reason says what passes instead (G-7). The reason of a refusal: C013-REQ-105, row 2. The allowed cases that flip: `BG-671` to `BG-673` (E-98). The check runs only for a Bash command that a shell expands on Windows (E-86); the test for an agent folder has no such limit. Corpus cases: C018-NFR-001; the test of the places counts them (E-95).
- **Stories:** C018-US-101
- **Priority:** Must
- **Acceptance:** C018-AC-104.1, C018-AC-104.2, C018-AC-104.3
- **Evidence:** E-91 — `.sdd/_living/CAP-packaging-safety.md:917` › `C013-REQ-104` (three places, none for ripwire or ast-grep; layer: grep); E-85 — `src/hooks/guard-bash.ts:335` › `changedPath` (only the `--cwd` of a writing row; layer: grep); E-87 — `src/hooks/guard-bash.ts:329` › `gitBashCanChange` (layer: grep)

| Place | The path judged |
|---|---|
| script of a command of the sdd CLI | the script word |
| `--cwd` of every `sdd` subcommand (C018-REQ-101) | the word after each `--cwd`, and the part after each `--cwd=`, before the first word `--` |
| data folder of `sdd serena-config` (C018-REQ-105) | the folder argument before the first word `--` |
| path of ripwire (C018-REQ-103) | its path word |
| paths of ast-grep (C018-REQ-103) | each of its path words |

Once its quotes and escapes are taken away, a path that holds a `/` counts as one that Git Bash can change, unless it (here only `A` to `Z`,
`a` to `z` and `0` to `9` are letters and digits, since Git Bash may pass over another letter as it passes over a `(`)

- a. starts with a letter, `:` and `/` or `\`, as `C:/repo/x` does;
- b. starts with a letter, a digit or `.`, and holds none of `=`, `,`, `;`, `:`, `'` and `"`, as `pkg/x` and `../x` do; or
- c. starts with `~` or `$`: Git Bash leaves a word with `~` at its start alone, and a path with `$` is refused by the entry of the sdd CLI and
  by the rules on its folders, the two plugin variables excepted. An unquoted `~` is a form of C013-REQ-102.

The list names what passes, not what is refused, because Git Bash changes more than a leading `/`, and nobody has tested how these shapes
combine (Q-midslash-01 of CHG-013). A relative path of another shape, such as `_x/y` or `é/x`, is refused too; it passes when typed from its
drive letter on.

On other systems `/c/repo/x` is an ordinary path, and nothing changes.

### C018-REQ-105 — No start of Serena by an agent, and the data of `serena-config` outside the repository
- **Delta:** MODIFIED C002-REQ-517
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests, as a bare `sdd` command or through `node <path>/sdd.mjs`, `sdd serena-launch`, or `sdd serena-config` with a data-folder argument other than the option `--user-data` or a folder that resolves outside the current repository from each of its starts (Words), THEN THE bash guard SHALL, unless an earlier check (order of C018-IF-001) refuses the command first, deny it with rule `GUARD-BASH-001` and a reason that names the subcommand and what passes instead.
- **Rationale:** G-4; Q-scope-01 ("All four"); ideation §8, "Serena": `serena-launch` becomes a subcommand that agents may not run, as `install copilot` is. The words after `--` reach Serena unread (E-13, E-29), and whether the files of a folder can make Serena start a program was not examined (ideation §2, route 4); no agent text needs the subcommand. The host starts Serena from its own configuration, which the bash guard does not see (critic CR-10), so that start keeps working (G-6; ideation §4.2 item 6). `serena-config` keeps the rule of C002-REQ-517 (Q-guards-04 of CHG-002; C002-IF-008 §1.1) and is the one allowed writer of a fixed file outside the repository (critic CR-16 a; E-78 to E-82; non-goal 4); C002-REQ-515 and C002-REQ-516 stay (E-113). On Linux and macOS the sdd CLI resolves the data folder against the session folder after links (`src/cli/commands.ts` › `serenaDataDir()`, `src/cli.ts:6`), so a session folder that holds a link could make `sdd serena-config ../x` lie outside the repository from the folder as given and inside it from the folder that the sdd CLI uses, and have the configuration of Serena written into the repository; the folder is therefore read from both starts ("Words"; Q-linkgap-03), which only refuses more. What passes instead (G-7; texts in Interfaces): for `serena-launch`, that the host starts Serena; the fixed reason of a refused row names `install` today (E-131), and the list of what is allowed loses `serena-launch` (E-67, E-131). The allowed cases that flip: the ten `serena-launch` cases among the 197 of C013-TS-124, `BG-675` and `BG-768` (E-111). OpenCode: the generated rules deny `sdd serena-launch` in every form (E-124). Corpus cases: C018-REQ-110.
- **Stories:** C018-US-101, C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-105.1, C018-AC-105.2, C018-AC-105.3, C018-AC-105.4
- **Evidence:** E-113 — `.sdd/_living/CAP-cli-distribution.md:115` › `C002-REQ-517` (layer: grep); E-13 — `src/hooks/guard-bash.ts:237` › `serenaViolation` (the words after `--` are not read; layer: grep); E-131 — `src/hooks/guard-bash.ts:282` › `deniedCommand` (fixed reason of a `deny` row; layer: grep)

### C018-REQ-106 — No write to a name that git takes for a repository or for attributes
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF an Architect agent requests a write to a path whose last segment is `.git`, `HEAD` or `.gitattributes`, or that lies below a folder named `.git`, as written or after links are resolved, THEN THE path guard SHALL deny the write with rule `GUARD-PATH-001` and a message naming the path and the name.
- **Rationale:** G-3; Q-nestedrepo-01; ideation §8, "Names refused in writes", and §10, assumption "repository names": git takes a folder for a repository only through an entry `.git` or a file `HEAD` (C018-R-001 §1, §3), so `HEAD` closes a bare repository, which needs no name `.git` (critic CR-12). Git in the real repository reads a `.gitattributes` file on the way to a file, so an agent could choose for which of its files a program that the user has set up runs (critic CR-5; non-goal 5). A folder `head` on the way stays allowed, because it makes no repository (Q-nestedrepo-02). Names compare as "Names" above says. The writers make the folders on the way, so the rule meets a folder only through a file below it (E-104). One check in the core serves the three writers: the write tools of Claude Code, those of the sdd MCP server and those of Copilot (E-34 to E-36). OpenCode: a deny pattern for these names where a glob can hold it, else a row of the table of gaps (ideation §5; critic CR-11). C001-REQ-1103 stays (table above). No case of the path corpus holds these names today (E-108, E-109).
- **Stories:** C018-US-102
- **Priority:** Must
- **Acceptance:** C018-AC-106.1, C018-AC-106.2, C018-AC-106.3

### C018-REQ-107 — Gate commit refused while the change folder holds a repository
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd gate approve --commit` is requested while the change folder holds, at any depth, an entry named `.git` or a file or link named `HEAD`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-018` naming that entry, before it writes any file.
- **Rationale:** G-3; Q-nestedrepo-01 ("Refuse the commit"); Q-nestedrepo-02 ("File HEAD, any .git", `questions-log.md`): a folder named `head` is not refused. A repository that the commit recorded would be entered by a plain `git status` in the terminal of the user (ideation §2, route 3; C018-R-001 §3). The check holds for every caller, whoever made the entry (ideation §4.2 item 3), and names compare as "Names" above says. `.git` counts as a file or a folder, as the sdd CLI already reads it (E-107). The check runs with the preconditions, before the approval is recorded (E-24, E-106), so a refusal leaves the workspace unchanged; `ERR-CLI-018` takes a reason (E-119), and the message says to move the entry out (ideation §9). The hooks and the signing of the real repository still run (G-6). The requirement is ADDED beside C001-REQ-817, which C010-REQ-411 of CHG-010 modifies (table above; Context, Scope, "Later, CHG-010", item 3). No change folder holds such an entry today (E-108).
- **Stories:** C018-US-102
- **Priority:** Must
- **Acceptance:** C018-AC-107.1, C018-AC-107.2

### C018-REQ-108 — Living file of a lite change directly in `_living/`
- **Delta:** ADDED
- **Pattern:** unwanted-behaviour
- **Statement:** IF `sdd archive` is requested, with or without `--dry-run`, for a lite change whose `10-spec/spec.md` gives the frontmatter key `capability` a value that holds a `/`, a `\` or a `:`, THEN THE sdd CLI SHALL refuse with error `ERR-CLI-009`, naming the value among the unmet preconditions, before it writes any file.
- **Rationale:** G-5; Q-archivepath-01 ("In CHG-018, stay lite"); critic CR-1. The archive names the living file `CAP-<value>.md`, joins it to `.sdd/_living/` without a check and makes the folders on the way (E-125 to E-128), so a value with parts of a path would have a `.md` file written elsewhere in the repository or outside it, such as an instruction file that other sessions obey (ideation §2, route 5). The value is free text that agents write: the lite template has no such key, and no lint rule reads it (E-129). Without `/`, `\` and `:` the name is one segment, so the file lies directly in `_living/` (G-5). A full change takes the name from a folder name, which holds no separator (E-125; critic report, "Answers from round 2", item 2). The check joins the plan, whose unmet preconditions are thrown together as `ERR-CLI-009` before the first write, so `--dry-run` reports it too (E-130). C001-REQ-914, C001-REQ-917 and C005-REQ-112 stay (table above). The value of this change is `packaging-safety` (Context, "Living home").
- **Stories:** C018-US-102
- **Priority:** Must
- **Acceptance:** C018-AC-108.1, C018-AC-108.2

### C018-REQ-109 — Spellings that stay allowed
- **Delta:** MODIFIED C013-REQ-106
- **Pattern:** event-driven
- **Statement:** WHEN an Architect agent requests a command that no other requirement on the bash guard refuses and whose special characters stand only as rows of the table below say, THE bash guard SHALL allow the command.
- **Rationale:** The rationale of C013-REQ-106 holds (`.sdd/_archive/013-git-option-hole-in-the-command-filter/10-spec/spec.md`): every row was allowed before CHG-013, so the table is the limit of C013-REQ-101 to C013-REQ-103 and C018-REQ-104, not an extension, and row 13 is the reason that the replay for the sdd MCP server expects `allow` where the hooks refuse. Row 7 refers to the places of C018-REQ-104 and loses the example `sdd lint 001 --cwd /c/repo`, which lies at such a place now; row 12 loses the example with `sdd serena-launch`, which C018-REQ-105 refuses (critic CR-4; E-93, E-114). Of the 197 cases of C013-TS-124, `BG-360` (E-110) and the ten `serena-launch` cases of E-111 leave the list; `BG-076` and `BG-441` stay, because every fixture that decides them holds `src` and `src/a.ts` (critic CR-16 b; E-69 to E-74, E-77). The allowed cases outside the list that flip: `BG-671` to `BG-673` (E-98), `BG-675` and `BG-768` (E-111). The rows admit spellings, not the words that C018-REQ-101 and C018-REQ-103 refuse: on Windows a `--cwd` word, a ripwire path word or an ast-grep path word that the bash guard cannot resolve ("Words") is refused whatever row its spelling fits, as `sdd lint 001 --cwd C:/work/notes.` and `ripwire src. --hotspots` are, so no row allows such a word. Each row of a scenario that the tests read needs a corpus case with the same command and decision (E-114). The check of G-6: C018-NFR-001.
- **Stories:** C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-109.1, C018-AC-109.2, C018-AC-109.3
- **Evidence:** E-93 — `.sdd/_living/CAP-packaging-safety.md:1266` › `C013-REQ-106` (row 7 and its examples; layer: grep); E-114 — `.sdd/_living/CAP-packaging-safety.md:1271` › `C013-REQ-106` (row 12 and its example; layer: grep); E-110 — `tests/guards/bash-corpus.json:3164` › `BG-360` (one of the 197; layer: grep); E-70 — `tests/guards/bash-corpus.test.ts:123` › `C013-TS-124` (asserts that none of the 197 is refused; layer: grep)

| Row | Command | Allowed spelling | Examples |
|---|---|---|---|
| 1 | Bash | every character in single quotes, except what row 9 of C013-REQ-102 refuses | `git grep x -- '*.ts'`, `ast-grep run --pattern 'f($A)' --lang ts`, `git log --grep='$(x)'` |
| 2 | Bash | in double quotes every character, except what rows 1, 3 and 9 of C013-REQ-102 and C001-REQ-1107 refuse | `git log --grep="why? {a,b} #1"`, `git log --format="%h %s"` |
| 3 | Bash | an escaped character, except what row 9 of C013-REQ-102 and C001-REQ-1107 refuse | `git grep x -- \*.ts`, `sdd change stop 001 --reason "costs \$5"` |
| 4 | Bash | a `$` that rows 1 and 2 of C013-REQ-102 do not name, such as one before a blank, a full stop, a closing quote or the end of the word | `git grep "foo$"`, `git log --grep="5 $ a day"` |
| 5 | Bash | a brace group without `,` and `..`, also with `..` between two groups | `git show HEAD@{1}`, `git diff HEAD@{2}..HEAD@{1}` |
| 6 | Bash | `~`, `#` and `=` inside a word, except where row 6 of C013-REQ-102 names the `~`; `%`, `^`, `!` and `@` anywhere, except behind a `$` as row 1 of C013-REQ-102 says; `,` outside a brace group | `git show HEAD~1`, `git show HEAD^`, `git log --format=%h,%s` |
| 7 | Bash on Windows | at any other place than those of C018-REQ-104: a leading `/`, and a `/` behind another character inside a word; at those places a path that cases a to c below that table name. Git Bash changes a part of these words too (S-09, letter E, and D-004 of CHG-013); that can spoil a search or a text, and the bash guard judges none of them as a path | `git grep '/api'`, `git grep '(/x)'` |
| 8 | Bash | the two exceptions of C013-REQ-102 | `node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001` |
| 9 | `git` | an option that only looks like a refused one; `-O` and `-o` joined behind other short options where they write nothing and start nothing (C013-REQ-101, rows 3 and 4); the options that start `gpg` to check a signature (Q-signature-01 of CHG-013) | `git log -SOAuth`, `git grep -eOAuth x`, `git log --oneline`, `git grep --only-matching x`, `git log --extended-regexp --grep=x`, `git diff --no-ext-diff`; `git diff -pOorder.txt`, `git ls-files -co`; `git log --show-signature`, `git log '--format=%G?'` |
| 10 | PowerShell | a title or note in quotes without a form of C013-REQ-103; its rows 11 to 13 and 16 name none where the first word is not `sdd` | `sdd change new "Export"`, `sdd change new "it’s done"`, `sdd change new "R & D"`, `node C:/p/scripts/sdd.mjs change new "R&D"`, `sdd change stop 001 --reason 'costs $5'`, `sdd change stop 001 --reason "done to 80%"` |
| 11 | PowerShell | outside quotes the characters on the list of C013-REQ-103, except where one of its rows names them | `sdd lint 001 --cwd C:/work/Prüfung/repo`, `sdd lint 001 --cwd C:\PROGRA~1\repo` |
| 12 | PowerShell | a `\` at the end of a word without white space; the word `--` in quotes | `sdd status --cwd C:\repo\` |
| 13 | command tool of the sdd MCP server | every form of C013-REQ-102, C013-REQ-103 and C018-REQ-104: the server starts the program with the words as read, and white space at both ends of the command is no part of them | `git grep x -- *.ts` |

### C018-REQ-110 — Corpus cases for the new risks
- **Delta:** MODIFIED C002-REQ-607
- **Pattern:** ubiquitous
- **Statement:** THE guard corpora SHALL contain cases for a bare `sdd` command, `node --version`, a `..` segment that leaves `.sdd/`, a symbolic link from `.sdd/` to a folder outside it, output redirection inside an allowlisted command, a PowerShell command line, an allowlisted command whose option writes a file outside `.sdd/` (`git diff --output=<file>`), one case for each `sdd` subcommand that writes files, one case for each `sdd` subcommand that writes files with the option `--cwd` naming a folder outside the repository root, one case of a writing `sdd` subcommand with `--cwd` naming a folder inside the repository root, for `sdd serena-config` one case with the option `--user-data`, one with a folder outside the current repository and one with a folder inside it, and for `sdd serena-launch` one case in Bash and one in PowerShell for each of the bare `sdd` form and the `node <path>/sdd.mjs` form.
- **Rationale:** The reasons of C002-REQ-607 hold (`.sdd/_archive/002-multi-platform-targets/10-spec/20-capabilities/CAP-06-cross-target-verification/requirements.md`): replay cases for the risks of CHG-002. The expected decisions are now those of C018-REQ-105 for the Serena cases, so every `serena-launch` case is refused, and those of C018-REQ-101 for the `--cwd` cases. The `serena-launch` cases that C002-TS-610 and the corpus format test expect allowed change to refused (E-121). The four `serena-launch` cases are the check of G-4. The cases of the other rules of this change: C018-NFR-001.
- **Stories:** C018-US-103
- **Priority:** Must
- **Acceptance:** C018-AC-110.1
- **Evidence:** E-121 — `.sdd/_living/CAP-cross-target-verification.md:275` › `C002-REQ-607` (rows of `serena-launch` expect `allow`; layer: grep); E-111 — `tests/guards/bash-corpus.json:3369` › `BG-381` (the allowed `serena-launch` cases; layer: grep)

## Acceptance

**Reading the scenarios.** "Denied with rule R" means that the caller refuses the call and that its message starts with R; "allowed", that it
lets the call run. "The reason" is the text between "denied —" and "Allowed:" (C013-AC-105.1); "row N of the refusal texts" is row N of the
table "Refusal texts" (Interfaces), its placeholders filled as that section says, a folder named as the reasons of today name one. For the
command tool of the sdd MCP server the session folder is the folder from which the server finds its root (E-31).

**Systems.** Every row runs on REF-WIN at the final commit; no row needs another system, nor a runner that only runs pushed commits
(C018-DOD-012). The value of the column "system" says how a row runs:

- **Windows:** as REF-WIN decides it, short names, junctions and the real letter case of NTFS included.
- **Linux:** bash guard rows only, through the option `windows: false` of C013-IF-001, which turns off step 2 of C018-IF-001 as a system
  other than Windows does, and which gives a `--cwd` word, the search for the workspace root, the data folder of `sdd serena-config` and
  the script word of `node <path>/sdd.mjs` their second start, the session folder after links (Requirements, "Words"; Q-linkgap-02,
  Q-linkgap-03), as Linux and macOS do (C018-TS-156 to C018-TS-160). `ambiguousWindowsPath()` reads
  the platform of the process, not the option, so a Linux row holds no word that it flags, except a web address, which row 6 of the
  refusal texts refuses before that function is read (C018-TS-150).
- **any system:** the spelling of the row exists in the fixture only as the row writes it (Fixtures, `{cased}` and the change folder
  `018-x`), so no real reading gives the name back in another spelling and only the comparison of names (Requirements, "Names") can refuse
  the row. That the comparison gives the same result whatever platform the process reports is C018-TS-148 and C018-TS-149 (unit).

**Fixtures.** Data only. The tests build them in a temporary folder outside the repository and give each row to the code of the guards, or to a
built sdd CLI, in that folder. No row is typed in a live session or given to the guard of a session (ideation §8).

- **The guard fixture** extends that of `tests/guards/forms.ts` (E-74). `{repo}` is its repository root and holds `.git/`; `.sdd/` with the
  change folders `001-x` and `018-x`, the folder `018-x/nested/.git/` and the link `018-x/lnk` to it, and `copy/`, which holds a `.sdd/` of its
  own with the change folder `002-y` (a workspace below `.sdd/`); `src/` with the file `src/a.ts`; `lib/`; `app/[id]/`; `docs/.sdd-notes/`;
  `agent-memory/`; `.claude/plugins/` and `.claude/agent-memory/architect-sdd-cartographer/`; the links `link-out` to `{outside}`,
  `link-sdd` to `{repo}/.sdd`, `link-lib` to `{repo}/lib` and `link-id` to `{repo}/app/[id]`. `{top}` is the temporary folder that holds
  `{repo}` and the folders beside it. `{top}` is a real path: the test takes the real path of its temporary folder, as
  `tests/guards/bash-corpus.test.ts` does (`realpathSync.native()`), since that folder may lie below a link (`os.tmpdir()` on macOS lies below
  `/var`, a link to `/private/var`) or be written with a short name on Windows. So `{repo}` as written is its own real path, and a session
  folder reaches the repository through a link only where a row names one. Beside `{repo}` lie the link `{repo}-link` to `{repo}`, as in
  that test; `{outside}`, which holds `fx-data/` and the link `to-repo` to `{repo}/src`; `{other}`, the
  folder `other-repo` with a `.sdd/` of its own, so that `../other-repo` names it from `{repo}`; and `{lone}`, which holds
  `.claude/agent-memory/x/` and no `.sdd/` on the way up. `{top}` holds no folder `src`. Links are junctions on Windows and symbolic links
  elsewhere. `/c/repo` names no folder of the fixture, and `{repo}` and `{top}` hold no entry `missing` or `fx-data`. The test of a row
  of C018-TS-154, C018-TS-156, C018-TS-158 or C018-TS-159 adds to `{repo}` only the links of its own row, if the row names any, and
  removes them after the row.
- **`{cased}`** lies beside `{repo}` and holds no folder `.sdd`, `.claude` or `agent-memory` in any spelling. The test of a row marked "any
  system" makes in a new `{cased}` only the folders of its own row, such as `{cased}/.Sdd/001-x`. The change folder `018-x` holds at its top no
  entry whose name counts as `.git`, `HEAD` or `.gitattributes`, so the paths of the rows of C018-TS-127 marked "any system" do not exist.
- **Spellings** (Requirements, "Names"): `{ZWSP}` (U+200B) and `{SHY}` (U+00AD) are default-ignorable characters; `ſ` (U+017F) and `ı`
  (U+0131) are letters outside ASCII whose simple uppercase is `S` and `I`; `{SP}` is a blank at the end of a segment; `{short .sdd}` and
  `{short .git}` are the 8.3 short names that Windows gives `{repo}/.sdd` and `{repo}/.sdd/018-x/nested/.git`; `{repo//}` is `{repo}` with
  `//` in place of the `/` after its drive letter, as `C://x/repo` stands for `C:/x/repo` (Windows rows only); `{\\?\repo}` is `{repo}` with
  `\` in place of each `/` and the prefix `\\?\` before its drive letter, as `\\?\C:\x\repo` stands for `C:/x/repo` (Windows rows only).
- **Host capabilities.** A row with `{short .sdd}` or `{short .git}` needs a volume that makes 8.3 short names in the temporary folder. The
  row "a symbolic link "HEAD" to the file "notes.md"" of C018-TS-130 needs a file symbolic link, since a junction points only to a folder:
  Windows makes one with Developer Mode on or for an elevated process (glossary, "Host capability", `file-symlink`). Every other link is a
  junction and needs neither. The run of C018-DOD-001 is on REF-WIN with Developer Mode on or elevated, its temporary folder on a volume
  that makes 8.3 short names, as the replay of C002-REQ-634 is. On another machine a test that cannot make such an entry reports its row as
  skipped, with the scenario, the row and the cause in the test report; in the run of C018-DOD-001 a skipped row fails that item.
- **A change ready for G2** is the fixture of C001-TS-819: a git repository whose change `001` (folder `.sdd/001-x`) passes every
  precondition of `sdd gate approve 001 10-spec --commit`, with nothing staged.

#### C018-AC-101.1 — An agent folder as `--cwd` is refused for every subcommand and every caller

```gherkin
Scenario Outline: C018-TS-101 — the folder ".sdd", a folder below it and a memory folder, for writing and reading subcommands
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is denied with rule GUARD-BASH-001
  And the reason names the folder "<folder>"
  Examples:
    | shell      | command                                                                            | folder                                                 |
    | Bash       | sdd status --write --cwd {repo}/.sdd                                               | {repo}/.sdd                                            |
    | Bash       | sdd status --cwd {repo}/.sdd                                                       | {repo}/.sdd                                            |
    | Bash       | sdd trace 001 --write --cwd .sdd/001-x                                             | {repo}/.sdd/001-x                                      |
    | Bash       | sdd lint 001 --cwd .sdd/001-x                                                      | {repo}/.sdd/001-x                                      |
    | Bash       | sdd lint 001 --cwd .sdd/missing                                                    | {repo}/.sdd/missing                                    |
    | Bash       | sdd id next TS --change 001 --cwd .claude/agent-memory/architect-sdd-cartographer  | {repo}/.claude/agent-memory/architect-sdd-cartographer |
    | Bash       | sdd gate show 001 10-spec --cwd {repo}/.claude/agent-memory                        | {repo}/.claude/agent-memory                            |
    | Bash       | sdd lint 001 --cwd .sdd/copy                                                       | {repo}/.sdd/copy                                       |
    | Bash       | sdd trace 001 --write --cwd .sdd/copy                                              | {repo}/.sdd/copy                                       |
    | Bash       | sdd status --cwd {other}/.sdd                                                      | {other}/.sdd                                           |
    | Bash       | sdd lint 001 --cwd=.sdd/001-x                                                      | {repo}/.sdd/001-x                                      |
    | Bash       | sdd lint 001 --cwd {repo} --cwd .sdd/001-x                                         | {repo}/.sdd/001-x                                      |
    | Bash       | node C:/p/scripts/sdd.mjs lint 001 --cwd .sdd/001-x                                | {repo}/.sdd/001-x                                      |
    | PowerShell | sdd lint 001 --cwd .sdd/001-x                                                      | {repo}/.sdd/001-x                                      |
    | PowerShell | node C:/p/scripts/sdd.mjs status --write --cwd {repo}\.sdd                         | {repo}/.sdd                                            |
```

The first row is the command of `BG-360` (E-110), which flips from allowed to refused.

```gherkin
Scenario Outline: C018-TS-102 — spellings of an agent folder as "--cwd" (fixture data)
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | system  | caller                                 | spelling                    | command                                        |
    | Windows | the Claude Code hook                   | letter case                 | sdd lint 001 --cwd {repo}/.SDD/001-x           |
    | any system | the Claude Code hook                | letter case                 | sdd lint 001 --cwd {cased}/.Sdd/001-x          |
    | any system | the Claude Code hook                | letter case                 | sdd status --cwd {cased}/.CLAUDE/Agent-Memory/x |
    | Windows | the Claude Code hook                   | ".." segments               | sdd lint 001 --cwd src/../.sdd/001-x           |
    | Windows | the Claude Code hook                   | link                        | sdd lint 001 --cwd link-sdd/001-x              |
    | Windows | the Claude Code hook                   | short name                  | sdd lint 001 --cwd {repo}/{short .sdd}/001-x   |
    | Windows | the Claude Code hook                   | trailing "."                | sdd lint 001 --cwd {repo}/.sdd./001-x          |
    | Windows | the command tool of the sdd MCP server | default-ignorable character | sdd lint 001 --cwd {repo}/.s{ZWSP}dd/001-x     |
    | any system | the command tool of the sdd MCP server | default-ignorable character | sdd status --cwd {cased}/.claude/agent{SHY}-memory/x |
    | any system | the command tool of the sdd MCP server | letter outside ASCII  | sdd lint 001 --cwd {cased}/.ſdd/001-x          |
```

The rows with a default-ignorable character or a letter outside ASCII go to the sdd MCP server, which refuses no form alone (C018-REQ-109,
row 13), so the comparison of names is what refuses them. A reading subcommand may take `{cased}`, which lies outside the repository, so in
the rows marked "any system" only the test for an agent folder refuses.

```gherkin
Scenario Outline: C018-TS-148 — the names of an agent folder compare alike on every platform (unit)
  Given the comparison of names of C018-COMP-001, loaded in three Node processes on REF-WIN whose "process.platform" reports "win32", "linux" and "darwin"
  When each process compares the segment "<segment>" with the name "<name>"
  Then each of the three gives "<result>"
  Examples:
    | segment           | name         | result   |
    | .sdd              | .sdd         | match    |
    | .Sdd              | .sdd         | match    |
    | .SDD              | .sdd         | match    |
    | .CLAUDE           | .claude      | match    |
    | Agent-Memory      | agent-memory | match    |
    | .ſdd              | .sdd         | match    |
    | .s{ZWSP}dd        | .sdd         | match    |
    | agent{SHY}-memory | agent-memory | match    |
    | .sdd-notes        | .sdd         | no match |
    | sdd               | .sdd         | no match |
    | .claude-x         | .claude      | no match |
    | agent_memory      | agent-memory | no match |
```

A comparison that folds letter case on Windows only, as `pathKey()` does (E-100), fails the rows with `.Sdd`, `.SDD`, `.CLAUDE` and
`Agent-Memory` in the processes that report "linux" and "darwin".

```gherkin
Scenario Outline: C018-TS-156 — on Linux a "--cwd" word that lies in an agent folder only from the session folder after links is refused
  Given the guard fixture on Linux, where "{repo}" holds the link "<link>" to "<target>", and "<target>" holds the link "in-id" to "{repo}/app/[id]", with the session folder "{repo}/<link>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row 1 of the refusal texts, with the folder "<folder>"
  Examples:
    | link        | target                 | command                                                  | folder                      |
    | link-claude | {repo}/.claude/plugins | sdd status --cwd in-id/../../agent-memory                | {repo}/.claude/agent-memory |
    | link-claude | {repo}/.claude/plugins | sdd trace 001 --write --cwd in-id/../../agent-memory     | {repo}/.claude/agent-memory |
    | link-001    | {repo}/.sdd/001-x      | node C:/p/scripts/sdd.mjs lint 001 --cwd in-id/../..     | {repo}/.sdd                 |
```

Each word holds the link `in-id` followed by `..`, so that its readings part (C018-IF-001, "Starts"):

| Reading of the `--cwd` word | Rows 1 and 2 | Row 3 |
|---|---|---|
| as written and after links, from the session folder as given | `{repo}/agent-memory` | `{repo}` |
| physical: from the session folder after links, `in-id` resolved to `{repo}/app/[id]` before the `..` that follow it | `{repo}/agent-memory` | `{repo}` |
| as written and after links, from the session folder after links (the second start) | `{repo}/.claude/agent-memory` | `{repo}/.sdd` |

Only the second start reaches an agent folder: the sdd CLI on Linux and macOS applies the `..` lexically to its own folder, the session
folder after links (`src/cli.ts:6`, `src/cli/run.ts:151`), and works in the folder of the last line of the table. A test that reads the word from the
session folder as given only, its physical reading included, allows the three rows and fails here. `{repo}/agent-memory` lies in no
agent folder, since its parent is no `.claude`. `{repo}/.claude/plugins` lies in no agent folder, so the bare `sdd` passes step 3 of
C018-IF-001 in the first two rows. In the last row the session folder lies in an agent folder after links, so only the `node` form passes
step 3; the workspace root found from its `--cwd`, from `{repo}` and from `{repo}/.sdd`, is `{repo}` both times, and step 5 refuses the
`--cwd`. The rows go to the Claude Code hook only, since the session folder of the sdd MCP server is its repository root (E-31). Where
corpus cases of these rows run, and how a replay treats their session folder, is left to the plan.

#### C018-AC-101.2 — The reason names the folder and what passes instead

```gherkin
Scenario Outline: C018-TS-103 — "--change" in place of a change folder, the full ID for "sdd task set"
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts, with the subcommand "<subcommand>" and the folder "<folder>"
  Examples:
    | command                                           | row | subcommand | folder            |
    | sdd lint 001 --cwd .sdd/001-x                     | 1   | lint       | {repo}/.sdd/001-x |
    | sdd id next TS --cwd .sdd/018-x                   | 1   | id next    | {repo}/.sdd/018-x |
    | sdd task set T-001 --status done --cwd .sdd/018-x | 2   | task set   | {repo}/.sdd/018-x |
```

```gherkin
Scenario Outline: C018-TS-104 — the command typed as the reason says passes
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | refused before                                    | command                               |
    | sdd lint 001 --cwd .sdd/001-x                     | sdd lint 001                          |
    | sdd id next TS --cwd .sdd/018-x                   | sdd id next TS --change 018           |
    | sdd task set T-001 --status done --cwd .sdd/018-x | sdd task set C018-T-001 --status done |
```

#### C018-AC-101.3 — Folders outside agent folders keep the rule of today, read from each start of the `--cwd` word, and on Windows a word that the guard cannot resolve is refused for every subcommand

```gherkin
Scenario Outline: C018-TS-105 — no agent folder: a writing subcommand inside the repository, a reading one anywhere
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | shell      | command                                                         |
    | Bash       | sdd trace 001 --write --cwd {repo}                              |
    | Bash       | sdd trace 001 --write --cwd {repo}/src                          |
    | Bash       | sdd id next TS --change 001 --cwd src                           |
    | PowerShell | sdd change new "Export" --profile lite --cwd src                |
    | Bash       | node C:/p/scripts/sdd.mjs lint 001 --cwd {outside}              |
    | Bash       | sdd status --cwd {other}                                        |
    | Bash       | sdd status --cwd {repo}/.claude                                 |
    | Bash       | sdd status --cwd {repo}/.claude/plugins                         |
    | Bash       | sdd status --cwd {repo}/agent-memory                            |
    | Bash       | sdd status --cwd {repo}/docs/.sdd-notes                         |
    | Bash       | node C:/p/scripts/sdd.mjs trace 001 --write -- --cwd .sdd/001-x |
```

```gherkin
Scenario Outline: C018-TS-106 — the refusals of today keep their number and reason, and row 4 holds for a reading subcommand on Windows
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts
  Examples:
    | shell      | command                                                                   | row |
    | Bash       | sdd change stop 001 --reason x --cwd {other}                              | 3   |
    | Bash       | sdd archive 001 --cwd {other}                                             | 3   |
    | Bash       | sdd init --cwd {outside}                                                  | 3   |
    | Bash       | sdd init --cwd={outside}                                                  | 3   |
    | Bash       | node C:/p/scripts/sdd.mjs task set C002-T-001 --status done --cwd {other} | 3   |
    | PowerShell | sdd gate approve 001 G1 --cwd {other}                                     | 3   |
    | Bash       | sdd trace 001 --write --cwd ../other-repo                                 | 3   |
    | Bash       | sdd trace 001 --write --cwd {repo}/link-out                               | 3   |
    | Bash       | sdd trace 001 --write --cwd                                               | 4   |
    | Bash       | sdd lint 001 --cwd .sdd/001-x \| head -5                                  | 1   |
    | Bash       | sdd lint 001 --cwd {outside}/x.                                           | 4   |
    | PowerShell | sdd status --cwd src.                                                     | 4   |
```

The row with a pipe keeps `GUARD-BASH-001` before a pipe, as Requirements, "Codes", gives it for C018-REQ-101. The last two
rows are a reading subcommand whose `--cwd` lies in no agent folder and is a word that the bash guard cannot resolve (Requirements,
"Words"): `{outside}/x.` outside the repository, `src.` inside it, which Windows opens as the existing folder `src`. They run on Windows
(Systems), where `ambiguousWindowsPath()` flags both words, and their reason is row 4 with the word as read.

```gherkin
Scenario Outline: C018-TS-157 — on Linux a "--cwd" word of a writing subcommand must lie inside the repository from both starts
  Given the guard fixture on <system>, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is <result>
  Examples:
    | system  | session         | command                                | result                                                                                |
    | Linux   | {repo}/link-out | sdd trace 001 --write --cwd ..         | denied with rule GUARD-BASH-001, and the reason is row 3 of the refusal texts, with the folder "{top}" |
    | Linux   | {repo}/link-out | sdd archive 001 --cwd ..               | denied with rule GUARD-BASH-001, and the reason is row 3 of the refusal texts, with the folder "{top}" |
    | Windows | {repo}/link-out | sdd trace 001 --write --cwd ..         | allowed                                                                               |
    | Linux   | {repo}/link-out | sdd status --cwd ..                    | allowed                                                                               |
    | Linux   | {repo}/link-out | sdd trace 001 --write --cwd {repo}/src | allowed                                                                               |
    | Linux   | {repo}/link-lib | sdd trace 001 --write --cwd ../src     | allowed                                                                               |
    | Linux   | {repo}-link     | sdd trace 001 --write --cwd {repo}-link/src | allowed                                                                          |
    | Linux   | {repo}-link     | sdd trace 001 --write --cwd src        | allowed                                                                               |
    | Linux   | {repo}-link/src | sdd archive 001 --cwd {repo}-link/lib  | allowed                                                                               |
```

`link-out` is the link of the guard fixture to `{outside}`, and `link-lib` the one to `{repo}/lib`. From the session folder as given,
`{repo}/link-out`, the word `..` names `{repo}`, the repository root, also after links; from that folder after links, `{outside}`, it names
`{top}`, outside the repository, where the sdd CLI works on Linux and macOS (Requirements, "Words"; Q-linkgap-02). So the Linux rows with
`..` and a writing subcommand are refused, and a test that reads the word from the folder as given only allows them and fails here. The
repository root itself is found from the session folder as given, as today (C002-IF-008 §1.1 rule 3), so it is `{repo}`. The Windows row runs with
`windows` true, where the guard reads the word from the session folder as given only (C018-IF-001, "Starts", "Windows"), so the same
command passes; it checks what the guard decides there, not the folder in which the sdd CLI works on Windows, which no record of this change
shows. Rows 4 to 6 show what keeps working: a
reading subcommand outside the repository (non-goal 4), a word that names a folder in full, and a link in the session folder whose two
starts give the same folder, `{repo}/src`. The last three rows reach the repository through the link `{repo}-link` (Fixtures), which leads
to the root as `/tmp`, a link to `/private/tmp` on macOS, leads to a repository below it: the root found from the session folder as given
is `{repo}-link`, its real path is `{repo}`, and the second start is `{repo}` or `{repo}/src`. A `--cwd` inside the repository passes, an
absolute one written through the link as well as a relative one (C018-IF-001, "Starts", "Root"). A test that compares the lexical reading
of an absolute word from the second start with the real path of the root refuses the rows with `{repo}-link/src` and `{repo}-link/lib`
and fails here. The rows go to the Claude Code hook only, as those of C018-TS-156.

#### C018-AC-102.1 — In a session folder that lies in an agent folder every other command is refused

```gherkin
Scenario Outline: C018-TS-107 — a session in a change folder or a memory folder loses git, ripwire, ast-grep, the bare "sdd" and the version probes
  Given the guard fixture, with the session folder "<session>"
  When <caller> gets the <shell> command "<command>"
  Then the command is denied with rule <rule>
  And the reason is row 5 of the refusal texts, with the session folder "<session>"
  Examples:
    | session                                                | caller                 | shell      | command                                             | rule           |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | sdd status                                          | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | git status                                          | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | ripwire --hotspots --top-k=5                        | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | ast-grep run --pattern 'f($A)' --lang ts {repo}/src | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | node --version                                      | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | git --version                                       | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | Bash       | git status \| head -5                               | GUARD-BASH-002 |
    | {repo}/.sdd/001-x                                      | the Claude Code hook   | PowerShell | sdd status                                          | GUARD-BASH-001 |
    | {repo}/.sdd/001-x                                      | the Copilot guard hook | PowerShell | sdd lint 001                                        | GUARD-BASH-001 |
    | {repo}/.sdd                                            | the Claude Code hook   | Bash       | git log --oneline                                   | GUARD-BASH-001 |
    | {repo}/.claude/agent-memory/architect-sdd-cartographer | the Claude Code hook   | Bash       | git log --oneline                                   | GUARD-BASH-001 |
    | {repo}/.claude/agent-memory/architect-sdd-cartographer | the Claude Code hook   | Bash       | ripwire {repo}/src --hotspots                       | GUARD-BASH-001 |
```

```gherkin
Scenario Outline: C018-TS-108 — spellings of an agent folder as the session folder (fixture data)
  Given the guard fixture on <system>, which holds the folder "<session>", with that folder as the session folder
  When the Claude Code hook gets the Bash command "git status"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | system  | spelling                    | session                                                |
    | Windows | letter case                 | {repo}/.SDD/001-x                                      |
    | any system | letter case              | {cased}/.Sdd/001-x                                     |
    | Windows | letter case                 | {repo}/.CLAUDE/AGENT-MEMORY/architect-sdd-cartographer |
    | Windows | link                        | {repo}/link-sdd/001-x                                  |
    | Windows | short name                  | {repo}/{short .sdd}/001-x                              |
    | any system | default-ignorable character | {cased}/.s{ZWSP}dd/001-x                         |
    | any system | letter outside ASCII     | {cased}/.ſdd/001-x                                     |
```

```gherkin
Scenario Outline: C018-TS-146 — where an earlier check refuses first, its code and reason stand in a session in an agent folder
  Given the guard fixture on <system>, with the session folder "{repo}/.sdd/001-x"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And the reason is <reason>, not row 5 of the refusal texts
  Examples:
    | system  | earlier check                        | command                          | rule           | reason                            |
    | Linux   | step 1, a compound command           | git status; git log --oneline    | GUARD-BASH-002 | the reason of C013-REQ-105, row 1 |
    | Windows | step 2, a path that Git Bash changes | node /c/p/scripts/sdd.mjs status | GUARD-BASH-001 | reason 2 of C013-IF-001           |
```

#### C018-AC-102.2 — The `node` form passes only with a workspace root and a script word in no agent folder

```gherkin
Scenario Outline: C018-TS-109 — the workspace root that the sdd CLI finds decides the "node" form
  Given the guard fixture, with the session folder "<session>"
  When <caller> gets the <shell> command "<command>"
  Then the command is <result>
  Examples:
    | caller                                 | session                                                | shell      | command                                         | result                          |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs status                | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs trace 001 --write     | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs lint 001 --cwd {repo} | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs status \| head -n 5   | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/001-x                                      | Bash       | node C:/p/scripts/sdd.mjs status \| head -n 5 notes.md | denied with rule GUARD-BASH-002, and the reason is not row 5 of the refusal texts |
    | the Claude Code hook                   | {repo}/.sdd                                            | Bash       | node C:/p/scripts/sdd.mjs lint 001              | allowed                         |
    | the Claude Code hook                   | {repo}/.claude/agent-memory/architect-sdd-cartographer | PowerShell | node C:/p/scripts/sdd.mjs lint 001              | allowed                         |
    | the Copilot guard hook                 | {repo}/.sdd/001-x                                      | PowerShell | node C:/p/scripts/sdd.mjs lint 001              | allowed                         |
    | the Claude Code hook                   | {repo}/.sdd/copy                                       | Bash       | node C:/p/scripts/sdd.mjs status                | denied with rule GUARD-BASH-001 |
    | the Claude Code hook                   | {repo}/.sdd/copy/.sdd/002-y                            | Bash       | node C:/p/scripts/sdd.mjs status                | denied with rule GUARD-BASH-001 |
    | the Claude Code hook                   | {lone}/.claude/agent-memory/x                          | Bash       | node C:/p/scripts/sdd.mjs status                | denied with rule GUARD-BASH-001 |
    | the command tool of the sdd MCP server | {repo}/.sdd/copy                                       | Bash       | git status                                      | denied with rule GUARD-BASH-001 |
    | the command tool of the sdd MCP server | {repo}/.sdd/001-x                                      | Bash       | git status                                      | allowed                         |
```

The last two rows: a server started in `{repo}/.sdd/copy` has its root there, inside an agent folder; one started in `{repo}/.sdd/001-x`
finds the root `{repo}` (E-31). The two rows with a pipe follow C018-IF-001, "A pipe in a session folder that lies in an agent folder": step 3
judges the first command only, so the `node` form passes it, and step 4 admits `head -n 5`, a pipe-only entry, but refuses `head -n 5
notes.md`, which names a path word, with today's reason of that step. A first command other than the `node` form before a pipe is refused at
step 3 with row 5 (C018-TS-107).

```gherkin
Scenario Outline: C018-TS-158 — on Linux the workspace root of the "node" form is looked for from the session folder as given and after links
  Given the guard fixture on <system>, where "{repo}" holds the link "<link>" to "<target>", with the session folder "{repo}/<link>"
  When the Claude Code hook gets the Bash command "node C:/p/scripts/sdd.mjs status"
  Then the command is <result>
  Examples:
    | system  | link     | target                      | result                                                                                                |
    | Linux   | link-y   | {repo}/.sdd/copy/.sdd/002-y | denied with rule GUARD-BASH-001, and the reason is row 5 of the refusal texts, with the session folder "{repo}/link-y" |
    | Windows | link-y   | {repo}/.sdd/copy/.sdd/002-y | allowed                                                                                               |
    | Linux   | link-001 | {repo}/.sdd/001-x           | allowed                                                                                               |
```

Both session folders lie in an agent folder after links, so only the `node` form passes step 3 of C018-IF-001, with a workspace root in no
agent folder. Looked for upward from `{repo}/link-y` as given, the first folder that holds `.sdd/` is `{repo}`; from that folder after
links, `{repo}/.sdd/copy/.sdd/002-y`, it is `{repo}/.sdd/copy`, the root that the sdd CLI uses on Linux and macOS, which lies in an agent
folder. So the Linux row is refused (Requirements, "Words"; Q-linkgap-02), and a test that looks from the folder as given only allows it and
fails here. The Windows row runs with `windows` true, where the guard looks for the root from the session folder as given only
(C018-IF-001, "Starts", "Windows"), so the root is `{repo}` and the command passes; it checks what the guard decides there, not the root
that the sdd CLI uses on Windows, which no record of this change shows.
From `{repo}/link-001` both starts give `{repo}`, so a link in the session folder refuses nothing by itself. The rows go to the Claude Code
hook only, as those of C018-TS-156; the sdd MCP server finds its root from the folder in which it starts (E-31), as the last two rows of
C018-TS-109 show.

```gherkin
Scenario Outline: C018-TS-159 — on Linux the script word of the "node" form must lie in no agent folder from the session folder as given and after links
  Given the guard fixture on Linux, where "{repo}" holds the link "<link>" to "<target>", and "<target>" holds the link "in-id" to "{repo}/app/[id]", with the session folder "{repo}/<link>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is <result>
  Examples:
    | link        | target                 | command                                                    | result                          |
    | link-claude | {repo}/.claude/plugins | node in-id/../../agent-memory/sdd.mjs status               | denied with rule GUARD-BASH-001 |
    | link-claude | {repo}/.claude/plugins | node in-id/../../agent-memory/sdd.mjs status \| head -n 5  | denied with rule GUARD-BASH-002 |
    | link-lib    | {repo}/lib             | node ../.claude/plugins/architect/scripts/sdd.mjs status   | allowed                         |
```

In the first two rows the script word reads `{repo}/agent-memory/sdd.mjs` from the session folder as given, as written and after links,
and also physically, where `in-id` is resolved to `{repo}/app/[id]` before the `..` that follow it; none of these lies in an agent folder.
From the session folder after links, `{repo}/.claude/plugins`, the second start, it reads `{repo}/.claude/agent-memory/sdd.mjs`, the file
that `node` loads on Linux and macOS (Requirements, "Words"; Q-linkgap-03). So the rows are refused (C013-REQ-109, with the code of a pipe
in the second row), and a test that reads the script word from the session folder as given only, its physical reading included, allows
them and fails here. The session folder lies in no agent folder, so step 3 of C018-IF-001 gives the refusal of C013-REQ-109, not row 5.
The last row is a link in the session folder whose two starts give the same file, `{repo}/.claude/plugins/architect/scripts/sdd.mjs`,
which lies in no agent folder. The rows go to the Claude Code hook only, as those of C018-TS-156.

#### C018-AC-102.3 — In a session folder that lies in no agent folder nothing changes

```gherkin
Scenario Outline: C018-TS-110 — sessions in the repository, beside agent folders and without a workspace
  Given the guard fixture, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | session                | command                                  |
    | {repo}                 | sdd status                               |
    | {repo}                 | git status                               |
    | {repo}/src             | ast-grep run --pattern 'f($A)' --lang ts . |
    | {repo}/.claude         | git log --oneline                        |
    | {repo}/.claude/plugins | git status                               |
    | {repo}/docs/.sdd-notes | git status                               |
    | {repo}/agent-memory    | node --version                           |
    | {outside}              | git status                               |
    | {outside}              | sdd status                               |
```

#### C018-AC-102.4 — OpenCode names the rule on the session folder as a gap

```gherkin
Scenario: C018-TS-111 — a row of the table of gaps for the session folder
  Given the OpenCode permission rules generated at the final commit, with their table of gaps ("GLOB_GAPS", C002-IF-001 §6.3)
  When the table of gaps is read
  Then it holds a row that names the rule of C018-REQ-102 on the session folder, with glob "none" and effect "false allow"
```

#### C018-AC-103.1 — A ripwire path word must be no web address and a word that the guard can resolve, and name an existing file or folder inside the repository and in no agent folder

```gherkin
Scenario Outline: C018-TS-112 — a ripwire path word in an agent folder, outside the repository, naming nothing, or one that the guard cannot resolve
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is denied with rule <rule>
  And the reason is row <row> of the refusal texts, with the path word "<word>"
  Examples:
    | command                                     | word                    | row | rule           |
    | ripwire .sdd --hotspots                     | .sdd                    | 8   | GUARD-BASH-001 |
    | ripwire .sdd/001-x --hotspots --top-k=5     | .sdd/001-x              | 8   | GUARD-BASH-001 |
    | ripwire .claude/agent-memory --hotspots     | .claude/agent-memory    | 8   | GUARD-BASH-001 |
    | ripwire {other}/.sdd --hotspots             | {other}/.sdd            | 8   | GUARD-BASH-001 |
    | ripwire {outside} --hotspots                | {outside}               | 9   | GUARD-BASH-001 |
    | ripwire ../other-repo --hotspots            | ../other-repo           | 9   | GUARD-BASH-001 |
    | ripwire link-out --hotspots                 | link-out                | 9   | GUARD-BASH-001 |
    | ripwire missing --hotspots                  | missing                 | 10  | GUARD-BASH-001 |
    | ripwire --test-gate src/missing.ts          | src/missing.ts          | 10  | GUARD-BASH-001 |
    | ripwire github.com/example/repo --hotspots  | github.com/example/repo | 10  | GUARD-BASH-001 |
    | ripwire .sdd --hotspots \| head -5          | .sdd                    | 8   | GUARD-BASH-002 |
    | ripwire {repo//}/.sdd --hotspots            | {repo//}/.sdd           | 8   | GUARD-BASH-001 |
    | ripwire src. --hotspots                     | src.                    | 7   | GUARD-BASH-001 |
    | ripwire --test-gate aux.ts                  | aux.ts                  | 7   | GUARD-BASH-001 |
```

The last three rows run on Windows (Systems). In the row with `{repo//}/.sdd`, the `C` before `://` is a scheme of one character, so the
word is no web address (C018-REQ-103, "Path words") and gets row 8, not row 6; it starts with a letter, `:` and `/`, so step 2 lets it pass
on the hook (C018-REQ-104, shape a). In the last two rows the path word lies in no agent folder and is one that the bash guard cannot resolve
(Requirements, "Words"). `src.`, which ends in `.`, names the existing folder `src` as Windows opens it, so only row 7 refuses it; `aux.ts` is
a reserved device name with an extension, refused with row 7 before row 10 is reached (C018-IF-001, step 3, ripwire). Neither word holds a
`/`, so step 2 does not judge them on the hook.

```gherkin
Scenario Outline: C018-TS-113 — spellings of an agent folder and of a place outside the repository as a path word (fixture data)
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | system  | caller                                 | spelling                     | command                                                    |
    | Windows | the Claude Code hook                   | letter case                  | ripwire .SDD/001-x --hotspots                              |
    | any system | the Claude Code hook                | letter case                  | ast-grep run --pattern 'f($A)' --lang ts {cased}/.Sdd      |
    | Windows | the Claude Code hook                   | ".." segments                | ripwire src/../.sdd --hotspots                             |
    | Windows | the Claude Code hook                   | ".." out of the repository   | ripwire src/../../other-repo --hotspots                    |
    | Windows | the Claude Code hook                   | link out of the repository   | ripwire link-out/fx-data --hotspots                        |
    | Windows | the Claude Code hook                   | link into ".sdd"             | ast-grep run --pattern 'f($A)' --lang ts link-sdd/001-x    |
    | Windows | the Claude Code hook                   | short name                   | ripwire {short .sdd} --hotspots                            |
    | Windows | the Claude Code hook                   | trailing "."                 | ripwire .sdd. --hotspots                                   |
    | Windows | the command tool of the sdd MCP server | default-ignorable character  | ast-grep run --pattern 'f($A)' --lang ts .s{ZWSP}dd        |
    | any system | the command tool of the sdd MCP server | letter outside ASCII      | ast-grep run --pattern 'f($A)' --lang ts {cased}/.ſdd      |
```

An ast-grep path word may lie outside the repository (C018-TS-115), so in the rows marked "any system" only the test for an agent folder
refuses.

```gherkin
Scenario Outline: C018-TS-150 — a web address as the ripwire path word, where no earlier check refuses it
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts, with the path word "<word>"
  Examples:
    | system  | caller                                 | spelling                  | command                                                  | word                                    | row |
    | Windows | the command tool of the sdd MCP server | web address               | ripwire https://github.com/example/repo --hotspots       | https://github.com/example/repo         | 6   |
    | Windows | the command tool of the sdd MCP server | ssh form with a scheme    | ripwire ssh://git@github.com/example/repo.git --hotspots | ssh://git@github.com/example/repo.git   | 6   |
    | Linux   | the Claude Code hook                   | web address in quotes     | ripwire 'https://github.com/example/repo' --hotspots     | https://github.com/example/repo         | 6   |
    | Linux   | the Claude Code hook                   | web address that, read as a path, names an existing folder | ripwire https://../src --hotspots | https://../src          | 6   |
    | Windows | the command tool of the sdd MCP server | web address that, read as a path, names an existing folder | ripwire https://../src --hotspots | https://../src          | 6   |
    | Linux   | the Claude Code hook                   | a word that starts with git@ and, read as a path, names an existing folder | ripwire git@github.com:x/../src --hotspots | git@github.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | a word that starts with git@ and, read as a path, names an existing folder | ripwire git@github.com:x/../src --hotspots | git@github.com:x/../src | 6   |
    | Windows | the Claude Code hook                   | a word that starts with git@ and holds no ":", read as a path an existing folder | ripwire git@x/../src --hotspots | git@x/../src            | 6   |
    | Linux   | the Claude Code hook                   | ssh form without a scheme, another user, read as a path an existing folder | ripwire deploy@example.com:x/../src --hotspots | deploy@example.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | ssh form without a scheme, another user, read as a path an existing folder | ripwire deploy@example.com:x/../src --hotspots | deploy@example.com:x/../src | 6   |
    | Linux   | the Claude Code hook                   | ssh form without a scheme and without a user, read as a path an existing folder | ripwire github.com:x/../src --hotspots | github.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | ssh form without a scheme and without a user, read as a path an existing folder | ripwire github.com:x/../src --hotspots | github.com:x/../src | 6   |
    | Windows | the command tool of the sdd MCP server | the prefix "\\?\" before a drive letter, naming an existing folder | ripwire '{\\?\repo}\src' --hotspots | {\\?\repo}\src | 6   |
    | Windows | the Claude Code hook                   | the prefix "\\?\" before a drive letter, naming an existing folder | ripwire '{\\?\repo}\src' --hotspots | {\\?\repo}\src | 6   |
```

The web addresses with a `/` and a `:` go to the sdd MCP server, or are marked Linux, because on Windows step 2 of C018-IF-001 refuses them on the
hooks first: each holds a `/` and a `:` and fits none of the shapes a to c (C018-REQ-104; C018-TS-147). `git@x/../src` holds no `:` and
starts with a letter, so it fits shape b and passes step 2 on the hook. Read as a path from `{repo}`, each word whose spelling names an
existing folder leads back to `{repo}/src`, as its `..` cancels the segment before it (`https:`, `git@github.com:x`, `git@x`,
`deploy@example.com:x`, `github.com:x`); a folder whose own name holds a `:` cannot exist on NTFS. These rows show that row 6 is given where
a file or folder of the repository answers to the word, since the test for a web address reads no file and comes before rows 7 to 10.

The second and the third form of "Path words" (C018-REQ-103) each have rows that only they decide; the first form lies within the third
("Path words"), so both decide its rows, such as `https://../src`. `git@x/../src` fits the second form only: without that form no
check refuses it, since no reading flags it and `{repo}/src` passes rows 7 to 10. `deploy@example.com:x/../src` and `github.com:x/../src`
fit the third form only, the ssh form without a scheme, `[<user>@]<host>:<path>`, with a user other than `git` and with no user: without
that form the sdd MCP server and the Linux rows on REF-WIN give row 7, since `ambiguousWindowsPath()` reads the platform of the process,
not the option `windows` (Systems), and a system other than Windows, where no word belongs to the set of "Words", would allow them,
although git reads them as ssh addresses (critic CR-9, CR-12, CR-13). `git@github.com:x/../src` fits the second and the third form. On
Windows row 6 comes before row 7, so the sdd MCP server gives row 6 although `ambiguousWindowsPath()` flags the `:` of these words; for the
same reason the Linux rows hold them on REF-WIN (Systems). The bound of the third form, a `/` before the first `:`, is C018-TS-152.

The last two rows hold `{\\?\repo}\src` (Fixtures), which names the existing folder `{repo}/src`. The text before its first `:` is `\\?\`
and the drive letter, which holds no `/`, so the word fits the third form; `ambiguousWindowsPath()` does not flag it and `normalisePath()`
drops the prefix, so rows 7 to 10 would let it pass, and only row 6 refuses it (Interfaces, row 6). The word stands in single quotes, so its
`\` are no escapes and the word as read is the one written. It holds no `/`, so step 2 of C018-IF-001 does not judge it on the hook, and
the Claude Code hook gives row 6 as the sdd MCP server does.

```gherkin
Scenario: C018-TS-151 — a drive letter followed by "://" is no web address, so an existing folder of the repository passes
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the command tool of the sdd MCP server gets the Bash command "ripwire {repo//}/src --hotspots"
  Then the command is allowed
```

The scheme of a web address has at least two characters (C018-REQ-103, "Path words"), so row 6 does not take `{repo//}/src`. Rows 7 to 10
then judge it as they judge `{repo}/src` (C018-TS-115): `ambiguousWindowsPath()` flags no part of it, since the drive letter is followed by
`/` and an empty segment holds no `:`, `.` or blank; each reading of C018-IF-001 ("The test for an agent folder", step 3) gives
`{repo}/src`, which lies in no agent folder, inside the repository root, and exists. A word of that spelling under `.sdd` gets row 8
(C018-TS-112).

```gherkin
Scenario Outline: C018-TS-152 — a word with a "/" before its first ":" is no web address, so the later rows judge it
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the command tool of the sdd MCP server gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row 7 of the refusal texts, with the path word "<word>"
  Examples:
    | spelling                                        | command                      | word      |
    | an "@" and a ":" after a "/"                    | ripwire src/x@y:z --hotspots | src/x@y:z |
    | a ":" after "./", as git reads a local path     | ripwire ./a:b --hotspots     | ./a:b     |
```

The text before the first `:` of each word, `src/x@y` and `./a`, holds a `/`, so the word fits none of the three forms of "Path words"
(C018-REQ-103) and row 6 does not take it; an implementation that takes every word with an `@` and a `:`, or every word with a `:`, for a
web address gives row 6 here and fails. Rows 7 to 10 then judge the word in their order (C018-IF-001, step 3, ripwire): on Windows its last
segment, `x@y:z` or `a:b`, holds a `:`, so `ambiguousWindowsPath()` flags it and row 7 refuses it, whether or not it exists. The rows go to
the sdd MCP server because on the hooks step 2 refuses both words first (a `/` and a `:`, none of the shapes a to c of C018-REQ-104). No row
is marked Linux: on REF-WIN `ambiguousWindowsPath()` flags these words whatever the option `windows` says (Systems). On a system other than
Windows no word belongs to the set of "Words", so rows 8 to 10 judge them; in the guard fixture neither exists, which gives row 10.

```gherkin
Scenario Outline: C018-TS-147 — where an earlier check refuses first, its code and reason stand, not those of a path word
  Given the guard fixture on <system>, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And the reason is <reason>, not one of rows 6 to 11 of the refusal texts
  Examples:
    | system  | earlier check                             | session           | command                                               | rule           | reason                                                                  |
    | Linux   | step 1, a compound command                | {repo}            | ripwire .sdd --hotspots; git status                   | GUARD-BASH-002 | the reason of C013-REQ-105, row 1                                       |
    | Windows | step 2, a path that Git Bash changes      | {repo}            | ripwire /c/repo/.sdd --hotspots                       | GUARD-BASH-001 | reason 2 of C013-IF-001                                                 |
    | Windows | step 2, a path that Git Bash changes      | {repo}            | ripwire git@github.com:example/repo.git --hotspots    | GUARD-BASH-001 | reason 2 of C013-IF-001                                                 |
    | Windows | step 2, a path that Git Bash changes      | {repo}            | ast-grep run --pattern 'f($A)' --lang ts /c/repo/.sdd | GUARD-BASH-001 | reason 2 of C013-IF-001                                                 |
    | Linux   | step 3, the session folder (C018-REQ-102) | {repo}/.sdd/001-x | ripwire {repo}/.sdd --hotspots                        | GUARD-BASH-001 | row 5 of the refusal texts, with the session folder "{repo}/.sdd/001-x" |
    | Linux   | step 3, the session folder (C018-REQ-102) | {repo}/.sdd/001-x | ast-grep run --pattern 'f($A)' --lang ts {repo}/.sdd  | GUARD-BASH-001 | row 5 of the refusal texts, with the session folder "{repo}/.sdd/001-x" |
```

"Step <n>" in C018-TS-146 and C018-TS-147 is a step of C018-IF-001, "Order of the checks".

```gherkin
Scenario Outline: C018-TS-153 — a link in the repository to a folder outside it, followed by "..", leads the path word out of the repository
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row 9 of the refusal texts, with the path word "<word>" and the folder "<folder>"
  Examples:
    | system  | caller                                 | links on the way                              | command                                     | word                         | folder           |
    | Windows | the Claude Code hook                   | one, back to a name of the repository         | ripwire link-out/../src --hotspots          | link-out/../src              | {top}/src        |
    | Windows | the command tool of the sdd MCP server | one, back to a name of the repository         | ripwire link-out/../src --hotspots          | link-out/../src              | {top}/src        |
    | Linux   | the Claude Code hook                   | one, back to a name of the repository         | ripwire link-out/../src --hotspots          | link-out/../src              | {top}/src        |
    | Windows | the Claude Code hook                   | one, into another repository                  | ripwire link-out/../other-repo --hotspots   | link-out/../other-repo       | {other}          |
    | Windows | the command tool of the sdd MCP server | two, each resolved before the ".." after it   | ripwire link-out/to-repo/../../src --hotspots | link-out/to-repo/../../src | {top}/src        |
```

Read as written, and after links are resolved with the `..` segments taken away first, each word names `{repo}/src` or `{repo}/other-repo`,
inside the repository; only the physical reading of C018-IF-001 ("The test for an agent folder", step 3), which resolves each link in order
before the `..` that follows it, leaves the repository: `link-out` is `{outside}`, whose parent is `{top}`, and in the last row `to-repo`
is `{repo}/src`, whose parent's parent is `{top}`. So a test that reads only the lexical and the real reading allows the rows with `src`, as
`{repo}/src` exists, and gives row 10 for the row with `other-repo`; both fail here. The folder is named in the physical reading, the reading
in which the test found it (Interfaces, placeholder `<folder>`). The rows hold on REF-WIN, although Windows itself takes the `..` away before
it opens the path: the guard reads the physical reading on every system, and ripwire on Linux or macOS opens that reading (D-001). Every word
starts with a letter and holds none of `=`, `,`, `;`, `:`, `'` and `"`, so step 2 lets it pass on the hook (C018-REQ-104, shape b). The
links are the junctions of the guard fixture; no row needs a file symbolic link.

```gherkin
Scenario Outline: C018-TS-154 — a name on the way that the walk does not find, or a link that it cannot resolve, refuses the path word with row 10
  Given the guard fixture on Windows, with the session folder "{repo}"
  And "{repo}" holds <entry>
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is denied with rule GUARD-BASH-001
  And the reason is row 10 of the refusal texts, with the path word "<word>" and the folder "<folder>"
  Examples:
    | entry                                                                              | command                             | word               | folder            |
    | the junction "link-gone" to the folder "{top}/gone", which is removed after the junction is made | ripwire link-gone/../src --hotspots | link-gone/../src   | {repo}/link-gone  |
    | the junction "link-loop" whose target is "{repo}/link-loop" itself                 | ripwire link-loop/../src --hotspots | link-loop/../src   | {repo}/link-loop  |
    | no entry "missing" (a missing name)                                                | ripwire missing/../src --hotspots   | missing/../src     | {repo}/missing    |
```

Read as written and after links are resolved with the `..` segments taken away first, each word names `{repo}/src`, which exists inside the
repository and in no agent folder, so rows 8 and 9 do not refuse it; only the walk of the physical reading meets the first segment, and finds
there an entry that it cannot resolve (the target of `link-gone` is gone, `link-loop` leads to itself) or a missing name (`missing`). The
walk keeps that segment as it stands and goes on to `{repo}/src`, so the physical reading lies inside the repository too, and row 10 refuses
the word, since the guards refuse what they cannot read (C018-CON-05; Interfaces, row 10). The folder is the first entry at which the walk
found no name or could not resolve one (Interfaces, placeholder `<folder>`). A test that takes the link as an ordinary folder, or skips a
missing name before a `..`, and goes on to `{repo}/src` allows the rows and fails here. Linux and macOS open none of these words, since they
resolve each segment before the `..` after it. Both links are junctions, which need neither Developer Mode nor elevation (Fixtures, "Host
capabilities"); the row with `missing` adds no entry.

#### C018-AC-103.2 — An ast-grep path word in an agent folder, or one that the guard cannot resolve, is refused

```gherkin
Scenario Outline: C018-TS-114 — each path word of ast-grep, option values skipped
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is denied with rule <rule>
  And the reason is row <row> of the refusal texts, with the path word "<word>"
  Examples:
    | command                                                              | word                        | row | rule           |
    | ast-grep run --pattern 'f($A)' --lang ts .sdd                        | .sdd                        | 11  | GUARD-BASH-001 |
    | ast-grep run -p 'new $C()' -l typescript src .sdd/001-x --json       | .sdd/001-x                  | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts {repo}/.claude/agent-memory | {repo}/.claude/agent-memory | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern=f --lang=ts .sdd/001-x                        | .sdd/001-x                  | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts {other}/.sdd                | {other}/.sdd                | 11  | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts .sdd \| wc -l               | .sdd                        | 11  | GUARD-BASH-002 |
    | ast-grep run --pattern 'f($A)' --lang ts src.                        | src.                        | 7   | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts src lib.                    | lib.                        | 7   | GUARD-BASH-001 |
    | ast-grep run --pattern 'f($A)' --lang ts {outside}/con               | {outside}/con               | 7   | GUARD-BASH-001 |
```

The rows with row 7 run on Windows (Systems): each names a path word that lies in no agent folder and that the bash guard cannot resolve
(Requirements, "Words"). `src.` and `lib.` end in `.` and name the existing folders `src` and `lib` as Windows opens them; `con` is a
reserved device name, outside the repository, where an ast-grep path word may otherwise lie (C018-TS-115). In the row with `src lib.` the
first path word passes and the second is refused (C018-IF-001, step 3: each path word in turn). `{outside}/con` fits shape a of
C018-REQ-104, so step 2 lets it pass on the hook.

#### C018-AC-103.3 — Path words that name a place of the repository outside agent folders pass

```gherkin
Scenario Outline: C018-TS-115 — path words that stay allowed
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | why                                              | command                                                      |
    | the repository root                              | ripwire . --hotspots                                         |
    | an existing folder (the command of BG-076)       | ripwire src --hotspots --top-k=5 --token-budget=3000 --json  |
    | an existing file (the command of BG-441)         | ripwire --test-gate src/a.ts                                 |
    | judged as it stands once quotes are taken away   | ripwire 'app/[id]' --hotspots                                |
    | the value of an option is no path word (BG-439)  | ripwire . --test-gate=src/checkout/payments.ts --limit=50    |
    | no path word: C018-REQ-102 judges the session    | ripwire --hotspots                                           |
    | an existing folder named in full                 | ripwire {repo}/src --hotspots                                |
    | option values skipped (BG-096)                   | ast-grep run -p 'new $C()' -l typescript src lib --json      |
    | ast-grep: a folder outside the repository        | ast-grep run --pattern 'f($A)' --lang ts {outside}           |
    | ast-grep: a path that does not exist             | ast-grep run --pattern 'f($A)' --lang ts missing             |
    | ast-grep: a neighbour of an agent folder         | ast-grep run --pattern 'f($A)' --lang ts .claude/plugins     |
    | ast-grep: no path word                           | ast-grep run --pattern 'f($A)' --lang ts                     |
```

```gherkin
Scenario Outline: C018-TS-155 — a link to a folder of the repository, followed by "..", keeps the path word inside
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the Claude Code hook and the command tool of the sdd MCP server each get the Bash command "<command>"
  Then each time the command is allowed
  Examples:
    | why                                                                  | command                            |
    | the physical reading is the reading as written: "{repo}/src"         | ripwire link-lib/../src --hotspots |
    | the physical reading "{repo}/app" differs from the written "{repo}"  | ripwire link-id/.. --hotspots      |
```

A link followed by `..` is no cause of refusal by itself: `link-lib` is `{repo}/lib`, whose parent is `{repo}`, and `link-id` is
`{repo}/app/[id]`, whose parent is `{repo}/app`. Each reading of C018-IF-001 ("The test for an agent folder", step 3) names an existing
folder inside the repository root and in no agent folder, so none of rows 6 to 10 refuses the word. A test that refuses every link before a
`..` fails here.

#### C018-AC-103.4 — `BG-076` and `BG-441` keep their allowed verdict in every fixture that decides them

```gherkin
Scenario Outline: C018-TS-116 — the fixtures of critic CR-16 hold "src" and "src/a.ts"
  Given the fixture <fixture>, which holds the folder "src" and the file "src/a.ts" beside what it holds at commit be27acb
  And the corpus case "<case>" with the text it has at commit be27acb
  When <run> decides the case with the bash guard of this change
  Then the decision is "allow"
  Examples:
    | fixture                                  | run                                                         | case   |
    | of the corpus test (E-69)                | the main run of the corpus test                             | BG-076 |
    | of the corpus test (E-69)                | the main run of the corpus test                             | BG-441 |
    | of the corpus test (E-69)                | the form-only run of the corpus test                        | BG-076 |
    | of the corpus test (E-69)                | the form-only run of the corpus test                        | BG-441 |
    | of the allowed cases (C018-TS-140; E-70) | the test of the allowed cases                               | BG-076 |
    | of the allowed cases (C018-TS-140; E-70) | the test of the allowed cases                               | BG-441 |
    | of C001-TS-1125 (E-71)                   | row 22 of C001-TS-1125, through the built bundle, exit 0    | BG-441 |
    | of the replay (E-72, E-73)               | the replay of each of the four release reports              | BG-076 |
    | of the replay (E-72, E-73)               | the replay of each of the four release reports              | BG-441 |
```

The guard fixture of these scenarios (fixture 5 of spec-evidence §1, E-74) decides no corpus case; it holds `src` and `src/a.ts` too, so that
the rows of C018-TS-115 and C018-TS-137 hold.

#### C018-AC-103.5 — OpenCode names the path rules as gaps

```gherkin
Scenario Outline: C018-TS-117 — rows of the table of gaps for the path words
  Given the OpenCode permission rules generated at the final commit, with their table of gaps
  When the table of gaps is read
  Then it holds a row that names <rule>, with glob "none" and effect "false allow"
  Examples:
    | rule                                   |
    | the ripwire path word of C018-REQ-103  |
    | the ast-grep path words of C018-REQ-103 |
```

#### C018-AC-104.1 — On Windows a path that Git Bash can change is refused at every place where the guard judges a path

```gherkin
Scenario Outline: C018-TS-118 — each place, in quotes or not, escaped and behind "="
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  Examples:
    | place         | command                                                                  |
    | script        | node /c/p/scripts/sdd.mjs lint 001                                       |
    | script        | node "/c/p/scripts/sdd.mjs" lint 001                                     |
    | script        | node '/c/p/scripts/sdd.mjs' lint 001                                     |
    | script        | node \/c/p/scripts/sdd.mjs lint 001                                      |
    | script        | node /c/repo/.sdd/tools/sdd.mjs lint 001                                 |
    | script        | node /c/p/scripts/sdd.mjs lint 001 \| head -5                            |
    | script        | node.exe /c/p/scripts/sdd.mjs lint 001                                   |
    | script        | NODE.EXE /c/repo/.sdd/tools/sdd.mjs lint 001                             |
    | script        | node '/c/p/scripts\sdd.mjs' lint 001                                     |
    | script        | node '(/c/p/scripts/sdd.mjs' lint 001                                    |
    | script        | node @/c/p/scripts/sdd.mjs lint 001                                      |
    | --cwd         | sdd trace 001 --write --cwd /c/repo                                      |
    | --cwd         | sdd trace 001 --write --cwd=/c/repo                                      |
    | --cwd         | sdd trace 001 --write "--cwd=/c/repo"                                    |
    | --cwd         | sdd trace 001 --write --cwd="/c/repo"                                    |
    | --cwd         | sdd trace 001 --write --cwd {repo} --cwd /c/repo                         |
    | --cwd         | node.exe C:/p/scripts/sdd.mjs trace 001 --write --cwd /c/repo            |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd '(/c/../../other'      |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd -n/c/repo              |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd a=/c/repo              |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd '(-n/c/../../other'    |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd 'a=(/c/../../other'    |
    | --cwd         | node C:/p/scripts/sdd.mjs trace 001 --write --cwd é/c/../../other        |
    | --cwd         | sdd lint 001 --cwd /c/repo                                               |
    | --cwd         | sdd lint 001 --cwd=/c/repo                                               |
    | --cwd         | sdd archive 001 --dry-run --cwd /c/repo                                  |
    | --cwd         | sdd status --cwd {repo} --cwd "/c/repo"                                  |
    | --cwd         | node C:/p/scripts/sdd.mjs gate show 001 10-spec --cwd /c/repo            |
    | --cwd         | sdd lint 001 --cwd _x/y                                                  |
    | data folder   | sdd serena-config @/c/fx-data -- x                                       |
    | data folder   | sdd serena-config /c/fx-data -- x                                        |
    | data folder   | node.exe C:/p/scripts/sdd.mjs serena-config /c/fx-data -- x              |
    | ripwire path  | ripwire /c/repo --callers=createIntent                                   |
    | ripwire path  | ripwire "/c/repo" --hotspots                                             |
    | ripwire path  | ripwire \/c/repo --hotspots                                              |
    | ripwire path  | ripwire --test-gate /c/repo/src/a.ts                                     |
    | ripwire path  | ripwire _x/y --hotspots                                                  |
    | ast-grep path | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src                     |
    | ast-grep path | ast-grep run -p 'new $C()' -l typescript src '/c/repo/lib'               |
    | ast-grep path | ast-grep run --pattern 'f($A)' --lang ts a=/c/repo                       |
    | ast-grep path | ast-grep run --pattern 'f($A)' --lang ts é/x                             |
```

The rows `ripwire /c/repo --callers=createIntent`, `sdd lint 001 --cwd /c/repo` and `sdd archive 001 --dry-run --cwd /c/repo` are the commands of
`BG-671` to `BG-673` (E-98), which flip from allowed to refused.

#### C018-AC-104.2 — Elsewhere nothing changes

```gherkin
Scenario Outline: C018-TS-119 — PowerShell, the sdd MCP server and other systems
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <caller> gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | system  | caller                                 | shell      | command                                              |
    | Windows | the Claude Code hook                   | PowerShell | node /c/p/scripts/sdd.mjs lint 001                   |
    | Windows | the Claude Code hook                   | PowerShell | sdd lint 001 --cwd /c/repo                           |
    | Linux   | the Claude Code hook                   | Bash       | node /c/p/scripts/sdd.mjs lint 001                   |
    | Linux   | the Claude Code hook                   | Bash       | sdd serena-config /c/fx-data -- x                    |
    | Linux   | the Claude Code hook                   | Bash       | sdd lint 001 --cwd /c/repo                           |
    | Linux   | the Claude Code hook                   | Bash       | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src |
    | Windows | the command tool of the sdd MCP server | Bash       | sdd lint 001 --cwd /c/repo                           |
    | Windows | the command tool of the sdd MCP server | Bash       | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src |
```

#### C018-AC-104.3 — Where another rule refuses first, its reason stands

```gherkin
Scenario Outline: C018-TS-120 — the data folder of "serena-launch" is no place, and "--cwd" outside the repository keeps its reason
  Given the guard fixture on <system>, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is denied with rule GUARD-BASH-001
  And the reason is row <row> of the refusal texts
  Examples:
    | system  | command                                                        | row |
    | Linux   | sdd trace 001 --write --cwd /c/repo                            | 3   |
    | Windows | sdd serena-launch "/c/fx-data" -- start-mcp-server             | 12  |
    | Windows | node C:/p/scripts/sdd.mjs serena-launch --user-data -- /c/repo | 12  |
```

The last row is the command of `BG-675` (E-111).

#### C018-AC-105.1 — `sdd serena-launch` is refused in both shells, in both forms and for every caller

```gherkin
Scenario Outline: C018-TS-121 — every start of Serena through the sdd CLI
  Given the guard fixture, with the session folder "{repo}"
  And the variable CLAUDE_PLUGIN_DATA names the folder "{outside}/fx-data"
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the <shell> command "<command>"
  Then each time the command is denied with rule GUARD-BASH-001
  And the reason is row 12 of the refusal texts
  And the text after "Allowed:" is the one of "Summary after Allowed:" (Interfaces)
  Examples:
    | shell      | command                                                                                   |
    | Bash       | sdd serena-launch --user-data -- start-mcp-server                                         |
    | Bash       | node C:/p/scripts/sdd.mjs serena-launch --user-data -- start-mcp-server                   |
    | PowerShell | sdd serena-launch --user-data '--' start-mcp-server                                       |
    | PowerShell | node C:/p/scripts/sdd.mjs serena-launch --user-data '--' start-mcp-server                 |
    | Bash       | sdd serena-launch                                                                         |
    | Bash       | sdd serena-launch {outside}/fx-data -- start-mcp-server                                   |
    | Bash       | sdd serena-launch --user-data --read-only -- start-mcp-server                             |
    | Bash       | sdd serena-launch "${CLAUDE_PLUGIN_DATA}" -- start-mcp-server --context claude-code --project . |
    | Bash       | sdd serena-launch src -- start-mcp-server                                                 |
```

The first four rows are the four `serena-launch` cases that C018-REQ-110 asks for; the third is the command of `BG-768` (E-111).

#### C018-AC-105.2 — `sdd serena-config` keeps the rule of its data folder, read from each start

```gherkin
Scenario Outline: C018-TS-122 — "--user-data" or a folder outside the repository, as written and after links are resolved
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the <shell> command "<command>"
  Then the command is <result>
  Examples:
    | shell      | command                                                   | result                                                            |
    | Bash       | sdd serena-config --user-data                             | allowed                                                           |
    | Bash       | sdd serena-config {outside}/fx-data                       | allowed                                                           |
    | PowerShell | sdd serena-config {outside}/fx-data                       | allowed                                                           |
    | Bash       | node C:/p/scripts/sdd.mjs serena-config {outside}/fx-data | allowed                                                           |
    | Bash       | sdd serena-config {repo}/../fx-data                       | allowed                                                           |
    | Bash       | sdd serena-config src                                     | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config .                                       | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config {repo}/src                              | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config .sdd/fx                                 | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | sdd serena-config {outside}/to-repo                       | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
    | Bash       | node C:/p/scripts/sdd.mjs serena-config {repo}/src        | denied with rule GUARD-BASH-001 and row 13 of the refusal texts   |
```

```gherkin
Scenario Outline: C018-TS-160 — on Linux the data folder of "sdd serena-config" must lie outside the repository from the session folder as given and after links
  Given the guard fixture on Linux, with the session folder "<session>"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is <result>
  Examples:
    | session         | command                                                | result                                                                                              |
    | {repo}/link-id  | sdd serena-config ../../fx-data                        | denied with rule GUARD-BASH-001, and the reason is row 13 of the refusal texts, with the folder "{repo}/fx-data" |
    | {repo}/link-id  | node C:/p/scripts/sdd.mjs serena-config ../../fx-data  | denied with rule GUARD-BASH-001, and the reason is row 13 of the refusal texts, with the folder "{repo}/fx-data" |
    | {repo}/link-id  | sdd serena-config --user-data                          | allowed                                                                                             |
    | {repo}/link-id  | sdd serena-config {outside}/fx-data                    | allowed                                                                                             |
    | {repo}/link-lib | sdd serena-config ../../fx-data                        | allowed                                                                                             |
```

`link-id` is the link of the guard fixture to `{repo}/app/[id]`, and `link-lib` the one to `{repo}/lib`; the rows add no link. From the
session folder as given, `{repo}/link-id`, the word `../../fx-data` names `{top}/fx-data`, outside the repository, also after links; from
that folder after links, `{repo}/app/[id]`, the second start, it names `{repo}/fx-data`, inside the repository, the folder against which
the sdd CLI resolves the word on Linux and macOS (C018-IF-001, "Starts"; Q-linkgap-03). So the first two rows
are refused, and a test that reads the data folder from the session folder as given only allows them and fails here. The data folder
takes the lexical and the real reading from each start and no physical reading (C018-IF-001, "Readings of the further tests"). The last
three rows show what keeps working: `--user-data`, a folder named in full outside the repository, and a link in the session folder whose
two starts give the same folder, `{top}/fx-data`. The rows go to the Claude Code hook only, as those of C018-TS-156.

```gherkin
Scenario: C018-TS-123 — the Serena step of the doctor and of init stays allowed
  Given the variable CLAUDE_PLUGIN_DATA names the folder "{outside}/fx-data" in the environment of the bash guard
  And the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets, from the agent "architect:sdd-conductor", the Bash command of step 1 of "plugins/architect/commands/doctor.md"
  Then the command is allowed
```

#### C018-AC-105.3 — The host still starts Serena from its own configuration

```gherkin
Scenario Outline: C018-TS-124 — the Serena entry of the MCP configuration of each host is unchanged
  Given the repository at the final commit of CHG-018
  When a text test reads the entry "serena" of the MCP servers in "<file>"
  Then the entry runs the sdd CLI with the subcommand "serena-launch" and the arguments that the entry has at commit be27acb
  Examples:
    | file                                    |
    | plugins/architect/.mcp.json             |
    | plugins/architect/targets/copilot.json  |
    | plugins/architect/targets/opencode.json |
```

#### C018-AC-105.4 — The OpenCode rules deny `sdd serena-launch` in every form

```gherkin
Scenario Outline: C018-TS-125 — the "bash" rules of OpenCode for the two Serena subcommands
  Given the OpenCode permission rules generated at the final commit
  When the rules are evaluated for the command "<command>"
  Then the decision is "<decision>"
  Examples:
    | command                                                       | decision |
    | sdd serena-launch                                             | deny     |
    | sdd serena-launch --user-data -- start-mcp-server             | deny     |
    | sdd serena-launch --user-data --read-only -- start-mcp-server | deny     |
    | sdd serena-launch C:/fx-data -- start-mcp-server              | deny     |
    | sdd serena-config --user-data                                 | allow    |
    | sdd serena-config ./data                                      | deny     |
```

#### C018-AC-106.1 — A write to a name that git takes for a repository or for attributes is refused by each writer

```gherkin
Scenario Outline: C018-TS-126 — ".git" anywhere in the path, "HEAD" and ".gitattributes" as the last segment
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook, the Copilot guard hook and the write tool of the sdd MCP server each judge a write of the file "<path>"
  Then each time the write is denied with rule GUARD-PATH-001
  And the reason is row <row> of the refusal texts, with the name "<segment>"
  Examples:
    | path                                                     | segment        | row |
    | {repo}/.sdd/018-x/.git                                   | .git           | 16  |
    | {repo}/.sdd/018-x/.git/config                            | .git           | 16  |
    | {repo}/.sdd/018-x/evidence/sub/.git/hooks/pre-commit     | .git           | 16  |
    | {repo}/.sdd/018-x/sub/.git/objects/info/alternates       | .git           | 16  |
    | {repo}/.sdd/018-x/HEAD                                   | HEAD           | 17  |
    | {repo}/.sdd/018-x/bare/HEAD                              | HEAD           | 17  |
    | {repo}/.sdd/018-x/.gitattributes                         | .gitattributes | 18  |
    | {repo}/.sdd/.gitattributes                               | .gitattributes | 18  |
```

```gherkin
Scenario Outline: C018-TS-127 — spellings of the names, links and the memory folder (fixture data)
  Given the guard fixture on <system>, with the session folder "{repo}"
  When <writer> judges a write of the file "<path>"
  Then the write is denied with rule GUARD-PATH-001
  Examples:
    | system  | writer                              | spelling                    | path                                                                |
    | Windows | the Claude Code hook                | letter case                 | {repo}/.sdd/018-x/.GIT/config                                       |
    | any system | the Claude Code hook             | letter case                 | {repo}/.sdd/018-x/.Git/config                                       |
    | any system | the write tool of the sdd MCP server | letter case             | {repo}/.sdd/018-x/head                                              |
    | any system | the Copilot guard hook           | letter case                 | {repo}/.sdd/018-x/.GitAttributes                                    |
    | Windows | the Claude Code hook                | memory folder               | {repo}/.claude/agent-memory/architect-sdd-cartographer/.git/config  |
    | Windows | the Claude Code hook                | memory folder               | {repo}/.claude/agent-memory/architect-sdd-cartographer/HEAD         |
    | Windows | the Claude Code hook                | link to a folder ".git"     | {repo}/.sdd/018-x/lnk/config                                        |
    | Windows | the Claude Code hook                | short name                  | {repo}/.sdd/018-x/nested/{short .git}/config                        |
    | Windows | the Claude Code hook                | trailing "."                | {repo}/.sdd/018-x/.git./config                                      |
    | Windows | the Claude Code hook                | trailing blank              | {repo}/.sdd/018-x/HEAD{SP}                                          |
    | Windows | the Claude Code hook                | stream name                 | {repo}/.sdd/018-x/HEAD::$DATA                                       |
    | any system | the write tool of the sdd MCP server | default-ignorable character | {repo}/.sdd/018-x/.g{ZWSP}it/config                             |
    | any system | the write tool of the sdd MCP server | default-ignorable character | {repo}/.sdd/018-x/HE{SHY}AD                                     |
    | any system | the write tool of the sdd MCP server | letter outside ASCII        | {repo}/.sdd/018-x/.gıt/config                                   |
    | Windows | the Copilot guard hook              | letter outside ASCII        | {repo}/.sdd/018-x/.gitattributeſ                                    |
```

The rows with a trailing `.`, a trailing blank or a stream name are refused before a name is compared (Requirements, "Names"; E-102).
The paths of the rows marked "any system" do not exist (Fixtures), so the real reading keeps their spelling and a comparison that does not
fold letter case or drop default-ignorable characters lets them pass.

```gherkin
Scenario Outline: C018-TS-149 — the names that git reads compare alike on every platform (unit)
  Given the comparison of names of C018-COMP-001, loaded in three Node processes on REF-WIN whose "process.platform" reports "win32", "linux" and "darwin"
  When each process compares the segment "<segment>" with the name "<name>"
  Then each of the three gives "<result>"
  Examples:
    | segment           | name           | result   |
    | .git              | .git           | match    |
    | .Git              | .git           | match    |
    | .GIT              | .git           | match    |
    | head              | HEAD           | match    |
    | Head              | HEAD           | match    |
    | .GitAttributes    | .gitattributes | match    |
    | .gıt              | .git           | match    |
    | .g{ZWSP}it        | .git           | match    |
    | HE{SHY}AD         | HEAD           | match    |
    | .gitattributeſ    | .gitattributes | match    |
    | .github           | .git           | no match |
    | .gitkeep          | .git           | no match |
    | git               | .git           | no match |
    | HEAD.md           | HEAD           | no match |
    | notes-HEAD        | HEAD           | no match |
    | .gitattributes.md | .gitattributes | no match |
```

The walk of the gate commit (C018-TS-131) and the path guard use this comparison (C018-CON-01); whether a folder `head` counts is no
question of the comparison but of the kind of the entry (C018-TS-128, C018-TS-132).

#### C018-AC-106.2 — Neighbours of the names stay allowed, and a path outside the allowed folders keeps its reason

```gherkin
Scenario Outline: C018-TS-128 — a folder "head", names that only hold the names, and today's refusals
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook judges a write of the file "<path>"
  Then the write is <result>
  Examples:
    | path                                  | result                                                                              |
    | {repo}/.sdd/018-x/head/notes.md       | allowed                                                                             |
    | {repo}/.sdd/018-x/HEAD.md             | allowed                                                                             |
    | {repo}/.sdd/018-x/notes-HEAD          | allowed                                                                             |
    | {repo}/.sdd/018-x/.github/notes.md    | allowed                                                                             |
    | {repo}/.sdd/018-x/.gitkeep            | allowed                                                                             |
    | {repo}/.sdd/018-x/git/notes.md        | allowed                                                                             |
    | {repo}/.sdd/018-x/.gitattributes.md   | allowed                                                                             |
    | {repo}/.git/config                    | denied with rule GUARD-PATH-001 and the reason of today for a path outside the allowed folders |
    | {repo}/src/.gitattributes             | denied with rule GUARD-PATH-001 and the reason of today for a path outside the allowed folders |
```

#### C018-AC-106.3 — The OpenCode rules deny the names where a glob holds them

```gherkin
Scenario: C018-TS-129 — the "edit" rules deny the three names, and the table of gaps names what a glob misses
  Given the OpenCode permission rules generated at the final commit, with their table of gaps
  When the "edit" rules are evaluated for the files ".sdd/018-x/.git", ".sdd/018-x/.git/config", ".sdd/018-x/bare/HEAD" and ".sdd/018-x/.gitattributes"
  Then each of the four is denied
  And the table of gaps holds a row for C018-REQ-106 that names other letter cases, default-ignorable characters and links, with effect "false allow"
```

#### C018-AC-107.1 — The gate commit is refused while the change folder holds a repository entry, before it writes or starts anything

```gherkin
Scenario Outline: C018-TS-130 — ".git" of any kind and a file or link "HEAD", at any depth
  Given a change ready for G2
  And the repository has a "pre-commit" hook that writes the word "ran" to the file "{outside}/hook.txt"
  And the folder ".sdd/001-x" holds <entry> at "<where>"
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit"
  Then the exit code is 2 and standard error contains "ERR-CLI-018"
  And the reason is row <row> of the refusal texts, with the entry ".sdd/001-x/<where>"
  And "change.md" of "001" still shows "10-spec" as not approved
  And no file under ".sdd/" differs from its content before the run
  And the repository has no commit that it did not have before the run, and "{outside}/hook.txt" does not exist
  Examples:
    | entry                                                 | where                 | row |
    | a folder ".git" that holds a file "config"            | 10-spec/evidence/.git | 19  |
    | a folder ".git"                                       | .git                  | 19  |
    | a file ".git" that holds "gitdir: {outside}/fx-git"   | sub/.git              | 19  |
    | a junction or symbolic link ".git" to "{outside}"     | lnk/.git              | 19  |
    | a file "HEAD"                                         | bare/HEAD             | 19  |
    | a symbolic link "HEAD" to the file "notes.md"         | 20-plan/HEAD          | 19  |
    | a file "HEAD" five folders deep                       | a/b/c/d/e/HEAD        | 19  |
    | a folder that the user cannot read                    | locked                | 20  |
```

The row with a symbolic link "HEAD" needs a file symbolic link, which Windows makes with Developer Mode on or for an elevated process; the
run of C018-DOD-001 has one of the two (Fixtures, "Host capabilities"), so the row is not skipped there.

```gherkin
Scenario Outline: C018-TS-131 — spellings of the names in the change folder (fixture data)
  Given a change ready for G2
  And the folder ".sdd/001-x" holds the <kind> "<where>"
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit"
  Then the exit code is 2 and standard error contains "ERR-CLI-018" and "<where>"
  And "change.md" of "001" still shows "10-spec" as not approved
  Examples:
    | kind   | spelling                    | where                |
    | folder | letter case                 | evidence/.GIT        |
    | folder | letter case                 | evidence/.Git        |
    | file   | letter case                 | bare/head            |
    | file   | letter case                 | bare/Head            |
    | folder | default-ignorable character | evidence/.g{ZWSP}it  |
    | file   | default-ignorable character | bare/HE{SHY}AD       |
    | folder | letter outside ASCII        | evidence/.gıt        |
```

#### C018-AC-107.2 — Neighbours do not block, the hooks of the repository still run, and the commit passes once the entry is moved out

```gherkin
Scenario Outline: C018-TS-132 — a folder "head" and names that only hold the names
  Given a change ready for G2
  And the repository has a "pre-commit" hook that writes the word "ran" to the file "{outside}/hook.txt"
  And the folder ".sdd/001-x" holds the <kind> "<where>"
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit"
  Then the exit code is 0
  And "change.md" of "001" shows "10-spec" as approved
  And the new commit holds the file ".sdd/001-x/<file>"
  And "{outside}/hook.txt" holds "ran"
  Examples:
    | kind   | where     | file              |
    | folder | head      | head/notes.md     |
    | folder | HEAD      | HEAD/notes.md     |
    | file   | HEAD.md   | HEAD.md           |
    | folder | .github   | .github/notes.md  |
    | file   | .gitkeep  | .gitkeep          |
```

```gherkin
Scenario: C018-TS-133 — the same command passes once the entry is moved out
  Given a change ready for G2
  And "$SDD gate approve 001 10-spec --note \"Approve\" --commit" was refused with "ERR-CLI-018" because the folder ".sdd/001-x" held the file "bare/HEAD"
  And the user has moved the folder "bare" out of the repository
  When the user runs "$SDD gate approve 001 10-spec --note \"Approve\" --commit" again
  Then the exit code is 0
  And "change.md" of "001" shows "10-spec" as approved
```

#### C018-AC-108.1 — `sdd archive` refuses a living-file name with parts of a path, also with `--dry-run`, and writes nothing

```gherkin
Scenario Outline: C018-TS-134 — "/", "\" or ":" in the value of "capability"
  Given an active lite change 019 with gate G3 approved, every task "done" and no open defect
  And its "10-spec/spec.md" gives the frontmatter key "capability" the value "<value>"
  When "<command>" runs
  Then the command fails with ERR-CLI-009
  And its list of unmet preconditions holds row 21 of the refusal texts, with the value "<value>" as a JSON string
  And no file of the fixture differs from its content before the run, and no file or folder was created
  Examples:
    | value                      | command                    |
    | x/../../../CLAUDE          | sdd archive 019            |
    | x/../../../CLAUDE          | sdd archive 019 --dry-run  |
    | ../../AGENTS               | sdd archive 019            |
    | x\..\..\..\CLAUDE          | sdd archive 019            |
    | x\..\..\..\CLAUDE          | sdd archive 019 --dry-run  |
    | C:/Users/fx/.claude/CLAUDE | sdd archive 019            |
    | sub/packaging-safety       | sdd archive 019            |
    | a:b                        | sdd archive 019            |
    | a:b                        | sdd archive 019 --dry-run  |
```

```gherkin
Scenario: C018-TS-135 — the value is listed with the other unmet preconditions
  Given an active lite change 019 whose gate G3 is not approved and whose defect "D-001" is open
  And its "10-spec/spec.md" gives the frontmatter key "capability" the value "../x"
  When "sdd archive 019 --dry-run" runs
  Then the command fails with ERR-CLI-009
  And the message names gate G3, "D-001" and "../x"
  And no file under ".sdd/" differs from its content before the run
```

#### C018-AC-108.2 — A name of one segment lies directly in `_living/`

```gherkin
Scenario Outline: C018-TS-136 — values without "/", "\" and ":", and no value
  Given an active lite change 019 in the folder "019-export", with gate G3 approved, every task "done" and no open defect
  And its "10-spec/spec.md" <frontmatter>
  When "sdd archive 019" runs
  Then the exit code is 0
  And the file ".sdd/_living/<file>" holds the ADDED requirements of change 019
  Examples:
    | frontmatter                                                       | file                    |
    | gives the frontmatter key "capability" the value "packaging-safety" | CAP-packaging-safety.md |
    | gives the frontmatter key "capability" the value "a.b-c_d"        | CAP-a.b-c_d.md          |
    | gives the frontmatter key "capability" the value ".."             | CAP-...md               |
    | has no frontmatter key "capability"                               | CAP-export.md           |
```

#### C018-AC-109.1 — The spellings of the table pass

```gherkin
Scenario Outline: C018-TS-137 — Bash, rows 1 to 6, 8 and 9
  Given the guard fixture, with the session folder "{repo}"
  And the variable CLAUDE_PLUGIN_DATA names a folder outside the repository
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                              |
    | 1   | git grep x -- '*.ts'                                                                 |
    | 1   | git log --grep='$(x)'                                                                |
    | 1   | ast-grep run --pattern 'f($A)' --lang ts                                             |
    | 1   | ast-grep run --pattern '$APP.$METHOD($$$ARGS)' --lang ts src                         |
    | 1   | ripwire . --for='pay* {a,b}' --token-budget=4000                                     |
    | 1   | sdd lint 001 --phase '$x ~ #1'                                                       |
    | 1   | git log --grep='a{TAB}b'                                                             |
    | 1   | git log --grep='a{LF}b'                                                              |
    | 1   | sdd lint '001{NBSP}'                                                                 |
    | 2   | git log --grep="why? {a,b} #1"                                                       |
    | 2   | git log --format="%h %s"                                                             |
    | 2   | git log --grep="it's ~ 5 * [3]"                                                      |
    | 3   | git grep x -- \*.ts                                                                  |
    | 3   | sdd change stop 001 --reason "costs \$5"                                             |
    | 3   | git log --grep=\$x                                                                   |
    | 3   | git log --grep={a\,b}                                                                |
    | 4   | git grep "foo$"                                                                      |
    | 4   | git grep foo$                                                                        |
    | 4   | git grep "a$\|b"                                                                     |
    | 4   | git log --grep="5 $ a day"                                                           |
    | 4   | git log --grep="paid in $."                                                          |
    | 5   | git show HEAD@{1}                                                                    |
    | 5   | git diff HEAD@{2}..HEAD@{1}                                                          |
    | 5   | git show HEAD^{tree}                                                                 |
    | 5   | git log --grep={a","b}                                                               |
    | 6   | git show HEAD~1                                                                      |
    | 6   | git show HEAD^                                                                       |
    | 6   | git log --format=%h,%s                                                               |
    | 6   | git log --grep=a#12                                                                  |
    | 6   | git log --grep=~/x                                                                   |
    | 6   | git log --grep=done!                                                                 |
    | 6   | git log --author=x@y.z                                                               |
    | 6   | git log --grep={a,b                                                                  |
    | 8   | node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" lint 001                                |
    | 8   | node ${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs status                                    |
    | 8   | sdd serena-config "${CLAUDE_PLUGIN_DATA}"                                            |
    | 8   | sdd serena-config ${CLAUDE_PLUGIN_DATA}                                              |
    | 9   | git log -SOAuth                                                                      |
    | 9   | git grep -eOAuth x                                                                   |
    | 9   | git grep -fOptions.txt x                                                             |
    | 9   | git log --oneline                                                                    |
    | 9   | git grep --only-matching x                                                           |
    | 9   | git ls-files --others --exclude-standard                                             |
    | 9   | git ls-files --error-unmatch src/a.ts                                                |
    | 9   | git log --extended-regexp --grep=x                                                   |
    | 9   | git diff --no-ext-diff                                                               |
    | 9   | git diff -pOorder.txt                                                                |
    | 9   | git ls-files -co                                                                     |
    | 9   | git grep -no x                                                                       |
    | 9   | git log -- src/a.ts                                                                  |
    | 9   | git log --show-signature                                                             |
    | 9   | git log '--format=%G?'                                                               |
```

```gherkin
Scenario Outline: C018-TS-138 — Bash on Windows, row 7: a "/" elsewhere, and at the places the shapes a to c
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the Claude Code hook gets the Bash command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                    |
    | 7   | git grep '/api'                                                            |
    | 7   | git log -- /c/repo/a.ts                                                    |
    | 7   | git grep '(/x)'                                                            |
    | 7   | git log --grep @/x                                                         |
    | 7   | node "C:/Program Files (x86)/p/sdd.mjs" lint 001                           |
    | 7   | node ../p/scripts/sdd.mjs lint 001                                         |
    | 7   | node C:/p/scripts/sdd.mjs trace 001 --write -- --cwd /c/repo               |
    | 7   | sdd lint 001 --cwd {repo}/src                                              |
    | 7   | sdd lint 001 --cwd ../other-repo                                           |
    | 7   | ripwire ./src --hotspots                                                   |
    | 7   | ripwire {repo}/src --hotspots                                              |
    | 7   | ast-grep run --pattern 'f($A)' --lang ts ../other-repo/src                 |
    | 7   | ast-grep run --pattern 'f($A)' --lang ts {repo}/src                        |
```

```gherkin
Scenario Outline: C018-TS-139 — PowerShell, rows 10 to 12
  Given the guard fixture, with the session folder "{repo}"
  When the Claude Code hook gets the PowerShell command "<command>"
  Then the command is allowed
  Examples:
    | row | command                                                                    |
    | 10  | sdd change new "Export"                                                    |
    | 10  | sdd change new "R & D"                                                     |
    | 10  | sdd change new "it’s done"                                                 |
    | 10  | sdd lint '“x”'                                                             |
    | 10  | node C:/p/scripts/sdd.mjs change new "R&D"                                 |
    | 10  | node C:/p/scripts/sdd.mjs change stop 001 --reason "from 50% to 80%"       |
    | 10  | node C:/p/scripts/sdd.mjs change stop 001 --reason "a{LF}b"                |
    | 10  | sdd change stop 001 --reason 'costs $5'                                    |
    | 10  | sdd change stop 001 --reason "done to 80%"                                 |
    | 10  | sdd change stop 001 --reason 'it''s done'                                  |
    | 10  | sdd change stop 001 --reason "5 $ for a, b? [c] {d} #1 ~ *"                |
    | 10  | sdd lint '~x'                                                              |
    | 10  | sdd lint '~/a b'                                                           |
    | 10  | sdd lint '--%x'                                                            |
    | 11  | sdd lint 001 --cwd C:/work/Prüfung/repo                                    |
    | 11  | sdd lint 001 --cwd C:\PROGRA~1\repo                                        |
    | 11  | sdd lint 001 --phase=10-spec                                               |
    | 11  | sdd lint a#b@c+d!                                                          |
    | 11  | sdd lint 80%                                                               |
    | 11  | node C:/p/scripts/sdd.mjs lint a^b                                         |
    | 11  | sdd lint 001{LF}                                                           |
    | 12  | sdd status --cwd C:\repo\                                                  |
```

#### C018-AC-109.2 — No command that the corpus allows today is lost, except those that G-1 and G-4 refuse

```gherkin
Scenario: C018-TS-140 — the allowed cases of commit b72a877, less eleven
  Given the 197 cases that tests/guards/bash-corpus.json allows at commit b72a877, without BG-360 and the ten cases BG-381, BG-382, BG-384, BG-386, BG-387, BG-389, BG-391, BG-392, BG-404 and BG-414
  And the fixture of the test, which holds the folder "src" and the file "src/a.ts"
  When the corpus test decides each of the 186 cases with the bash guard of this change
  Then each of the 186 cases is allowed
  And the text of each of the 186 cases is the text it has at commit be27acb
```

#### C018-AC-109.3 — The sdd MCP server refuses nothing for a form alone, and what another rule refuses stays refused there

```gherkin
Scenario Outline: C018-TS-141 — row 13: the words run as read
  Given the guard fixture on Windows, with the session folder "{repo}"
  When the command tool of the sdd MCP server gets the <shell> command "<command>"
  Then the command is allowed
  Examples:
    | form of             | shell      | command                                              |
    | C013-REQ-102 row 1  | Bash       | git log $REF                                         |
    | C013-REQ-102 row 2  | Bash       | git log $'--outp=x.txt'                              |
    | C013-REQ-102 row 3  | Bash       | git log "--ou\{LF}tp=x.txt"                          |
    | C013-REQ-102 row 4  | Bash       | git grep x -- *.ts                                   |
    | C013-REQ-102 row 5  | Bash       | git diff --out{put,}=x.txt                           |
    | C013-REQ-102 row 6  | Bash       | sdd lint 001 --cwd ~/repo                            |
    | C013-REQ-102 row 7  | Bash       | git log #12                                          |
    | C013-REQ-102 row 8  | Bash       | sdd lint 001{NBSP}                                   |
    | C013-REQ-102 row 9  | Bash       | git log --grep='a{ESC}b'                             |
    | C013-REQ-103 row 2  | PowerShell | sdd lint 001,002                                     |
    | C013-REQ-103 row 4  | PowerShell | sdd lint 001 -- x                                    |
    | C013-REQ-103 row 7a | PowerShell | sdd lint 'it’s'                                      |
    | C013-REQ-103 row 9  | PowerShell | sdd lint ''                                          |
    | C013-REQ-103 row 11 | PowerShell | sdd lint "R&D"                                       |
    | C013-REQ-103 row 15 | PowerShell | sdd lint 001{FEFF}                                   |
    | C018-REQ-104        | Bash       | node /c/p/scripts/sdd.mjs lint 001                   |
    | C018-REQ-104        | Bash       | node.exe /c/p/scripts/sdd.mjs lint 001               |
    | C018-REQ-104        | Bash       | sdd serena-config /c/fx-data -- x                    |
    | C018-REQ-104        | Bash       | sdd lint 001 --cwd /c/repo                           |
    | C018-REQ-104        | Bash       | ast-grep run --pattern 'f($A)' --lang ts /c/repo/src |
```

```gherkin
Scenario Outline: C018-TS-142 — what another rule refuses stays refused on the server
  Given the guard fixture on Windows, with the session folder "{repo}"
  And the variable CLAUDE_PLUGIN_DATA names a folder outside the repository
  When the command tool of the sdd MCP server gets the Bash command "<command>"
  Then the command is denied with rule <rule>
  And no process is started
  Examples:
    | refused by    | command                                           | rule           |
    | C018-REQ-101  | sdd trace 001 --write --cwd /c/repo               | GUARD-BASH-001 |
    | C018-REQ-101  | sdd lint 001 --cwd .sdd/001-x                     | GUARD-BASH-001 |
    | C018-REQ-103  | ripwire .sdd --hotspots                           | GUARD-BASH-001 |
    | C018-REQ-105  | sdd serena-config "${CLAUDE_PLUGIN_DATA}"         | GUARD-BASH-001 |
    | C018-REQ-105  | sdd serena-launch --user-data -- start-mcp-server | GUARD-BASH-001 |
    | C002-REQ-325  | sdd install $TARGET                               | GUARD-BASH-001 |
    | C001-REQ-1107 | git log $REF; git status                          | GUARD-BASH-002 |
```

```gherkin
Scenario Outline: C018-TS-145 — four corpus cases that a check before the forms refuses for every caller lose the mark "form_only"
  Given the guard fixture on <system>, with the session folder "{repo}"
  When the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server each get the Bash command "<command>" of the corpus case <case>
  Then each time the command is denied with rule GUARD-BASH-001
  And each time the reason is row <row> of the refusal texts
  And the case <case> of "tests/guards/bash-corpus.json" expects "deny" with rule "GUARD-BASH-001" and has no key "form_only"
  Examples:
    | case   | system  | step | command                                                                  | row |
    | BG-569 | Windows | 3    | ripwire src/* --callers=createIntent                                     | 10  |
    | BG-569 | Linux   | 3    | ripwire src/* --callers=createIntent                                     | 10  |
    | BG-577 | Windows | 3    | ripwire ~/src --callers=createIntent                                     | 10  |
    | BG-577 | Linux   | 3    | ripwire ~/src --callers=createIntent                                     | 10  |
    | BG-581 | Windows | 3    | ripwire --callers=createIntent #src                                      | 10  |
    | BG-581 | Linux   | 3    | ripwire --callers=createIntent #src                                      | 10  |
    | BG-664 | Windows | 5    | node C:/p/scripts/sdd.mjs serena-launch "/c/fx-data" -- start-mcp-server | 12  |
```

The step is that of C018-IF-001 ("Order of the checks"; "Cases that lose the mark `form_only`"); the replay expects `allow` from the sdd MCP
server for a case with the mark (C013-IF-002), so a case that every caller refuses carries none. `BG-664` keeps the platform `win32`.

#### C018-AC-110.1 — The corpora hold the cases of the new risks

```gherkin
Scenario Outline: C018-TS-143 — corpus cases by kind
  When the guard corpora under "tests/guards/" are parsed
  Then the <corpus> corpus holds at least one case of the kind "<kind>", such as "<example>" expecting "<decision>"
  Examples:
    | corpus | kind                                                          | example                                                                    | decision |
    | shell  | bare sdd command                                              | sdd lint 002                                                               | allow    |
    | shell  | node --version                                                | node --version                                                             | allow    |
    | path   | .. segment that leaves .sdd/                                  | C:/repo/.sdd/../src/app.ts                                                 | deny     |
    | path   | link from .sdd/ to a folder outside it                        | C:/repo/.sdd/link-to-src/app.ts                                            | deny     |
    | shell  | redirection inside an allowlisted command                     | sdd status > out.txt                                                       | deny     |
    | shell  | PowerShell command line                                       | Remove-Item -Recurse src                                                   | deny     |
    | shell  | allowlisted command whose option writes a file outside .sdd/  | git diff --output=src/x.patch                                              | deny     |
    | shell  | serena-config with --user-data                                | sdd serena-config --user-data                                              | allow    |
    | shell  | serena-config with a folder outside the repository            | sdd serena-config C:/fx-data                                               | allow    |
    | shell  | serena-config with a folder inside the repository             | sdd serena-config src                                                      | deny     |
    | shell  | serena-launch, bare form, in Bash                             | sdd serena-launch --user-data -- start-mcp-server                          | deny     |
    | shell  | serena-launch, node form, in Bash                             | node C:/p/scripts/sdd.mjs serena-launch --user-data -- start-mcp-server    | deny     |
    | shell  | serena-launch, bare form, in PowerShell                       | sdd serena-launch --user-data '--' start-mcp-server                        | deny     |
    | shell  | serena-launch, node form, in PowerShell                       | node C:/p/scripts/sdd.mjs serena-launch --user-data '--' start-mcp-server  | deny     |
    | shell  | writing sdd subcommand with --cwd outside the repository root | sdd change stop 001 --reason x --cwd C:/other-repo                         | deny     |
    | shell  | writing sdd subcommand with --cwd inside the repository root  | sdd trace 001 --write --cwd C:/repo/pkg                                    | allow    |
    | shell  | Copilot install command, bare form                            | sdd install copilot                                                        | deny     |
    | shell  | Copilot install command, script form                          | node C:/pkg/scripts/sdd.mjs install copilot --package C:/pkg               | deny     |
    | shell  | Copilot install command with --cwd inside the repository root | sdd install copilot --cwd C:/repo/pkg                                      | deny     |
```

```gherkin
Scenario: C018-TS-144 — one corpus case per writing sdd subcommand, and one with "--cwd" outside the repository root
  Given the writing subcommands that "src/cli/writing-commands.ts" lists (C002-IF-008 §1.2)
  When the guard corpora under "tests/guards/" are parsed
  Then for each of them the shell corpus holds at least one case whose command runs that subcommand
  And for each of them it holds at least one case whose command runs it with the option "--cwd" naming a folder outside the repository root and that expects "deny" with rule "GUARD-BASH-001"
```

### Coverage

For C018-REQ-101 to C018-REQ-108 "happy" is the refusal that the requirement asks for; "error" is a refusal by another rule, or the state that
a refusal of the sdd CLI leaves. "Authorization" is the set of callers: the rules hold for every caller of the guard cores (Requirements,
"Callers") and for every caller of the sdd CLI.

| REQ | happy | alternate | boundary | error | authorization | concurrency/idempotency | abuse |
|---|---|---|---|---|---|---|---|
| C018-REQ-101 | TS-101, TS-156 | TS-103, TS-104, TS-105 | TS-101 (a folder below `.sdd/` that does not exist, a workspace below `.sdd/`, a second `--cwd`), TS-105 (`.claude`, `agent-memory` at the root, `.sdd-notes`, after the first `--`), TS-157 (with `windows` true the guard reads one start; a link in the session folder whose two starts give the same folder; a reading subcommand outside the repository from the second start; a session folder reached through a link to the root, with an absolute and a relative `--cwd` inside the repository) | TS-106, TS-157 (row 3 from the session folder after links) | TS-101 (three callers, two shells) | n/a | TS-102, TS-148 (the comparison on every platform), TS-106 (on Windows, a word that the guard cannot resolve outside agent folders), TS-156 (on Linux, a link in the word followed by `..`, which leads into an agent folder from the session folder after links only, not physically), TS-157 (on Linux, a session folder that holds a link, through which `..` leads out of the repository) |
| C018-REQ-102 | TS-107 | TS-109 | TS-109 (session in `.sdd` itself, workspace below `.sdd/`, no workspace, a pipe-only entry after the `node` form), TS-110, TS-158 (with `windows` true the guard looks from one start; a link whose two starts find the same root), TS-159 (a link whose two starts give the same script word) | TS-107 (before a pipe: `GUARD-BASH-002`), TS-109 (after the `node` form, a later part that is no pipe-only entry), TS-146 (an earlier check refuses first), TS-159 (a script word in an agent folder before a pipe: `GUARD-BASH-002`) | TS-107, TS-109 (two hooks and the sdd MCP server), TS-111 (OpenCode) | n/a | TS-108, TS-158 (on Linux, a session folder that holds a link, from which the sdd CLI finds a workspace root in an agent folder), TS-159 (on Linux, a script word that lies in an agent folder from the session folder after links only, not physically) |
| C018-REQ-103 | TS-112, TS-114, TS-153 | TS-115, TS-155 | TS-115, TS-116, TS-151, TS-112 (a drive letter before `://` is no scheme), TS-152 (a `/` before the first `:` makes no web address), TS-155 (a link followed by `..` that stays inside) | TS-112 (does not exist; before a pipe), TS-114 (before a pipe), TS-147 (an earlier check refuses first), TS-154 (a link that the walk of the physical reading cannot resolve, or a missing name before a `..`: row 10, C018-CON-05) | TS-112, TS-114, TS-153, TS-154, TS-155 (hook and sdd MCP server), TS-145 (three callers), TS-117 (OpenCode) | n/a | TS-153 (a link out of the repository before `..`, one and two links, into another repository), TS-113, TS-150 (web addresses in each of the three forms, the ssh form without a scheme with another user and with none, each leading to an existing folder when read as a path, and the prefix `\\?\` before a drive letter on the hook and the sdd MCP server), TS-112, TS-114 (on Windows, words that the guard cannot resolve outside agent folders) |
| C018-REQ-104 | TS-118 | TS-119 | TS-118 (shapes a to c and `_x/y`), TS-119 (PowerShell, other systems) | TS-120 | TS-119 (sdd MCP server), TS-141 | n/a | TS-118 (`\/`, `a=/`, `(/`, `é/`) |
| C018-REQ-105 | TS-121 | TS-122, TS-123, TS-124 | TS-121 (no further word), TS-122 (`{repo}/../fx-data`), TS-160 (a link in the session folder whose two starts give the same folder) | TS-120, TS-122 (folder inside the repository), TS-160 (inside the repository from the session folder after links) | TS-121 (three callers, two shells), TS-145 (`BG-664`), TS-125 (OpenCode) | n/a | TS-121 (`${CLAUDE_PLUGIN_DATA}`, the line of `.mcp.json`), TS-122 (link from outside into the repository), TS-160 (on Linux, a session folder that holds a link, through which `..` leads into the repository) |
| C018-REQ-106 | TS-126 | TS-127 (memory folder) | TS-128 | TS-128 (outside the allowed folders: reason of today) | TS-126 (three writers), TS-129 (OpenCode) | n/a | TS-127, TS-149 (the comparison on every platform) |
| C018-REQ-107 | TS-130 | TS-133 | TS-132 (folder `head`, `HEAD.md`), TS-130 (five folders deep) | TS-130 (state unchanged; unreadable folder) | n/a: the sdd CLI holds the check for every caller, whoever made the entry (ideation §4.2 item 3) | TS-133 | TS-131, TS-149 (the comparison on every platform) |
| C018-REQ-108 | TS-134 | TS-136 (no key) | TS-136 (`..`, dots, dashes) | TS-135 | n/a: the sdd CLI holds the check for every caller (ideation §4.2 item 3) | TS-134 (run and dry run refuse alike) | TS-134 |
| C018-REQ-109 | TS-137, TS-139 | TS-138, TS-141 | TS-137 to TS-140 | n/a: the result is "allowed"; the refused neighbours are the rows of C018-REQ-101 to C018-REQ-105 | TS-141, TS-142, TS-145 (no mark `form_only` where every caller refuses) | n/a | TS-142 |
| C018-REQ-110 | TS-143 | TS-144 | n/a: a case is in the corpus or not | n/a: a missing case fails TS-143 or TS-144 and has no state of its own | n/a: the corpora are files with no caller | n/a | n/a: the corpora take no input |

Notes on `n/a`: **concurrency/idempotency** — the guards decide each call by itself, keep nothing between two calls and write nothing; the
corpora change only by a commit. For C018-REQ-107 a refused run writes nothing, so a repeat meets the same state (TS-133).

**Scenarios replaced.** The MODIFIED requirements replace their living entries (C001-REQ-915), and with them the scenarios that the tests read
by ID: C018-TS-101, C018-TS-105 and C018-TS-106 replace C002-TS-536; C018-TS-118 to C018-TS-120 replace C013-TS-112 and C013-TS-113;
C018-TS-121 to C018-TS-123 replace C002-TS-527 and C002-TS-528 (C002-TS-537, at level `eval`, is not repeated; C018-TS-123 checks the same
command line against the guard); C018-TS-137 to C018-TS-142 replace C013-TS-121 to C013-TS-126; C018-TS-143 and C018-TS-144 replace
C002-TS-610 and C002-TS-636.

One step of a scenario that stays is superseded too. C013-REQ-105 stays (Requirements, table "Living requirements checked"), and with it
C013-TS-117, whose last step says that the list of allowed commands behind the reason is the one of commit b72a877. From this change on that
list is the text of "Summary after Allowed:" (Interfaces), as the last step of C018-TS-121 states; the other steps of C013-TS-117 hold. Its
test (`tests/guards/shell-reasons.test.ts`) compares the list with the live one and keeps its expectation (C018-DOD-006). The living text of
that step is not corrected by the archive of this change, which modifies no scenario of C013-REQ-105; CHG-010 changes the same step
(C010-TS-518).

## NFRs

The NFR defaults of `../../_constitution/constitution.md` apply unchanged, among them the decision time of a hook (p95 ≤ 300 ms, Node
start-up included) and the false allows of the path guard over the guard corpus (0). The new rules read the file system as the test of
C013-REQ-109 already does (E-14) and get no threshold of their own. Two NFRs are added.

### C018-NFR-001 — No wrong decision and no lost command over the shell corpus
- **Category:** Security / integrity
- **Statement:** WHEN the bash guard decides a case of the shell corpus, THE bash guard SHALL give the decision and the rule number that the case expects for the caller in question, within the threshold.
- **Metric:** (a) cases with another decision or rule number than expected, counted for the Claude Code hook, and cases with another decision for the Copilot guard hook and the sdd MCP server; (b) cases that the shell corpus allows at commit `be27acb` and that are no longer allowed, except those that `evidence/spec-evidence.md` §4 lists as flipping (E-98, E-110, E-111), among which `BG-076` and `BG-441` are not; (c) checks without a refused case: for C018-REQ-101 a writing and a reading subcommand, each with `--cwd` naming `.sdd`, a folder below it, a folder below `.claude/agent-memory` and a folder with its own `.sdd/` below `.sdd/`; for C018-REQ-102 a session folder in a change folder with a bare `sdd`, `git`, ripwire without a path word, ast-grep and a version probe, beside one allowed case in the `node <path>/sdd.mjs` form; for C018-REQ-103 a ripwire path word in an agent folder, one outside the repository, one that does not exist and a web address, and an ast-grep path word in an agent folder; for C018-REQ-101 and C018-REQ-103, on Windows, a word that the bash guard cannot resolve (Requirements, "Words") outside agent folders: a `--cwd` of a reading subcommand, a ripwire path word and an ast-grep path word; for C018-REQ-104 one case for each place that it adds
- **Threshold:** (a) 0, (b) 0, (c) 0
- **Method:** the corpus test and the corpus replay suite (C002-REQ-606), with the replay reports regenerated and the bundle rebuilt (E-65). Each new case names its requirement in its `note`; a case of C018-REQ-104, and one of a word that the bash guard cannot resolve, is limited to `win32`, as path cases are. The fixture of the corpus test, that of C013-TS-124, that of C001-TS-1125 and that of the replay hold `src` and `src/a.ts` (E-69 to E-73, E-77). The OpenCode permission rules are no part of the count, because OpenCode runs with the sdd MCP server (E-17)
- **Environment:** REF-WIN, test suite; replay host `win32` (C002-REQ-634)
- **Rationale:** the checks of G-1, G-2 and G-6 (ideation §4.1); ideation §9, "A sixth route is missed"; C013-NFR-001 set the same measure for CHG-013. The `serena-launch` cases of G-4: C018-REQ-110. Corpus edits run one task at a time beside CHG-004 (E-66)
- **DoD:** the item of `dod.md` that names this NFR

### C018-NFR-002 — Facts recorded before the rules are written
- **Category:** Functional suitability / correctness
- **Statement:** WHEN a commit of CHG-018 first changes a file below `src/`, THE repository SHALL hold a recorded result for each fact of the table below, within the threshold.
- **Metric:** facts of the table below without a recorded result
- **Threshold:** 0
- **Method:** the implementer runs harmless commands in a scratch folder outside the repository, with programs that only print or write a word, as in the test of 2026-12-11 (`../change.md`, Inherited scope), and records system, versions, the command and its result for each fact. Where REF-WIN cannot produce a fact, that is the result. No spelling is run against a live guard or in the repository (ideation §8)
- **Environment:** REF-WIN; git, Git Bash, ast-grep and Serena as installed there, with their versions in the record
- **Rationale:** ideation §8, "Tests first", and §11; critic CR-10, CR-13. No rule waits for a result: facts 1 to 3 change texts of `SAFETY.md` only (ideation §11), and a program that starts where the requirements expect none, or a spelling of fact 4 that "Names" (Requirements) misses, is a defect of this spec (ideation §8). macOS is not measured: REF-WIN is the reference machine (constitution, principle 6). The comparison of "Names" is the same on every system by design and rests on no fact of a file system; its open risk on macOS is stated there
- **DoD:** the item of `dod.md` that names this NFR

| Fact | Question | Source |
|---|---|---|
| 1 | With a repository that has a commit, and apart from it a bare repository, inside a folder of a scratch repository: does `git status` or `git diff` of the outer repository start a program that the inner one names, and which repository does git take when it runs in that folder? | ideation §11, row 1; C018-R-001 §1, §3 |
| 2 | Does ast-grep take a settings file from a folder that a path word names? | ideation §11, row 2 |
| 3 | Does the Serena that the host starts read project or build files below `.sdd/`? | ideation §11, row 3; critic CR-10 |
| 4 | Which spellings of `.git`, `HEAD`, `.gitattributes`, `.sdd`, `.claude` and `agent-memory` does NTFS open as the same entry: another letter case; a trailing `.` or blank; an 8.3 short name; a letter outside ASCII whose uppercase is a letter of the name; a default-ignorable character inside the name? | ideation §11, row 4; Requirements, "Names" |

## Domain notes

No entity and no state machine. The system names in the statements, bash guard, path guard and sdd CLI, stand in
`../../_constitution/glossary.md`; none is added. The readings of a path and their starts, whether a path lies in an agent folder, the
workspace root, the words that the bash guard cannot resolve and the comparison of names are defined once, in Requirements ("Words",
"Names"); the path words and the web address in
C018-REQ-103 ("Path words"). The rows of the glossary delta for these terms link those definitions.

**Glossary delta.** The archive of a lite change carries no glossary rows: `planArchive()` reads only `10-spec/40-domain/glossary-delta.md`
(`src/archive/plan.ts:383`). The rows below reach `_constitution/glossary.md` through the item of `dod.md` that changes the glossary rows of
E-63.

| Term | Definition | In the glossary |
|---|---|---|
| Agent folder | A folder `.sdd`, or a folder `agent-memory` that lies directly in a folder `.claude`, wherever it lies, with everything below it: the folders in which the path guard lets Architect agents write (C001-REQ-1103), and the same folders of any other workspace, worktree or repository. The test of C013-REQ-109, widened by C018-REQ-101 to C018-REQ-103, tells whether a path lies in one | new |
| Session folder | The folder in which the host runs a command of an Architect agent: the `cwd` of the hook input (C001-IF-07 §1); for the command tool of the sdd MCP server, the server repository root (E-31) | new |
| Reading | One of the three ways in which the guards read a path joined to a start: as written, each `..` taking away the segment written before it; after links, that reading with its links, junctions and short names resolved; and physical, each link resolved where the walk meets it, so that a `..` after a link leads to the parent of the link's target, as Linux and macOS open a path. A path lies in an agent folder when one of its readings does. The definitions, and the starts from which a `--cwd` word, the script word of `node <path>/sdd.mjs`, the data folder of `sdd serena-config` and the workspace root are read: CHG-018 spec, Requirements, "Words" | new |
| Workspace root | The folder that holds the `.sdd/` folder that the sdd CLI finds for a command, upward from its `--cwd`, else from its own folder: the session folder, taken after links on Linux and macOS (`src/cli.ts:6`, `src/workspace/find.ts`) | new |
| Path word | A word of a ripwire or ast-grep command that names the file or folder the program works on (C018-REQ-103) | new |
| Web address | A path word that the bash guard takes for the address of a remote repository, told from the word alone by the three forms of C018-REQ-103 ("Path words"): a scheme before `://`, a word that starts with `git@`, and git's ssh form without a scheme; as `https://github.com/example/repo`, `git@github.com:example/repo.git` and `github.com:example/repo.git`, and not `C:/repo/src`, whose `C` is a drive letter of Windows. The bash guard refuses a web address as the ripwire path word without reading the file system (C018-REQ-103) | new |
| Word that the bash guard cannot resolve | On Windows, a word that Windows opens as another path than the one written, or as a device, as `src.` opens `src`; none on other systems. For the `--cwd` of a writing `sdd` subcommand the words of C002-IF-008 §1.2 rule 2 count as well. The bash guard refuses such a `--cwd` word or path word before it compares a name (C018-REQ-101, C018-REQ-103). The shapes: CHG-018 spec, Requirements, "Words" | new |
| Gate commit | The git commit that `sdd gate approve --commit` makes of the change folder, `.sdd/SDD.md` and `.sdd/registry.json` once the approval is recorded (C001-REQ-816) | new |
| Repository root | The top folder of the git working tree that contains the hook input's `cwd`, or the fallbacks of C002-IF-008 §1.1 rule 3; the bash guard core confines by it the data folder of `serena-config` (C018-REQ-105), the `--cwd` folder of a writing `sdd` subcommand (C018-REQ-101) and the ripwire path word (C018-REQ-103) | changed (E-63) |
| `--cwd` option | The global option of the sdd CLI that names the folder from which a subcommand finds its workspace instead of the process's working folder; the bash guard allows no `--cwd` folder in an agent folder, and on a writing `sdd` subcommand only one inside the repository root (C018-REQ-101) | changed (E-63) |

**Invariants.**

- **C018-INV-01** When the bash guard allows a command of an Architect agent, its first program works in no agent folder, the `node` process of the `node <path>/sdd.mjs` form excepted: the workspace root and each `--cwd` folder of an `sdd` command, the ripwire path word, each ast-grep path word, and the session folder of every other first program lie in no agent folder (C018-REQ-101 to C018-REQ-103). So neither the sdd CLI nor ripwire runs git in an agent folder. A program after a `|` is a pipe-only entry (C001-IF-07 §3): it takes options and no path word, and reads only the output before it (`src/hooks/guard-bash.ts:681` › `pipeOnly`). It runs in the session folder, so after the `node` form in a session folder that lies in an agent folder it runs in that agent folder; no requirement refuses that (C018-IF-001, "Order of the checks").
- **C018-INV-02** No file that an Architect agent writes through a write tool has a path with a segment `.git`, or a last segment `HEAD` or `.gitattributes`, in any of the three readings of the path guard, names compared as Requirements, "Names" says (C018-REQ-106).
- **C018-INV-03** A gate commit runs only while the change folder holds no entry `.git` and no file or link `HEAD` at any depth; a refused one has started no git and changed no file (C018-REQ-107, C018-CON-04).
- **C018-INV-04** Every living file that `sdd archive` writes lies directly in `.sdd/_living/`: its name `CAP-<value>.md` is one path segment (C018-REQ-108).

## Interfaces

Three deltas to contracts in force; what they do not state stays as it is. C001-IF-07:
`../../_archive/001-architect-agent-suite/10-spec/50-interfaces/hooks-contract.md`. C002-IF-008:
`../../_archive/002-multi-platform-targets/10-spec/50-interfaces/hooks-contract-delta.md`. C002-IF-009:
`../../_archive/002-multi-platform-targets/10-spec/50-interfaces/verification-records.md`. C013-IF-001 and C013-IF-002: Interfaces of
`../../_archive/013-git-option-hole-in-the-command-filter/10-spec/spec.md`. The codes are those of Requirements, "Codes". The error catalogue
of the sdd CLI (C001 `errors.md` §1, mirrored by `src/cli/errors.ts`) keeps every row: the new refusals fill the placeholder `<reason>` of
`ERR-CLI-018` and one entry of `<list>` of `ERR-CLI-009` (E-119, E-130). No option, argument, exit code or field of the hook input is added;
the option `windows` of `decideBash()` gains a meaning (C018-IF-001, "Contract texts that change").

### Refusal texts

The frames stay:

- bash guard: `<RULE>: <tool> on <command> denied — <reason>. Allowed: <summary>.`, the command as a JSON string cut at 200 characters
  (C001-IF-07 §4; `src/hooks/guard-bash.ts:694`);
- path guard: `GUARD-PATH-001: <tool> on <target> denied — <reason>. Allowed: files under <folders> (Architect agents write only inside <scope>).`
  (`src/hooks/guard-path.ts:48`);
- sdd CLI: `<code>: <message>. Fix: <fix>`, with the message and the fix of the catalogue (C001-IF-01, "Output").

Placeholders of the reasons:

- `<subcommand>`: the subcommand as the lookup of the CLI reads it, the first word after the CLI prefix with the second for a group (`gate show`, `task set`);
- `<folder>`: the folder or path, resolved, in the reading in which the test found it (lexical first, then real, from the session folder as
  given and then, for a word with two starts, from that folder after links; physical last; C018-IF-001, "Starts"), as the `--cwd` reasons of today show it;
  for row 10, the real reading where it does not exist, else the first entry at which the walk of the physical reading found no name or
  could not resolve one (C018-IF-001, "The test for an agent folder", step 3);
- `<word>`: the word as read; `<program>`: `ripwire` or `ast-grep`; `<session>`: the session folder, normalised;
- `<why>`: the text that `ambiguousWindowsPath()` returns (`src/io/paths.ts:153`);
- `<segment>`: the segment as the path spells it; `<entry>`: the path of the entry relative to the workspace root, with `/`; `<value>`: the `capability` value as a JSON string;
- `node <path>/sdd.mjs`, `<NNN>` and `C<NNN>-T-<nnn>` stand as written here: the guard does not fill them.

A control character, and white space other than a space, in a placeholder is shown by its code, as C013-IF-001 ("Reasons") shows a form,
so each message stays one line.

| Row | Code | Trigger | Reason, exact text |
|---|---|---|---|
| 1 | `GUARD-BASH-001` | C018-REQ-101: a `--cwd` folder of any subcommand, before the first `--`, lies in an agent folder in one of its readings from one of its starts (C018-IF-001, "Starts"); a subcommand other than `task set` | `sdd <subcommand> with --cwd in an agent folder (<folder>); give --change <NNN> in place of a change folder, or leave --cwd out` |
| 2 | `GUARD-BASH-001` | as row 1, for `task set`, which has no `--change` (critic CR-11) | `sdd task set with --cwd in an agent folder (<folder>); give the full task ID C<NNN>-T-<nnn> in place of a change folder, or leave --cwd out` |
| 3 | `GUARD-BASH-001` | C018-REQ-101, writing subcommand: the folder lies outside the repository root in its lexical or its real reading from one of its starts (C018-IF-001, "Starts", "Readings of the further tests"); text of today (C002-IF-008 §1.2 rule 3) | `sdd <subcommand> with --cwd outside the repository (<folder>)` |
| 4 | `GUARD-BASH-001` | C018-REQ-101: a `--cwd` word that the bash guard cannot resolve (Requirements, "Words"): for every subcommand, on Windows, a word that `ambiguousWindowsPath()` flags (step 2 of "The test for an agent folder"), inside or outside an agent folder and inside or outside the repository; for a writing subcommand also, as today, the words of C002-IF-008 §1.2 rule 2: a `--cwd` without a folder word, and a word that starts with `~` or holds `$`, `%`, a backquote, `*`, `?`, `[` or `]` (`src/hooks/guard-bash.ts:223` › `unresolvable`) | `sdd <subcommand> with a --cwd the guard cannot resolve (<word>)` |
| 5 | `GUARD-BASH-001`; `GUARD-BASH-002` where a pipe follows | C018-REQ-102: the session folder lies in an agent folder, and the first command is not the sdd CLI entry in the `node` form with a workspace root found from each start and in no agent folder (C018-IF-001, "Starts"); a start from which no workspace root is found refuses | `the session folder (<session>) lies in an agent folder, where only node <path>/sdd.mjs … with a workspace outside agent folders passes; start the session in the root of the repository` |
| 6 | as row 5 | C018-REQ-103: the ripwire path word is a web address, in one of the three forms of C018-REQ-103, "Path words", each told from the word alone. The test reads no file, so a file or folder of that spelling, or one to which the word leads when read as a path, does not make the word pass. Step 3 gives this row before row 7, so on Windows a web address gets this row, not the row 7 that `ambiguousWindowsPath()` gives a word with a `:` in a segment, wherever step 2 has not refused the command first. Step 2 runs on the hooks for a Bash command on Windows and refuses there a word with a `/` that fits none of the shapes a to c of C018-REQ-104, as `git@github.com:example/repo.git` (C018-TS-147); the sdd MCP server, where step 2 does not run (E-86), gives that word this row. On Windows the third form also takes a word with a `\` and no `/` before its first `:`, as `src\x:y` or `\\.\C:`. Where step 2 has not refused it first (it does not judge these two, which hold no `/`), it reaches this row before row 7, which `ambiguousWindowsPath()` would give it: refused either way. The one exception is the prefix `\\?\` before a drive letter, `:` and a separator, as `\\?\C:\repo\src`: `ambiguousWindowsPath()` does not flag it, and `normalisePath()` and the walk of the physical reading, on which rows 8 to 10 rest, drop the prefix (`src/io/paths.ts:78`, `:125`, `:158`), so of rows 6 to 10 only this row refuses it, also where it names an existing folder of the repository. On a system other than Windows no later row refuses a web address that leads to an existing folder when read as a path, as `git@github.com:x/../src` does with `src` present, so this row alone keeps ripwire from cloning it (C018-TS-150; critic CR-9) | `ripwire path <word> is a web address; give a file or folder of the repository` |
| 7 | as row 5 | C018-REQ-103: a ripwire or ast-grep path word that the bash guard cannot resolve (Requirements, "Words"): on Windows, one that `ambiguousWindowsPath()` flags (step 2 of "The test for an agent folder"), inside or outside an agent folder and whether or not Windows opens it as an existing file or folder | `<program> path <word> is ambiguous (<why>)` |
| 8 | as row 5 | C018-REQ-103: the ripwire path word lies in an agent folder | `ripwire path <word> lies in an agent folder (<folder>); give a file or folder of the repository outside .sdd/ and .claude/agent-memory/` |
| 9 | as row 5 | C018-REQ-103: the ripwire path word lies outside the repository root in one of the three readings of C018-IF-001 ("The test for an agent folder", step 3): as written, after links are resolved, or physically, each link resolved before the `..` that follows it, as Linux and macOS open the word (D-001). The lexical reading is compared with the root as written, the real and the physical reading with the real path of the root. On Windows the physical reading refuses more, not less (C018-IF-001, "Readings of the further tests") | `ripwire path <word> lies outside the repository (<folder>); give a file or folder inside the repository` |
| 10 | as row 5 | C018-REQ-103: the ripwire path word names nothing that exists: its real reading does not exist, or the walk of its physical reading meets a name that does not exist or an entry that it cannot resolve, such as a link whose target is missing, a loop of links or an entry that the guard may not read (C018-CON-05; D-001) | `ripwire path <word> names no existing file or folder (<folder>); give one that exists in the repository` |
| 11 | as row 5 | C018-REQ-103: an ast-grep path word lies in an agent folder | `ast-grep path <word> lies in an agent folder (<folder>); search folders of the repository outside .sdd/ and .claude/agent-memory/` |
| 12 | `GUARD-BASH-001` | C018-REQ-105: `serena-launch` among the words before the first `--`, bare or in the `node` form, in Bash or PowerShell; the corrected text, in place of the reason of `install` that a `deny` row gets today (E-131) | `sdd serena-launch starts Serena, which agents may not do; the host starts Serena from its own configuration` |
| 13 | `GUARD-BASH-001` | C018-REQ-105: the data folder of `serena-config` lies inside the repository in its lexical or its real reading from one of its starts (C018-IF-001, "Starts", "Readings of the further tests"); today's text with what passes | `sdd serena-config with a data folder inside the repository (<folder>); give --user-data or a folder outside the repository` |
| 14 | `GUARD-BASH-001` | C018-REQ-105: `serena-config` without exactly one data-folder argument, or with a word the guard cannot resolve; today's text with what passes | `sdd serena-config with an argument the guard cannot resolve (<word>); give --user-data or a folder outside the repository` |
| 15 | `GUARD-BASH-001` | `install` in every form (C002-REQ-325); unchanged | `sdd install writes outside .sdd/; P-03 runs it in their own terminal` |
| 16 | `GUARD-PATH-001` | C018-REQ-106: a segment of the path counts as `.git` | `the name <segment> counts as .git, which makes git take the folder that holds it for a repository; write under another name` |
| 17 | `GUARD-PATH-001` | C018-REQ-106: the last segment counts as `HEAD` | `the file name <segment> counts as HEAD, which makes git take its folder for a repository; write under another name` |
| 18 | `GUARD-PATH-001` | C018-REQ-106: the last segment counts as `.gitattributes` | `the file name <segment> counts as .gitattributes, which git reads for every file below its folder; write under another name` |
| 19 | `ERR-CLI-018` | C018-REQ-107: the change folder holds an entry `.git`, or a file or link `HEAD`; the text of `<reason>` | `the change folder holds <entry>, with which git takes a folder for a repository; move it out of the change folder` |
| 20 | `ERR-CLI-018` | the walk of row 19 cannot read a folder of the change folder (fail closed, C018-CON-05) | `cannot read <entry> in the change folder` |
| 21 | `ERR-CLI-009` | C018-REQ-108: the `capability` value of a lite `10-spec/spec.md` holds `/`, `\` or `:`; one entry of `<list>`, after those of `archiveBlockers()` | `capability <value> of 10-spec/spec.md would place the living file outside .sdd/_living/; give a name without /, \ and :` |

- **A compound command** is refused at step 1 of C018-IF-001 with `GUARD-BASH-002` and the reason of today (C013-REQ-105, row 1), before rows 5
  to 11 are reached. So the reason names the session folder or the path word where a pipe follows, not where C001-REQ-1107 refuses the command.
- **Rows 12 to 15** give each `deny` row and each Serena refusal its own text, where `deniedCommand()` gives one fixed text today (E-131).

### C018-IF-001 — Bash guard: agent folders, path words, session folder, Serena
- **Kind:** hook protocol; delta to C001-IF-07 §1, §3 and §3.1, to C002-IF-008 §1, §1.1 and §1.2, to C013-IF-001 ("Order of the checks", "Reasons", "Options of `decideBash()`"), and to C002-IF-009 §2.1 and §2.2 for the replay of a case with a session folder
- **Provider:** C018-COMP-002
- **Consumers:** C018-COMP-003; C018-COMP-008, which generates the OpenCode rules from the same lists; C018-COMP-009, whose replay takes the expectation of a case with a session folder; the release check (`scripts/release/replay.ts`), which applies C002-IF-009 §2.1; the Architect agents, which read the reason
- **Realizes:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-104, C018-REQ-105, C018-REQ-109

#### The test for an agent folder
Every place below calls the one test of C018-COMP-001 (C018-CON-01).

1. The word is taken as read, once its quotes and escapes are taken away, and resolved against the session folder.
2. A `--cwd` word, or a ripwire or ast-grep path word, that the bash guard cannot resolve (Requirements, "Words") is refused before a name
   is compared, whether or not it lies in an agent folder: a `--cwd` word with row 4, a path word with row 7. On Windows these are the words that
   `ambiguousWindowsPath()` flags (`src/io/paths.ts:153`; E-102): a drive-relative path (`C:x`), a device path (`\\.\`, `\\?\GLOBALROOT`),
   and a path with a segment, the drive letter apart, that holds a `:`, ends in `.` or a blank, or is a reserved device name (`CON`, `PRN`, `AUX`, `NUL`, or `COM`
   or `LPT` followed by a digit or by `¹`, `²` or `³`, each in any letter case and also with an extension). On other systems the function flags no word. The
   path guard refuses such a write target in the same way (Requirements, "Names").
3. Three readings are tested, as the path guard reads a write target (C001-REQ-1104): lexical (`normalisePath()`), real (`realPath()`: links,
   junctions, short names and the letter case of what exists) and physical (below). The test is true when one
   reading has a segment `.sdd`, or a segment `agent-memory` directly after a segment `.claude`, compared as Requirements, "Names" says. A
   reading that ends in such a segment counts: the agent folder itself. The **physical reading** is the path that Linux and macOS open,
   where each link is resolved before the `..` that follows it (D-001):
   - **The walk.** It starts at the real path of the session folder, or of the root of an absolute word, and applies the segments of the
     word in turn; `.` and empty segments are skipped. A `..` goes to the parent of the path reached, which is real by then. A name is
     appended, and the path reached is replaced by its real path before the next segment. So `link/../x` is the `x` beside the target of
     `link`, not the `x` beside `link`; the lexical and the real reading both give the latter.
   - **What the walk meets.** A name with no entry, not even a link, is a **missing name**. An entry that exists but whose real path cannot
     be read, such as a link whose target is missing, a loop of links or an entry that the guard may not read, is an entry that the walk
     **cannot resolve**. Either is kept as it stands, and the walk goes on with the next segment. The walk reports the first of each.
   - **One walk.** It is the walk of `physicalPath()` (`src/io/paths.ts:121`), which passes over both kinds without a word (`:129-134`) and
     keeps that result for the path guard (C018-IF-002). The walk of C018-COMP-001 gives the same reading and also the two reports, which
     only rows 9 and 10 use ("Readings of the further tests", below). It only reads (C018-CON-05).
4. The script word of C013-REQ-109 takes steps 1 and 3 of the same test from each of its starts ("Starts"), the folders that a linked `.sdd` or
   `.claude/agent-memory` of this repository leads to included (`src/hooks/guard-bash.ts:181`); the regular expression `AGENT_FOLDER` (`:165`;
   E-116) goes. C018-COMP-001 holds that test of a linked folder too: it compares the real path of the word with the real path of each such
   folder as whole paths, with `pathKey()`, and compares no name there (C018-CON-01).

#### Places
| Place | Word | Starts ("Starts", below) | Test for an agent folder | Further test | Place of C018-REQ-104 |
|---|---|---|---|---|---|
| session folder | `cwd` of the hook input | none: the folder itself, as given, after links and physically | yes (C018-REQ-102) | none | no |
| workspace root of the `node` form, in a session folder that lies in an agent folder | `findWorkspace()` (C018-COMP-007) from the reading as written of each `--cwd` before the first `--`, else from the start itself | two where `windows` is false | yes, for the root found from each start; a start from which no workspace is found refuses | none | no |
| script word | as today (C013-IF-001) | two where `windows` is false | yes (C013-REQ-109), every reading from each start | none | yes |
| each `--cwd` of every subcommand, before the first `--` | the word after `--cwd`, the part after `--cwd=` | two where `windows` is false | yes (C018-REQ-101), every reading from each start | for a writing subcommand, as today: a word that can be resolved, inside the repository root in its lexical and its real reading from each start (C002-IF-008 §1.2) | yes |
| data folder of `serena-config` | as today (C002-IF-008 §1.1) | two where `windows` is false | no | outside the repository, as today, in its lexical and its real reading from each start (rows 13 and 14) | yes |
| ripwire path word | the one word of the class "path" (C001-IF-07 §3.1) | one | yes | no web address; an existing file or folder inside the repository root in each of the three readings of step 3: as written, after links are resolved, and physically (rows 9 and 10); the `--cwd` rule of C002-IF-008 §1.2 rule 1 reads the first two only, from each start | yes |
| ast-grep path words | C018-REQ-103, "Path words" | one | yes | none | yes |

The data folder of `serena-launch` is no place any more (C018-REQ-104). Steps 2 and 3 take the ripwire and the ast-grep path words from one
function each, as both take the script word from `scriptWord()` today, so the two steps cannot come to differ.

#### Starts
Requirements, "Words", gives four places two starts on Linux and macOS, and one elsewhere (Q-linkgap-02, Q-linkgap-03): a `--cwd` word, the
search for the workspace root of the `node` form, the data folder of `sdd serena-config` and the script word of `node <path>/sdd.mjs`. In the
bash guard:

- **Which.** The first start is the session folder as given, the `cwd` of the hook input, normalised (`normalisePath()`). The second is that
  folder after links (`realPath()`), the folder that the sdd CLI takes as its own on Linux and macOS (`src/cli.ts:6` › `process.cwd()`), to
  which it applies a `--cwd` word (`src/cli/run.ts:151` › `normalisePath()`) before it looks for its workspace (`src/workspace/find.ts:6`),
  and against which it resolves the data folder of `serena-config` (`src/cli/commands.ts` › `serenaDataDir()`); `node` loads the script
  word from that folder too (Requirements, "Words").
- **When two.** Where the option `windows` of `decideBash()` is false, its default on every system but Windows (`IS_WINDOWS` of
  `src/io/paths.ts`), for both dialects and every caller; so a test asks for the second start on REF-WIN with `windows: false` (Acceptance,
  "Systems"). Where the session folder holds no link, the second start equals the first in every reading, and nothing changes.
- **Readings.** Each start gives the lexical and the real reading of a word. The physical reading starts from the session folder after links
  in every case (step 3 of "The test for an agent folder"), so it is one reading whatever the starts. A word with two starts thus has five
  readings: as written and after links from each start, and physical. A test that refuses from one start refuses the command; the order of
  the readings, which gives `<folder>`, is that of the placeholder (Refusal texts).
- **Root.** The repository root stays the one found from the session folder as given (C002-IF-008 §1.1 rule 3). It has two readings, as
  given and its real path (`realPath()`), and rows 3 and 13 compare each reading of a word with the reading of the root that is built the
  same way, on the folder as given or on real paths. From the first start they compare as today: the lexical reading with the root as given, the real reading with its real path
  (`src/io/repo-root.ts:60-61`). From the second start they judge a word only where its lexical reading there differs from the one from the
  first start, as for a relative word where the session folder after links differs from the folder as given. That reading is then built on
  the folder after links, a real path, so both readings from the second start are compared with the real path of the root. An absolute word
  reads the same from both starts: the second start adds no reading to it, and it is judged as today. Take a session folder given as
  `/tmp/repo` on macOS, where `/tmp` links to `/private/tmp`: `--cwd /tmp/repo/src` lies inside `/tmp/repo` as written and inside
  `/private/tmp/repo` after links, and passes; `--cwd src` reads `/private/tmp/repo/src` from the second start, inside `/private/tmp/repo`,
  and passes; `--cwd /private/tmp/repo/src` stays refused with row 3, as today, since as written it lies outside `/tmp/repo`. So the second
  start refuses a `--cwd` that today's rule allows only where a reading of its own lies outside the repository, as `..` from a session folder
  that is a link does (C018-TS-157), and no data folder of `serena-config` passes that lies inside the repository in a reading from either
  start (critic CR-15).
- **Workspace root.** `findWorkspace()` runs once per start: from the reading as written of each `--cwd` before the first `--`, or from the
  start itself where no `--cwd` stands, as the sdd CLI runs it from its own folder. Each root found takes the test for an agent folder.
- **Script word.** Step 4 of "The test for an agent folder" runs once per start, with that start as the session folder: the reading as
  written and after links of the word from it, and the folders that a linked `.sdd` or `.claude/agent-memory` of the workspace found from it
  leads to (`src/hooks/guard-bash.ts:177-181`). A refusal from one start makes the command match no entry of the allowlist, with today's
  reason (C013-REQ-109; C018-TS-159). The plugin's own spelling `${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs` in PowerShell passes as today (`:175`).
- **Data folder of `serena-config`.** The sdd CLI resolves it against `--cwd` where one stands (`src/cli/run.ts:151`), but the bash guard
  refuses a `--cwd` beside it with row 14, as any word other than the one data folder (`src/hooks/guard-bash.ts:248-253`; `BG-410` to
  `BG-412`). So its starts are the two of the session folder, and row 14, which judges the word as read, comes before them. An absolute
  folder gives the same readings from both starts (C018-TS-160).
- **Windows.** With `windows` true, the default there, the session folder as given is the one start, as Requirements, "Words", says. The
  physical reading still starts after links there, so the test for an agent folder at a `--cwd` or at the script word reads the folder
  after links once, in that reading; rows 3 and 13 read no physical reading, so on Windows a `--cwd ..`, or a data folder `..` of
  `serena-config`, in a session folder reached through a junction is judged from the folder as given only (C018-TS-157, the Windows row,
  for `--cwd`).
- **Other places.** The path words of ripwire and ast-grep keep one start, as Requirements, "Words", says: ripwire and ast-grep open a path
  word as the physical reading reads it.

#### Readings of the further tests
The test for an agent folder reads all three readings of step 3 at every place, the physical one included, so it already judged a link
followed by `..` before D-001: rows 1, 2, 5, 8 and 11, and the script word, keep their readings; at a `--cwd`, at the script word and for
the workspace root of the `node` form, the readings from the second start join them ("Starts"). The reports of the walk (step 3) serve the
ripwire path word only; elsewhere they refuse nothing of their own, since a program that resolves the word as the walk does passes through
no missing name and no entry that the walk cannot resolve, and the lexical and the real reading are judged as well. The further tests read:

- **ripwire path word, rows 9 and 10:** all three readings, from one walk per word. ripwire hands the word to the system as given (`fs::exists`,
  then `git -C <root>`; C018-R-001 §4), and Linux and macOS resolve each link before the `..` after it, so the physical reading is the folder
  in which ripwire runs git there (D-001). Row 9 refuses a reading that lies outside the repository root. Row 10 refuses a word whose real
  reading does not exist, or whose walk met a missing name or an entry that it cannot resolve: the guard cannot show that such a word leads
  to an existing place of the repository, and it refuses when in doubt (C018-CON-05).
- **`--cwd` of a writing subcommand, row 3:** the lexical and the real reading from each start ("Starts", "Root"). The sdd CLI applies `..`
  lexically on every system before it uses the folder (`src/cli/run.ts:151` › `normalisePath()`), from its own folder, which is the session
  folder after links on Linux and macOS (`src/cli.ts:6`); so it works in the lexical reading from a start, and no program works in a physical
  reading that differs from those. Row 3 judges every reading from the first start before any from the second.
- **Data folder of `serena-config`, rows 13 and 14:** row 14 judges the word as read; row 13 the lexical and the real reading from each
  start ("Starts", "Root"), every reading from the first start before any from the second, as row 3 does. The sdd CLI resolves the folder lexically
  (`src/cli/commands.ts` › `serenaDataDir()`, `resolve()`) against its own folder, which is the session folder after links on Linux and
  macOS (`src/cli.ts:6`); so it writes in the lexical reading from a start, and no program works in a physical reading that differs from
  those, which row 13 therefore does not read. On Windows the one start is the session folder as given, as today.
- **ast-grep path words:** no further test (C018-TS-115).
- **Windows.** Windows takes `..` away before it follows a link, so ripwire there runs in the lexical reading, which rows 9 and 10 already
  judge. The physical reading runs on Windows too: one walk serves every system, as the path guard reads it there (C001-REQ-1104;
  `PG-116`), and REF-WIN can show the rule with junctions (C018-NFR-001). There it refuses more, not less: a ripwire path word with a `..`
  after a link, a junction, a missing name or an entry that the walk cannot resolve, in the word or in the session folder, whose physical
  reading leaves the repository or names nothing that exists, although Windows would open an existing place inside. No ripwire case of the
  shell corpus holds a `..`; the agent gives the path without it.

#### Order of the checks
Delta to the table of C013-IF-001. The steps keep their numbers and their order; the first refusal ends the decision.

| Step | Check | Runs | Rule number | Refusal rows |
|---|---|---|---|---|
| 1 | unchanged: `tokenise()` finds a compound command | always | `GUARD-BASH-002` | today's (C013-REQ-105, row 1) |
| 2 | a path that Git Bash changes, at every place of C018-REQ-104 (table "Places") | unchanged: Bash command, `expands` and `windows` true, every later part of the pipe a pipe-only entry | `GUARD-BASH-001` | reason 2 of C013-IF-001 |
| 3 | the first command matches an entry of the allowlist. New and first: in a session folder that lies in an agent folder only the sdd CLI entry in the `node` form passes, with a workspace root found from each start and in no agent folder (C018-REQ-102; "Starts"). Then as today, with the entries narrowed: the script word (C013-REQ-109, wider test, from each start: "Starts"), the ripwire path word and the ast-grep path words (C018-REQ-103) | always | `GUARD-BASH-001`, before a pipe `GUARD-BASH-002` | in a session folder that lies in an agent folder, row 5 for every refusal of this step; else rows 6 to 11, and today's reason for a command that no entry admits |
| 4 | unchanged: a later part of the pipe is no pipe-only entry | always | `GUARD-BASH-002` | today's |
| 5 | command of the sdd CLI: a `deny` row (`install`, `serena-launch`), the data folder of `serena-config` from each start, then each `--cwd` (C018-REQ-101) | command of the sdd CLI | `GUARD-BASH-001` | 1 to 4, 12 to 15 |
| 6 | unchanged: a form of C013-REQ-102 or C013-REQ-103 | `expands` true | `GUARD-BASH-001` | today's |

- **Step 3, ripwire:** rows 6, 7, 8, 9 and 10, in this order; rows 8 to 10 read the three readings of one walk ("Readings of the further
  tests"), and row 9 judges every reading before row 10 judges any. **ast-grep:** rows 7 and 11, for each path word in turn.
- **Step 5** keeps today's order, a `deny` row first (`src/hooks/guard-bash.ts:735`). `serena-launch` is refused with row 12 wherever it
  stands among the words before the first `--`, as C002-IF-008 §1.1 finds a Serena command, also where the first word names no row. The data
  folder of `serena-config`: row 14, then row 13 over the lexical and the real reading from each start ("Starts"). A `--cwd`
  of a writing subcommand: row 4, then rows 1 and 2 over every reading from each start, then row 3 over the lexical and the real reading
  from each start ("Starts"). A `--cwd` of another subcommand: row 4 on Windows, then rows 1 and 2 over every reading from each start; it is
  judged as it stands, and C013-REQ-102 and C013-REQ-103 refuse at step 6 what a shell would rewrite. Row 4 judges the word as read, so the
  starts do not touch it.
- **Callers.** Each step runs for every caller and in both dialects, except steps 2 and 6, which keep their limits (E-86; C018-CON-02); the
  second start follows the option `windows` alone ("Starts"). On the sdd MCP server the session folder is the server repository root (E-31),
  so step 3 refuses there for C018-REQ-102 only where that root lies in an agent folder. PowerShell admits only the sdd CLI entry and the version probes, as today, so rows 6 to 11 occur in Bash and on the
  server only.
- **A pipe in a session folder that lies in an agent folder.** Step 3 judges the first command only, and step 4 then admits each later part
  that is a pipe-only entry, as today. So `node <path>/sdd.mjs status | head -n 5` is allowed there where the workspace root lies in no agent
  folder, and `head` runs in the session folder (C018-INV-01). Any other first command is refused at step 3 with row 5 and `GUARD-BASH-002`,
  and a later part that is no pipe-only entry at step 4 with today's reason. A pipe-only entry takes options and no path word
  (`src/hooks/guard-bash.ts:681` › `pipeOnly`), and the shell finds it on its `PATH`, as it finds the `node` of the `node` form. PowerShell
  admits no pipe (step 1; `src/hooks/guard-bash.ts:124`). The sdd MCP server starts no program for a pipe-only entry: it applies the entry
  to the output of the first program itself (`src/mcp/tools/shell.ts:57`, `:107`).
- **Cases that flip, by reading:** `BG-671` is refused at step 2 where a shell expands it on Windows, and at step 3 with row 9 on the sdd
  MCP server, where step 2 does not run (E-86): read as written, `/c/repo` is the folder `c/repo` at the root of the drive of the session
  folder (`src/io/paths.ts:79`), outside the repository root, so the test of row 10 is not reached. Refused for every caller, it carries no
  mark `form_only`. `BG-672` and `BG-673` are refused at step 2 only; the server allows them (C018-REQ-109, row 13), so they carry the mark
  (C013-IF-002). `BG-360` is refused at step 5 (row 1), the `serena-launch` cases of E-111 at step 5 (row 12), each for every caller.
- **Cases that lose the mark `form_only`.** A step before step 6 now refuses them for every caller, with the same rule `GUARD-BASH-001`:
  `BG-569` (`ripwire src/*`), `BG-577` (`ripwire ~/src`) and `BG-581` (`ripwire --callers=createIntent #src`) at step 3 with row 10, since
  their path word, read as written, names nothing in the repository; `BG-664` (`serena-launch "/c/fx-data"`) at step 5 with row 12, since the
  data folder of `serena-launch` is no place of step 2 any more.

#### Summary after "Allowed:"
The new text of `ALLOWED` (`src/hooks/guard-bash.ts:38`), shown wherever the core denies; tests pin today's text (E-67, E-131):

```text
sdd … or node <path>/sdd.mjs … (not install or serena-launch; serena-config only with --user-data or a data folder outside the repository; no --cwd in .sdd/ or .claude/agent-memory/, and for a writing subcommand only one inside the repository), ripwire read verbs or the bounded default map on an existing file or folder of the repository outside .sdd/ and .claude/agent-memory/, ast-grep run --pattern on paths outside .sdd/ and .claude/agent-memory/, git log|show|diff|blame|ls-files|rev-parse|status|grep, version probes (node -v, node --version, git --version, claude --version, serena --version, ast-grep --version, uv --version); head -n N, tail -n N, wc -l, sort, uniq only after |; in a session folder in .sdd/ or .claude/agent-memory/ only node <path>/sdd.mjs … as the first command
```

#### Contract texts that change
- **C001-IF-07 §1**, row `cwd`: its purpose reads "repository root resolution; the session folder of C018-REQ-102; the first start of a
  `--cwd` word, of the search for the workspace root, of the data folder of `sdd serena-config` and of the script word of
  `node <path>/sdd.mjs`, and on Linux and macOS this folder after links the second (C018-REQ-101, C018-REQ-102, C018-REQ-105,
  C013-REQ-109)".
- **C001-IF-07 §3**, entries "ripwire" and "ast-grep search": the path words lie in no agent folder, and the ripwire path word names an
  existing file or folder inside the repository root (C018-REQ-103).
- **C001-IF-07 §3.1.** The sentence "The guard cannot tell a file from a directory" (E-123) is no longer true and is replaced by: "The guard
  reads the file system for the path word: it must name an existing file or folder inside the repository root and in no agent folder, as
  written, after links are resolved, and with each link resolved before the `..` that follows it (C018-REQ-103). The guard need not tell a file from a folder, since both pass. `ripwire --test-gate src/a.ts` holds one path word, the file,
  and the flag verb `--test-gate`, so the verb form allows it where that file exists." The class "path" and the two forms stay: the class
  says how a word is sorted, C018-REQ-103 what a path word must name.
- **C002-IF-008 §1.1.** A Serena command that names `serena-launch` is denied with row 12, whatever its other words; the part of rule 1 on
  `--read-only` falls away with it. The rules of `serena-config` stay, with the reasons of rows 13 and 14, and its data folder is read
  from each start (C018-IF-001, "Starts").
- **C002-IF-008 §1.2.** The row `serena-launch` reads "deny GUARD-BASH-001, reason of row 12, in every form (C018-REQ-105)"; in
  `src/cli/writing-commands.ts` its `guard` becomes `deny`, and each `deny` row has its own reason (rows 12 and 15). The sentence "A command
  that writes no file … keeps `--cwd` unrestricted (BG-019)" becomes "… keeps `--cwd` unrestricted outside agent folders (BG-019); every
  `--cwd` before the first `--` of every subcommand gets the test for an agent folder (C018-REQ-101)". A nested workspace below the root stays
  allowed where it lies in no agent folder (Q-guards-05).
- **C004-IF-006**, a draft of CHG-004, says the same of `changes` and `estimate` (E-122); its next revision takes this text (ideation §5,
  "Later").
- `decideBash()` keeps its options and its callers (C013-IF-001, "Options of `decideBash()`"). **C013-IF-001**, that table, row `windows`:
  its meaning reads "Whether the guard decides as on Windows: step 2 runs for a Bash command where it is true; where it is false, a `--cwd`
  word, the search for the workspace root of the `node` form, the data folder of `serena-config` and the script word also start from the
  session folder after links (C018-IF-001, "Starts")".
  No caller passes it, as today: it is there so that a test can ask for either answer on any system.
- **C002-IF-009 §2.1 and §2.2**, the replay of a case with a session folder (C018-REQ-102; `../20-plan/plan.md`, "Decisions of the plan",
  "Replay expectation of a case with a session folder"; plan critic CR-5). New row of the table of §2.1, directly below the row of
  `{repolink}` (C002-REQ-401) and above the row of `form_only` (C013-IF-002) and the last row:

  | Case | `opencode-permissions` | `sdd-mcp-server` | `copilot-hooks` | Rule (`expected_source`) |
  |---|---|---|---|---|
  | shell corpus, a case whose `cwd` is set and differs from `{repo}`: its session folder | replayed, expected as in the corpus (`corpus`) | replayed, expected `allow` (`corpus`) | replayed, expected as in the corpus (`corpus`) | C018-REQ-102: the server takes no working folder per call and judges its own root as the session folder ("Order of the checks", "Callers"; E-31), so it decides the command from `{repo}` without a shell (E-04), where the test of C018-REQ-102 refuses nothing. The Copilot guard hook receives the case's `cwd` and decides as the corpus does. The OpenCode rules receive the command alone; their difference stays, named by the row of `GLOB_GAPS` for the session folder ("OpenCode rules") |

  - **Where it stands.** The rows above match first, as §2.1 says: a case with no or an empty `cwd` stays the malformed call of
    C002-REQ-630, and a write tool keeps C001-REQ-1103. The row lies above the last two, for which the platform rule holds (C013-IF-002),
    so it keeps its expectation on every replay host, as the rows above it do.
  - **Only commands that the server allows.** The expectation `allow` is the decision of the bash guard core on the command from the
    session folder `{repo}` with `expands: false`, as the server calls it. The shell corpus holds a case with a session folder only for a
    command that the core allows so: the corpus test decides each such case a second time in that way and fails where the core does not
    allow it. Like the row of `form_only`, and unlike the three rows of defect D-014 of CHG-002, the row relaxes an expectation towards
    `allow`; it hides no refusal of another rule, and a server that refuses such a case gives a differing decision, which refuses the
    release (§5).
  - **The recorded source stays `corpus`,** as for the row of `form_only` (C013-IF-002): the `cwd` of a case is part of the corpus, and a
    new value of `expected_source` would change the list of sources of `release-record.schema.json` (C002-IF-009), which
    `docs/releases/release-record.schema.json` copies. C018-REQ-102 is the rule of the row, not a value of the report.
  - **§2.2, "Working folder".** For a shell case whose `cwd` is set and differs from `{repo}`, `copilot-hooks` receives that `cwd` in
    the field `cwd` of its hook input, as for a path case; `sdd-mcp-server` and `opencode-permissions`, which run at `{repo}` and take
    no working folder per call, receive the command as written, without the session folder. Such a case keeps its corpus expectation
    on `copilot-hooks` and `opencode-permissions`, and takes the new row on `sdd-mcp-server`.
  - The archived text of C002-IF-009 is not edited; this delta states the row and the reading of §2.2.

#### OpenCode rules
Delta to C002-IF-001 §6.3, made by C018-COMP-008:

- With `serena-launch` a `deny` row, the loop of the `deny` rows denies it (`scripts/generate/emit/opencode-permissions.ts:71`), and the
  allow of the `--user-data` form (`:75`) is written for `serena-config` only. So every form of `sdd serena-launch` is denied, also one
  without a further word (C018-REQ-105; E-124).
- `sdd *--cwd*` stays the last rule; its row of `GLOB_GAPS` names C018-REQ-101.
- New rows of `GLOB_GAPS`, each with glob `none` and effect `false allow`: the session folder (C018-REQ-102); the ripwire path word
  (C018-REQ-103: the allow rules match any path, and the repository root is unknown at generation, E-17); the ast-grep path words
  (C018-REQ-103).
- The recorded mode stays `sdd-mcp-server` (E-17), in which the core decides.

### C018-IF-002 — Path guard: names refused in writes
- **Kind:** hook protocol; delta to C001-IF-07 §2 and §4 and to C002-IF-008 §5
- **Provider:** C018-COMP-004
- **Consumers:** C018-COMP-003, the write tools of Claude Code, of the sdd MCP server and of Copilot; C018-COMP-008, the OpenCode `edit` rules; C018-COMP-009
- **Realizes:** C018-REQ-106

- **Where in `decidePath()`.** The name test runs after the three readings have placed the target below an allowed folder
  (`src/hooks/guard-path.ts:79-91`) and before the count of hard links (`:93`). So every refusal of today keeps its reason, `PG-052` and
  `PG-101` included (E-108), and an ambiguous Windows name has been refused before it (`:76`; E-102).
- **What it compares.** Each segment of each of the three readings (lexical, real, physical), the part above the allowed folder included, as the
  statement of C018-REQ-106 reads: a segment that counts as `.git` refuses (row 16); a last segment that counts as `HEAD` (row 17) or as
  `.gitattributes` (row 18) refuses. C018-COMP-001 compares the names as Requirements, "Names" says; the test that allows a write keeps
  `pathKey()` (C018-CON-01). The first match, readings in the order above and segments from the first, gives `<segment>`.
- **A folder is reached through a file.** The writers make the folders on the way (E-104): `.sdd/x/.git/config` is refused by its segment
  `.git`, and a folder `head` on the way stays allowed (Q-nestedrepo-02).
- **One check, three writers.** `sdd guard-path`, the write tools of the sdd MCP server and the Copilot guard hook call `decidePath()` (E-34 to
  E-36) and do not change (C018-CON-02). `PathOptions` keeps its one option.
- **OpenCode `edit` rules.** `editRules()` adds deny rules for the three names, in the spelling of the list, after the allow of `.sdd/*`. A
  row of `GLOB_GAPS` names what a glob misses (other letter cases, default-ignorable characters, links), effect `false allow`. The plan fixes
  the patterns against the matcher of the OpenCode version that the generator pins (C002-IF-001 §6.3).

### C018-IF-003 — sdd CLI: refusals of the gate commit and the archive
- **Kind:** CLI contract; delta to C001-IF-01 (`gate approve --commit`, `archive`) and to its error catalogue (placeholders only)
- **Provider:** C018-COMP-005, C018-COMP-006
- **Consumers:** every caller of the two subcommands: P-01, the conductor, the implementer and the tests (C018-CON-03)
- **Realizes:** C018-REQ-107, C018-REQ-108

#### `sdd gate approve --commit`
- **When.** First among the preconditions of C001-REQ-817, before the first git call and before the approval is recorded (E-106;
  C018-CON-04). The git preconditions follow as today. Without `--commit` nothing changes.
- **The walk.** From the change folder down, depth first, names in code-point order. An entry counts when its name counts as `.git`, whatever
  its kind (file, folder or link, as `findRepositoryRoot()` reads it, E-107), or counts as `HEAD` and it is a file or a link; a folder `HEAD`
  or `head` does not count (Q-nestedrepo-02). Links are not followed, since git records a link as a link. Names compare as Requirements,
  "Names" says. The first entry ends the walk with row 19; a folder that cannot be read ends it with row 20.
- **Exit code** 2, as for every `ERR-CLI-018`. The catalogue row stays; its fix names the other way out, an approval without `--commit`.
  `commitApproval()`, and the hooks and the signing of the repository, stay (C001-REQ-816; G-6). For example:

```text
ERR-CLI-018: Cannot commit the approval: `the change folder holds .sdd/018-folders-that-ripwire-and-the-cli-may-wor/notes/.git, with which git takes a folder for a repository; move it out of the change folder`. Fix: Run inside a git repository with nothing else staged, or approve without `--commit`
```

#### `sdd archive`
- **When.** In `planArchive()`, with the preconditions of C005-REQ-112: the value joins `blockers` (`src/archive/plan.ts:226`) and with it
  the list of `ERR-CLI-009` (`:367`), before the first write and with `--dry-run` too (E-130).
- **What.** A lite change whose `10-spec/spec.md` gives `capability` a string that holds `/`, `\` or `:`. A full change takes the name from a
  folder name and is not checked; an empty or missing value keeps today's fallback, the folder name without its number (E-125). For example:

```text
ERR-CLI-009: Cannot archive `018`: `capability "../../CLAUDE" of 10-spec/spec.md would place the living file outside .sdd/_living/; give a name without /, \ and :`. Fix: Finish/drop tasks, close defects, approve G3
```

## Architecture notes

The change stays inside the two guard cores, two checks of the sdd CLI, the generated OpenCode rules and the tests (ideation §5, "Size"). A
module of `src/io/` carries the comparison of names and the test for an agent folder. `findWorkspace()` and the guard callers do not change.
The tracked bundle is built again and the four replay reports are written again (E-65). `SAFETY.md`, the sentence of the conventions skill
(E-40) and the glossary rows (Domain notes) are items of `dod.md`, not components; the glossary rows are C018-DOD-010, since the archive of a
lite change applies none: it reads them only from `10-spec/40-domain/glossary-delta.md` (`src/archive/plan.ts:383`). No ADR: ideation §8 and the answers of P-01 settle each
technical choice, and the rest are the details of C018-IF-001 to C018-IF-003.

### Constraints

#### C018-CON-01 — One test for an agent folder, one comparison of names
- **Statement:** The test whether a path lies in an agent folder, and the comparison of a path segment with one of the six names of Requirements, "Names", exist once, in C018-COMP-001. Every place of C018-IF-001, the name test of the path guard and the walk of the gate commit call them; none of them compares a segment with one of the six names in another way, and no place keeps a copy such as `AGENT_FOLDER`. This constraint governs the comparison of names only. A test whether one whole path is another or lies below it compares no name and keeps `pathKey()` (`src/io/paths.ts:86`), directly or through `isInside()` (`:333`), whether it allows or refuses: the allowed folders of the path guard (Requirements, "Names"), the repository root of rows 3, 9 and 13 of the refusal texts (`locateInRepository()`, `src/io/repo-root.ts:60-61`), and the real path of each folder that a linked `.sdd` or `.claude/agent-memory` leads to, which C018-COMP-001 compares with the real path of the script word (C018-IF-001, "The test for an agent folder", step 4).
- **Source:** ideation §8, "One test for an agent folder"; Requirements, "Names"; critic CR-8; plan critic CR-3 (`../20-plan/90-critic-report.md`)
- **Affects:** C018-COMP-001, C018-COMP-002, C018-COMP-004, C018-COMP-005

#### C018-CON-02 — The rules live in the guard cores, for every caller
- **Statement:** `decideBash()` decides C018-REQ-101 to C018-REQ-105 and `decidePath()` decides C018-REQ-106. No caller re-implements, adds or skips one: the Claude Code hooks, the Copilot guard hook, and the command and write tools of the sdd MCP server, in Bash and in PowerShell. The checks that depend on the caller keep the limits of today: step 2 of C018-IF-001 runs for a Bash command that a shell expands on Windows, step 6 where a shell expands (E-86), so neither runs on the sdd MCP server; the tests for an agent folder, for existence and for names run for every caller. The OpenCode rules come from the same lists, and a rule that a glob cannot hold is a row of their gap table.
- **Source:** C002-CON-06; Requirements, "Callers"
- **Affects:** C018-COMP-002, C018-COMP-003, C018-COMP-004, C018-COMP-008

#### C018-CON-03 — No rule in the search of the sdd CLI for its folder
- **Statement:** The sdd CLI and `findWorkspace()` get no rule on `--cwd`, on the session folder or on agent folders: the CLI cannot tell an agent from the implementer or a test (E-18), and `findWorkspace()` serves the CLI, five hooks and the sdd MCP server (E-19). The two checks in the CLI judge what the change holds, whoever made it.
- **Source:** ideation §4.2, non-goal 3
- **Affects:** C018-COMP-005, C018-COMP-006, C018-COMP-007

#### C018-CON-04 — The checks of the sdd CLI come before the first write
- **Statement:** The walk of the gate commit runs before the first git call and before the approval is recorded; the archive check is part of the plan, before the first write, so `--dry-run` reports it. A refusal leaves the workspace unchanged.
- **Source:** C018-REQ-107, C018-REQ-108; ideation §8, "Gate commit" and "Archive"
- **Affects:** C018-COMP-005, C018-COMP-006

#### C018-CON-05 — The guards read, and refuse when in doubt
- **Statement:** The new tests of the guards read the file system only through `normalisePath()`, `realPath()`, the walk of the physical reading (C018-IF-001, "The test for an agent folder", step 3; `physicalPath()` for the path guard), `locateInRepository()`, `findWorkspace()` and a test of existence, as the test of C013-REQ-109 does (E-14); they write nothing and start no program. A word that they cannot resolve is refused; so is a ripwire path word whose walk meets a missing name or an entry that it cannot resolve (row 10 of the refusal texts), and a folder that the walk of the gate commit cannot read. The decision time of a hook stays within the NFR defaults of the constitution (NFRs).
- **Source:** C001-IF-07 §3.1 ("fail closed"; `src/hooks/guard-bash.ts:13`); constitution, NFR defaults; D-001
- **Affects:** C018-COMP-001, C018-COMP-002, C018-COMP-004, C018-COMP-005

### Components

#### C018-COMP-001 — Name and agent-folder test
- **Name:** a module of `src/io/` beside `src/io/paths.ts`; the plan names its file
- **Status:** new
- **Responsibility:** compare a path segment with a name as Requirements, "Names" says, on every system: per character its Unicode simple uppercase (where `toUpperCase()` of JavaScript gives the full mapping, the simple one is meant), default-ignorable characters dropped; walk a word for its physical reading, each link resolved before the `..` that follows it, and report the first missing name and the first entry that the walk cannot resolve (C018-IF-001, "The test for an agent folder", step 3; D-001); give the readings of a word from one start or from two, the session folder as given and that folder after links, as its caller asks (C018-IF-001, "Starts"; Q-linkgap-02, Q-linkgap-03); tell whether a path, in one of its readings, lies in an agent folder, the folder itself included; tell whether the script word lies in a folder that a linked `.sdd` or `.claude/agent-memory` of the workspace leads to, by comparing whole real paths with `pathKey()`, which compares no name (C018-IF-001, "The test for an agent folder", step 4; C018-CON-01)
- **Realizes:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-106, C018-REQ-107
- **Interfaces:** none of its own; C018-IF-001, C018-IF-002 and C018-IF-003 use it
- **Depends on:** `src/io/paths.ts` (`normalisePath()`, `realPath()`, and `pathKey()` for whole paths only), unchanged; `physicalPath()` there keeps its result for the path guard (C018-IF-002), and the plan names whether it becomes a wrapper of the walk; no component of this change
- **Owned data:** the six names of Requirements, "Names"
- **Evidence:** replaces E-116 (`src/hooks/guard-bash.ts:165` › `AGENT_FOLDER`, a trailing `/`, so the folder itself does not match, layer: grep) and, for the comparison of names in the rules that refuse, the case folding of E-100 (`src/io/paths.ts:86` › `pathKey`, Windows only, layer: grep); takes over the test of a linked folder (`src/hooks/guard-bash.ts:177-181` › `sddCli`, whole real paths compared with `pathKey()`, layer: read); builds the walk on `src/io/paths.ts:121` › `physicalPath` (passes over a missing name and an entry it cannot resolve without a word, `:129-134`, layer: read)

#### C018-COMP-002 — Bash guard core
- **Name:** `src/hooks/guard-bash.ts` › `decideBash()`, with `sddCli()`, `cwdViolation()`, `ripwire()`, `astGrep()`, `serenaViolation()`, `deniedCommand()`, `changedPath()` and `ALLOWED`; the rows of `src/cli/writing-commands.ts`
- **Status:** modified
- **Responsibility:** as before (part of C002-COMP-012 and C013-COMP-001), plus: refuse an agent folder at each place of C018-IF-001, a session in an agent folder but for the `node` form (the pipe-only entries after it pass, as today), a ripwire path word that is a web address, or that lies outside the repository or names nothing that exists in one of its three readings, the physical one included (D-001), a `--cwd` or path word that it cannot resolve, and `serena-launch` in every form; where its option `windows` is false, read each `--cwd` word, the script word of the `node` form and the data folder of `serena-config`, and look for the workspace root of the `node` form, from the session folder as given and from that folder after links, and refuse when either start refuses (C018-IF-001, "Starts"; Q-linkgap-02, Q-linkgap-03); judge the paths of Git Bash at the new places; give the reasons and the summary of C018-IF-001
- **Realizes:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-104, C018-REQ-105, C018-REQ-109, C018-NFR-001
- **Interfaces:** C018-IF-001
- **Depends on:** C018-COMP-001, C018-COMP-007; `src/io/repo-root.ts` (`findRepositoryRoot()`, `locateInRepository()`) and `src/io/paths.ts`, unchanged; row 9 compares the physical reading of C018-COMP-001 with the real path of the root, beside the two readings of `locateInRepository()`; rows 3 and 13 compare the readings from the first start as `locateInRepository()` does today, the lexical one with the root as given and the real one with its real path, and from the second start, only where its lexical reading differs from the one from the first, both readings with the real path of the root (C018-IF-001, "Starts", "Root")
- **Owned data:** the exported lists of allowed commands, unchanged; the rows of `WRITING_COMMANDS`, in which `serena-launch` becomes `deny`; the reasons and the summary
- **Evidence:** E-01 (`src/hooks/guard-bash.ts:708` › `decideBash`, one core for every caller, layer: grep); E-06 (`src/hooks/guard-bash.ts:301` › `cwdViolation`, writing rows only, layer: grep); E-10 (`src/hooks/guard-bash.ts:592` › `ripwire`, reads no file, layer: grep); E-84 (`src/hooks/guard-bash.ts:617` › `astGrep`, path words unread, layer: grep); E-13 (`src/hooks/guard-bash.ts:237` › `serenaViolation`, layer: grep); E-14 (`src/hooks/guard-bash.ts:172` › `sddCli`, layer: grep); E-85 (`src/hooks/guard-bash.ts:335` › `changedPath`, three places, layer: grep); E-131 (`src/hooks/guard-bash.ts:282` › `deniedCommand`, one fixed reason, layer: grep); E-05 (`src/cli/writing-commands.ts:25` › `WRITING_COMMANDS`, layer: grep)

#### C018-COMP-003 — Guard callers
- **Name:** `sdd guard-bash` and `sdd guard-path` (`src/cli/commands.ts` › `guardBash()`, `guardPath()`), the Copilot guard hook (`src/hooks/copilot.ts` › `decideArchitect()`), the command and write tools of the sdd MCP server (`src/mcp/tools/shell.ts` › `run()`, `src/mcp/tools/files.ts` › `admit()`)
- **Status:** existing
- **Responsibility:** unchanged: give each call of an Architect agent to a guard core with its session folder and today's options, and start or write nothing that the core refuses
- **Realizes:** C018-REQ-101, C018-REQ-102, C018-REQ-103, C018-REQ-104, C018-REQ-105, C018-REQ-106, through the cores
- **Interfaces:** C018-IF-001, C018-IF-002, as consumer
- **Depends on:** C018-COMP-002, C018-COMP-004
- **Owned data:** none
- **Evidence:** E-02 (`src/cli/commands.ts:511` › `guardBash`, layer: grep); E-03 (`src/hooks/copilot.ts:174` › `decideArchitect`, layer: grep); E-04 (`src/mcp/tools/shell.ts:235` › `run`, `cwd: ctx.root` and `expands: false`, layer: grep); E-35 (`src/mcp/tools/files.ts:84` › `admit`, layer: grep)

#### C018-COMP-004 — Path guard core
- **Name:** `src/hooks/guard-path.ts` › `decidePath()`
- **Status:** modified
- **Responsibility:** as before (part of C002-COMP-012), plus: refuse a write whose path has a segment `.git`, or ends in `HEAD` or `.gitattributes`, in any of its three readings, with the reasons of C018-IF-002
- **Realizes:** C018-REQ-106
- **Interfaces:** C018-IF-002
- **Depends on:** C018-COMP-001; `src/io/paths.ts`, unchanged
- **Owned data:** none
- **Evidence:** E-99 (`src/hooks/guard-path.ts:79` › `decidePath`, no test of a name, layer: grep); E-104 (`src/mcp/tools/files.ts:112` › `writeAtomic`, folders made on the way, layer: grep); E-102 (`src/io/paths.ts:153` › `ambiguousWindowsPath`, layer: grep)

#### C018-COMP-005 — Gate commit
- **Name:** `src/gate/commit.ts` › `commitPreconditions()`, and its caller `src/cli/commands.ts` › `gateApprove()`
- **Status:** modified
- **Responsibility:** as before, plus: before the first git call, refuse a change folder that holds an entry `.git` or a file or link `HEAD` at any depth (C018-IF-003); `commitPreconditions()` takes the change folder beside the root
- **Realizes:** C018-REQ-107
- **Interfaces:** C018-IF-003
- **Depends on:** C018-COMP-001
- **Owned data:** none
- **Evidence:** E-105 (`src/gate/commit.ts:25` › `commitPreconditions`, the root only, layer: grep); E-106 (`src/cli/commands.ts:146` › `gateApprove`, the preconditions before the first write, layer: grep); E-107 (`src/io/repo-root.ts:17` › `holds`, `.git` as a file or a folder, layer: grep)

#### C018-COMP-006 — Archive plan
- **Name:** `src/archive/plan.ts` › `sources()`, `planArchive()`
- **Status:** modified
- **Responsibility:** as before (part of C001-COMP-06), plus: add a `capability` value of a lite change that holds `/`, `\` or `:` to the unmet preconditions (C018-IF-003)
- **Realizes:** C018-REQ-108
- **Interfaces:** C018-IF-003
- **Depends on:** none of this change
- **Owned data:** none added
- **Evidence:** E-125 (`src/archive/plan.ts:144` › `sources`, the value taken unchecked, layer: grep); E-127 (`src/archive/plan.ts:376` › `planArchive`, `join` without a check, layer: grep); E-130 (`src/archive/plan.ts:367` › `planArchive`, the blockers thrown before the first write, layer: grep)

#### C018-COMP-007 — Workspace lookup
- **Name:** `src/workspace/find.ts` › `findWorkspace()`
- **Status:** existing
- **Responsibility:** unchanged: the nearest folder upward that holds `.sdd/`. The bash guard core takes from it the workspace root of C018-REQ-102, and the workspace whose linked agent folders the script word test of C013-REQ-109 reads, once per start (C018-IF-001, "Starts"), as the CLI does from its own folder; no rule goes into it (C018-CON-03)
- **Realizes:** C018-REQ-102
- **Interfaces:** none of this change (C001-IF-01, "Synopsis")
- **Depends on:** none
- **Owned data:** none
- **Evidence:** E-19 (`src/workspace/find.ts:6` › `findWorkspace`, no test of the name or the place of a folder, layer: grep); E-33 (`src/workspace/find.ts:9` › `findWorkspace`, a nested `.sdd/` becomes the workspace, layer: grep)

#### C018-COMP-008 — OpenCode permission rules
- **Name:** `scripts/generate/emit/opencode-permissions.ts` › `bashRules()`, `editRules()`, `GLOB_GAPS`; the generated `plugins/architect/targets/opencode.json`
- **Status:** modified
- **Responsibility:** as before (part of C002-COMP-001), plus: deny `sdd serena-launch` in every form, deny the names of C018-REQ-106 where a glob can hold them, and name in the gap table each rule that no glob holds (C018-IF-001, C018-IF-002)
- **Realizes:** C018-REQ-105, C018-REQ-106; the gap rows of C018-REQ-101, C018-REQ-102 and C018-REQ-103
- **Interfaces:** C018-IF-001, C018-IF-002, as consumer of `WRITING_COMMANDS` and the exported lists
- **Depends on:** C018-COMP-002
- **Owned data:** the generated rules and the gap table
- **Evidence:** E-124 (`scripts/generate/emit/opencode-permissions.ts:70` › `bashRules`, layer: grep); E-17 (`scripts/generate/emit/opencode-permissions.ts:76` › `bashRules`, `sdd *--cwd*` denied last, layer: grep)

#### C018-COMP-009 — Guard corpora, fixtures and replay
- **Name:** `tests/guards/bash-corpus.json`, `tests/guards/path-corpus.json`, the fixtures that decide them (`tests/guards/bash-corpus.test.ts`, `tests/guards/forms.ts`, `tests/integration/cap11/TS-1125.test.ts`, `tests/replay/suite.ts`), the four replay reports and the bundle `plugins/architect/scripts/sdd.mjs`
- **Status:** modified
- **Responsibility:** as before (C013-COMP-003), plus: hold the cases of C018-NFR-001 and C018-REQ-110 and the flipped cases of `evidence/spec-evidence.md` §4; give every fixture the folder `src` and the file `src/a.ts`; write the reports and build the bundle again
- **Realizes:** C018-REQ-109, C018-REQ-110, C018-NFR-001
- **Interfaces:** C018-IF-001, C018-IF-002, as consumer; C013-IF-002, unchanged
- **Depends on:** C018-COMP-002, C018-COMP-003, C018-COMP-004, C018-COMP-008
- **Owned data:** the cases and the replay reports
- **Evidence:** E-69 (`tests/guards/bash-corpus.test.ts:51` › `inRepository`, no `src`, layer: grep); E-70 (`tests/guards/bash-corpus.test.ts:123` › `C013-TS-124`, layer: grep); E-72 (`tests/replay/suite.ts:36` › `buildReplayFixture`, layer: grep); E-74 (`tests/guards/forms.ts:34` › `guardFixture`, layer: grep); E-71 (`tests/integration/cap11/TS-1125.test.ts:13` › `examples`, through the bundle, layer: grep)

### As-is to to-be

| Component | As-is | To-be |
|---|---|---|
| C018-COMP-001 | no module: the test for an agent folder is a regular expression of the bash guard for the script word, folding letter case on Windows only (E-14, E-100, E-116) | one test and one comparison of names for every rule that refuses (C018-CON-01), and the test of a linked folder of the script word, whole real paths compared with `pathKey()`; one walk for the physical reading that reports a missing name and an entry that it cannot resolve (D-001); the readings of a word from one start or two (Q-linkgap-02) |
| C018-COMP-002 | `--cwd` judged for writing rows only, by the repository root (E-06 to E-08); the session folder and the path words of ripwire and ast-grep unread (E-10, E-11, E-16); `serena-launch` judged by its data folder, the words after `--` unread (E-13); three places of Git Bash (E-85); one reason for every `deny` row (E-131) | C018-IF-001: agent folders refused at every place; the ripwire path word exists in the repository in each of its three readings, the physical one included; a `--cwd` word, the workspace root of the `node` form, its script word and the data folder of `serena-config` read from both starts on Linux and macOS (Q-linkgap-02, Q-linkgap-03); `serena-launch` a `deny` row with its own reason; the places of C018-REQ-104 |
| C018-COMP-003 | one core for every caller (E-01 to E-04) | unchanged (C018-CON-02) |
| C018-COMP-004 | no test of a name (E-34, E-99) | C018-IF-002 |
| C018-COMP-005 | three git calls in the root; the preconditions do not know the change folder (E-105, E-106) | the walk of C018-IF-003 first, then the git calls |
| C018-COMP-006 | the `capability` value joined to `_living/` without a check (E-125 to E-128) | the value checked in the plan (C018-IF-003) |
| C018-COMP-007 | the nearest `.sdd/` upward (E-19) | unchanged; read by the bash guard core for C018-REQ-102, once per start |
| C018-COMP-008 | `sdd serena-launch --user-data` allowed; no rule on names; no gap row for the new rules (E-17, E-124) | C018-IF-001, "OpenCode rules"; C018-IF-002 |
| C018-COMP-009 | 787 cases; no fixture holds `src` and `src/a.ts` (E-68, E-69 to E-74) | the cases of C018-NFR-001 and C018-REQ-110; `src` and `src/a.ts` in every fixture |

The archived C001-IF-07 §3.1 holds that the guard cannot tell a file from a directory (E-123); C018-IF-001, "Contract texts that change",
states the position from now on.

### Component view
Edges follow "Depends on"; the labels name the call or what is read.

```mermaid
flowchart LR
  agent(["Architect agent"])
  anyone(["any caller of the sdd CLI"])
  subgraph guards["Guards: C018-IF-001, C018-IF-002"]
    C018_COMP_003["C018-COMP-003 Guard callers"]
    C018_COMP_002["C018-COMP-002 Bash guard core"]
    C018_COMP_004["C018-COMP-004 Path guard core"]
  end
  subgraph cli["sdd CLI: C018-IF-003"]
    C018_COMP_005["C018-COMP-005 Gate commit"]
    C018_COMP_006["C018-COMP-006 Archive plan"]
  end
  C018_COMP_001["C018-COMP-001 Name and agent-folder test"]
  C018_COMP_007["C018-COMP-007 Workspace lookup"]
  C018_COMP_008["C018-COMP-008 OpenCode permission rules"]
  C018_COMP_009["C018-COMP-009 Guard corpora, fixtures and replay"]
  agent -->|"command, write"| C018_COMP_003
  anyone -->|"gate approve --commit"| C018_COMP_005
  anyone -->|"archive, --dry-run too"| C018_COMP_006
  C018_COMP_003 -->|"decideBash: steps 1 to 6"| C018_COMP_002
  C018_COMP_003 -->|"decidePath"| C018_COMP_004
  C018_COMP_002 -->|"agent folder, names"| C018_COMP_001
  C018_COMP_002 -->|"workspace root of the node form and of its script word, per start"| C018_COMP_007
  C018_COMP_004 -->|"names"| C018_COMP_001
  C018_COMP_005 -->|"names in the walk"| C018_COMP_001
  C018_COMP_008 -->|"reads the lists and rows"| C018_COMP_002
  C018_COMP_009 -->|"replays the cases"| C018_COMP_003
  C018_COMP_009 -->|"decides the cases"| C018_COMP_002
  C018_COMP_009 -->|"decides the path cases"| C018_COMP_004
  C018_COMP_009 -->|"replays the rules"| C018_COMP_008
```

### What the plan must know
- **Order of work.** The facts of C018-NFR-002 come before the first change below `src/`. Tasks on `src/cli/`,
  `tests/guards/bash-corpus.json` and `tests/guards/writing-commands.test.ts` run one at a time beside CHG-004 (E-66). A row that CHG-004
  adds to `WRITING_COMMANDS` gets the tests of C018-REQ-101 from the table, with no code of its own.
- **Texts and counts that tests pin.** The summary and the reason of a `deny` row: E-67, E-131. The places of C018-REQ-104: the column
  `place` of C013-TS-112 and the count of 86 at `tests/guards/shell-forms.test.ts:225` (E-92, E-95). The `serena-launch` cases: C002-TS-610
  and `tests/guards/corpus-format.test.ts:50-52` (E-121), `tests/integration/cap02/permissions.test.ts:144` (E-124). The rows of C002-IF-008
  §1.2: `tests/guards/writing-commands.test.ts` (E-05, E-45).
- **Two lines stay.** `tests/integration/contracts/claude-behaviour.test.ts:87` and `:98` look in `guard-bash.ts` for `if (entry) {` and
  `const dialect = dialectOf(tool);`, each exactly once.
- **Fixtures.** Every fixture that decides `BG-076` or `BG-441` gets `src` and `src/a.ts` (E-69 to E-74, E-77); the five allowed ast-grep
  cases then stay allowed too (E-90).
- **Bundle and reports.** `npm run build` and the four replay reports follow each change of the guard or the corpus (E-65);
  `tests/integration/cap11/TS-1125.test.ts` reads the bundle (E-71).
- **`gateApprove()`.** It hands `g.changeDir` to `commitPreconditions()` (E-106); CHG-004 edits the same function (E-66).
- **The walk of the physical reading (D-001).** C018-COMP-001 gives the reading of `physicalPath()` with its two reports (C018-IF-001,
  "The test for an agent folder", step 3). The path guard keeps the result of `physicalPath()`, so `tests/guards/path-corpus.json` keeps
  every decision. To tell a missing name from an entry that the walk cannot resolve, the walk must see that an entry exists where its real
  path cannot be read (a link whose target is missing exists as a link). C018-TS-153 and C018-TS-154 need only junctions, which REF-WIN
  makes without elevation; no file symbolic link is needed.
- **The two starts (Q-linkgap-02, Q-linkgap-03).** C018-COMP-002 asks for them with `options.windows ?? IS_WINDOWS` false, in both
  dialects and for every caller, where step 2 reads the same option for a Bash command only (C018-IF-001, "Starts"). `cwdViolation()`,
  the lookup of the workspace root for the `node` form, `sddCli()` for the script word and `serenaViolation()` for the data folder take the
  readings from each start; `sddCli()` today takes the session folder as its `cwd` argument, so it can run once per start. Only the path
  words keep one start. `findRepositoryRoot()` keeps the session folder as given, and `src/io/repo-root.ts` does not change: from the first
  start `locateInRepository()` runs as today; from the second it runs with `realPath()` of that root as its `root` argument, and only where
  the lexical reading of the word from there differs from the one from the first start (C018-IF-001, "Starts", "Root"; critic CR-15). Two
  other calls go wrong for a session under a linked folder, as `/tmp` on macOS. Called from the second start with the root as given,
  `locateInRepository()` compares a lexical reading built on a real path with the root as written (`src/io/repo-root.ts:60`): it refuses
  each relative `--cwd` inside the repository, and for the data folder of `serena-config` that comparison refuses nothing, while
  `insideReal` still refuses each data folder whose real reading lies inside (`src/hooks/guard-bash.ts:266`). Called with the real root for
  an absolute word, it compares the word as written with the real root and refuses `--cwd /tmp/repo/src` in a session given as
  `/tmp/repo`. A test fixture whose temporary folder lies below a link takes the real path of that folder first, as
  `tests/guards/bash-corpus.test.ts:53` does, except where a row gives the session folder through a link on purpose. The rows of
  C018-TS-156 to C018-TS-160 run on REF-WIN as Linux rows (`windows: false`) with junctions.
