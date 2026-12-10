// CHG-013: the bash guard decides every Examples row of the form scenarios as the spec says (C013-TC-001 to
// C013-TC-003, C013-TC-005, C013-TC-021 and C013-TC-035, C013-T-002). One test per row. The rows are read from the spec, and
// each is looked up in tests/guards/bash-corpus.json by tool, command, decision and rule, so an example without a
// corpus case fails. The case is then decided in process as the Claude Code hook does.
//
// No command is started here: the guard only gets the text (plan, "Test data").
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { decideBash, type BashDecision } from "../../src/hooks/guard-bash.ts";
import { parseHookInput } from "../../src/hooks/input.ts";
import { repoRoot } from "../helpers.ts";
import { specFile } from "../helpers/spec-file.ts";
import { examplesOf } from "../integration/chg007/outline.ts";
import { type BashCase, loadBashCorpus, withEnv } from "./fixture.ts";
import { OPEN_ROWS, openRow } from "./open-rows.ts";

const spec = readFileSync(specFile("013", "10-spec/spec.md"), "utf8");
const corpus = loadBashCorpus();

/** The eight names of the spec for characters that do not show ("How to read the examples"). */
const NAMES: Record<string, string> = { NUL: "\u0000", TAB: "\t", LF: "\n", CR: "\r", ESC: "\u001b", SP: " ", NBSP: "\u00a0", FEFF: "\ufeff" };
/** An Examples cell as the command that is typed; `{repo}` stays, as in the corpus. */
export function typed(cell: string): string {
  return cell.replace(/\{([A-Z]+)\}/g, (all, name: string) => NAMES[name] ?? all);
}

let repo = "";
let base = "";
before(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), "sdd-forms-"))).split("\\").join("/");
  repo = `${base}/repository-root`;
  mkdirSync(join(repo, ".sdd"), { recursive: true });
  mkdirSync(join(repo, ".git"));
});
after(() => rmSync(base, { recursive: true, force: true }));

const SDD = join(repoRoot(), "plugins", "architect", "scripts", "sdd.mjs").split("\\").join("/");
const fill = (s: string) => s.split("{sdd}").join(SDD).split("{repo}").join(repo);

/** The decision of the guard as the Claude Code hook asks for it. `agent` null: a call of the user's own session. */
function decide(tool: string, command: string, agent: unknown = "architect:sdd-cartographer"): BashDecision {
  const doc: Record<string, unknown> = { session_id: "s", hook_event_name: "PreToolUse", cwd: repo, tool_name: tool, tool_input: { command: fill(command) } };
  if (agent !== null) doc["agent_type"] = agent;
  return decideBash(parseHookInput(JSON.stringify(doc)), { caller: "claude-hook" });
}

const ruleOf = (d: BashDecision) => (d.allow ? "allow" : d.message.split(":")[0]);

/** The corpus case of a row: same tool, command, decision and rule. */
function caseOf(tool: string, command: string, expected: string): BashCase | undefined {
  return corpus.find((c) => c.stdin === undefined && c.tool === tool && c.command === command && (c.expect === "allow" ? "allow" : c.rule) === expected);
}

/**
 * One test per Examples row of `ts`: the corpus holds the row, and the guard decides it as `expected`.
 * The columns `shell` and `rule`, where a scenario has them, go before the two arguments.
 */
function rows(ts: string, allTool: string, allExpected: string): void {
  const { header, rows: examples } = examplesOf(spec, ts);
  const at = header.indexOf("command");
  assert.ok(at >= 0 && examples.length > 0, `${ts} has Examples with a column "command"`);
  examples.forEach((cells, i) => {
    const command = typed(cells[at]!);
    const tool = cells[header.indexOf("shell")] ?? allTool;
    const expected = cells[header.indexOf("rule")] ?? allExpected;
    test(`${ts} row ${i + 1} — ${cells.filter((_, c) => c !== at).map((c, n) => `${header.filter((_, h) => h !== at)[n]} ${c}, `).join("")}${tool}: ${cells[at]}`, (t) => {
      const open = openRow(ts, cells[at]!);
      if (open !== undefined) {
        t.skip(`open: ${open.decides}`);
        return;
      }
      const c = caseOf(tool, command, expected);
      assert.ok(c, `tests/guards/bash-corpus.json holds no ${tool} case ${JSON.stringify(command)} with ${expected}`);
      assert.equal(withEnv(c.env, fill, () => ruleOf(decide(tool, command, c.agent))), expected, c.id);
    });
  });
}

rows("C013-TS-101", "Bash", "GUARD-BASH-001");
rows("C013-TS-102", "Bash", "GUARD-BASH-001");
rows("C013-TS-103", "Bash", "GUARD-BASH-002");
rows("C013-TS-131", "Bash", "GUARD-BASH-001");
rows("C013-TS-121", "Bash", "allow");

for (const [i, [shell, cell]] of examplesOf(spec, "C013-TS-105").rows.entries())
  test(`C013-TS-105 row ${i + 1} — without an agent type ${shell}: ${cell} is allowed`, () => {
    assert.deepEqual(decide(shell!, typed(cell!), null), { allow: true });
  });

test("the rows that wait for a decision are listed in tests/guards/open-rows.ts", (t) => {
  t.diagnostic(OPEN_ROWS.length === 0 ? "open rows: none" : `open rows: ${OPEN_ROWS.map((r) => `${r.ts} ${r.command} (${r.decides})`).join("; ")}`);
  assert.equal(new Set(OPEN_ROWS.map((r) => `${r.ts} ${r.command}`)).size, OPEN_ROWS.length, "no row twice");
});
