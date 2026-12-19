// C004-TC-093 (C004-TS-302, C004-AC-302.1, C004-REQ-302): "/architect:revise" and gate-protocol state when a change ordered as a correction
// takes the full revision path; one test per Examples row (rows from the spec), in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { examples, holdsRule, PACKAGES } from "./conductor-texts.ts";
import { FULL_PATH, places, plain } from "./correction-texts.ts";

const { header, rows } = examples("CAP-03-gates", "C004-TS-302");
const col = header.indexOf("trigger");

for (const pkg of PACKAGES)
  rows.forEach((row, i) => {
    test(`C004-TS-302 row ${i + 1} — ${pkg}: the full revision path when the order ${plain(row[col]!)}`, () => {
      assert.ok(plain(FULL_PATH).includes(plain(row[col]!)), `the pinned rule names: ${row[col]}`);
      assert.ok(holdsRule(places(pkg).both, FULL_PATH), `lacks: ${FULL_PATH}`);
    });
  });
