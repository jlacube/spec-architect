// Planner run L of CHG-007 (C007-CAP-01, "Planner runs"): verifies C007-TS-107, 110, 116, 118, 121, 124, 132, 134 and 138.
// Cap, counted runs and stop rule: C007-NFR-101. Started in its own plan task only, one session per call.
import { planCase } from "./run-case.mjs";

export default planCase("L", "Planner writes a lite plan with checkpoint rows (run L)");
