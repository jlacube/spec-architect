---
id: "C004-IF-005"
artifact: spec/interface
change: "CHG-004"
phase: 10-spec
status: draft
kind: conventions
---
# C004-IF-005 — Gate summary lines and Gate log cells (delta to C001-IF-13 §1 and C001-IF-03)

Providers: C004-COMP-002 (lines, cells), C004-COMP-003 (impact, correction check), C004-COMP-007 (estimate, target and
quality figures). Consumers: the conductor and the gate protocol (C004-COMP-010, C004-COMP-011), P-01. Figures: the forms
of C004-IF-003 §8. The existing lines of C001-IF-13 §1 keep their text and order.

## §1 Lines added to `sdd gate show`

After `Proposed waivers`, in this order, each group only under its condition:

| Lines | Condition | Content | Requirements |
|---|---|---|---|
| `Impact since last approval: …` and `Downstream: …` | the phase is `in-revision`, as today, or `stale` (new) | as C001-IF-13 §1, computed by `sdd changes --since approval` for the phase (C004-IF-004 §2); `Downstream` lists the linked IDs of the changed IDs (C004-IF-004 §3, both directions) | C004-REQ-311 |
| `Correction check: …` | a correction is open on the change (below) | `pass` when no phase of the change has an ID added or removed since its last approval; otherwise `added <ID> (<phase>), … · removed <ID> (<phase>), …` | C004-REQ-303 |
| `Range …` and `Measured …` | usage reading is on (C004-IF-003 §1) | the lines `sdd estimate <NNN> <phase>` prints (C004-IF-001), the `Measured` line only while the phase has an open window | C004-REQ-313 |
| `Target total (C004-NFR-101): …`, `Target working time (C004-NFR-102): …`, `Target sdd calls (C004-NFR-103): …` | phase `20-plan`, usage reading on, and the record holds the entries of at least one baseline change of the change's profile (below) | per measure: `<value> · threshold <t> (<p> % of <baseline>, <profile>: <changes>) · within` or `· above`; ` · open window not measured` before `within` or `above` when the transcript folder is missing | C004-REQ-117 |
| `Quality (C004-NFR-301): …` | phase `20-plan`, and the record holds the entries of at least one baseline change of the change's profile | `post-gate errors <n> · pass line <m> (<profile>: <changes>) · within` or `· above` | C004-REQ-118 |

Example (20-plan of a full change, a correction open on `10-spec`, usage reading on):

```text
Impact since last approval: modified C004-REQ-012
Downstream: C004-T-031
Correction check: pass
Range 20-plan (full, first pass): total 7,080,498 – 7,080,498 · cache reads 92,400,120 – 92,400,120 · output 210,512 – 210,512 · working time 2 h 05 min – 2 h 05 min · 1 change · few data
Measured (open window since 2026-12-02 09:12): total 5,310,004 · cache reads 70,020,331 · output 160,240 · working time 1 h 31 min
Target total (C004-NFR-101): 15,000,000 · threshold 16,000,000 (80 % of 20,000,000, full: CHG-007) · within
Target working time (C004-NFR-102): 8 h 20 min · threshold 9 h 00 min (90 % of 10 h 00 min, full: CHG-007) · within
Target sdd calls (C004-NFR-103): 250 · threshold 280 (50 % of 560, full: CHG-007) · within
Quality (C004-NFR-301): post-gate errors 0 · pass line 0 (full: CHG-007) · within
```

Definitions behind the lines:

- **Open correction:** a phase of the change is `in-revision` and the last Revise row of that phase records the kind
  `correction` (§2). A correction is open from its revise command until the approval of that phase, or until a later revise
  of that phase with the kind `revision` (the switch to the full revision path): after the switch the last Revise row
  records `revision`, so no correction check is printed, and the correction no longer bars the critic (C004-REQ-302,
  C004-REQ-306). While a correction of an earlier phase is open, the phase whose gate was open when P-01 ordered it keeps
  its status (`in-review`, E-95) and prints the correction check too.
- **Value of the change** (target lines): the sum of `totals` of every entry of the change with `phase` up to `20-plan`, all
  revision kinds, from the record, plus the figures of the open window of `20-plan` that the `Measured` line shows;
  `total`, `working_time` and `sdd_calls` respectively (C004-NFR-101 to C004-NFR-103). When the transcript folder is
  missing, the open window adds nothing and the line says `open window not measured`.
- **Baseline changes:** constants of the estimator, set beside the thresholds: profile `full`, `CHG-007`; profile `lite`,
  `CHG-005` and `CHG-006` (C004-NFR-101 to C004-NFR-103, C004-NFR-301). A baseline change counts only when the record holds
  its entries and those up to and including its last `approval` entry of `20-plan` are all baseline entries; so in a
  workspace whose changes of those numbers were measured live, no change counts and the lines do not appear. Baseline
  entries of any other change count in ranges only (C004-IF-003 §10), never in a profile baseline or a pass line.
- **Profile baseline:** for the change's profile, the mean over its baseline changes that count of the same sum taken up to
  and including their last `approval` entry of `20-plan`. `<changes>` lists those that count; a baseline change of the
  profile that does not count is added as `; <CHG-NNN> not recorded` (C004-IF-003 §9). A threshold is the exact product,
  compared without rounding.
- **Thresholds:** constants of the estimator: 80 % of the profile baseline for `total` (C004-NFR-101), 90 % for working
  time (C004-NFR-102), 50 % for `sdd_calls` (C004-NFR-103); `within` when the value is at most the threshold, else
  `above`.
- **Post-gate error count:** the number of distinct defect IDs of the `defects` list of the change's `change.md` that the
  text of at least one Revise row of its Gate log names (C004-NFR-301, Q-quality-02).
- **Pass line:** the highest post-gate error count among the baseline changes of the change's profile that count, each
  read from its own `change.md`; `<changes>` as for the profile baseline.
- **No transcript:** the profile baseline, the thresholds, the post-gate error counts and the pass line come from the record
  and the `change.md` files only; the only transcripts that `gate show` reads are those of the open window for the
  `Measured` line (C004-IF-003 §2).

## §2 Gate log cells (delta to the Gate log of C001-IF-03, E-90)

The six columns stay: Date, Gate, Decision, Words of approver, Waivers, Usage. `LINT-GATE-001` is unchanged.

| Row | Decision cell | Usage cell | Requirements |
|---|---|---|---|
| Approval | `**Approved**` or `**Approved with waivers**`, as today | where usage reading is on and the approval closes a measured window that holds at least one request: `total <t> · cache reads <t> · output <t> · working time <d>`, in the forms of C004-IF-003 §8, even when `--usage` is given; otherwise the `--usage` text (pipes escaped, line breaks replaced by a space, as today), else `unavailable`. A window with no request was worked on another host or not at all (DEC-003), so a gate on OpenCode or Copilot VS Code writes no zeros even where Claude Code transcripts of the repository exist; its entry still records the zeros (C004-IF-003 §7) | C004-REQ-312, C001-NFR-701 |
| Revise | `**Revise** (correction)` or `**Revise** (revision)`; one row per revise command, a revise of a phase already in revision included | `unavailable`, as today | C004-REQ-310 |
| Stop | `**Stop**`, as today | `unavailable`, as today | — |

A Revise row written before this change (`**Revise**` without a kind) reads as kind `revision`.
