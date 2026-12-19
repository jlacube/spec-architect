// C004-TC-092 (C004-TS-301, C004-AC-301.1, C004-REQ-301): "/architect:revise" and gate-protocol state that a change ordered for an
// approved phase or at a gate that meets the correction criteria of the glossary takes the correction path (one author, no critic,
// one gate for every affected phase); one test per Examples row (rows from the spec), in the source plugin and each generated package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { examples, holdsRule, PACKAGES } from "./conductor-texts.ts";
import { CORRECTION_PATH, places } from "./correction-texts.ts";

const { header, rows } = examples("CAP-03-gates", "C004-TS-301");
const col = header.indexOf("when");

for (const pkg of PACKAGES)
  rows.forEach((row, i) => {
    test(`C004-TS-301 row ${i + 1} — ${pkg}: an order ${row[col]} that meets the criteria takes the correction path`, () => {
      assert.ok(CORRECTION_PATH.includes(row[col]!.replace(/^for /, "")), `the pinned rule names ${row[col]}`);
      assert.ok(holdsRule(places(pkg).both, CORRECTION_PATH), `lacks: ${CORRECTION_PATH}`);
    });
  });
