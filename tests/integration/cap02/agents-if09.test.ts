// Every agent file written so far matches its row of C001-IF-09 (name, model, effort, exact tool set,
// preloaded skills) — the check PLG-TOOLS-001 of C001-T-061 will run on the whole plugin.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { repoRoot } from "../../helpers.ts";
import { specFile } from "../../helpers/spec-file.ts";

const IF09 = specFile("001", "10-spec/50-interfaces/agents.md");
const AGENTS = join(repoRoot(), "plugins", "architect", "agents");

/** Splits a comma list, keeping `Agent(a, b)` together. */
function list(s: string): string[] {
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

const cellsOf = (l: string) => l.split("|").map((c) => c.trim());
const if09 = readFileSync(IF09, "utf8").split("\n").filter((l) => /^\| A\d \|/.test(l)).map(cellsOf);

// Row A0 of C020-IF-001 (CHG-020) replaces row A0 of C001-IF-09; its seven cells hold tools in 5, "may add" in 6 and skills in 7.
const C020 = readFileSync(specFile("020", "10-spec/spec.md"), "utf8");
const a0Line = C020.slice(C020.indexOf("### C020-IF-001")).split("\n").find((l) => l.startsWith("| A0 |"));
const a0 = a0Line === undefined ? null : cellsOf(a0Line);
/** A row as [#, name, model, effort, tools, may add, skills]. */
const rows = if09.map((r) => (a0 !== null && r[1] === "A0" ? a0 : [...r.slice(0, 6), "", r[6]!]));

for (const r of rows) {
  const name = r[2]!.replace(/`/g, "");
  test(`${name} matches ${r === a0 ? "C020-IF-001" : "C001-IF-09"} ${r[1]} (when written)`, (t) => {
    const file = join(AGENTS, `${name}.md`);
    if (!existsSync(file)) return t.skip("not written yet");
    const fm = splitFrontmatter(readFileSync(file, "utf8")).data ?? {};
    assert.equal(fm["name"], name);
    assert.equal(fm["model"], r[3]);
    assert.equal(fm["effort"], r[4]);
    // The exact set alone, or followed by every name of "may add" (C020-IF-001).
    const tools = list(String(fm["tools"]));
    const exact = list(r[5]!);
    const mayAdd = r[6] === "" ? [] : list(r[6]!);
    assert.ok([exact, [...exact, ...mayAdd]].some((w) => JSON.stringify(w) === JSON.stringify(tools)), `${tools.join(", ")}`);
    assert.deepEqual(list(String(fm["skills"])), list(r[7]!));
  });
}
