// C018-TC-021 (C018-TS-121, C018-AC-105.1, C018-REQ-105): every start of Serena through the sdd CLI is refused with row 12, for the
// Claude Code hook, the Copilot guard hook and the command tool of the sdd MCP server, with CLAUDE_PLUGIN_DATA naming {outside}/fx-data
// (through withEnv() in process; in the environment of the server's process); the text after "Allowed:" is the summary of the spec.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { withEnv } from "../../guards/fixture.ts";
import { McpSession, errorText } from "../mcp/client.ts";
import { allowedSummary, examples, reasonOf, refusalRow } from "./rows.ts";
import { claudeShell, copilotShell } from "./session.ts";

const { fill } = guardFixture();
const copilot = copilotShell();
const { header, rows } = examples("C018-TS-121");

/** The command tool of the sdd MCP server with CLAUDE_PLUGIN_DATA in its environment; the text of a GUARD-* refusal, or "allow". */
async function server(cwd: string, shell: string, command: string, data: string): Promise<{ rule: string; message: string }> {
  const s = await McpSession.start(["--profile", "shell"], { cwd, env: { CLAUDE_PLUGIN_DATA: data } });
  try {
    await s.initialize();
    const r = await s.request("tools/call", { name: "run_command", arguments: { command, dialect: shell === "PowerShell" ? "powershell" : "bash" } });
    const res = r.result as { isError?: boolean };
    if (res.isError !== true) return { rule: "allow", message: "" };
    const e = errorText(res);
    return { rule: e.code, message: e.message };
  } finally {
    s.kill();
    await s.exited;
  }
}

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-121 row ${i + 1} — ${cell("shell")}: ${cell("command")}`, async () => {
    const repo = fill("{repo}");
    const data = fill("{outside}/fx-data");
    const command = fill(cell("command"));
    const env = { CLAUDE_PLUGIN_DATA: data };
    for (const [caller, d] of [
      ["the Claude Code hook", withEnv(env, (s) => s, () => claudeShell(repo, cell("shell"), command))],
      ["the Copilot guard hook", withEnv(env, (s) => s, () => copilot(repo, cell("shell"), command))],
      ["the command tool of the sdd MCP server", await server(repo, cell("shell"), command, data)],
    ] as const) {
      assert.equal(d.rule, "GUARD-BASH-001", `${caller}: ${d.message || "allowed"}`);
      assert.equal(reasonOf(d.message), refusalRow(12).reason, caller);
      assert.equal(d.message.slice(d.message.lastIndexOf(". Allowed: ") + ". Allowed: ".length).replace(/\.$/, ""), allowedSummary(), caller);
    }
  });
});
