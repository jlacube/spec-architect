// C006-TC-026 — verifies C006-TS-126 (C006-AC-109.1, C006-REQ-109): a file that takes several parts of a lite file gets
// the template parts once.
import { test } from "node:test";
import assert from "node:assert/strict";
import { appended, editLite, liteUpgrade, overrideLines, upgrade, written } from "./upgrade-fixture.ts";

const ONCE = ["house_style: csv", "# House title", "## Glossary", "CSV: comma-separated values.", "## Appendix", "Export samples."];

test("C006-TS-126 — 10-spec/00-index.md with two further sections: each template part once, in order", () => {
  const ws = liteUpgrade();
  try {
    editLite(ws, "10-spec/spec.md", [appended("", "## Glossary", "CSV: comma-separated values.", "", "## Appendix", "Export samples.")]);
    overrideLines(ws, "10-spec/00-index.md", ["---", "house_style: csv", "status: draft", "---", "# House title", "House body text."]);

    const r = upgrade(ws);
    assert.equal(r.code, 0, r.stderr);
    const w = written(ws, "10-spec/00-index.md");
    assert.deepEqual(w.lines.filter((l) => ONCE.includes(l)), ONCE, w.text);
    assert.ok(!w.lines.includes("House body text."), w.text);
  } finally {
    ws.cleanup();
  }
});
