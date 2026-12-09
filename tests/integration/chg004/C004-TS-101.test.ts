// C004-TC for C004-TS-101 (C004-AC-101.1, C004-REQ-101): the constitution template sets usage reading off and its
// comment names what the CLI reads and writes when the value is `yes`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { usageSettingValue } from "../../../src/usage/setting.ts";
import { repoRoot } from "../../helpers.ts";

const TEMPLATE = join(repoRoot(), "plugins", "architect", "templates", "constitution", "constitution.md");

test("C004-TS-101 — usage reading is off in the constitution template", () => {
  const text = readFileSync(TEMPLATE, "utf8").replace(/\r\n/g, "\n");
  const start = text.indexOf("\n## Usage\n");
  assert.ok(start >= 0, "the template has a section ## Usage");
  const end = text.indexOf("\n## ", start + 1);
  const section = text.slice(start, end < 0 ? undefined : end);
  assert.match(section, /^\| Setting \| Value \|$/m);
  assert.match(section, /^\| Read session usage \| no \|$/m);
  const comment = /<!--([\s\S]*?)-->/.exec(section);
  assert.ok(comment, "the section holds an HTML comment");
  for (const term of ["session transcripts", ".sdd/usage.jsonl", "token totals", "working time", "role", "phase", "kind", "sdd calls"]) {
    assert.ok(comment[1]!.replace(/\s+/g, " ").includes(term), `the comment states "${term}"`);
  }
  // The section comes after Version control, and the CLI reads its value as `no`.
  assert.ok(text.indexOf("\n## Version control\n") < start, "after the Version control section");
  assert.equal(usageSettingValue(text), "no");
});
