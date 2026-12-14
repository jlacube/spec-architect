// C020-TC-016 (C020-TS-116, C020-AC-105.1, C020-REQ-105): the conductor of each package takes the time of day from `sdd now`, one test
// per Examples row (rows from the spec): the pinned sentence of the clock rule, and no other source of the time of day: the command `date`,
// `Get-Date`, or the date of its context.
import { test } from "node:test";
import assert from "node:assert/strict";
import { examples } from "./rows.ts";
import { CLOCK, conductorText, holds, type Package } from "./rules.ts";

const { header, rows } = examples("C020-TS-116");
rows.forEach((row, i) => {
  const pkg = row[header.indexOf("package")] as Package;
  test(`C020-TS-116 row ${i + 1} — the conductor of the ${pkg} takes the time of day from sdd now`, () => {
    const text = conductorText(pkg);
    assert.ok(holds(text, CLOCK), `the ${pkg} lacks the clock rule`);
    // Other sources: the command `date` (in code, as a command is written), `Get-Date`, and the date of the context. The noun "date" of
    // the preloaded skills that the packages inline (a round's date, the date of an approval) names no source of the time of day.
    for (const other of [/`date\b/i, /\bdate\s+[+-]/i, /Get-Date/i, /date of (its|the|your) context/i]) assert.equal(other.test(text), false, `${other} in the ${pkg}`);
  });
});
