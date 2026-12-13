// `sdd guard-path` (C001-IF-07 §2, C001-REQ-1103, C001-REQ-1104): the PreToolUse hook on Write, Edit and
// NotebookEdit. An Architect agent (`agent_type` = `architect:sdd-*`, spike S-04) may write only below
// the `.sdd/` folder of the repository in `cwd` or its own memory folder
// `.claude/agent-memory/architect-<agent>/` (D-007); every other caller is allowed at once.
//
// A target is allowed only when all three readings of it lie below the same allowed folder:
// - lexical: `..`, separators, case (Windows), drive letter and `\\?\` normalised (normalisePath);
// - real: the longest existing prefix resolved through the file system (links, junctions, 8.3 names);
// - physical: `..` applied after following links, as POSIX does.
// The allowed folder must not be (or lie behind) a link, nor the target be an existing hard-linked file.
// Ambiguous Windows names (trailing dot or space, colons, device names, drive-relative paths) are denied. When in doubt the guard denies (fail closed).
import { statSync } from "node:fs";
import { coded, GIT, GITATTRIBUTES, HEAD, sameName } from "../io/agent-folder.ts";
import { ambiguousWindowsPath, normalisePath, pathKey, physicalPath, realPath } from "../io/paths.ts";
import { findWorkspace } from "../workspace/find.ts";
import { isArchitectAgent, type HookInput } from "./input.ts";

export const RULE = "GUARD-PATH-001";
const WRITE_TOOLS = new Set(["Write", "Edit", "MultiEdit", "NotebookEdit"]);

export type PathDecision = { allow: true } | { allow: false; message: string };

/**
 * Options of the path guard core (C002-IF-008 §5). `memoryFolder` (default on): the caller's own memory
 * folder is allowed besides `.sdd/`. Claude Code (`sdd guard-path`) keeps the default; the sdd MCP server
 * and `hook guard --host copilot` pass it off, since the generated agents have no memory (C002-DEC-009).
 */
export interface PathOptions {
  memoryFolder?: boolean;
}

/** True when `target` lies strictly below `dir` (both normalised; Windows keys case-folded). */
function below(dir: string, target: string): boolean {
  const d = pathKey(dir);
  return pathKey(target).startsWith(d.endsWith("/") ? d : d + "/");
}

/** Hard-link count of an existing file; 0 when the path does not exist or is not a file. */
function hardLinkCount(p: string): number {
  try {
    const s = statSync(p);
    return s.isFile() ? s.nlink : 0;
  } catch {
    return 0;
  }
}

/**
 * C018-REQ-106 (C018-IF-002): the reason of rows 16 to 18 when a segment of a reading counts as `.git`, or its last segment as `HEAD`
 * or `.gitattributes`, compared through C018-COMP-001; readings in the order given, segments from the first; else null.
 */
function gitName(readings: readonly string[]): string | null {
  for (const reading of readings) {
    const segments = reading.split("/").filter((s) => s !== "");
    for (const [k, segment] of segments.entries()) {
      // The segment as the path spells it, with what does not show coded (spec, "Refusal texts", placeholders).
      if (sameName(segment, GIT)) return `the name ${coded(segment)} counts as .git, which makes git take the folder that holds it for a repository; write under another name`;
      if (k < segments.length - 1) continue;
      if (sameName(segment, HEAD)) return `the file name ${coded(segment)} counts as HEAD, which makes git take its folder for a repository; write under another name`;
      if (sameName(segment, GITATTRIBUTES)) return `the file name ${coded(segment)} counts as .gitattributes, which git reads for every file below its folder; write under another name`;
    }
  }
  return null;
}

/** The GUARD-PATH-001 deny of C001-IF-07 §4 (also used by `hook guard --host copilot` for `always_deny` tools). */
export function deny(tool: string, target: string, reason: string, allowed: string[], memory = true): PathDecision {
  const scope = memory ? ".sdd/ and their own memory folder" : ".sdd/";
  return {
    allow: false,
    message: `${RULE}: ${tool} on ${target} denied — ${reason}. Allowed: files under ${allowed.map((a) => a + "/").join(" and ")} (Architect agents write only inside ${scope}).`,
  };
}

export function decidePath(input: HookInput | null, options: PathOptions = {}): PathDecision {
  const memory = options.memoryFolder !== false;
  const refuse = (tool: string, target: string, reason: string, allowed: string[]) => deny(tool, target, reason, allowed, memory);
  if (input === null) return refuse("tool call", "(unknown target)", "the hook input is not a JSON object", [".sdd"]);
  if (!isArchitectAgent(input)) return { allow: true };
  const tool = typeof input.tool_name === "string" ? input.tool_name : "tool call";
  if (!WRITE_TOOLS.has(tool)) return { allow: true };
  const cwd = input.cwd;
  if (typeof cwd !== "string" || cwd === "") return refuse(tool, "(unknown target)", "the hook input has no cwd", [".sdd"]);
  // The repository is the first folder with `.sdd/` from `cwd` upward (a Bash `cd` may move `cwd`).
  const repo = normalisePath(findWorkspace(normalisePath(cwd)) ?? cwd);
  // The two allowed folders, relative to the repository: `.sdd` and the caller's own memory folder,
  // where Claude Code saves `memory: project` (`architect:sdd-x` → `.claude/agent-memory/architect-sdd-x`).
  // With the memory folder off (generated targets, C002-IF-008 §5) only `.sdd` is allowed.
  const rels = memory ? [".sdd", `.claude/agent-memory/${input.agent_type!.replace(":", "-")}`] : [".sdd"];
  const allowed = rels.map((r) => normalisePath(r, { cwd: repo }));
  const ti = input.tool_input ?? {};
  const raw = typeof ti["file_path"] === "string" ? ti["file_path"] : ti["notebook_path"];
  if (typeof raw !== "string" || raw.trim() === "") return refuse(tool, "(no path)", "the tool input names no file", allowed);
  if (raw.includes("\0")) return refuse(tool, JSON.stringify(raw), "the path contains a NUL character", allowed);
  const ambiguous = ambiguousWindowsPath(raw);
  if (ambiguous) return refuse(tool, raw, `ambiguous path (${ambiguous})`, allowed);

  const lexical = normalisePath(raw, { cwd });
  const i = allowed.findIndex((a) => below(a, lexical));
  if (i < 0) return refuse(tool, lexical, "the path is outside .sdd/", allowed);
  const name = rels[i]!;
  // The allowed folder must be the folder itself, not a link (or a path through a link) to elsewhere.
  const realRoot = realPath(allowed[i]!);
  if (pathKey(realRoot) !== pathKey(normalisePath(name, { cwd: realPath(repo) }))) {
    return refuse(tool, lexical, `${name}/ is (or lies behind) a link to ${realRoot}`, allowed);
  }
  const real = realPath(lexical);
  if (!below(realRoot, real)) return refuse(tool, lexical, `the path resolves to ${real}, outside ${name}/`, allowed);
  const physical = physicalPath(raw, cwd);
  if (!below(realRoot, physical)) return refuse(tool, lexical, `the path resolves to ${physical}, outside ${name}/`, allowed);
  // A name that git takes for a repository or for attributes, in one of the three readings (C018-REQ-106).
  const named = gitName([lexical, real, physical]);
  if (named !== null) return refuse(tool, lexical, named, allowed);
  // A hard link shares its content with a file that may lie outside the allowed folder.
  const links = hardLinkCount(real);
  if (links > 1) return refuse(tool, lexical, `the file has ${links} hard links and may be shared with a file outside ${name}/`, allowed);
  return { allow: true };
}
