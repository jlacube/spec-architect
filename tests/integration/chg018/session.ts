// The callers of the bash guard with a session folder of the row (C018-REQ-102, C018-IF-001): the Claude Code hook (decideBash() as the
// hook calls it, with the options of the row's system), the Copilot guard hook in its mode `copilot-hooks` (decideCopilot() with a
// terminal class of the test per shell) and the command tool of the sdd MCP server, started in the session folder of the row.
import { after, before } from "node:test";
import { existsSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { decideCopilot } from "../../../src/hooks/copilot.ts";
import { type BashOptions, decideBash } from "../../../src/hooks/guard-bash.ts";
import { parseHookInput } from "../../../src/hooks/input.ts";
import { errorText, McpSession } from "../mcp/client.ts";
import { type Decision, refusalRow, WIN } from "./rows.ts";

const AGENT = "architect:sdd-cartographer";
const decision = (d: { allow: boolean; message?: string }): Decision => (d.allow ? { allow: true, rule: "allow", message: "" } : { allow: false, rule: d.message!.split(":")[0]!, message: d.message! });

/** The options of a row's system (plan, "Environment"): `linux` is REF-WIN with `windows: false`; `Windows` the default, on Windows only. */
export const systemOptions = (system: string): BashOptions => (system === "Linux" ? { windows: false } : {});

/** The decision of the Claude Code hook (`sdd guard-bash`) on a command of `shell` from the session folder `cwd`. */
export function claudeShell(cwd: string, shell: string, command: string, options: BashOptions = {}): Decision {
  const doc = { session_id: "s", hook_event_name: "PreToolUse", cwd, agent_type: AGENT, tool_name: shell, tool_input: { command } };
  return decision(decideBash(parseHookInput(JSON.stringify(doc)), { caller: "claude-hook", ...options }));
}

/** The Copilot guard hook in its mode `copilot-hooks`, with a tool classes file of the test: one terminal class per shell. */
export function copilotShell(): (cwd: string, shell: string, command: string) => Decision {
  let dir = "";
  before(() => {
    dir = mkdtempSync(join(tmpdir(), "sdd-c018-classes-"));
    const terminal = [
      { tool: "Bash", command: "/command", dialect: "bash" },
      { tool: "PowerShell", command: "/command", dialect: "powershell" },
    ];
    writeFileSync(join(dir, "tool-classes.json"), JSON.stringify({ read_only: [], terminal, write: [] }));
  });
  after(() => rmSync(dir, { recursive: true, force: true }));
  return (cwd, shell, command) => {
    const input = JSON.stringify({ hook_event_name: "PreToolUse", cwd, agent_type: "sdd-cartographer", tool_name: shell, tool_input: { command } });
    return decision(decideCopilot(input, { mode: "copilot-hooks", agents: "sdd-cartographer", classesFile: join(dir, "tool-classes.json") }));
  };
}

/** The command tool of the sdd MCP server, started in the session folder `cwd` and stopped before the call returns. */
export async function serverShell(cwd: string, shell: string, command: string): Promise<Decision> {
  const session = await McpSession.start(["--profile", "shell"], { cwd, env: { CLAUDE_PLUGIN_DATA: undefined } });
  try {
    await session.initialize();
    const r = await session.request("tools/call", { name: "run_command", arguments: { command, dialect: shell === "PowerShell" ? "powershell" : "bash" } });
    const res = r.result as { isError?: boolean } | undefined;
    if (res?.isError !== true) return { allow: true, rule: "allow", message: "" };
    const e = errorText(res);
    return e.code.startsWith("GUARD-") ? { allow: false, rule: e.code, message: e.message } : { allow: true, rule: "allow", message: "" };
  } finally {
    session.kill();
    await session.exited;
  }
}

/**
 * The spellings of the spec that `guardFixture().fill` leaves (Acceptance, "Fixtures", "Spellings"): `{repo//}`, `{repo}` with `//` after
 * its drive letter; `{\\?\repo}`, `{repo}` with `\` for each `/` and the prefix `\\?\`. Applied before `fill`.
 */
export function windowsSpellings(s: string, repo: string): string {
  return s.split("{repo//}").join(repo.replace(/^([A-Za-z]:)\//, "$1//")).split("{\\\\?\\repo}").join("\\\\?\\" + repo.split("/").join("\\"));
}

/** The reason of row 5 of the refusal texts for the session folder `session` (normalised, with `/`). */
export const row5 = (session: string): string => refusalRow(5).reason.replace("<session>", session);

/** Makes the folder link `path` to `target` (a junction on Windows) unless it exists; returns what removes it again. */
export function link(target: string, path: string): () => void {
  if (existsSync(path)) return () => {};
  symlinkSync(target, path, WIN ? "junction" : "dir");
  return () => rmSync(path, { force: true, recursive: false });
}
