// C018-TC-001 (C018-TS-101, C018-AC-101.1, C018-REQ-101): the folder ".sdd", a folder below it and a memory folder as `--cwd`, for writing
// and reading subcommands, refused by the Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server (started
// in {repo}); the reason names the folder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { examples, reasonOf } from "./rows.ts";
import { claudeShell, copilotShell, serverShell } from "./session.ts";

const { fill } = guardFixture();
const copilot = copilotShell();
const { header, rows } = examples("C018-TS-101");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-101 row ${i + 1} — ${cell("shell")}: ${cell("command")}`, async () => {
    const repo = fill("{repo}");
    const command = fill(cell("command"));
    const folder = fill(cell("folder"));
    for (const [caller, d] of [
      ["the Claude Code hook", claudeShell(repo, cell("shell"), command)],
      ["the Copilot guard hook", copilot(repo, cell("shell"), command)],
      ["the command tool of the sdd MCP server", await serverShell(repo, cell("shell"), command)],
    ] as const) {
      assert.equal(d.rule, "GUARD-BASH-001", `${caller}: ${d.message || "allowed"}`);
      assert.ok(reasonOf(d.message).includes(`(${folder})`), `${caller}: ${d.message}`);
    }
  });
});
