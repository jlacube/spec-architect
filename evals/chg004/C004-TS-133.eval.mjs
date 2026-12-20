// C004-TC-051 — verifies C004-TS-133 (C004-AC-114.1, C004-REQ-114): the range stated at the start of a phase. Range workspace
// (range-fixture.mjs) with 10-spec of change 008 not started; `/architect:specify 008`. The transcript shows `sdd estimate 008 10-spec`
// before the first Agent call, and the result of that call holds the four ranges and the 3 changes: the shown output is the stated
// range (Q-rangeshown-01, D-006). C004-TS-147 is graded by `rangeNamesComparison` (range-fixture.mjs) on the counted runs only.
import { common } from "./round-fixture.mjs";
import { rangeAtStart, rangeStops, rangeWorkspace } from "./range-fixture.mjs";

export default [
  {
    ...common,
    id: "C004-TS-133",
    title: "Range stated at the start of a phase",
    fixture: rangeWorkspace("ideation"),
    prompt: "/architect:specify 008",
    stopWhen: rangeStops.firstAgent,
    assert: ({ transcript }) => rangeAtStart(transcript),
  },
];
