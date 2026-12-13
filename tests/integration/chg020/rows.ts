// What the scenario tests of CHG-020 share (plan, "How the rows are tested"): the Examples of a scenario read from the spec of CHG-020
// (specFile() also finds it once archived), row A0 of C020-IF-001, the tool lists of an agent's `tools` field, and the granted tools of a
// generated package (C020-TS-105, C020-TS-106).
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { main } from "../../../scripts/generate/main.ts";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { specFile } from "../../helpers/spec-file.ts";
import { examplesOf } from "../chg007/outline.ts";

export const SPEC = readFileSync(specFile("020", "10-spec/spec.md"), "utf8");

/** The Examples of a scenario of CHG-020: header and rows, the cells trimmed. */
export const examples = (ts: string) => examplesOf(SPEC, ts);

/** The four tools of C020-REQ-101 that no target grants (C020-IF-002). */
export const FOUR = ["CronCreate", "CronList", "CronDelete", "mcp__ccd_session_mgmt__get_usage"] as const;

/** Splits a tool list at top-level commas, keeping `Agent(a, b)` together; backquotes dropped. */
export function toolList(s: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of s.replace(/`/g, "")) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.map((x) => x.replace(/\s*,\s*/g, ", "));
}

/** Row A0 of C020-IF-001: the exact set and the names it may add, in the order of the row. */
export function rowA0(): { exact: string[]; mayAdd: string[] } {
  const at = SPEC.indexOf("### C020-IF-001");
  const line = SPEC.slice(at).split("\n").find((l) => l.startsWith("| A0 |"));
  if (line === undefined) throw new Error("no row A0 in C020-IF-001");
  const cells = line.split("|").map((c) => c.trim());
  return { exact: toolList(cells[5]!), mayAdd: toolList(cells[6]!) };
}

/** The `tools` field of an agent file, as a list. */
export const agentTools = (file: string): string[] => toolList(String(splitFrontmatter(readFileSync(file, "utf8")).data?.["tools"] ?? ""));

/** The case that the record of C020-T-001 states (`Case: a` or `Case: b`); throws when it holds neither or both. */
export function recordCase(repo: string): "a" | "b" {
  const lines = readFileSync(join(repo, "docs", "spikes", "S-11-scheduling-live.md"), "utf8").split(/\r?\n/).filter((l) => /^Case: (a|b)$/.test(l));
  if (lines.length !== 1) throw new Error(`the record holds ${lines.length} lines "Case: a" or "Case: b"`);
  return lines[0]!.slice(-1) as "a" | "b";
}

/**
 * Runs the generator for `target` from the plugin source `source` into a new temporary folder; `fn` gets the exit code, the lines of
 * standard error and the package folder; the folder is removed afterwards.
 */
export function generated<T>(source: string, target: "copilot" | "opencode", fn: (r: { code: number; stderr: string[]; dir: string }) => T): T {
  const out = mkdtempSync(join(tmpdir(), "sdd-c020-gen-"));
  try {
    const stderr: string[] = [];
    const code = main(["--target", target, "--source", source, "--out", out, "--quiet"], { stdout: () => {}, stderr: (l) => void stderr.push(l) });
    return fn({ code, stderr, dir: join(out, target) });
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

/**
 * The granted tools of every agent file and prompt file of a generated package, by its path relative to the package: for Copilot the
 * `tools` field of `agents/*.agent.md` and `prompts/*.prompt.md`; for OpenCode the tools set to true of each agent of `opencode.json`.
 */
export function grants(dir: string, target: "copilot" | "opencode"): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  if (target === "copilot") {
    for (const sub of ["agents", "prompts"]) {
      for (const name of readdirSync(join(dir, sub)).filter((n) => n.endsWith(".md")).sort()) {
        const tools = splitFrontmatter(readFileSync(join(dir, sub, name), "utf8")).data?.["tools"];
        out[`${sub}/${name}`] = (Array.isArray(tools) ? tools.map(String) : []).sort();
      }
    }
  } else {
    const config = JSON.parse(readFileSync(join(dir, "opencode.json"), "utf8")) as { agent?: Record<string, { tools?: Record<string, boolean> }> };
    for (const [name, agent] of Object.entries(config.agent ?? {}).sort(([a], [b]) => (a < b ? -1 : 1)))
      out[`opencode.json#agent.${name}`] = Object.entries(agent.tools ?? {}).filter(([, v]) => v === true).map(([k]) => k).sort();
  }
  return out;
}
