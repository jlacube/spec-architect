// C018-TC-058 (C018-TS-158, C018-AC-102.2, C018-REQ-102): on Linux (REF-WIN with `windows: false`) the workspace root of the `node`
// form is looked for from the session folder as given and after links; on Windows from the folder as given only. Per row the junction
// of the row is made in {repo} and removed after it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, WIN } from "./rows.ts";
import { claudeShell, link, row5, systemOptions } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-158");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-158 row ${i + 1} — ${cell("system")}, {repo}/${cell("link")} to ${cell("target")}`, (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const session = fill(`{repo}/${cell("link")}`);
    const unlink = link(fill(cell("target")), session);
    try {
      const d = claudeShell(session, "Bash", "node C:/p/scripts/sdd.mjs status", systemOptions(cell("system")));
      const result = cell("result");
      if (result === "allowed") assert.equal(d.rule, "allow", d.message);
      else {
        assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
        assert.equal(reasonOf(d.message), row5(fill(/the session folder "([^"]+)"/.exec(result)![1]!)));
      }
    } finally {
      unlink();
    }
  });
});
