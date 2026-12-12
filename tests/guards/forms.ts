// What `shell-forms.test.ts` and `shell-reasons.test.ts` share (CHG-013): the Examples of the spec, its names for
// characters that do not show, and the decision of the bash guard in the guard fixture, as the Claude Code hook asks for it.
import { after, before } from "node:test";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type BashDecision, type BashOptions, decideBash } from "../../src/hooks/guard-bash.ts";
import { parseHookInput } from "../../src/hooks/input.ts";
import { repoRoot } from "../helpers.ts";
import { specFile } from "../helpers/spec-file.ts";
import { examplesOf } from "../integration/chg007/outline.ts";

export const WIN = process.platform === "win32";
const SPEC = readFileSync(specFile("013", "10-spec/spec.md"), "utf8");
const SPEC_018 = readFileSync(specFile("018", "10-spec/spec.md"), "utf8");
/** The Examples of a scenario of CHG-013 or, for a C018 ID, of CHG-018 (C018-TC-070). */
export const examples = (ts: string) => examplesOf(ts.startsWith("C018-") ? SPEC_018 : SPEC, ts);

/** The eight names of the spec for characters that do not show ("How to read the examples"). */
const NAMES: Record<string, number> = { NUL: 0, TAB: 9, LF: 10, CR: 13, ESC: 27, SP: 32, NBSP: 0xa0, FEFF: 0xfeff };
/** An Examples cell as the command that is typed; `{repo}` stays, as in the corpus. */
export function typed(cell: string): string {
  return cell.replace(/\{([A-Z]+)\}/g, (all, name: string) => (name in NAMES ? String.fromCharCode(NAMES[name]!) : all));
}

const SDD = join(repoRoot(), "plugins", "architect", "scripts", "sdd.mjs").split("\\").join("/");

export interface GuardFixture {
  /** `{repo}`, `{sdd}`, `{top}`, `{outside}`, `{other}`, `{lone}` and `{cased}` filled in. */
  fill(s: string): string;
  /** The decision for a command; `agent` null is a call of the user's own session. */
  decide(tool: string, command: string, agent?: unknown, options?: BashOptions): BashDecision;
}

/**
 * The guard fixture of the spec of CHG-018 (Acceptance, "Fixtures"; C018-T-004), made before the tests of the calling file and
 * removed after them. {top} is the real path of a new temporary folder; {repo} = {top}/repository-root holds .git/; .sdd/ with the
 * change folders 001-x and 018-x, the folder 018-x/nested/.git/ and the link 018-x/lnk to it, and copy/ with a .sdd/ of its own
 * and the change folder 002-y; src/ with src/a.ts; lib/; app/[id]/; docs/.sdd-notes/; agent-memory/; .claude/plugins/ and
 * .claude/agent-memory/architect-sdd-cartographer/; the links link-out to {outside}, link-sdd to .sdd, link-lib to lib and
 * link-id to app/[id]. Beside {repo}: the link {repo}-link to {repo}; {outside} with fx-data/ and the link to-repo to {repo}/src;
 * {other} = {top}/other-repo with a .sdd/ of its own; {lone} with .claude/agent-memory/x/ and no .sdd/ on the way up; and the
 * empty {cased}. Links are junctions on Windows and folder links elsewhere.
 */
export function guardFixture(): GuardFixture {
  let top = "";
  let repo = "";
  before(() => {
    top = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-forms-"))).split("\\").join("/");
    repo = `${top}/repository-root`;
    const link = (target: string, path: string) => symlinkSync(target, path, WIN ? "junction" : "dir");
    for (const d of [".git", ".sdd/001-x", ".sdd/018-x/nested/.git", ".sdd/copy/.sdd/002-y", "src", "lib", "app/[id]", "docs/.sdd-notes", "agent-memory", ".claude/plugins", ".claude/agent-memory/architect-sdd-cartographer"])
      mkdirSync(`${repo}/${d}`, { recursive: true });
    writeFileSync(`${repo}/src/a.ts`, "x\n");
    for (const d of ["outside/fx-data", "other-repo/.sdd", "lone/.claude/agent-memory/x", "cased"]) mkdirSync(`${top}/${d}`, { recursive: true });
    link(`${repo}/.sdd/018-x/nested/.git`, `${repo}/.sdd/018-x/lnk`);
    link(`${top}/outside`, `${repo}/link-out`);
    link(`${repo}/.sdd`, `${repo}/link-sdd`);
    link(`${repo}/lib`, `${repo}/link-lib`);
    link(`${repo}/app/[id]`, `${repo}/link-id`);
    link(repo, `${repo}-link`);
    link(`${repo}/src`, `${top}/outside/to-repo`);
  });
  after(() => rmSync(top, { recursive: true, force: true }));
  const fill = (s: string) =>
    s
      .split("{sdd}").join(SDD)
      .split("{repo}").join(repo)
      .split("{top}").join(top)
      .split("{outside}").join(`${top}/outside`)
      .split("{other}").join(`${top}/other-repo`)
      .split("{lone}").join(`${top}/lone`)
      .split("{cased}").join(`${top}/cased`);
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
