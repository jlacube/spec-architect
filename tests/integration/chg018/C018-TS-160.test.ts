// C018-TC-060 (C018-TS-160, C018-AC-105.2, C018-REQ-105): on Linux (REF-WIN with `windows: false`) the data folder of sdd serena-config
// must lie outside the repository from the session folder as given and after links (row 13 with the folder of the second start).
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-160");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-160 row ${i + 1} — session ${cell("session")}: ${cell("command")}`, () => {
    const d = claudeShell(fill(cell("session")), "Bash", fill(cell("command")), { windows: false });
    const result = cell("result");
    if (result === "allowed") assert.equal(d.rule, "allow", d.message);
    else {
      assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
      assert.match(reasonOf(d.message), rowPattern(13, { "<folder>": fill(/the folder "([^"]+)"/.exec(result)![1]!) }));
    }
  });
});
