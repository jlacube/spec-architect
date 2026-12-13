// CHG-013: the bash guard decides every Examples row of the form scenarios as the spec says. One test per row. The
// rows are read from the spec, and each is looked up in tests/guards/bash-corpus.json by tool, command, decision and
// rule, so an example without a corpus case fails. The case is then decided in process as the Claude Code hook does.
//   C013-T-002   C013-TC-001 to C013-TC-003, C013-TC-005, C013-TC-021 (C013-TS-121), C013-TC-035 (C013-TS-131)
//                and C013-TC-036 (C013-TS-132)
//   C013-T-003   C013-TC-006 to C013-TC-008, C013-TC-012, C013-TC-013 and C013-TC-022: the Bash forms and Git Bash paths
//   C013-T-004   C013-TC-009 to C013-TC-011 and C013-TC-023: the PowerShell forms; C013-TC-031: count (c) of C013-NFR-001
//   C018-T-004   C018-TC-037 to C018-TC-039: the allowed spellings, read from C018-TS-137 to C018-TS-139, which replace
//                C013-TS-121 to C013-TS-123 (CHG-018, "Scenarios replaced"); the guard fixture of the spec of CHG-018
//
// No command is started here: the guard only gets the text (plan, "Test data").
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { repoRoot } from "../helpers.ts";
import { type BashCase, loadBashCorpus, shortPath, withEnv } from "./fixture.ts";
import { examples, guardFixture, reasonOf, ruleOf, typed, WIN } from "./forms.ts";
import { OPEN_ROWS, openRow } from "./open-rows.ts";

const corpus = loadBashCorpus();
const { decide, fill } = guardFixture();

/** The corpus case of a row: same tool, command, decision and rule. */
function caseOf(tool: string, command: string, expected: string): BashCase | undefined {
  return corpus.find((c) => c.stdin === undefined && c.tool === tool && c.command === command && (c.expect === "allow" ? "allow" : c.rule) === expected);
}

/** A cell of the column `result`, "denied with rule <rule>" or "allowed", as `ruleOf` gives it. */
function resultOf(cell: string | undefined): string | undefined {
  return cell === "allowed" ? "allow" : cell?.replace(/^denied with rule /, "");
}

/**
 * One test per Examples row of `ts`: the corpus holds the row, and the guard decides it as `expected`.
 * The columns `shell` and `rule` (or `result`), where a scenario has them, go before the two arguments. `windowsOnly`: the rows are
 * cases of Git Bash, so each corpus case is limited to `win32` and is decided there only, without an option.
 */
