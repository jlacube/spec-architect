// C018-TC-024 (C018-TS-124, C018-AC-105.4, C018-REQ-105): the Serena entry of the MCP configuration of each host is unchanged: it runs
// the sdd CLI with serena-launch and the arguments it had at commit be27acb, copied here once (the test runs no git).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";

const AT_BE27ACB: Record<string, { path: string[]; command: string; args: string[] }> = {
  "plugins/architect/.mcp.json": {
    path: ["mcpServers", "serena"],
    command: "node",
    args: ["${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs", "serena-launch", "${CLAUDE_PLUGIN_DATA}", "--", "start-mcp-server", "--context", "claude-code", "--mode", "planning", "--mode", "${CLAUDE_PLUGIN_ROOT}/serena/architect-read-only.yml", "--project", ".", "--enable-web-dashboard", "False", "--open-web-dashboard", "False"],
  },
  "plugins/architect/targets/copilot.json": {
    path: ["mcp_servers", "serena"],
    command: "sdd",
    args: ["serena-launch", "--user-data", "--read-only", "--", "start-mcp-server", "--context", "vscode", "--mode", "planning", "--project", ".", "--enable-web-dashboard", "False", "--open-web-dashboard", "False"],
  },
  "plugins/architect/targets/opencode.json": {
    path: ["mcp_servers", "serena"],
    command: "sdd",
    args: ["serena-launch", "--user-data", "--read-only", "--", "start-mcp-server", "--context", "ide", "--mode", "planning", "--project", ".", "--enable-web-dashboard", "False", "--open-web-dashboard", "False"],
  },
};

for (const [file, want] of Object.entries(AT_BE27ACB)) {
  test(`C018-TS-124 — the entry serena of ${file} runs serena-launch with its arguments of be27acb`, () => {
    let entry: unknown = JSON.parse(readFileSync(join(repoRoot(), ...file.split("/")), "utf8"));
    for (const key of want.path) entry = (entry as Record<string, unknown>)[key];
    const e = entry as { command: string; args: string[] };
    assert.equal(e.command, want.command);
    assert.deepEqual(e.args, want.args);
  });
}
