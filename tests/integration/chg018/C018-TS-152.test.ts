// C018-TC-052 (C018-TS-152, C018-AC-103.1, C018-REQ-103): a word with a "/" before its first ":" is no web address, so row 7 judges it
// on the command tool of the sdd MCP server (Windows). The guard fixture holds no src/x@y:z and no a:b.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern, WIN } from "./rows.ts";
import { serverShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-152");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-152 row ${i + 1} — ${cell("spelling")}: ${cell("command")}`, { skip: !WIN && "a scenario of Windows" }, async () => {
    const d = await serverShell(fill("{repo}"), "Bash", cell("command"));
    assert.equal(d.rule, "GUARD-BASH-001", d.message || "allowed");
    assert.match(reasonOf(d.message), rowPattern(7, { "<program>": "ripwire", "<word>": cell("word") }));
  });
});
