// C020-TC-025 (C020-TS-125, C020-REQ-107): a text that does not start with a mark is recorded, one test per Examples row (rows from the
// spec): `sdd gate record 004 10-spec --decision revise --note <text>` of the bundle in the CLI fixture exits 0, and the Gate log of
// change.md, read after the call, holds a new row whose note is the text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runBundled } from "../cli/helpers.ts";
import { cliFixture, examples } from "./rows.ts";

/** The rows of the Gate log of a change.md. */
const gateLog = (text: string): string[] => {
  const at = text.indexOf("## Gate log");
  return at < 0 ? [] : text.slice(at).split("\n").filter((l) => /^\| \d{4}-\d{2}-\d{2} \|/.test(l));
};

const { header, rows } = examples("C020-TS-125");
rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-125 row ${i + 1} — ${at("case")}`, () => {
    const ws = cliFixture();
    try {
      const file = join(ws.dir, "change.md");
      const before = gateLog(readFileSync(file, "utf8"));
      const r = runBundled(["gate", "record", "004", "10-spec", "--decision", "revise", "--note", at("text")], { cwd: ws.root });
      assert.equal(r.code, 0, r.stderr);
      const after = gateLog(readFileSync(file, "utf8"));
      assert.equal(after.length, before.length + 1);
      const added = after.find((l) => !before.includes(l))!;
      assert.equal(added.split(" | ")[3], JSON.stringify(at("text")), added);
    } finally {
      ws.cleanup();
    }
  });
});
