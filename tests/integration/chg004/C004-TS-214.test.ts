// C004-TC-082 (C004-TS-214, C004-AC-209.1, C004-REQ-209): the fix and alignment steps of each phase skill send every fix round
// after the first and every alignment to one author with leave to edit every file of the phase (the conductor itself in
// 00-ideation, sdd-spec-writer in 10-spec, sdd-planner in 20-plan), and keep the file owners in parallel in the first fix round;
// in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, FIRST_ROUND, holdsRule, ONE_AUTHOR, ONE_AUTHOR_BRIEF, PACKAGES, PHASE_SKILLS, reviewStep } from "./conductor-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-214 — ${pkg}: one author after the first fix round, the first round by file owners`, () => {
    const t = conductorTexts(pkg);
    for (const [skill, phase] of Object.entries(PHASE_SKILLS) as [keyof typeof PHASE_SKILLS, (typeof PHASE_SKILLS)[keyof typeof PHASE_SKILLS]][]) {
      const step = reviewStep(t[skill]);
      assert.ok(holdsRule(step, ONE_AUTHOR(phase)), `${skill} lacks: ${ONE_AUTHOR(phase)}`);
      assert.ok(holdsRule(step, FIRST_ROUND), `${skill} lacks: ${FIRST_ROUND}`);
      if (phase !== "00-ideation") assert.ok(holdsRule(step, ONE_AUTHOR_BRIEF), `${skill} lacks: ${ONE_AUTHOR_BRIEF}`);
    }
  });
