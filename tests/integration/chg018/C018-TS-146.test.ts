// C018-TC-046 (C018-TS-146, C018-AC-102.4, C018-REQ-102): where step 1 or step 2 refuses first, its rule and its reason stand in a
// session in an agent folder, not row 5. The earlier reason is the one the same command gets from the session folder {repo}.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, WIN } from "./rows.ts";
import { claudeShell, row5, systemOptions } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-146");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-146 row ${i + 1} — ${cell("system")}, ${cell("earlier check")}: ${cell("command")}`, (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const session = fill("{repo}/.sdd/001-x");
    const options = systemOptions(cell("system"));
    const d = claudeShell(session, "Bash", cell("command"), options);
    assert.equal(d.rule, cell("rule"), d.message || "allowed");
    assert.notEqual(reasonOf(d.message), row5(session));
    const earlier = claudeShell(fill("{repo}"), "Bash", cell("command"), options);
    assert.equal(reasonOf(d.message), reasonOf(earlier.message), "the reason of the earlier check");
  });
});
