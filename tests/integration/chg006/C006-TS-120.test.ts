// C006-TC-020 — verifies C006-TS-120 (C006-AC-108.1, C006-REQ-108): the override of a full template shows in the file that
// the upgrade to full writes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { realpathSync } from "node:fs";
import { join } from "node:path";
import { addPlanLine, FULL, HOUSE_EDITS, linkFolder, liteUpgrade, overrideCopy, put, shippedCopy, upgrade, written } from "./upgrade-fixture.ts";

const CONTEXT = "10-spec/10-context/problem-and-goals.md";

const ROWS: [path: string, reached: "through no link" | "through a link"][] = [
  ["10-spec/00-index.md", "through no link"],
  [CONTEXT, "through no link"],
  ["10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/stories.md", "through no link"],
  ["10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/requirements.md", "through no link"],
  ["10-spec/20-capabilities/CAP-{{NN}}-{{SLUG}}/acceptance.md", "through no link"],
  ["10-spec/30-nfr/nfr.md", "through no link"],
  ["10-spec/40-domain/domain-model.md", "through no link"],
  ["10-spec/50-interfaces/README.md", "through no link"],
  ["10-spec/60-architecture/architecture.md", "through no link"],
  ["10-spec/70-dod.md", "through no link"],
  ["20-plan/00-index.md", "through no link"],
  ["20-plan/10-strategy.md", "through no link"],
  ["20-plan/60-test-plan.md", "through no link"],
  ["20-plan/70-risks.md", "through no link"],
  [CONTEXT, "through a link"],
];

for (const [path, reached] of ROWS) {
  test(`C006-TS-120 — override of ${path}, reached ${reached}: shows in the written file`, () => {
    const ws = liteUpgrade();
    try {
      addPlanLine(ws);
      if (reached === "through no link") overrideCopy(ws, path, ...HOUSE_EDITS);
      else {
        put(ws.root, `${FULL}/house-context/problem-and-goals.md`, shippedCopy(path, ...HOUSE_EDITS));
        linkFolder(ws, `${FULL}/10-spec/10-context`, `${FULL}/house-context`);
        const real = realpathSync.native(join(ws.root, ...`${FULL}/${path}`.split("/")));
        assert.equal(real, join(ws.root, ...`${FULL}/house-context/problem-and-goals.md`.split("/")));
      }

      const r = upgrade(ws);
      assert.equal(r.code, 0, r.stderr);
      const w = written(ws, path.replace("CAP-{{NN}}-{{SLUG}}", "CAP-01-export-to-csv"));
      assert.ok(w.frontmatter.includes("house_style: csv"), w.text);
      assert.equal(w.title, "# House title", w.text);
    } finally {
      ws.cleanup();
    }
  });
}
