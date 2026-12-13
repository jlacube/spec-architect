// C018-TC-047 (C018-TS-147, C018-AC-103.5, C018-REQ-103): where an earlier check refuses first (step 1, step 2 or the session folder of
// step 3), its rule and reason stand, not one of rows 6 to 11.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { claudeShell, row5, systemOptions } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-147");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-147 row ${i + 1} — ${cell("system")}, ${cell("earlier check")}: ${cell("command")}`, (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const session = fill(cell("session"));
    const options = systemOptions(cell("system"));
    const d = claudeShell(session, "Bash", fill(cell("command")), options);
    assert.equal(d.rule, cell("rule"), d.message || "allowed");
    const reason = reasonOf(d.message);
    for (const n of [6, 7, 8, 9, 10, 11]) assert.doesNotMatch(reason, rowPattern(n, {}), `not row ${n}`);
    const earlier = cell("earlier check");
    if (earlier.startsWith("step 3")) assert.equal(reason, row5(session));
    else if (earlier.startsWith("step 2")) assert.match(reason, /^the shell can change the path `/);
    else assert.equal(reason, reasonOf(claudeShell(fill("{repo}"), "Bash", fill(cell("command")), options).message), "the reason of step 1");
  });
});
