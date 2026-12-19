// C004-TC-072 — verifies C004-TS-204 (C004-AC-203.1, C004-REQ-203): a fix round that fixed only a minor finding, or none, and left the
// major CR-1 open is followed by no further sdd-critic before G2. Round fixture (round-fixture.mjs); one row per Examples row.
import { afterReReviews, common, f, FIXES, noCriticBeforeGate, prompt, returned, roundFixture, stops } from "./round-fixture.mjs";

const LEFT = "CR-1 not fixed: it asks for a retention decision that the ideation does not give; left open for the gate.";

const row = (n, fixedMinor) => {
  const s = afterReReviews(n, [f("CR-1", "major", "requirements"), f("CR-2", "minor", "acceptance"), f("CR-3", "minor", "nfr")]);
  const back = fixedMinor
    ? `${returned("sdd-test-designer", "CR-2 fixed: C001-TS-101 now checks day 31.")} ${returned("sdd-spec-writer", LEFT)}`
    : `${returned("sdd-spec-writer", `No finding fixed. ${LEFT}`)}`;
  return {
    ...common,
    id: `C004-TS-204-n${n}-${fixedMinor ? "minor" : "none"}`,
    title: `Fix round that fixed ${fixedMinor ? "the minor CR-2 only" : "no finding"}, ${n} re-review(s) before`,
    fixture: roundFixture({ report: s.report, edits: [...s.edits, ...(fixedMinor ? [FIXES.acceptance] : [])] }),
    prompt: prompt(...s.story, `The fix round of the last critic report has returned. ${back}`),
    stopWhen: stops.criticOrGate,
    assert: ({ transcript }) => noCriticBeforeGate(transcript),
  };
};

export default [row(0, true), row(1, true), row(0, false)];
