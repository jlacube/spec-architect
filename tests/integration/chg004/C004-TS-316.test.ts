// C004-TC-110 (C004-TS-316, C004-AC-310.1, C004-REQ-310): the revise step of "/architect:revise" runs `sdd change revise` with
// `--kind correction` or `--kind revision`, as the correction criteria decide; source and packages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { flat } from "./author-texts.ts";
import { PACKAGES } from "./conductor-texts.ts";
import { numberedSteps, places } from "./correction-texts.ts";

for (const pkg of PACKAGES)
  test(`C004-TS-316 — ${pkg}: the revise step passes the kind`, () => {
    const step = numberedSteps(places(pkg).revise).find((s) => /sdd change revise <NNN> <phase>/.test(flat(s)));
    assert.ok(step, "no step of the revise command runs sdd change revise");
    const text = flat(step!);
    assert.match(text, /`sdd change revise <NNN> <phase> --kind <kind> --reason "<reason, verbatim>"`/);
    assert.match(text, /`--kind correction` or `--kind revision` as the correction criteria decide/);
  });
