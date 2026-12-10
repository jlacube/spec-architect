// What `shell-forms.test.ts` and `shell-reasons.test.ts` share (CHG-013): the Examples of the spec, its names for
// characters that do not show, and the decision of the bash guard in the guard fixture, as the Claude Code hook asks for it.
import { after, before } from "node:test";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type BashDecision, type BashOptions, decideBash } from "../../src/hooks/guard-bash.ts";
import { parseHookInput } from "../../src/hooks/input.ts";
import { repoRoot } from "../helpers.ts";
import { specFile } from "../helpers/spec-file.ts";
import { examplesOf } from "../integration/chg007/outline.ts";

export const WIN = process.platform === "win32";
const SPEC = readFileSync(specFile("013", "10-spec/spec.md"), "utf8");
export const examples = (ts: string) => examplesOf(SPEC, ts);

/** The eight names of the spec for characters that do not show ("How to read the examples"). */
const NAMES: Record<string, number> = { NUL: 0, TAB: 9, LF: 10, CR: 13, ESC: 27, SP: 32, NBSP: 0xa0, FEFF: 0xfeff };
/** An Examples cell as the command that is typed; `{repo}` stays, as in the corpus. */
export function typed(cell: string): string {
  return cell.replace(/\{([A-Z]+)\}/g, (all, name: string) => (name in NAMES ? String.fromCharCode(NAMES[name]!) : all));
}

const SDD = join(repoRoot(), "plugins", "architect", "scripts", "sdd.mjs").split("\\").join("/");

export interface GuardFixture {
  /** `{repo}` and `{sdd}` filled in. */
  fill(s: string): string;
  /** The decision for a command; `agent` null is a call of the user's own session. */
  decide(tool: string, command: string, agent?: unknown, options?: BashOptions): BashDecision;
}

/** The repository of the guard fixture, made before the tests of the calling file and removed after them. */
export function guardFixture(): GuardFixture {
  let base = "";
  let repo = "";
  before(() => {
    base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-forms-"))).split("\\").join("/");
    repo = `${base}/repository-root`;
    mkdirSync(join(repo, ".sdd"), { recursive: true });
    mkdirSync(join(repo, ".git"));
  });
  after(() => rmSync(base, { recursive: true, force: true }));
  const fill = (s: string) => s.split("{sdd}").join(SDD).split("{repo}").join(repo);
  return {
    fill,
    decide(tool, command, agent = "architect:sdd-cartographer", options = {}) {
      const doc: Record<string, unknown> = { session_id: "s", hook_event_name: "PreToolUse", cwd: repo, tool_name: tool, tool_input: { command: fill(command) } };
      if (agent !== null) doc["agent_type"] = agent;
      return decideBash(parseHookInput(JSON.stringify(doc)), { caller: "claude-hook", ...options });
    },
  };
}

/** `allow`, or the rule number of a refusal. */
export const ruleOf = (d: BashDecision): string => (d.allow ? "allow" : d.message.split(":")[0]!);

/** The reason of a refusal: the text between "denied —" and "Allowed:". */
export function reasonOf(d: BashDecision): string {
  if (d.allow) return "";
  const from = d.message.indexOf(" denied — ") + " denied — ".length;
  return d.message.slice(from, d.message.lastIndexOf(". Allowed: "));
}
