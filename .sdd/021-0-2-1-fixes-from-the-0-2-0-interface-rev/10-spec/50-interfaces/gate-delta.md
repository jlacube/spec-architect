---
id: "C021-IF-002"
artifact: spec/interface
change: "CHG-021"
phase: 10-spec
status: draft
kind: conventions
---
# C021-IF-002 — Overlap rule, gate summary and usage entries (delta to C001-IF-13 §1, C004-IF-005 and C004-IF-003)

"Replaces" names the older text that no longer counts; what is not named stands. Figures: the forms of C004-IF-003 §8.

## §1 Overlap

New; one rule for `sdd archive` and `sdd gate show` (C021-REQ-106, C021-REQ-201).

- **Citation.** A requirement of a change cites a living requirement when its `Delta` field starts with MODIFIED, REMOVED or RENAMED and
  names the full ID (`C<NNN>-REQ-<n>`); one field can cite several. Read are the requirements in `10-spec/` of the change folder, full
  or lite, whatever the status of its phases. An ID in another field, or in the field of an ADDED requirement, is no citation.
- **Other change.** Another change folder directly under `.sdd/` whose `change.md` has the status `active`. A stopped change, an archived
  one wherever its folder lies, and a folder whose status cannot be read are no other change.
- **Overlap.** This change and another change cite the same living requirement, with the tags and the status of the table:

  | Side | Status of this change | Tag here | Tag in the other change |
  |---|---|---|---|
  | archive | active, or archived with its folder still directly under `.sdd/` | MODIFIED or REMOVED | MODIFIED, REMOVED or RENAMED |
  | gate, `10-spec` and `20-plan` | active | MODIFIED, REMOVED or RENAMED; when RENAMED, the other one is MODIFIED or REMOVED | MODIFIED, REMOVED or RENAMED; when RENAMED, this one is MODIFIED or REMOVED |

- **Count and order.** One overlap per living requirement, citing requirement here and citing requirement there; ordered by living
  requirement, then other change, then its citing requirement, then the one here.
- **Limits.** The rule compares IDs only. It does not look whether the ID still stands in `_living/`: LINT-DELTA-001 and ERR-CLI-009 do.
  It uses neither the archive plan nor the lint engine (C021-CON-08) and writes nothing.

Forms of an overlap:

- at the archive, WARN-CLI-007 (`errors.md` §1), for example:

  ```text
  WARN-CLI-007: `C001-REQ-101` is `replaced` by this archive, and `C005-REQ-201` of `CHG-005` cites it as `MODIFIED`. Fix: After this archive, in `CHG-005`: `cite the new requirement C004-REQ-101 in C005-REQ-201 and carry over its content`
  WARN-CLI-007: `C001-REQ-101` is `replaced` by this archive, and `C006-REQ-101` of `CHG-006` cites it as `REMOVED`. Fix: After this archive, in `CHG-006`: `cite the new requirement C004-REQ-101 in C006-REQ-101 only if it is to be removed too`
  WARN-CLI-007: `C001-REQ-101` is `replaced` by this archive, and `C008-REQ-301` of `CHG-008` cites it as `RENAMED`. Fix: After this archive, in `CHG-008`: `cite the new requirement C004-REQ-101 in C008-REQ-301`
  WARN-CLI-007: `C001-REQ-102` is `removed` by this archive, and `C005-REQ-202` of `CHG-005` cites it as `MODIFIED`. Fix: After this archive, in `CHG-005`: `cite C001-REQ-102 in C005-REQ-202 no more`
  ```

- at a gate, the `Overlap` line of §2.

## §2 Lines of `sdd gate show`

Replaces: C004-IF-005 §1, the rows named in the table, its example (W3) and two of its definitions. The added lines stand in this order:
`Impact since last approval` and `Downstream`, `Correction check`, `Overlap`, `Range`, `Compare`, `Measured`, the three `Target` lines,
`Quality`.

| Lines | Condition | Content | Replaces | Requirements |
|---|---|---|---|---|
| `Overlap: …` | phase `10-spec` or `20-plan`, and the change has an overlap of the gate side (§1); usage reading does not matter | one line per overlap: `Overlap: <living ID> — <REQ here> (<TAG>) · CHG-<NNN> <REQ there> (<TAG>)` | none: new | C021-REQ-106 |
| `Range …`, `Compare: …` and `Measured …` | usage reading is on | the lines that `sdd estimate <NNN> <phase>` prints (C021-IF-001, "Output of `estimate`"); `Measured` only while the phase has an open window, active or suspended | row `Range …` and `Measured …` | C021-REQ-101 |
| `Target total …`, `Target working time …`, `Target sdd calls …` | as C004-IF-005 §1 | as C004-IF-005 §1, with the value of the change as defined below | the reading of "open window" in that row | C021-REQ-101 |

