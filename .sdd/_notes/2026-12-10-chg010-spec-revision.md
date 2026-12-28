# CHG-010 — design of spec revision 1

Working note of the conductor for the authors and the critic of the revision opened on 2026-12-10 with the reason "CHG-013 owns the refusal of
words the shell rewrites". It is no artifact of CHG-010: no artifact cites it.

`S13` = `.sdd/013-git-option-hole-in-the-command-filter/10-spec/spec.md` (approved at G2 and G3). `S10/` =
`.sdd/010-reliable-records-and-role-tools/10-spec/`.

## Why

CHG-010 was approved before CHG-013 had a specification. CHG-013 now refuses, in **every** word of a command that a shell runs, the forms that
C010-REQ-506 refused in free text only. Two specs then define the same refusal, and they differ: C010-REQ-506 would refuse `"it’s done"` in
PowerShell again. CHG-013 is built and archived first.

## Decisions (do not reopen; report a problem instead)

1. **C013-REQ-102 and C013-REQ-103 own the forms.** CHG-010 repeats none of their rows. Where CHG-010 and CHG-013 differed, CHG-013 holds: a
   typographic mark in the other kind of quotes passes, a text that ends with `\` and holds no white space passes, and for a command that starts
   with `sdd` the rows 11 to 13 of C013-REQ-103 are refused too.
2. **C010-REQ-506 keeps its ID and delta ADDED.** It now does two things at one place of the decision: for a free text with a form it makes the
   reason name the file form, and it refuses one form that CHG-013 lets pass. Its table has these rows:

   | Row | Command | The free text |
   |---|---|---|
   | 1 | Bash | holds a form of rows 1 to 7 or 9 of C013-REQ-102, or a form that joins that table |
   | 2 | PowerShell | holds a form of C013-REQ-103, rows 9, 14 and 15 excepted, or a form that joins that table |
   | 3 | Bash, on Windows | starts with `/` as read (Git Bash turns it into a Windows path), in quotes or not, also behind `=` |

   Not in the table, because the file form is no way out or the form is not in the text: an empty text (the CLI refuses a text file without a
   visible character), a text that holds U+0000 (the CLI refuses the file), and white space at the ends of the whole command (row 8 of
   C013-REQ-102, row 15 of C013-REQ-103). These keep the reason of C013-REQ-105. A text that holds U+0000 beside another form also keeps it.
   Row 3 is no conflict with row 7 of C013-REQ-106: that requirement yields to every other requirement on the bash guard.
3. **Place in the order of C013-IF-001:** directly before step 6, after step 5. So every other refusal keeps its number and its reason (steps 1 to 5).
   It runs when `expands` is true, the last row also needs `windows` true. Only the free text is judged, as typed, never another word. The word
   `--%` outside the free text is left to step 6. Of several free texts the first with a form counts; `<form>` is written as C013-IF-001 says,
   `/` for row 3.
4. **C010-REQ-505** holds for a refusal for another reason than a form; a refusal for a form has the reason of C013-REQ-105 or C010-REQ-506.
   With it the wording "git … is not on the allowlist" of C013-REQ-105 row 3 changes to the form of C010-IF-011 §5, where a later word fails.
5. **C010-REQ-501 keeps `MODIFIED C002-REQ-503`.** CHG-013 modifies no living requirement (S13, Requirements, "Delta"). Its row on `git grep` lifts
   row 4 of C013-REQ-101 for `git grep`; everything else of C013-REQ-101 stays, so `-onOvim` stays refused by its row 2. The refused words are listed
   in C013-REQ-101 only; C010-IF-011 §1 links there.
6. **Limits without a Delta.** A Delta that cites CHG-013 fails the lint until CHG-013 is archived, as for CHG-004. So `10-context/current-state.md`
   gets rows in the table "Requirements … that CHG-010 limits without a Delta": C013-REQ-101 row 4 (by C010-REQ-501) and C013-REQ-105 (by
   C010-REQ-506: between its rows 3 and 4; by C010-REQ-505: the wording of its row 3). And rows in "Scenarios in force whose call or record changes":
   C013-TS-101 row `git grep -o x`; the rows of C013-TS-114 whose reason changes by decision 4 (check each one: only where the first word has an entry
   for that tool); C013-TS-117, the list of allowed commands of commit b72a877.
7. **Options of `decideBash()`.** CHG-013 brings `caller: "claude-hook"` and `windows`; CHG-010 adds the other values of `caller` only.
8. **Shell tests.** The record of C013-NFR-002 tests the forms, the leading `/` included. CHG-010 tests no row again; C010-TS-522 and part (b) of
   C010-NFR-301 stay as the check from end to end.
9. **OpenCode rules, gaps (C010-IF-011 §7).** The gap names the forms of C013-REQ-102 and C013-REQ-103 in every word and the paths of
   C013-REQ-104, besides row 3 above. In the recorded mode the sdd MCP server starts the words as read, so nothing is lost there.
10. **No new requirement** (the count is at its limit of 65), no new scenario number unless one cannot be avoided, no other topic touched.

## Who changes what

| Author | Files |
|---|---|
| spec-writer | `S10/20-capabilities/CAP-05-packaging-safety/requirements.md` (C010-REQ-501, C010-REQ-505, C010-REQ-506 and the opening), `stories.md` there (C010-US-504, if needed), `S10/10-context/current-state.md`, `S10/10-context/scope.md` (C010-CON-01: CHG-013 does not change C002-REQ-503), `S10/30-nfr/nfr.md` (C010-NFR-201 thresholds, C010-NFR-301 part b) |
| test-designer | `S10/20-capabilities/CAP-05-packaging-safety/acceptance.md` (C010-TS-503, C010-TS-506, C010-TS-517, C010-TS-519 to C010-TS-522, coverage), `S10/70-dod.md` (C010-DOD-008, if needed) |
| architect | `S10/50-interfaces/hooks-contract-delta.md`, `errors.md` and `README.md` there (if needed), `S10/60-architecture/architecture.md` (C010-COMP-012, F8 and its sequence, §9.3, if needed) |
