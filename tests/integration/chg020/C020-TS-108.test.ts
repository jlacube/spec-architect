// C020-TC-008 (C020-TS-108, C020-AC-102.1, C020-REQ-102): the key pattern of the patched mapping-table schema, through the schema
// validation of loadTargetTable(): a copy of copilot.json with the key of the row in `tools`, mapped to [], is valid or invalid as the row
// says. (The pair of the schema with the CHG-002 contract after the patch is tests/integration/contracts/schema-copies.test.ts.)
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadTargetTable } from "../../../scripts/generate/tables.ts";
import { repoRoot } from "../../helpers.ts";
import { examples } from "./rows.ts";

const { header, rows } = examples("C020-TS-108");

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-108 row ${i + 1} — the key ${cell("key")} is ${cell("result")}`, () => {
    const repo = mkdtempSync(join(tmpdir(), "sdd-c020-ts108-"));
    try {
      const targets = join(repo, "plugins", "architect", "targets");
      cpSync(join(repoRoot(), "plugins", "architect", "targets"), targets, { recursive: true });
      const file = join(targets, "copilot.json");
      const table = JSON.parse(readFileSync(file, "utf8")) as { tools: Record<string, unknown> };
      table.tools[cell("key")] = [];
      writeFileSync(file, JSON.stringify(table, null, 2) + "\n");
      let error: unknown = null;
      try {
        loadTargetTable(repo, "copilot");
      } catch (e) {
        error = e;
      }
      if (cell("result") === "valid") assert.equal(error, null, String(error));
      else assert.ok(error !== null, `the key ${cell("key")} passed the schema`);
    } finally {
      rmSync(repo, { recursive: true, force: true });
    }
  });
});
