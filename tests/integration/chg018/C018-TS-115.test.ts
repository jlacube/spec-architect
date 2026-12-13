// C018-TC-015 (C018-TS-115, C018-AC-103.4, C018-REQ-103): path words that stay allowed, BG-076, BG-096, BG-439 and BG-441 among them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-115");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-115 row ${i + 1} — ${cell("why")}: ${cell("command")}`, () => {
    const d = claudeShell(fill("{repo}"), "Bash", fill(cell("command")));
    assert.equal(d.rule, "allow", d.message);
  });
});
