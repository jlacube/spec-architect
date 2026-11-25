// Planner run R of CHG-007 (C007-CAP-01, "Planner runs"): verifies C007-TS-113, 116, 118, 123 and 132.
// Cap, counted runs and stop rule: C007-NFR-101. Started in its own plan task only, one session per call.
import { planCase } from "./run-case.mjs";

export default planCase("R", "Planner moves a demo run in a revision (run R)");
