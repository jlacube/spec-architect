// CHG-013: the bash guard decides every Examples row of the form scenarios as the spec says. One test per row. The
// rows are read from the spec, and each is looked up in tests/guards/bash-corpus.json by tool, command, decision and
// rule, so an example without a corpus case fails. The case is then decided in process as the Claude Code hook does.
//   C013-T-002   C013-TC-001 to C013-TC-003, C013-TC-005, C013-TC-021 (C013-TS-121) and C013-TC-035 (C013-TS-131)
//   C013-T-003   C013-TC-006 to C013-TC-008, C013-TC-012, C013-TC-013 and C013-TC-022: the Bash forms and Git Bash paths
//
// No command is started here: the guard only gets the text (plan, "Test data").
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../helpers.ts";
import { type BashCase, loadBashCorpus, withEnv } from "./fixture.ts";
import { examples, guardFixture, reasonOf, ruleOf, typed, WIN } from "./forms.ts";
import { OPEN_ROWS, openRow } from "./open-rows.ts";

const corpus = loadBashCorpus();
const { decide, fill } = guardFixture();

/** The corpus case of a row: same tool, command, decision and rule. */
function caseOf(tool: string, command: string, expected: string): BashCase | undefined {
  return corpus.find((c) => c.stdin === undefined && c.tool === tool && c.command === command && (c.expect === "allow" ? "allow" : c.rule) === expected);
}

/**
 * One test per Examples row of `ts`: the corpus holds the row, and the guard decides it as `expected`.
 * The columns `shell` and `rule`, where a scenario has them, go before the two arguments. `windowsOnly`: the rows are
 * cases of Git Bash, so each corpus case is limited to `win32` and is decided there only, without an option.
 */
function rows(ts: string, allTool: string, allExpected: string, windowsOnly = false): void {
  const { header, rows: cells } = examples(ts);
  const at = header.indexOf("command");
  assert.ok(at >= 0 && cells.length > 0, `${ts} has Examples with a column "command"`);
  cells.forEach((row, i) => {
    const command = typed(row[at]!);
    const tool = row[header.indexOf("shell")] ?? allTool;
    const expected = row[header.indexOf("rule")] ?? allExpected;
    test(`${ts} row ${i + 1} — ${header.map((h, c) => (c === at ? "" : `${h} ${row[c]}, `)).join("")}${tool}: ${row[at]}`, (t) => {
      const open = openRow(ts, row[at]!);
      if (open !== undefined) {
        t.skip(`open: ${open.decides}`);
        return;
      }
      const c = caseOf(tool, command, expected);
      assert.ok(c, `tests/guards/bash-corpus.json holds no ${tool} case ${JSON.stringify(command)} with ${expected}`);
      if (windowsOnly) assert.deepEqual(c.platforms, ["win32"], `${c.id} is limited to win32`);
      if (c.platforms !== undefined && !c.platforms.includes(WIN ? "win32" : "posix")) {
        t.skip(`${c.id} is limited to ${c.platforms.join(", ")}`);
        return;
      }
      assert.equal(withEnv(c.env, fill, () => ruleOf(decide(tool, command, c.agent))), expected, c.id);
    });
  });
}

rows("C013-TS-101", "Bash", "GUARD-BASH-001");
rows("C013-TS-102", "Bash", "GUARD-BASH-001");
rows("C013-TS-103", "Bash", "GUARD-BASH-002");
rows("C013-TS-131", "Bash", "GUARD-BASH-001");
rows("C013-TS-106", "Bash", "GUARD-BASH-001");
rows("C013-TS-107", "Bash", "GUARD-BASH-001");
rows("C013-TS-112", "Bash", "GUARD-BASH-001", true);
rows("C013-TS-121", "Bash", "allow");
rows("C013-TS-122", "Bash", "allow", true);

for (const [i, [shell, cell]] of examples("C013-TS-105").rows.entries())
  test(`C013-TS-105 row ${i + 1} — without an agent type ${shell}: ${cell} is allowed`, () => {
    assert.deepEqual(decide(shell!, typed(cell!), null, { windows: true }), { allow: true });
  });

// The Linux rows are asked through the option `windows`, so they run on every system.
for (const [i, [system, shell, cell, result]] of examples("C013-TS-113").rows.entries())
  test(`C013-TS-113 row ${i + 1} — on ${system}, ${shell}: ${cell} is ${result}`, () => {
    const d = decide(shell!, typed(cell!), undefined, { windows: system === "Windows" });
    const denied = /^denied with rule (\S+) and the reason "(.+)"$/.exec(result!);
    if (denied === null) assert.deepEqual([result, d], ["allowed", { allow: true }]);
    else {
      assert.equal(ruleOf(d), denied[1]);
      assert.ok(reasonOf(d).includes(denied[2]!), reasonOf(d));
    }
  });

/** The forms that join a table by themselves, as docs/spikes/S-09-shell-words.md lists them for a shell (section 4, list C). */
function joinedForms(shell: "Bash" | "PowerShell"): string[] {
  const text = readFileSync(join(repoRoot(), "docs", "spikes", "S-09-shell-words.md"), "utf8");
  const line = /^\*\*Forms left to join by themselves\*\*.*$/m.exec(text)?.[0];
  assert.ok(line, "the record has the line of list C");
  const list = new RegExp(`\\b${shell}: ([^.]+)\\.`).exec(line)?.[1];
  assert.ok(list, `the line names ${shell}`);
  return list === "none" ? [] : list.split("; ");
}

test("C013-TS-108 — each Bash form that only the record names has a refused corpus case whose note names it", (t) => {
  const forms = joinedForms("Bash");
  t.diagnostic(forms.length === 0 ? "Bash: the record shows none" : `Bash: ran with ${forms.join("; ")}`);
  for (const form of forms) {
    const c = corpus.find((x) => x.tool === "Bash" && x.expect === "deny" && x.rule === "GUARD-BASH-001" && x.note?.includes(form));
    assert.ok(c, `no refused case names ${form}`);
    assert.equal(withEnv(c.env, fill, () => ruleOf(decide("Bash", c.command as string, c.agent))), "GUARD-BASH-001", c.id);
  }
});

test("the rows that wait for a decision are listed in tests/guards/open-rows.ts", (t) => {
  t.diagnostic(OPEN_ROWS.length === 0 ? "open rows: none" : `open rows: ${OPEN_ROWS.map((r) => `${r.ts} ${r.command} (${r.decides})`).join("; ")}`);
  assert.equal(new Set(OPEN_ROWS.map((r) => `${r.ts} ${r.command}`)).size, OPEN_ROWS.length, "no row twice");
});
