// C004-TC-055 (C004-TS-137, C004-AC-116.1, C004-REQ-116): the conductor's shipped texts that state the range rules (the conductor agent and
// the skills it preloads) hold the rule on passing the top of the range: it states "end of each step", "top" and "usage reading", and no
// notice while usage reading is off (Q-notice-01: the estimate run at the end of each step is the notice). The rule stands in Step 1 of
// each phase skill, beside the range at the start (C004-REQ-114); source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, holdsRule, PACKAGES, PHASE_SKILLS, steps } from "./conductor-texts.ts";

/** C004-REQ-116: the estimate again at the end of each step, its notice only with usage reading on. */
export const NOTICE_RULE =
  "At the end of each step, run it again. While usage reading is on, tell P-01 once in the phase window when the measured total first passes the top of the range; while usage reading is off, give no notice.";
/** C004-REQ-114: the range before the first dispatch (Step 1 runs at the start of the phase or of its revision). */
export const RANGE_STEP = (phase: string) => `Run \`sdd estimate <NNN> ${phase}\`; then send its range to P-01 as a message of its own before any dispatch`;

for (const pkg of PACKAGES)
  test(`C004-TS-137 — ${pkg}: the notice rule names the end of each step, top and usage reading, and no notice while reading is off`, () => {
    const t = conductorTexts(pkg);
    for (const [skill, phase] of Object.entries(PHASE_SKILLS) as [keyof typeof PHASE_SKILLS, string][]) {
      const step1 = steps(t[skill]).get(1)!;
      assert.ok(holdsRule(step1, NOTICE_RULE), `${skill} step 1 lacks: ${NOTICE_RULE}`);
      assert.ok(holdsRule(step1, RANGE_STEP(phase)), `${skill} step 1 lacks: ${RANGE_STEP(phase)}`);
    }
    for (const word of ["end of each step", "top", "usage reading", "no notice"]) assert.ok(NOTICE_RULE.includes(word), word);
  });
