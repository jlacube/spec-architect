// C004-T-027 after D-004 and D-005 (C004-REQ-114, C004-AC-114.1; the text side of C004-TS-133 and C004-TS-134): the range that
// `sdd estimate` prints, or "no recorded change", goes to P-01 as a message of its own after the estimate and before any dispatch, never
// in the same step as the estimate (Q-rangemsg-01). It stands in the conductor's range line, in Step 1 of each phase skill, and on the
// correction path (gate-protocol §7 and "/architect:revise"), where the estimate runs after the revise command; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { flat } from "./author-texts.ts";
import { conductorTexts, holdsRule, PACKAGES, PHASE_SKILLS, steps } from "./conductor-texts.ts";
import { numberedSteps, places } from "./correction-texts.ts";

/** The part shared by every place: a message of its own, before any dispatch, never in the step of the estimate. */
export const OWN_MESSAGE = "to P-01 as a message of its own";
export const NOT_SAME_STEP = "never in the same step as the estimate.";

/** Step 1 of a phase skill (C004-TS-133). */
export const RANGE_SAID = (phase: string) =>
  `Run \`sdd estimate <NNN> ${phase}\`; then send its range to P-01 as a message of its own before any dispatch, never in the same step as the estimate.`;
/** The correction path and the revise command, in the step that runs the revise command (C004-TS-134). */
export const RANGE_AFTER_REVISE =
  "Then run `sdd estimate <NNN> <phase>`; then send its range, or `no recorded change`, to P-01 as a message of its own before any dispatch, never in the same step as the estimate.";

/** The conductor's range line: the bullet that starts with "State the range that `sdd estimate` prints". */
const rangeLine = (text: string): string => flat(text).split(/ (?=- )/).find((b) => /^- State the range that `sdd estimate` prints/.test(b)) ?? "";

for (const pkg of PACKAGES) {
  test(`C004-TS-133 (text) — ${pkg}: the conductor's range line sends the range as a message of its own before any dispatch`, () => {
    const line = rangeLine(conductorTexts(pkg)["sdd-conductor"]);
    assert.ok(line, "no range line in the conductor");
    for (const part of ["or `no recorded change`", `${OWN_MESSAGE} after the estimate and before any`, NOT_SAME_STEP])
      assert.ok(line.includes(part), `the range line lacks: ${part}\n${line}`);
    assert.match(line, pkg === "Claude Code plugin" ? /before any Agent call,/ : /before any dispatch,/);
  });

  test(`C004-TS-133 (text) — ${pkg}: Step 1 of each phase skill sends the range as a message of its own before any dispatch`, () => {
    const t = conductorTexts(pkg);
    for (const [skill, phase] of Object.entries(PHASE_SKILLS) as [keyof typeof PHASE_SKILLS, string][]) {
      const step1 = steps(t[skill]).get(1)!;
      assert.ok(holdsRule(step1, RANGE_SAID(phase)), `${skill} step 1 lacks: ${RANGE_SAID(phase)}`);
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
