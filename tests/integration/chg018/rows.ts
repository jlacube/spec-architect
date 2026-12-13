// What the scenario tests of CHG-018 share (plan, "How the rows are tested"): the Examples of a scenario and the rows of the table
// "Refusal texts", read from the spec of CHG-018 (specFile() also finds it once archived); the names of characters that do not
// show; and the writers of the path guard (C018-IF-002): the Claude Code hook (decidePath()), the Copilot guard hook
// (decideCopilot() with a write class) and the write tool of the sdd MCP server (the built server, in the session folder).
import { after, before } from "node:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { decideCopilot } from "../../../src/hooks/copilot.ts";
import { decidePath } from "../../../src/hooks/guard-path.ts";
import { parseHookInput } from "../../../src/hooks/input.ts";
import { specFile } from "../../helpers/spec-file.ts";
import { examplesOf } from "../chg007/outline.ts";
import { errorText, McpSession } from "../mcp/client.ts";

export const SPEC = readFileSync(specFile("018", "10-spec/spec.md"), "utf8");
export const WIN = process.platform === "win32";

/** The Examples of a scenario of CHG-018: header and rows, the cells trimmed. */
export const examples = (ts: string) => examplesOf(SPEC, ts);

/** The names of the spec for characters that do not show (Acceptance, "Fixtures", "Spellings"). */
const NAMES: Record<string, string> = { ZWSP: "​", SHY: "­", SP: " ", TAB: "\t", LF: "\n", NBSP: " " };
/** A cell with the names of characters that do not show replaced by the characters. */
export const spelled = (cell: string): string => cell.replace(/\{(ZWSP|SHY|SP|TAB|LF|NBSP)\}/g, (_m, n: string) => NAMES[n]!);

/** Row `n` of the table "Refusal texts": the reason as its column gives it, without the backquotes around it. */
export function refusalRow(n: number): { code: string; reason: string } {
  const at = SPEC.indexOf("### Refusal texts");
  const line = SPEC.slice(at).split("\n").find((l) => l.startsWith(`| ${n} |`));
  if (line === undefined) throw new Error(`no row ${n} in "Refusal texts"`);
  const cells = line.split(/(?<!\\)\|/).map((c) => c.trim());
  const code = /`([A-Z]+-[A-Z]+-\d+)`/.exec(cells[2]!)?.[1] ?? "";
  return { code, reason: cells[4]!.replace(/^`|`$/g, "") };
}

/**
 * A pattern for the reason of row `n` with the placeholders given in `values` filled in; a placeholder of the row not in `values`
 * matches any text.
 */
export function rowPattern(n: number, values: Record<string, string>): RegExp {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const { reason } = refusalRow(n);
  const parts = reason.split(/(<[a-z]+>)/);
  return new RegExp("^" + parts.map((p) => (/^<[a-z]+>$/.test(p) ? (p in values ? escape(values[p]!) : ".+") : escape(p))).join("") + "$", "s");
}

/** The text of C018-IF-001, "Summary after "Allowed:"", as the spec gives it. */
export function allowedSummary(): string {
  const at = SPEC.indexOf('#### Summary after "Allowed:"');
  const m = /```text\n([^\n]+)\n```/.exec(SPEC.slice(at).replace(/\r\n/g, "\n"));
  if (at < 0 || m === null) throw new Error('no "Summary after Allowed:" in the spec');
  return m[1]!;
}

/** The reason of a refusal: the text between "denied —" and ". Allowed:". */
export function reasonOf(message: string): string {
  const from = message.indexOf(" denied — ") + " denied — ".length;
  return message.slice(from, message.lastIndexOf(". Allowed: "));
}

export interface Decision {
  allow: boolean;
  /** The rule of a refusal (the text before the first ":"), or "allow". */
  rule: string;
  message: string;
}

const AGENT = "architect:sdd-cartographer";

/** The decision of the Claude Code hook (`sdd guard-path`) on a write of `path` from the session folder `cwd`. */
export function claudeWrite(cwd: string, path: string): Decision {
  const d = decidePath(parseHookInput(JSON.stringify({ session_id: "s", hook_event_name: "PreToolUse", cwd, agent_type: AGENT, tool_name: "Write", tool_input: { file_path: path, content: "x" } })));
  return d.allow ? { allow: true, rule: "allow", message: "" } : { allow: false, rule: d.message.split(":")[0]!, message: d.message };
}

/** The Copilot guard hook in its mode `copilot-hooks`, with a tool classes file of the test that holds one write class. */
export function copilotWriter(): (cwd: string, path: string) => Decision {
  let dir = "";
  before(() => {
    dir = mkdtempSync(join(tmpdir(), "sdd-c018-classes-"));
    writeFileSync(join(dir, "tool-classes.json"), JSON.stringify({ read_only: [], terminal: [], write: [{ tool: "Write", paths: ["/file_path"] }] }));
  });
  after(() => rmSync(dir, { recursive: true, force: true }));
  return (cwd, path) => {
    const input = JSON.stringify({ hook_event_name: "PreToolUse", cwd, agent_type: "sdd-cartographer", tool_name: "Write", tool_input: { file_path: path, content: "x" } });
    const d = decideCopilot(input, { mode: "copilot-hooks", agents: "sdd-cartographer", classesFile: join(dir, "tool-classes.json") });
    return d.allow ? { allow: true, rule: "allow", message: "" } : { allow: false, rule: d.message.split(":")[0]!, message: d.message };
  };
}

/**
 * The write tool of the sdd MCP server, started in the session folder that `cwd()` gives. One server per call, stopped before the
 * call returns: a server still running in the fixture would keep its folder from being removed after the tests (EBUSY on Windows).
 */
export function serverWriter(cwd: () => string): (path: string) => Promise<Decision> {
  return async (path) => {
    const session = await McpSession.start(["--profile", "files"], { cwd: cwd() });
    try {
      await session.initialize();
      const r = await session.request("tools/call", { name: "write_file", arguments: { path, content: "x" } });
      const res = r.result as { isError?: boolean } | undefined;
      if (res?.isError !== true) return { allow: true, rule: "allow", message: "" };
      const e = errorText(res);
      return { allow: false, rule: e.code, message: e.message };
    } finally {
      session.kill();
      await session.exited;
    }
  };
}
