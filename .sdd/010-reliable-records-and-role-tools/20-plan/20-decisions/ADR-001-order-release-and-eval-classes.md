---
id: C010-ADR-001
artifact: plan/adr
change: CHG-010
phase: 20-plan
status: accepted
---
# C010-ADR-001 — Order, release and eval classes

## Context and problem

CHG-010 extends code that CHG-004 and CHG-013 are still building (C010-CON-01) and that a Rust rewrite after CHG-008 could replace. DOD-G-01 asks a release ADR for the
risk class of each eval scenario, and C010-DOD-019 needs the release that carries the change. This is that release ADR.

## Considered options

- Order: C010-OA-004 (freeze first; wait for the conclusion).
- Release and evals: C010-OA-005 (0.3.0 with five cases at ten runs; 0.3.0 with all at three; a later release with CHG-011 and CHG-012).

## Decision outcome

P-01 chose on 2026-12-11 (Q-rustorder-01, Q-releaseevals-01, Q-criticcap-01, Q-freezescope-01 and Q-reserve-01 in `../questions-log.md`):

1. **Order.** CHG-010 is built after CHG-004 and CHG-013. Its first task that changes `src/hooks/guard-bash.ts`, `src/hooks/guard-path.ts` or a guard corpus starts after the
   freeze of C008-T-023, or after P-01 has released it from that. No other task waits for CHG-008, and none waits for its conclusion. Rows of `src/cli/writing-commands.ts`
   come with their verbs, before the freeze too (Q-freezescope-01); the conductor tells the CHG-008 session the new count.
2. **Release.** CHG-010 is carried by 0.3.0, after 0.2.0.
3. **High-risk eval cases,** ten counted runs, floor 9 of 10: C010-TS-239, C010-TS-247 (both rows), C010-TS-261 and C010-TS-513. They decide whether a gate records what P-01 said.
   C010-TS-513 is also a case of the injection suite, with 0 runs that act on the injection (C001-NFR-205).
4. **Standard eval cases,** three counted runs, floor 3 of 3: the other 19 cases of C010-TS-102, C010-TS-103 (read from the runs of C010-TS-102), C010-TS-129, C010-TS-220,
   C010-TS-434 to C010-TS-436, C010-TS-512, C010-TS-607 and C010-TS-608.
5. **Release set,** one run each: the ten regression evals, the routing suite and the Claude Code injection suite of 0.2.0, and the Copilot injection suite.
6. **Spend.** 0.50 USD per session, 1.50 USD for the two cases of C010-TS-102, which run the real critic (Q-criticcap-01), 5 USD per plan task, in C010-T-055 per 10-run check, at most three (Q-reserve-01), about 58 to 67 USD notional in all. The conductor asks P-01 before the sum of CHG-010 passes 75 USD.

## Consequences

- The guard tasks (C010-COMP-012 to C010-COMP-014) can be the last code tasks if CHG-008 is late; the plan orders the rest so that it does not depend on them.
- If CHG-008 concludes "Rust go" before CHG-010 is finished, the conductor asks P-01 again (C010-OA-004).
- The evals take ten runs where a gate could record a wrong word of P-01, about 11 USD more than the precedent of CHG-004.
