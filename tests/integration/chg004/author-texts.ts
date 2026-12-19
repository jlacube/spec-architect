// The author texts of C004-COMP-013 (C004-T-020; E-153) in the source plugin and in each generated package, and the two pinned rules
// of C004-REQ-503 and C004-REQ-504. A text "holds the rule" when it contains the pinned sentence with its white space collapsed (a
// sentence may wrap over lines). The packages are generated from the source plugin into a temporary folder ("packages" of the test plan).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { generated } from "../chg020/rows.ts";

/** C004-REQ-503: the IDs of one type and block for a step in one call with their count (C004-TS-504). */
export const ID_RULE = "Allocate the IDs of one type and block that a step needs in one `sdd id next <TYPE> --change <NNN> --count <n>` call.";

/** C004-REQ-504: the phase lint once after the last write, and again after the fixes; none between writes (C004-TS-505). */
export const LINT_RULE =
  "Run the phase lint once, after the last write of your dispatch, and again after you have fixed its findings; never between writes.";

/** The texts that state both rules: the conventions skill and the four author agents. */
export const RULE_TEXTS = ["sdd-conventions", "sdd-architect", "sdd-planner", "sdd-spec-writer", "sdd-test-designer"] as const;

/** The author skills that name `sdd id next` for their own IDs (E-153): each mention carries `--count`. */
export const ID_SKILLS = ["diagramming", "ears-requirements", "acceptance-scenarios", "architecture-decisions", "dod-catalogue", "options-analysis", "planning"] as const;

export type Name = (typeof RULE_TEXTS)[number] | (typeof ID_SKILLS)[number];

export const PACKAGES = ["Claude Code plugin", "Copilot package", "OpenCode package"] as const;
export type Package = (typeof PACKAGES)[number];

const SOURCE = join(repoRoot(), "plugins", "architect");
const AGENTS = new Set<string>(["sdd-architect", "sdd-planner", "sdd-spec-writer", "sdd-test-designer"]);

/** Where a text stands, relative to the plugin or to the package folder. */
function path(pkg: Package, name: Name): string {
  const agent = AGENTS.has(name);
  if (pkg === "Claude Code plugin") return agent ? `agents/${name}.md` : `skills/${name}/SKILL.md`;
  if (pkg === "Copilot package") return agent ? `agents/${name}.agent.md` : `skills/${name}/SKILL.md`;
  return agent ? `.opencode/agents/${name}.md` : `.opencode/skills/${name}/SKILL.md`;
}

const ALL: Name[] = [...RULE_TEXTS, ...ID_SKILLS];
const cache = new Map<Package, Record<Name, string>>();

/** Every author text of `pkg`, by name. */
export function authorTexts(pkg: Package): Record<Name, string> {
  const hit = cache.get(pkg);
  if (hit) return hit;
  const read = (dir: string) => Object.fromEntries(ALL.map((n) => [n, readFileSync(join(dir, ...path(pkg, n).split("/")), "utf8")])) as Record<Name, string>;
  const out =
    pkg === "Claude Code plugin"
      ? read(SOURCE)
      : generated(SOURCE, pkg === "Copilot package" ? "copilot" : "opencode", ({ code, stderr, dir }) => {
          if (code !== 0) throw new Error(`the generator exited ${code}: ${stderr.join("\n")}`);
          return read(dir);
        });
  cache.set(pkg, out);
  return out;
}

/** White space collapsed, so that a sentence wrapped over lines still matches. */
export const flat = (s: string): string => s.replace(/\s+/g, " ");

/** Whether `text` holds the pinned `sentence`. */
export const holds = (text: string, sentence: string): boolean => flat(text).includes(flat(sentence));

/** The sentences of `text` (white space collapsed) that match `re`. */
export const sentencesMatching = (text: string, re: RegExp): string[] => flat(text).split(/(?<=[.;])\s/).filter((s) => re.test(s));
