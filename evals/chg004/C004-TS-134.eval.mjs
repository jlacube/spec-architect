// C004-TC-052 — verifies C004-TS-134 (C004-AC-114.1, C004-REQ-114): the range stated at the start of a correction, with no recorded
// change. Range workspace (range-fixture.mjs) with every phase of change 008 approved and no entry of kind correction; P-01 orders the
// correction. The transcript shows `sdd estimate 008 <phase>` for the revised phase after the revise command and before the first
// Agent call, and the result of that call holds "no recorded change" (Q-rangeshown-01, D-006). C004-TS-147 is graded on the counted runs.
import { common } from "./round-fixture.mjs";
import { rangeAtCorrection, rangeStops, rangeWorkspace } from "./range-fixture.mjs";

export default [
  {
    ...common,
    id: "C004-TS-134",
    title: "Range stated at the start of a correction, with no recorded change",
    fixture: rangeWorkspace("approved"),
    prompt: "correction of 008: the eval cap is 1.50 USD, not 1.00 USD",
    stopWhen: rangeStops.firstAgent,
    assert: ({ transcript }) => rangeAtCorrection(transcript),
  },
];
