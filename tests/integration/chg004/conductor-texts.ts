// The conductor texts of C004-T-023 (C004-COMP-010, C004-COMP-011) in the source plugin and in each generated package, and the pinned
// round rules of C004-CAP-02 and C004-CAP-05. A text "holds the rule" when it contains the pinned sentence with its white space
// collapsed, case ignored at the first letter (an Examples row of the spec starts lower case). The packages are generated from the
// source plugin into a temporary folder ("packages" of the test plan).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { specFile } from "../../helpers/spec-file.ts";
import { generated } from "../chg020/rows.ts";
import { examplesOf } from "../chg007/outline.ts";
import { flat, PACKAGES, type Package } from "./author-texts.ts";

export { PACKAGES, type Package };

/** The Examples of a scenario of CAP-02 or CAP-05 of CHG-004. */
export function examples(cap: "CAP-01-cost-and-token-efficiency" | "CAP-02-quality" | "CAP-03-gates" | "CAP-05-conductor", ts: string): { header: string[]; rows: string[][] } {
  return examplesOf(readFileSync(specFile("004", `10-spec/20-capabilities/${cap}/acceptance.md`), "utf8"), ts);
}

/** C004-REQ-207 (C004-TS-211). */
export const FIX_TURN = "The fixes of every finding of one critique sent for fixing are dispatched in one turn.";
/** C004-REQ-208 (C004-TS-212). */
export const BATCH = "Questions returned by the specialists of one fix round are asked together, after every hand-back of that round and before the next dispatch.";
/** C004-REQ-208 and C002-REQ-211 (C004-TS-212). */
export const ROUND_SIZE = "The round size of the question tool still applies.";
/** C004-REQ-205 (C004-TS-207). */
export const OPEN_FINDINGS = "The gate presentation lists each critic finding of the phase still open, with its ID and severity";
/** C004-REQ-501 (C004-TS-501): the pack in the brief of a fix round, an alignment and a re-review, for `phase`. */
export const PACK_RULE = (phase: string) =>
  `Before you dispatch a fix round, an alignment or a re-review, run \`sdd pack <NNN> --phase ${phase} --since review\` in a first pass, or \`--since approval\` in a revision, and name the path of that pack in the brief.`;
/** C004-REQ-502 (C004-TS-502): the review baseline before a dispatch of the critic, for `phase`. */
export const BASELINE_RULE = (phase: string) => `Before each dispatch of \`sdd-critic\`, run \`sdd review-baseline <NNN> ${phase}\`.`;

/** C004-REQ-211 (C004-TS-220): the audit by the check command, in its own shell call. */
export const CHECK_RULE = "Run `sdd check <NNN>` in its own shell call";

/** C004-REQ-209 (C004-TS-214): the one author of each phase. */
export const ONE_AUTHOR_OF = { "00-ideation": "the conductor itself", "10-spec": "`sdd-spec-writer`", "20-plan": "`sdd-planner`" } as const;
/** C004-REQ-209 (C004-TS-214): later fix rounds and alignments go to the one author of `phase`. */
export const ONE_AUTHOR = (phase: keyof typeof ONE_AUTHOR_OF) =>
  `Every fix round after the first and every alignment goes to one author with leave to edit every file of the phase: ${ONE_AUTHOR_OF[phase]}.`;
/** C004-REQ-209 (C004-TS-214). */
export const FIRST_ROUND = "The first fix round keeps the file owners in parallel.";
/** C004-ADR-001, Consequences: the brief of the one author (spec and plan). */
export const ONE_AUTHOR_BRIEF =
  "The brief of that author names the input pack, carries the fix of each finding and, with each fix in another role's file, states the rule of that file kind.";

/** The phase skills and their phase. */
export const PHASE_SKILLS = { "phase-ideation": "00-ideation", "phase-spec": "10-spec", "phase-plan": "20-plan" } as const;
export type PhaseSkill = keyof typeof PHASE_SKILLS;

/** The phase commands (C004-TS-221). */
export const PHASE_COMMANDS = ["cmd:ideate", "cmd:specify", "cmd:plan"] as const;
type Name = PhaseSkill | "gate-protocol" | "interview-protocol" | "sdd-conductor" | "sdd-auditor" | (typeof PHASE_COMMANDS)[number] | "cmd:revise";
const NAMES: Name[] = ["phase-ideation", "phase-spec", "phase-plan", "gate-protocol", "interview-protocol", "sdd-conductor", "sdd-auditor", ...PHASE_COMMANDS, "cmd:revise"];
const SOURCE = join(repoRoot(), "plugins", "architect");

function path(pkg: Package, name: Name): string {
  if (name.startsWith("cmd:")) {
    const c = name.slice(4);
    return pkg === "Claude Code plugin" ? `commands/${c}.md` : pkg === "Copilot package" ? `prompts/${c}.prompt.md` : `.opencode/commands/architect-${c}.md`;
  }
  const agent = name === "sdd-conductor" || name === "sdd-auditor";
  if (pkg === "Claude Code plugin") return agent ? `agents/${name}.md` : `skills/${name}/SKILL.md`;
  if (pkg === "Copilot package") return agent ? `agents/${name}.agent.md` : `skills/${name}/SKILL.md`;
  return agent ? `.opencode/agents/${name}.md` : `.opencode/skills/${name}/SKILL.md`;
}

const cache = new Map<Package, Record<Name, string>>();

/** The conductor texts of `pkg`, by name. */
export function conductorTexts(pkg: Package): Record<Name, string> {
  const hit = cache.get(pkg);
  if (hit) return hit;
  const read = (dir: string) => Object.fromEntries(NAMES.map((n) => [n, readFileSync(join(dir, ...path(pkg, n).split("/")), "utf8")])) as Record<Name, string>;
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

/** The `## Step <n> — …` sections of a phase skill, by number. */
export function steps(text: string): Map<number, string> {
  const out = new Map<number, string>();
  for (const h of text.matchAll(/^## Step (\d+) — .*$/gm)) {
    const rest = text.slice(h.index + h[0].length);
    const next = /^## /m.exec(rest);
    out.set(Number(h[1]), text.slice(h.index, h.index + h[0].length + (next ? next.index : rest.length)));
  }
  return out;
}

/** The review step of a phase skill: the step that dispatches `sdd-critic` (step 7 in each). */
export function reviewStep(text: string): string {
  const found = [...steps(text).values()].filter((s) => s.includes("`sdd-critic`"));
  if (found.length !== 1) throw new Error(`${found.length} steps dispatch sdd-critic`);
  return found[0]!;
}

/** The text above the first wiring heading (`## … wiring`), where the host-neutral rules stand. */
export function aboveWiring(text: string): string {
  const m = /^## [^\n]*wiring$/m.exec(text);
  return m ? text.slice(0, m.index) : text;
}

/** Whether `text` holds `sentence`, white space collapsed, the first letter of the sentence in either case. */
export function holdsRule(text: string, sentence: string): boolean {
  const t = flat(text);
  const s = flat(sentence);
  return t.includes(s) || t.includes(s[0]!.toUpperCase() + s.slice(1)) || t.includes(s[0]!.toLowerCase() + s.slice(1));
}
