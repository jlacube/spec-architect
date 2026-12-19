// C004-TC-080 (C004-TS-212, C004-AC-208.1, C004-REQ-208): interview-protocol (above its wiring section) and the fix step of each phase skill
// state that the questions of one fix round are asked together, after every hand-back of that round and before the next dispatch, and
// that the round size of the question tool still applies (C002-REQ-211); in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { aboveWiring, BATCH, conductorTexts, holdsRule, PACKAGES, PHASE_SKILLS, reviewStep, ROUND_SIZE } from "./conductor-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-212 — ${pkg}: the questions of a fix round are asked together, in rounds of the usual size`, () => {
    const t = conductorTexts(pkg);
    const places: [string, string][] = [["interview-protocol", aboveWiring(t["interview-protocol"])], ...(Object.keys(PHASE_SKILLS) as (keyof typeof PHASE_SKILLS)[]).map((s) => [s, reviewStep(t[s])] as [string, string])];
    for (const [name, text] of places) for (const rule of [BATCH, ROUND_SIZE]) assert.ok(holdsRule(text, rule), `${name} lacks: ${rule}`);
  });
