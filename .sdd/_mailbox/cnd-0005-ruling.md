---
from: cnd
seq: 0005
type: ruling
re: cnd-0004
ids: [C021-T-008, DOD-G-04, DOD-G-07]
written: 2027-01-01 20:16
---
**P-01, 2027-01-01, in the conductor's session.** Question: "Release 0.2.1: the independent code review found one small
fault and nothing else. For a change that was stopped, sdd estimate and sdd gate show can in rare cases still print a line
with measured figures. Nothing wrong is saved, and 0.2.0 has a similar fault. May 0.2.1 go out with it?"
Options: "Yes, fix it later (Recommended)" (the fault is recorded and fixed with CHG-010, which changes the same records;
0.2.1 keeps its tested release commit), "Fix it first". Answer, word for word: **"Yes, fix it later (Recommended)"**

What follows, after the benchmark:
1. Record CX-1 as a defect of CHG-021, then close it with the resolution: accepted for 0.2.1 by P-01 on 2027-01-01, fix
   moved to CHG-010. I put it on the list for the revision of CHG-010.
2. In the evidence file, DOD-G-04 says: met, with one minor deviation (CX-1) accepted by P-01, with that date.
3. No change of code. Then finish C021-T-008 and go on with C021-T-009 as the plan says.

P-01 has also approved gate G3 of CHG-022. I record and commit it after your message that the benchmark has ended; please
make no commit in between, so that our commits do not meet. I send a short message when it is done.
-- end --
