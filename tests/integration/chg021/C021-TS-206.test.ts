// C021-TC-038 — verifies C021-TS-206 (C021-AC-202.1, C021-REQ-202): the shipped archive command tells the conductor to show each
// WARN-CLI-007 of the preview, after the step that runs the dry run and before the step "Confirm". Source plugin and the two generated
// packages (packages-gen, as `../chg020/rows.ts` builds them); one case per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { generated } from "../chg020/rows.ts";

const SOURCE = join(repoRoot(), "plugins", "architect");

/** The numbered steps of a command text, in order: each the text from its `<n>. ` line to the next one. */
function steps(text: string): string[] {
  const out: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (/^\d+\. /.test(line)) out.push(line);
    else if (out.length > 0 && /^\s+\S/.test(line)) out[out.length - 1] += " " + line.trim();
  }
  return out;
}

function assertOrder(text: string): void {
  const s = steps(text);
  const preview = s.findIndex((x) => x.includes("sdd archive <NNN> --dry-run"));
  const show = s.findIndex((x) => /Show P-01 each overlap warning \(`WARN-CLI-007`\)/.test(x));
  const confirm = s.findIndex((x) => /^\d+\. \*\*Confirm\*\*/.test(x));
  assert.ok(preview >= 0 && show >= 0 && confirm >= 0, s.join("\n"));
  assert.ok(preview < show && show < confirm, `preview ${preview}, warning ${show}, confirm ${confirm}`);
}

test("C021-TS-206 row 1: plugins/architect/commands/archive.md shows the warnings between the preview and Confirm", () => {
  assertOrder(readFileSync(join(SOURCE, "commands", "archive.md"), "utf8"));
});

test("C021-TS-206 row 2: the Copilot target package built by the generator", () => {
  generated(SOURCE, "copilot", ({ code, stderr, dir }) => {
    assert.equal(code, 0, stderr.join("\n"));
    assertOrder(readFileSync(join(dir, "prompts", "archive.prompt.md"), "utf8"));
  });
});

test("C021-TS-206 row 3: the OpenCode target package built by the generator", () => {
  generated(SOURCE, "opencode", ({ code, stderr, dir }) => {
    assert.equal(code, 0, stderr.join("\n"));
    assertOrder(readFileSync(join(dir, ".opencode", "commands", "architect-archive.md"), "utf8"));
  });
});
