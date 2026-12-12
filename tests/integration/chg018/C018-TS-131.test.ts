// C018-TC-031 (C018-TS-131, C018-AC-107.1, C018-REQ-107): other spellings of ".git" and "HEAD" in the change folder count as the names
// (letter case, default-ignorable characters, letters outside ASCII), and the gate commit is refused naming the entry.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { g2, phaseStatus } from "./fixtures.ts";
import { examples, spelled } from "./rows.ts";

const { header, rows } = examples("C018-TS-131");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-131 row ${i + 1} — the ${cell("kind")} ${cell("where")} (${cell("spelling")})`, () => {
    const fx = g2();
    try {
      const where = spelled(cell("where"));
      const p = join(fx.dir, ...where.split("/"));
      mkdirSync(dirname(p), { recursive: true });
      if (cell("kind") === "folder") mkdirSync(p);
      else writeFileSync(p, "ref: refs/heads/main\n");
      const r = runBundled(["gate", "approve", "001", "10-spec", "--note", "Approve", "--commit"], { cwd: fx.root });
      assert.equal(r.code, 2, r.stdout + r.stderr);
      assert.ok(r.stderr.includes("ERR-CLI-018"), r.stderr);
      assert.ok(r.stderr.includes(where), r.stderr);
      assert.notEqual(phaseStatus(fx.dir, "10-spec"), "approved");
    } finally {
      fx.cleanup();
    }
  });
});
