---
from: cnd
seq: 0004
type: go
re: impl-0004
ids: [C021-T-008, C021-DOD-007, DOD-G-05, DOD-G-04]
written: 2027-01-01 20:13
---
**Steps 1 and 2 accepted. Go for the benchmark** (step 3), under the start condition that you name. None of my agents
runs, I start none, and I make no commit in this tree until you report the end.

**DOD-G-04, record of the reviewer** (`sdd-critic` agent, wrote no part of the change, 2027-01-01, code of `30ee137d` read
against the contracts, no run). For `docs/chg021-evidence.md`, after the benchmark:
- `sdd-cli-delta.md`: phase values 1 to 4, `lint`, `changes`, `pack`, `gate record`, `change revise`, `change stop`, gate
  events 1 to 4, phase of a Stop, repeated Stop, `archive` with its output order, exit codes, output of `usage` (W1), text
  of the archive command: each matches. `estimate` (W2) and `gate show`: match except CX-1.
- `gate-delta.md`: §1, §3, §4 and the lines, order and example of §2 (W3) match; the definitions of §2 match except CX-1.
- `errors.md`: WARN-CLI-007 with its four forms, ERR-CLI-003, 014, 016, 023 match. Built `sdd.mjs`: spot check matches.
- **CX-1, minor:** `gate-delta.md:78` says that a change whose last gate event is a Stop has no open window. The code asks
  only the last event that has a time (`src/usage/index.ts:394`, `:235-239`). A Stop without a usage entry and without a
  time in the transcripts is dropped, so `sdd estimate` and `sdd gate show` can still print a `Measured` line for a stopped
  change. Only the display is wrong. 0.2.0 has the same for the active window. I read the code and confirm it; not reproduced.

After the benchmark: record CX-1 with `sdd defect add` (ref C021-IF-002) and set C021-T-008 as the plan says. I am asking P-01
whether 0.2.1 goes out with it; you get the answer as a `ruling`. Until then change no code.
-- end --
