// C018-TC-055 (C018-TS-155, C018-AC-103.4, C018-REQ-103): a link to a folder of the repository, followed by "..", keeps the path word
// inside, for the Claude Code hook and the command tool of the sdd MCP server (Windows).
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, WIN } from "./rows.ts";
import { claudeShell, serverShell } from "./session.ts";

const { fill } = guardFixture();
const { header, rows } = examples("C018-TS-155");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-155 row ${i + 1} — ${cell("why")}: ${cell("command")}`, { skip: !WIN && "a scenario of Windows" }, async () => {
    const repo = fill("{repo}");
    for (const [caller, d] of [
      ["the Claude Code hook", claudeShell(repo, "Bash", cell("command"))],
      ["the command tool of the sdd MCP server", await serverShell(repo, "Bash", cell("command"))],
    ] as const)
      assert.equal(d.rule, "allow", `${caller}: ${d.message}`);
  });
});
