// Planner run F of CHG-007 (C007-CAP-01, "Planner runs"): verifies C007-TS-102, 104, 107, 108, 110, 113, 116, 118, 120, 124 and 132.
// Cap, counted runs and stop rule: C007-NFR-101. Started in its own plan task only, one session per call.
import { planCase } from "./run-case.mjs";

export default planCase("F", "Planner writes an early demo in a full plan (run F)");
