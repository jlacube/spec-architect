// C018-TC-004 (C018-TS-104, C018-AC-101.2, C018-REQ-101): the command typed as the reason of row 1 or 2 says passes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-104");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-104 row ${i + 1} — in place of ${cell("refused before")}: ${cell("command")}`, () => {
    const d = claudeShell(fill("{repo}"), "Bash", cell("command"));
    assert.equal(d.rule, "allow", d.message);
  });
});
