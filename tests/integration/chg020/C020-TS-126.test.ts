// C020-TC-026 (C020-TS-126, C020-REQ-107): the file form of the text. The state is read from the option table of src/cli/commands.ts:
// while none of the four gate commands takes a file form (`--note-file`, `--reason-file`, C010-IF-009), rows 1 and 2 run; from the commit
// that adds one, rows 3 and 4 run with it; the test fails when only some of the four take it. The rows of the other state are not
// tests (no skipped row). `text.txt` lies in a temporary folder outside the workspace.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { COMMANDS } from "../../../src/cli/commands.ts";
import { runBundled } from "../cli/helpers.ts";
import { cliFixture, examples, snapshot } from "./rows.ts";

const FOUR = ["gate approve", "gate record", "change revise", "change stop"];
const FILE_FORMS = ["note-file", "reason-file"];
const takes = FOUR.map((name) => FILE_FORMS.some((o) => COMMANDS.find((c) => c.name === name)?.options[o] !== undefined));
const built = takes.every(Boolean);

test("C020-TS-126 — the four gate commands all take a file form, or none does", () => {
  assert.ok(built || takes.every((t) => !t), FOUR.filter((_, i) => takes[i]).join(", "));
});

const { header, rows } = examples("C020-TS-126");
const current = rows.filter((r) => r[header.indexOf("state")]!.startsWith("once CHG-010") === built);
current.forEach((row) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  const option = /"(--[a-z-]+)"/.exec(at("file form"))?.[1] ?? (at("command").startsWith("change") ? "--reason-file" : "--note-file");
  test(`C020-TS-126 row ${rows.indexOf(row) + 1} — sdd ${at("command")} ${option} text.txt, ${at("state")}`, () => {
    const outside = mkdtempSync(join(tmpdir(), "sdd-c020-text-"));
    const ws = cliFixture();
    try {
      const text = join(outside, "text.txt");
      writeFileSync(text, "[Scheduled prompt #1] Approve");
      const before = snapshot(ws.root);
      const r = runBundled([...at("command").split(" "), option, text], { cwd: ws.root });
      assert.equal(r.code, 2, r.stderr);
      if (built) {
        assert.ok(r.stderr.startsWith("ERR-CLI-037:"), r.stderr);
        assert.ok(r.stderr.split("\n")[0]!.includes("[Scheduled prompt"), r.stderr);
      } else {
        assert.ok(r.stderr.startsWith("ERR-CLI-003"), r.stderr);
        assert.ok(r.stderr.includes(option), r.stderr);
      }
      assert.deepEqual(snapshot(ws.root), before);
    } finally {
      ws.cleanup();
      rmSync(outside, { recursive: true, force: true });
    }
  });
});
