// C020-TC-034 (C020-TS-134, C020-AC-112.1, C020-REQ-112): the conductor of each package names the purposes and the form of a job and what
// it does when its own job fires, one test per Examples row (rows from the spec): the pinned sentences of the job rules (rules.ts), the
// sentence of C020-IF-006 §3 rule 5 as the spec gives it, and the prefix compared with the constant of src/hooks/schedule-marks.ts
// (C020-CON-01): every prefix-like text of the conductor is that constant.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PREFIX } from "../../../src/hooks/schedule-marks.ts";
import { examples, SPEC } from "./rows.ts";
import { CHECK_DONE, conductorText, flat, holds, JOB_PREFIX, JOB_PURPOSE, JOB_SESSION, OWN_JOB, type Package } from "./rules.ts";

test("C020-TS-134 — the pinned rule 5 is the sentence of the scenario's Then line, and the spec's prefix is the constant", () => {
  assert.ok(flat(SPEC).includes(`it holds the rule "${OWN_JOB}"`));
  assert.ok(SPEC.includes(`"${PREFIX}" and a space, the prefix written as the constant of C020-CON-01`));
});

const { header, rows } = examples("C020-TS-134");
rows.forEach((row, i) => {
  const pkg = row[header.indexOf("package")] as Package;
  test(`C020-TS-134 row ${i + 1} — the conductor of the ${pkg} names the purposes and the form of a job`, () => {
    const text = conductorText(pkg);
    for (const sentence of [JOB_PURPOSE, JOB_PREFIX, JOB_SESSION, OWN_JOB, CHECK_DONE]) assert.ok(holds(text, sentence), `the ${pkg} lacks: ${sentence}`);
    for (const m of text.matchAll(/\[sdd[^\]\n]*\]?/gi)) assert.equal(m[0], PREFIX, `a prefix-like text in the ${pkg}`);
  });
});
