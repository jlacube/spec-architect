// C004-T-003: the setting reader of C004-IF-003 §1 — only the first level-2 heading that starts with `Usage`, only
// its table row `Read session usage`, comments, fenced blocks and other sections ignored.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { usageReadingOn, usageSettingValue } from "../../../src/usage/setting.ts";

const doc = (...parts: string[]) => ["# Constitution", "", ...parts, ""].join("\n");
const table = (v: string) => `| Setting | Value |\n|---|---|\n| Read session usage | ${v} |`;
const FENCE = "```";

test("the value of the Usage row; backticks removed", () => {
  assert.equal(usageSettingValue(doc("## Usage", "", table("no"))), "no");
  assert.equal(usageSettingValue(doc("## Usage", "", table("`Yes` "))), "Yes");
  assert.equal(usageSettingValue(doc("## Usage reading", "", table("yes"))), "yes", "a heading that starts with Usage");
  assert.equal(usageSettingValue(doc("## Usage", "", "| Setting | Value |", "|---|---|", "| `Read session usage` | yes |")), "yes");
});

test("no section, no row, or a row elsewhere gives null", () => {
  assert.equal(usageSettingValue(doc("## Version control", "", table("yes"))), null);
  assert.equal(usageSettingValue(doc("## Usage", "", "| Setting | Value |", "|---|---|", "| Other | yes |")), null);
  assert.equal(usageSettingValue(doc("### Usage", "", table("yes"))), null, "a level-3 heading is no section");
  assert.equal(usageSettingValue(doc("## Usage", "", "## Next", "", table("yes"))), null, "the row of the next section");
  assert.equal(usageSettingValue(doc("## Usage", "", "<!--", table("yes"), "-->")), null, "a row inside a comment");
  assert.equal(usageSettingValue(doc("## Usage", "", FENCE, table("yes"), FENCE)), null, "a row inside a fenced block");
  assert.equal(usageSettingValue(doc("<!--", "## Usage", "", table("yes"), "-->", "## Usage", "", table("no"))), "no", "a heading inside a comment does not count");
});

test("only the first Usage section counts", () => {
  assert.equal(usageSettingValue(doc("## Usage", "", table("no"), "", "## Usage", "", table("yes"))), "no");
});

test("usageReadingOn: missing file, other values and CRLF", () => {
  const root = mkdtempSync(join(tmpdir(), "sdd-setting-"));
  try {
    assert.equal(usageReadingOn(root), false, "no constitution");
    mkdirSync(join(root, ".sdd", "_constitution"), { recursive: true });
    const file = join(root, ".sdd", "_constitution", "constitution.md");
    const cases: [string, boolean][] = [["yes", true], ["YES", true], ["no", false], ["", false], ["yes please", false], ["true", false]];
    for (const [value, on] of cases) {
      writeFileSync(file, doc("## Usage", "", table(value)).replace(/\n/g, "\r\n"));
      assert.equal(usageReadingOn(root), on, JSON.stringify(value));
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
