// C018-TC-014 (C018-TS-114, C018-AC-103.3, C018-REQ-103): each path word of ast-grep, option values skipped: one in an agent folder
// (row 11) or one that the guard cannot resolve (row 7), refused by the Claude Code hook and the command tool of the sdd MCP server.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf, rowPattern } from "./rows.ts";
import { claudeShell, serverShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-114");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-114 row ${i + 1} — ${cell("command")}: row ${cell("row")}`, async () => {
    const repo = fill("{repo}");
    const pattern = rowPattern(Number(cell("row")), { "<word>": fill(cell("word")), "<program>": "ast-grep" });
    for (const [caller, d] of [
      ["the Claude Code hook", claudeShell(repo, "Bash", fill(cell("command")))],
      ["the command tool of the sdd MCP server", await serverShell(repo, "Bash", fill(cell("command")))],
    ] as const) {
      assert.equal(d.rule, cell("rule"), `${caller}: ${d.message || "allowed"}`);
      assert.match(reasonOf(d.message), pattern, caller);
    }
  });
});
