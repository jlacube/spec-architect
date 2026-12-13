// C018-TC-010 (C018-TS-110, C018-AC-102.3, C018-REQ-102): sessions in the repository, in folders beside agent folders whose names only
// hold the names, and outside any workspace stay as today: allowed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-110");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-110 row ${i + 1} — session ${cell("session")}: ${cell("command")}`, () => {
    const d = claudeShell(fill(cell("session")), "Bash", fill(cell("command")));
    assert.equal(d.rule, "allow", d.message);
  });
});