function rows(ts: string, allTool: string, allExpected: string, windowsOnly = false): void {
  const { header, rows: cells } = examples(ts);
  const at = header.indexOf("command");
  assert.ok(at >= 0 && cells.length > 0, `${ts} has Examples with a column "command"`);
  cells.forEach((row, i) => {
    const command = typed(row[at]!);
    const tool = row[header.indexOf("shell")] ?? allTool;
    const expected = row[header.indexOf("rule")] ?? resultOf(row[header.indexOf("result")]) ?? allExpected;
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
rows("C013-TS-132", "Bash", "GUARD-BASH-001");
rows("C013-TS-106", "Bash", "GUARD-BASH-001");
rows("C013-TS-107", "Bash", "GUARD-BASH-001");
rows("C013-TS-109", "PowerShell", "GUARD-BASH-001");
rows("C013-TS-110", "PowerShell", "GUARD-BASH-001");
// C018-T-011 (C018-TC-018): the places of C018-REQ-104, read from C018-TS-118 in place of C013-TS-112.
rows("C018-TS-118", "Bash", "GUARD-BASH-001", true);
rows("C018-TS-137", "Bash", "allow");
rows("C018-TS-138", "Bash", "allow", true);
rows("C018-TS-139", "PowerShell", "allow");

for (const [i, [shell, cell]] of examples("C013-TS-105").rows.entries())
  test(`C013-TS-105 row ${i + 1} — without an agent type ${shell}: ${cell} is allowed`, () => {
    assert.deepEqual(decide(shell!, typed(cell!), null, { windows: true }), { allow: true });
  });

// C018-T-011 (C018-TC-019, C018-TC-020): the hook rows of C018-TS-119, in place of C013-TS-113, and the rows of C018-TS-120. The Linux
// rows are asked through the option `windows`, so they run on every system; a Windows row of C018-TS-120 runs on Windows only. The
// server rows of C018-TS-119 are in tests/integration/mcp/shell.test.ts.
{
  const ts119 = examples("C018-TS-119");
  ts119.rows.forEach((row, i) => {
    const cell = (h: string) => row[ts119.header.indexOf(h)]!;
    if (cell("caller") !== "the Claude Code hook") return;
    test(`C018-TS-119 row ${i + 1} — on ${cell("system")}, ${cell("shell")}: ${cell("command")} is allowed`, () => {
      assert.deepEqual(decide(cell("shell"), typed(cell("command")), undefined, { windows: cell("system") === "Windows" }), { allow: true });
    });
  });
  // Row 3 and row 12 of the refusal texts of CHG-018, told by their opening words.
  const ROW_START: Record<string, RegExp> = { "3": /^sdd \S+(?: \S+)? with --cwd outside the repository \(/, "12": /^sdd serena-launch starts Serena, which agents may not do; / };
  const ts120 = examples("C018-TS-120");
  ts120.rows.forEach((row, i) => {
    const cell = (h: string) => row[ts120.header.indexOf(h)]!;
    test(`C018-TS-120 row ${i + 1} — on ${cell("system")}: ${cell("command")} is denied with row ${cell("row")}`, (t) => {
      if (cell("system") === "Windows" && !WIN) {
        t.skip("a row of Windows");
        return;
      }
      const d = decide("Bash", typed(cell("command")), undefined, { windows: cell("system") === "Windows" });
      assert.equal(ruleOf(d), "GUARD-BASH-001");
      assert.match(reasonOf(d), ROW_START[cell("row")]!);
    });
  });
}

// C013-TC-036: the script lies on the disk, and its path leads into a folder where agents can write without naming it as
// the rows above do. The files only print a word, and nothing here starts one.
const disk = guardFixture();
const linked = guardFixture();
const LINK = WIN ? "junction" : "dir";
/** [what the spelling shows, command, "allow" or the rule]; asked as a Bash and as a PowerShell command. */
type Spelling = [what: string, command: string, expected: string];
function spellings(decideIn: typeof decide, list: Spelling[]): void {
  for (const [what, command, expected] of list)
    for (const shell of ["Bash", "PowerShell"]) assert.equal(ruleOf(decideIn(shell, command)), expected, `${shell}, ${what}: ${command}`);
}
/** Writes the script `rel` in the repository of `fixture`. */
function script(fixture: typeof disk, rel: string): void {
  const file = fixture.fill(`{repo}/${rel}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, 'console.log("started");\n');
}

test("C013-TC-036: a link, another letter case or a short name does not hide a folder where agents can write", (t) => {
  const own = ".claude/agent-memory/architect-sdd-planner";
  const nested = "vendor/nested/.sdd/tools";
  for (const folder of [own, nested, ".claude/plugins/architect/scripts", "docs/agent-memory", ".sdd-tools"]) script(disk, `${folder}/sdd.mjs`);
  const link = (name: string, to: string) => symlinkSync(disk.fill(`{repo}/${to}`), disk.fill(`{repo}/${name}`), LINK);
  link("link-memory", own);
  link("link-nested", nested);
  link("link-claude", ".claude");
  link("link-scripts", ".claude/plugins/architect/scripts");
  const denied = "GUARD-BASH-001";
  spellings(disk.decide, [
    ["a link to the memory folder", "node link-memory/sdd.mjs status", denied],
    ["a link to the .sdd/ of another repository", "node link-nested/sdd.mjs status", denied],
    ["a link to the folder above", "node link-claude/agent-memory/architect-sdd-planner/sdd.mjs status", denied],
    ["a file that is not there yet, through a link", "node link-memory/later/sdd.mjs status", denied],
    ["a link to another folder", "node link-scripts/sdd.mjs status", "allow"],
    ["a folder agent-memory that is not in .claude", "node docs/agent-memory/sdd.mjs status", "allow"],
    ["a folder whose name only begins with .sdd", "node .sdd-tools/sdd.mjs status", "allow"],
  ]);
  if (!WIN) {
    t.diagnostic("letter case and short names: cases of Windows");
    return;
  }
  spellings(disk.decide, [
    ["letter case, memory folder", "node .CLAUDE/Agent-Memory/architect-sdd-planner/sdd.mjs status", denied],
    ["letter case, .sdd/", "node vendor/nested/.SDD/tools/sdd.mjs status", denied],
  ]);
  for (const folder of [own, nested]) {
    const path = shortPath(disk.fill(`{repo}/${folder}`));
    const short = path.includes("~");
    if (short) spellings(disk.decide, [["short name", `node "${path}/sdd.mjs" status`, denied]]);
    t.diagnostic(`short name of ${folder}: ${short ? path.split("/").slice(-4).join("/") : "none on this disk"}`);
  }
});

test("C013-TC-036: a memory folder that is itself a link is closed under both of its names", () => {
  script(linked, "store/sdd.mjs");
  // The guard fixture of CHG-018 holds a real .claude/agent-memory/; this test makes that folder a link.
  rmSync(linked.fill("{repo}/.claude/agent-memory"), { recursive: true });
  symlinkSync(linked.fill("{repo}/store"), linked.fill("{repo}/.claude/agent-memory"), LINK);
  spellings(linked.decide, [
    ["the link", "node .claude/agent-memory/sdd.mjs status", "GUARD-BASH-001"],
    ["its target", "node store/sdd.mjs status", "GUARD-BASH-001"],
  ]);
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

for (const [ts, shell] of [["C013-TS-108", "Bash"], ["C013-TS-111", "PowerShell"]] as const)
  test(`${ts} — each ${shell} form that only the record names has a refused corpus case whose note names it`, (t) => {
    const forms = joinedForms(shell);
    t.diagnostic(forms.length === 0 ? `${shell}: the record shows none` : `${shell}: ran with ${forms.join("; ")}`);
    for (const form of forms) {
      const c = corpus.find((x) => x.tool === shell && x.expect === "deny" && x.rule === "GUARD-BASH-001" && x.note?.includes(form));
      assert.ok(c, `no refused case names ${form}`);
      assert.equal(withEnv(c.env, fill, () => ruleOf(decide(shell, c.command as string, c.agent))), "GUARD-BASH-001", c.id);
    }
  });

// C013-TC-031, count (c) of C013-NFR-001: each place that the metric names has its corpus case. The rows and places come
// from the Examples; a place whose only rows are open counts as open, not as missing.
test("C013-NFR-001 (c): each row of the form tables has the corpus cases that the metric asks for", (t) => {
  const places = new Map<string, Set<string>>();
  const open = new Set<string>();
  /** Files the cases of the Examples of `ts` under the places that `placesOf` names for a row. */
  const take = (ts: string, tool: string, expected: string, placesOf: (cell: (h: string) => string | undefined, command: string) => string[]) => {
    const { header, rows: cells } = examples(ts);
    for (const row of cells) {
      const cell = (h: string) => row[header.indexOf(h)];
      const command = cell("command")!;
      const c = caseOf(cell("shell") ?? tool, typed(command), cell("rule") ?? resultOf(cell("result")) ?? expected);
      for (const p of placesOf(cell, command)) {
        if (openRow(ts, command) !== undefined) open.add(p);
        else if (c !== undefined) places.set(p, (places.get(p) ?? new Set()).add(c.id));
      }
    }
  };
  const program = (command: string) => typed(command).trim().split(/\s/)[0]!.toLowerCase();
  const isCli = (command: string) => ["sdd", "node", "node.exe"].includes(program(command));
  const each = (rowCell: string | undefined) => rowCell!.split(", ");
  for (const ts of ["C013-TS-101", "C013-TS-102"])
    take(ts, "Bash", "GUARD-BASH-001", (cell, command) => [`REQ-101 row ${cell("row")} ${command.split(" ")[1]}`]);
  for (const ts of ["C013-TS-106", "C013-TS-107"])
    take(ts, "Bash", "GUARD-BASH-001", (cell, command) => each(cell("row")).map((r) => `REQ-102 row ${r} ${isCli(command) ? "sdd" : program(command)}`));
  for (const ts of ["C013-TS-109", "C013-TS-110"])
    take(ts, "PowerShell", "GUARD-BASH-001", (cell, command) => (["11", "12", "13", "16"].includes(cell("row")!) ? program(command) === "sdd" : isCli(command)) ? [`REQ-103 row ${cell("row")}`] : []);
  take("C018-TS-118", "Bash", "GUARD-BASH-001", (cell, command) => [cell("place") === "script" ? `REQ-104 script ${program(command)}` : `REQ-104 ${cell("place")}`]);
  take("C013-TS-131", "Bash", "GUARD-BASH-001", (cell) => [`REQ-108 ${cell("shell")}`]);
  take("C013-TS-132", "Bash", "GUARD-BASH-001", (cell) => (cell("result") === "allowed" ? [] : [`REQ-109 ${cell("shell")}`]));
  for (const [ts, tool] of [["C018-TS-137", "Bash"], ["C018-TS-138", "Bash"], ["C018-TS-139", "PowerShell"]] as const) take(ts, tool, "allow", (cell) => [`REQ-106 row ${cell("row")}`]);
  for (const [req, scenarios] of [["REQ-102", ["C013-TS-106", "C013-TS-107"]], ["REQ-103", ["C013-TS-109", "C013-TS-110"]], ["REQ-104", ["C018-TS-118"]]] as const)
    for (const ts of scenarios)
      take(ts, req === "REQ-103" ? "PowerShell" : "Bash", "GUARD-BASH-001", (_cell, command) => {
        const c = caseOf(req === "REQ-103" ? "PowerShell" : "Bash", typed(command), "GUARD-BASH-001");
        return c?.form_only === true ? [`REQ-106 row 13 for ${req}`] : [];
      });

  const wanted = [
    ...["row 1 log", "row 1 diff", "row 1 grep", "row 2 grep", "row 3 log", "row 3 diff", "row 4 log", "row 4 diff", "row 4 grep"].map((p) => `REQ-101 ${p}`),
    ...Array.from({ length: 9 }, (_, i) => i + 1).flatMap((r) => ["sdd", "ripwire", "ast-grep", "git"].map((p) => `REQ-102 row ${r} ${p}`)),
    ...["1", "2", "3", "4", "5", "6", "7a", "7b", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17"].map((r) => `REQ-103 row ${r}`),
    // C018-TS-118 adds two places of C018-REQ-104: the ripwire path word and the ast-grep path words (86 places become 88).
    ...["script node", "script node.exe", "--cwd", "data folder", "ripwire path", "ast-grep path"].map((p) => `REQ-104 ${p}`),
    ...["REQ-108", "REQ-109"].flatMap((r) => ["Bash", "PowerShell"].map((s) => `${r} ${s}`)),
    ...Array.from({ length: 12 }, (_, i) => `REQ-106 row ${i + 1}`),
    ...["REQ-102", "REQ-103", "REQ-104"].map((r) => `REQ-106 row 13 for ${r}`),
  ];
  assert.equal(wanted.length, 88);
  for (const p of wanted) t.diagnostic(`${p}: ${[...(places.get(p) ?? [])].sort().join(", ") || (open.has(p) ? "open" : "MISSING")}`);
  const missing = wanted.filter((p) => !places.has(p) && !open.has(p));
  t.diagnostic(`places: ${wanted.length}, without a case: ${missing.length}, open: ${wanted.filter((p) => !places.has(p) && open.has(p)).length}`);
  assert.deepEqual(missing, []);
});

test("the rows that wait for a decision are listed in tests/guards/open-rows.ts", (t) => {
  t.diagnostic(OPEN_ROWS.length === 0 ? "open rows: none" : `open rows: ${OPEN_ROWS.map((r) => `${r.ts} ${r.command} (${r.decides})`).join("; ")}`);
  assert.equal(new Set(OPEN_ROWS.map((r) => `${r.ts} ${r.command}`)).size, OPEN_ROWS.length, "no row twice");
});
