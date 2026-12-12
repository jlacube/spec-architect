// C018-TC-036 (C018-TS-136, C018-AC-108.2, C018-REQ-108): a value of one segment, and no value, name a living file directly in _living/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { l019 } from "./fixtures.ts";
import { examples } from "./rows.ts";

const { header, rows } = examples("C018-TS-136");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-136 row ${i + 1} — the spec ${cell("frontmatter")}: ${cell("file")}`, () => {
    const value = /the value "(.*)"$/.exec(cell("frontmatter"))?.[1];
    const fx = l019({ folder: "019-export", ...(value === undefined ? {} : { capability: value }) });
    try {
      const r = runBundled(["archive", "019"], { cwd: fx.root });
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const living = readFileSync(join(fx.root, ".sdd", "_living", cell("file")), "utf8");
      assert.ok(living.includes("C019-REQ-001"), living);
    } finally {
      fx.cleanup();
    }
  });
});