Example (`20-plan` of a full change in review, first pass; a correction is open on `10-spec`, usage reading on, one overlap). The lines
follow `Proposed waivers`; the phase is neither in revision nor stale, so there are no `Impact` and `Downstream` lines:

```text
Correction check: pass
Overlap: C002-REQ-044 — C004-REQ-014 (MODIFIED) · CHG-009 C009-REQ-003 (RENAMED)
Range 20-plan (full, first pass): total 7,080,498 – 7,080,498 · cache reads 92,400,120 – 92,400,120 · output 210,512 – 210,512 · working time 2 h 05 min – 2 h 05 min · 1 change · few data
Compare: README, section "Architect compared with a plain session"
Measured (open window since 2026-12-02 09:12): total 5,310,004 · cache reads 70,020,331 · output 160,240 · working time 1 h 31 min
Target total (C004-NFR-101): 15,000,000 · threshold 16,000,000 (80 % of 20,000,000, full: CHG-007) · within
Target working time (C004-NFR-102): 8 h 20 min · threshold 9 h 00 min (90 % of 10 h 00 min, full: CHG-007) · within
Target sdd calls (C004-NFR-103): 250 · threshold 280 (50 % of 560, full: CHG-007) · within
Quality (C004-NFR-301): post-gate errors 0 · pass line 0 (full: CHG-007) · within
```

Definitions:

- **Figures of a suspended window:** the requests and the working time of its own active intervals since its opening (C004-IF-003 §5, §6).
  The time of the correction belongs to the window of the correction (C004-INV-05).
- **After a Stop:** a change whose last gate event is a Stop has no open window for the `Measured` and `Target` lines, neither an active nor
  a suspended one, as in 0.2.0. Its summary has no `Measured` line, and its `Target` lines count its entries alone.
- **Value of the change** (replaces the definition of that name): the sum of `totals` of every entry of the change with `phase` up to
  `20-plan`, all revision kinds, from the record, plus the figures of the open window of `20-plan`, active or suspended, that the
  `Measured` line shows; `total`, `working_time` and `sdd_calls` respectively. When the transcript folder is missing, the open window adds
  nothing and the line says `open window not measured`. The open window of an earlier phase adds nothing before its approval.
- **No transcript** (replaces the definition of that name): the profile baseline, the thresholds, the post-gate error counts and the
  pass line come from the record and the `change.md` files only. The only transcripts that `gate show` reads are those of the open window
  of the phase shown. For a suspended window the period read starts at the opening of that window (C004-IF-003 §2), which lies before the
  correction.

## §3 Gate log row of a Stop

Replaces: C004-IF-005 §2, row Stop.

| Row | Gate cell | Decision cell | Usage cell | Requirements |
|---|---|---|---|---|
| Stop | the gate of the current phase of the change, whichever phase the command names | `**Stop**` | `unavailable` | C021-REQ-102 |

One such row per change: a repeated Stop writes none (C021-REQ-105).

## §4 Usage entries

**Phase of an entry.** Replaces: C004-IF-003 §7, the item of that name. The phase named by the command; for a Stop, the current phase of
the change (`phase` of `change.md`), whichever phase the command names. After a Revise that is the revised phase, so its window is the
active one. A Stop writes no closing entry for the suspended window of a later phase: the requests of that window count in no entry, and
after the Stop it is no open window for the lines of §2.

**No gate event after a Stop.** Replaces: C004-IF-003 §7, "the change accepts no gate event after it (ERR-CLI-014)", and ends its
contradiction with the "as today" and "unchanged" of C004-IF-001 for these commands (D4). A Stop is the last gate event of its change: an
approval and a revise after it are refused with ERR-CLI-014, and a repeated Stop succeeds without being a gate event, so it has no Gate log
row and no entry (C021-IF-001, "Gate events").

**Entry line.** Replaces: C004-IF-003 §8, the item of that name (W1). The text describes what 0.2.0 prints:

| Entry | Line |
|---|---|
| closes a window | `<time> <phase> <event> (<kind>)[ baseline]: <figures>`; a revise adds ` · opens <opens>` |
| revise that closes no window | `<time> <phase> revise: opens <opens>` |
| approval or stop that closes no window | `<time> <phase> approval: closes no window` or `<time> <phase> stop: closes no window` |

The entry format C004-IF-002 and the record do not change (C021-CON-02).
