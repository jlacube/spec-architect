// C018-TC-026 (C018-TS-126, C018-AC-106.1, C018-REQ-106): ".git" anywhere in the path, "HEAD" and ".gitattributes" as the last
// segment, refused for the three writers of the path guard with rows 16 to 18 of the refusal texts. One test per Examples row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardFixture } from "../../guards/forms.ts";
import { claudeWrite, copilotWriter, examples, reasonOf, refusalRow, serverWriter } from "./rows.ts";

const { fill } = guardFixture();
const copilotWrite = copilotWriter();
const serverWrite = serverWriter(() => fill("{repo}"));
const { header, rows } = examples("C018-TS-126");

// The placeholder <segment> shows a control character or white space other than a space by its code (spec, "Refusal texts"): U+FEFF
// is default-ignorable, so ".g<U+FEFF>it" counts as .git, and the reason names it as `.gU+FEFFit` (review of C018-T-013, step 7).
test("C018-TS-126 — the reason shows the segment with U+FEFF coded", () => {
  const repo = fill("{repo}");
  const d = claudeWrite(repo, fill("{repo}/.sdd/018-x/.g﻿it/config"));
  assert.equal(d.rule, "GUARD-PATH-001", d.message);
  assert.equal(reasonOf(d.message), refusalRow(16).reason.replace("<segment>", ".gU+FEFFit"));
});

rows.forEach((row, i) => {
  const cell = (h: string) => row[header.indexOf(h)]!;
  test(`C018-TS-126 row ${i + 1} — ${cell("path")}: row ${cell("row")} with the name ${cell("segment")}`, async () => {
    const repo = fill("{repo}");
    const path = fill(cell("path"));
    const { code, reason } = refusalRow(Number(cell("row")));
    const want = reason.replace("<segment>", cell("segment"));
    for (const [writer, d] of [
      ["the Claude Code hook", claudeWrite(repo, path)],
      ["the Copilot guard hook", copilotWrite(repo, path)],
      ["the write tool of the sdd MCP server", await serverWrite(path)],
    ] as const) {
      assert.equal(d.rule, code, `${writer}: ${d.message}`);
      assert.equal(reasonOf(d.message), want, writer);
    }
  });
});
