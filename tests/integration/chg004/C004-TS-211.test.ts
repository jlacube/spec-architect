// C004-TC-079 (C004-TS-211, C004-AC-207.1, C004-REQ-207): the fix step of each phase skill states that the fixes of every finding of one
// critique sent for fixing are dispatched in one turn; in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { conductorTexts, FIX_TURN, holdsRule, PACKAGES, PHASE_SKILLS, reviewStep } from "./conductor-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-211 — ${pkg}: one fix round per critique, in one turn, in each phase skill`, () => {
    const t = conductorTexts(pkg);
    for (const skill of Object.keys(PHASE_SKILLS) as (keyof typeof PHASE_SKILLS)[]) assert.ok(holdsRule(reviewStep(t[skill]), FIX_TURN), `${skill} lacks: ${FIX_TURN}`);
  });
