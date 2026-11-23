// C006-TC-023 — verifies C006-TS-123 (C006-AC-109.1, C006-REQ-109): the status of the lite file in place of the status
// lines of the template.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { editLite, liteUpgrade, overrideCopy, statusLine, upgrade, written } from "./upgrade-fixture.ts";

const SPEC = "10-spec/spec.md";
const CONTEXT = "10-spec/10-context/problem-and-goals.md";
const APPROVED = ["status: approved"];

/** Lite lines in place of `status: draft`; template lines in place of it, or null for no override. */
const ROWS: [liteFile: string, lite: string[], file: string, template: string[] | null, expected: string[]][] = [
  [SPEC, ["status: in-review"], CONTEXT, APPROVED, ["status: in-review"]],
  [SPEC, ["status: draft"], CONTEXT, APPROVED, ["status: draft"]],
  [SPEC, ['status: "in-review"'], CONTEXT, APPROVED, ["status: in-review"]],
  [SPEC, ["status:"], CONTEXT, APPROVED, ["status: draft"]],
  [SPEC, [], CONTEXT, APPROVED, ["status: draft"]],
  [SPEC, ["status: 3"], CONTEXT, APPROVED, ["status: draft"]],
  [SPEC, ["status: in-review"], CONTEXT, ["status: draft # set by the review"], ["status: in-review"]],
  [SPEC, ["status: in-review"], CONTEXT, ["status: approved", "status: stale"], ["status: in-review", "status: in-review"]],
  ["10-spec/dod.md", ["status: in-review"], "10-spec/70-dod.md", APPROVED, ["status: in-review"]],
  ["20-plan/plan.md", ["status: in-review"], "20-plan/10-strategy.md", APPROVED, ["status: in-review"]],
  [SPEC, ["status: in-review"], CONTEXT, null, ["status: in-review"]],
];

ROWS.forEach(([liteFile, lite, file, template, expected], i) => {
  const override = template ? `override with ${JSON.stringify(template)}` : "no override";
  test(`C006-TS-123 — row ${i + 1}: ${liteFile} with ${JSON.stringify(lite)}, ${override}: ${file} holds ${JSON.stringify(expected)}`, () => {
    const ws = liteUpgrade();
    try {
      editLite(ws, liteFile, [statusLine(...lite)]);
      if (template) overrideCopy(ws, file, statusLine(...template));
      else assert.ok(!existsSync(join(ws.root, ".sdd", "_templates", "full")));

      const r = upgrade(ws);
      assert.equal(r.code, 0, r.stderr);
      const w = written(ws, file);
      assert.deepEqual(w.frontmatter.filter((l) => l.startsWith("status:")), expected, w.text);
    } finally {
      ws.cleanup();
    }
  });
});
