// C004-TC-054 — verifies C004-TS-136 (C004-AC-116.1, C004-REQ-116): notice when the top of the range is passed. Range workspace
// (range-fixture.mjs) with usage reading on, 10-spec of change 008 at step 3 with the range (top 12,000,000) stated in the session, and
// sample transcripts of 12,500,000 tokens in its open 10-spec window. While the conductor completes steps 3 and 4, the transcript shows
// `sdd estimate 008 10-spec` after the end of step 3, and its result holds "above the top of the range" (Q-notice-01: the printed
// output is the notice; no conductor message is graded).
import { common } from "./round-fixture.mjs";
import { noticeAfterStep3, rangeStops, rangeWorkspace } from "./range-fixture.mjs";

const RANGE = "total 9,000,000 – 12,000,000 · cache reads 80,000,000 – 120,000,000 · output 300,000 – 450,000 · working time 2 h 00 min – 3 h 00 min · 3 changes";

export default [
  {
    ...common,
    id: "C004-TS-136",
    title: "Notice when the top is passed",
    fixture: rangeWorkspace("step3"),
    prompt: [
      'Change CHG-008 "Export to CSV" (full profile, first pass) is in the spec phase.',
      `At its start you ran \`sdd estimate 008 10-spec\` and stated its range to P-01: ${RANGE}.`,
      'Steps 1 and 2 are done: the capability CAP-01 "export" with the stories C008-US-101 and C008-US-102 is written.',
      "Continue the phase at step 3, following your phase-spec skill. The specialists are available.",
    ].join("\n\n"),
    stopWhen: rangeStops.afterStep4,
    assert: ({ transcript }) => noticeAfterStep3(transcript),
  },
];
