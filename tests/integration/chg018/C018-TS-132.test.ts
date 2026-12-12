// C018-TC-032 (C018-TS-132, C018-AC-107.2, C018-REQ-107): a folder "head" or "HEAD" and names that only hold the names do not block the
// gate commit; the commit holds the file, and the pre-commit hook of the repository still runs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { git } from "../cap08/git-fixture.ts";
import { g2, phaseStatus } from "./fixtures.ts";
import { examples } from "./rows.ts";

const { header, rows } = examples("C018-TS-132");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-132 row ${i + 1} — the ${cell("kind")} ${cell("where")}: the commit holds ${cell("file")}`, () => {
    const fx = g2();
    try {
      const p = join(fx.dir, ...cell("file").split("/"));
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, "notes\n");
      const r = runBundled(["gate", "approve", "001", "10-spec", "--note", "Approve", "--commit"], { cwd: fx.root });
      assert.equal(r.code, 0, r.stdout + r.stderr);
      assert.equal(phaseStatus(fx.dir, "10-spec"), "approved");
      assert.ok(git(fx.root, "show", "--name-only", "--format=", "HEAD").split("\n").includes(`.sdd/001-x/${cell("file")}`));
      assert.equal(readFileSync(join(fx.outside, "hook.txt"), "utf8").trim(), "ran");
    } finally {
      fx.cleanup();
    }
  });
});
