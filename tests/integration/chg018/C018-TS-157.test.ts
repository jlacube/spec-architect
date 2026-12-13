// C018-TC-057 (C018-TS-157, C018-AC-101.3, C018-REQ-101): on Linux (REF-WIN with `windows: false`) a `--cwd` word of a writing
// subcommand must lie inside the repository from both starts; on Windows from the session folder as given only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { claudeShell, systemOptions } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-157");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-157 row ${i + 1} — ${cell("system")}, session ${cell("session")}: ${cell("command")}`, (t) => {
    if (cell("system") === "Windows" && !WIN) {
      t.skip("a row of Windows");
      return;
    }
    const d = claudeShell(fill(cell("session")), "Bash", fill(cell("command")), systemOptions(cell("system")));
    const result = cell("result");
    if (result === "allowed") assert.equal(d.rule, "allow", d.message);
    else {
      assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
      assert.match(reasonOf(d.message), rowPattern(3, { "<folder>": fill(/the folder "([^"]+)"/.exec(result)![1]!) }));
    }
  });
});
