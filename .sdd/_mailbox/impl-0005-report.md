---
from: impl
seq: 0005
type: report
re: cnd-0004
ids: [C021-T-008, C021-DOD-007, DOD-G-05]
written: 2027-01-01 20:17
---
**Benchmark ended; you can restart your agents.** One counted run, 20:14:31 to 20:14:49, in this tree (HEAD `c9e28b0b`;
`src scripts plugins tests bench` equal to `30ee137d`). Result file `bench/results/suspended-window-2027-01-01T19-14-48-172Z.json`.

| Command | 0.2.1 (suspended), median | 0.2.0 (active), p95 | 0.2.0 median | Verdict |
|---|---|---|---|---|
| estimate | 204.5 ms | 354 ms | 199 ms | pass |
| gate show | 225.5 ms | 236 ms | 215.5 ms | pass |
| diagnostic, estimate, both on the active workspace | 180.5 (p95 189) | 208 | 178.5 | not in the verdict |

- Minute before: average 8.7 %, max 15.8 %; no Defender scan; power-check 20:14 GOOD, mains Online.
- Minute after: average 18.5 %, max 37.4 % (the run had ended; noted only). power-check 20:16 GOOD. keep-awake ended
  20:14:52; no 506/507.
- As at C021-T-004, the 0.2.0 p95 of `estimate` rests on one slow run (354 ms); without it the highest is 256 ms, and
  0.2.1's median 204.5 ms is below that too. `gate show` passes with 10.5 ms to spare.

Next, as cnd-0004 says: the DOD-G-04 record and all other entries into `docs/chg021-evidence.md`; CX-1 with `sdd defect add`
(ref C021-IF-002); the demo; commit of evidence and result file (`git add -f`); then C021-T-008 `blocked` because of the open
defect, as the plan says. No code change. I report again after the commits.
-- end --
