---
id: "CHG-018"
title: "Folders that ripwire and the CLI may work in"
kind: "brownfield"
profile: "lite"
status: archived
phase: 20-plan
phases:
  00-ideation: { status: approved, approved_hash: "sha256:56368e6a2f304d61aebac5d1ae0cd95b7326ebb445849d44ff3a90bac293d6b3", approved_at: 2026-12-11, approved_by: "Jerome LACUBE" }
  10-spec: { status: approved, approved_hash: "sha256:a2566950ce4883fed709dd3a7edca8d240384dd7716c02b8a7aba23cc4226505", approved_at: 2026-12-12, approved_by: "Jerome LACUBE" }
  20-plan: { status: approved, approved_hash: "sha256:9ccea09703a3b94b3f491f256e7acee2509d218b0b22ec1ef25b8020efea15f6", approved_at: 2026-12-12, approved_by: "Jerome LACUBE" }
implementation: { status: not-started }
stopped: null
owners: []
defects:
  - { id: D-001, ref: C018-REQ-103, summary: "Link gap of refusal row 9 (C018-IF-001): on Linux and macOS ripwire follows a symbolic link before '..', so a path word like link/../x through a link in the repository can open a folder outside the repository, against G-2. Row 9 checks the path as written and after links only; add the physical-path reading. P-01 chose to revise the spec now (Q-linkgap-01, 20-plan questions log).", reporter: "Jerome LACUBE", date: 2026-12-12, status: closed, resolution: "Spec revision approved at G2 (a318616): refusal row 9 adds the physical reading of ripwire path words, row 10 refuses a walk that meets a missing name or an unresolvable entry; two starts on Linux/macOS for --cwd, the workspace root, the serena-config data folder and the node script word (Q-linkgap-01..03); scenarios C018-TS-153 to C018-TS-160.", closed_at: 2026-12-12 }
waivers: []
---
# CHG-018 — Folders that ripwire and the CLI may work in

## Index
- `00-ideation/` — ideation (gate G1)
- `10-spec/` — specification (gate G2)
- `20-plan/` — plan (gate G3; implementers start at `20-plan/handoff.md`)

## Gate log
| Date | Gate | Decision | Words of approver | Waivers | Usage |
|---|---|---|---|---|---|
| 2026-12-11 | G1 (ideation) | **Approved** | "Approve" | none | unavailable |
| 2026-12-11 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-12 | G2 (spec) | **Revise** | "D-001" | none | unavailable |
| 2026-12-12 | G2 (spec) | **Approved** | "Approve" | none | unavailable |
| 2026-12-12 | G3 (plan) | **Approved** | "Approve" | none | unavailable |

## Carried into the specification (from the critic's last check, after G1)
- CR-16: four fixtures decide `BG-076` or `BG-441`, not one (listed in the finding); `sdd serena-config` is the one writer with a fixed file outside the repository.
- CR-17: the ast-grep paths are places of C013-REQ-104 too, as every path that the filter judges.
- CR-18: say whether the gate commit refuses only a file `HEAD` or a folder `head` as well; the question on spellings also covers `HEAD` and `.gitattributes`.
- `BG-360` is one of the 197 cases of C013-TS-124, so C013-AC-106.2 changes. The critic counts 10 requirements, the limit of the lite profile.

## Inherited scope (conductor's seed for ideation; not yet discussed with P-01)
Created on 2026-12-11. P-01 chose "lite (Recommended)" and "brownfield (Recommended)". Do not push before the release of 0.2.0 (Q-fixrelease-01): the repository is public.

- **Fault:** the guard lets an agent choose the folder in which a program runs git: `--cwd` of the writing subcommands takes any folder inside the repository
  (`cwdViolation()` in `src/hooks/guard-bash.ts`), and `ripwire()` there does not judge its path word. Agents may write any file below `.sdd/` and, on Claude Code, in their own memory folder, the files of a git folder included.
- **Shown by the implementer's test of 2026-12-11** (scratch folder, programs that only write a word; the git command lines of the code, not the whole gate command):
  the git sequence of `sdd gate approve --commit` (`src/gate/commit.ts`) started the `pre-commit` hook and the program of `gpg.program`. Nothing started for the `git log` of `sdd usage` and for the default map of ripwire.
- **Not tested:** the other verbs of ripwire, such as `--quality-delta`; content filters and other settings that start a program in reading git commands; `core.fsmonitor` (no result in the control either); a real bare repository
  (the test used a `.git` file that points to another folder); macOS and Linux.
- **Direction to examine:** neither `sdd` nor ripwire works in a folder where agents can write, as written and after links are resolved, for every caller of the guard; reading subcommands with `--cwd` included.
  A ban on writing `.git` files alone is not enough, because a bare repository needs no such name. Hooks and commit signing of the user's own repository keep working.
- **Also:** ripwire takes a web address and downloads that repository (read in its source, version 0.6.5, not run); the guard allows it.
- **Correct while here:** the critic of CHG-013 wrote that no agent can choose the working folder. That holds for `cd` and `git -C`, not for `--cwd`.
- **Order:** in release 0.2.0, before the next push. CHG-004 changes `src/cli/` and the guard corpus too, so tasks on the same files do not run at the same time. The comparison commit of CHG-008 and the code of CHG-010, whose record commit runs git as well, come after it.
