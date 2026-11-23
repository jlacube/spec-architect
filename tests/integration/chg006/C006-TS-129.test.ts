// C006-TC-029 — verifies C006-TS-129 (C006-AC-110.1, C006-REQ-110): the upgrade after a refusal, with the new ID removed
// from the override.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { splitFrontmatter } from "../../../src/model/frontmatter.ts";
import { overrideCopy, refusalUpgrade, titleLine, upgrade, written } from "./upgrade-fixture.ts";

const CONTEXT = "10-spec/10-context/problem-and-goals.md";

test("C006-TS-129 — upgrade after a refusal, with the new ID removed from the override", () => {
  const ws = refusalUpgrade();
  try {
    overrideCopy(ws, CONTEXT, titleLine("# House title for C001-REQ-909"));
    const refused = upgrade(ws);
    assert.equal(refused.code, 3, refused.stdout + refused.stderr);
    assert.ok(refused.stderr.startsWith("ERR-CLI-016"), refused.stderr);
    overrideCopy(ws, CONTEXT, titleLine("# House title"));

    const r = upgrade(ws);
    assert.equal(r.code, 0, r.stderr);
    const w = written(ws, CONTEXT);
    assert.ok(w.lines.includes("# House title"), w.text);
    assert.equal(splitFrontmatter(readFileSync(join(ws.dir, "change.md"), "utf8")).data?.["profile"], "full");
  } finally {
    ws.cleanup();
  }
});
