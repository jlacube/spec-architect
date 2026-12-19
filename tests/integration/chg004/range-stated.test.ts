// C004-T-027 after D-004 (C004-REQ-114, C004-AC-114.1; the text side of C004-TS-133 and C004-TS-134): the range that `sdd estimate`
// prints is stated to P-01 in a message before the first dispatch, at the start of a phase (Step 1 of each phase skill) and on the
// correction path (gate-protocol §7 and "/architect:revise"), where the estimate runs after the revise command; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, holdsRule, PACKAGES, PHASE_SKILLS, steps } from "./conductor-texts.ts";
import { numberedSteps, places } from "./correction-texts.ts";

/** C004-REQ-114: the estimate before the first dispatch (as in C004-TS-137.test.ts, not imported so that its tests do not run twice). */
const RANGE_STEP = (phase: string) => `Before the first dispatch of the phase or of its revision, run \`sdd estimate <NNN> ${phase}\``;

/** Step 1 of a phase skill: the range stated in a message before the first dispatch (C004-TS-133). */
export const RANGE_SAID = "and state the range it prints to P-01, as your range rule says.";
/** The correction path and the revise command, in the step that runs the revise command: the estimate after it, its range stated (C004-TS-134). */
export const RANGE_AFTER_REVISE = "Before the first dispatch, run `sdd estimate <NNN> <phase>` and state its range, or `no recorded change`, to P-01.";

for (const pkg of PACKAGES) {
  test(`C004-TS-133 (text) — ${pkg}: Step 1 of each phase skill states the range in a message before the first dispatch`, () => {
    const t = conductorTexts(pkg);
    for (const [skill, phase] of Object.entries(PHASE_SKILLS) as [keyof typeof PHASE_SKILLS, string][]) {
      const step1 = steps(t[skill]).get(1)!;
      assert.ok(holdsRule(step1, RANGE_STEP(phase)), `${skill} step 1 lacks: ${RANGE_STEP(phase)}`);
      assert.ok(holdsRule(step1, RANGE_SAID), `${skill} step 1 lacks: ${RANGE_SAID}`);
    }
  });

  test(`C004-TS-134 (text) — ${pkg}: the correction path and the revise command run the estimate after the revise command`, () => {
    const { path, revise } = places(pkg);
    const first = numberedSteps(path).find((s) => s.includes("--kind correction"));
    assert.ok(first, "no step of the correction path runs the revise command");
    assert.ok(holdsRule(first!, RANGE_AFTER_REVISE), `the revise step of gate-protocol §7 lacks: ${RANGE_AFTER_REVISE}`);
    const step = numberedSteps(revise).find((s) => s.includes("sdd change revise <NNN> <phase> --kind <kind>"));
    assert.ok(step, "no step of the revise command runs sdd change revise");
    assert.ok(holdsRule(step!, RANGE_AFTER_REVISE), `the revise step of /architect:revise lacks: ${RANGE_AFTER_REVISE}`);
  });
}
