// C020-TC-018 (C020-TS-118, C020-AC-106.1, C020-REQ-106): `sdd guard-schedule` of the bundle, one test per Examples row (rows from the
// spec) with the hook input on standard input; the row of 250 characters built here; the deny line compared byte for byte.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { runBundled } from "../cli/helpers.ts";
import { examples, hookInput } from "./rows.ts";

const { header, rows } = examples("C020-TS-118");
const at = (row: string[], h: string) => row[header.indexOf(h)]!;
const noPrefix = rows.find((r) => at(r, "case") === "has no prefix")!;
const LINE = /^is the line '(.*)'$/.exec(at(noPrefix, "stderr"))![1]!;
const SEP = " denied — ";
const tail = LINE.slice(LINE.indexOf(SEP));
const lineFor = (prompt: string) => `GUARD-SCHEDULE-001: CronCreate on ${JSON.stringify(prompt.length > 200 ? prompt.slice(0, 200) + "…" : prompt)}${tail}`;

rows.forEach((row, i) => {
  test(`C020-TS-118 row ${i + 1} — a prompt that ${at(row, "case")}`, () => {
    const cell = at(row, "prompt");
    const prompt = cell === '250 times "a"' ? "a".repeat(250) : (JSON.parse(cell) as string);
    const r = runBundled(["guard-schedule"], {
      cwd: tmpdir(),
      stdin: hookInput({ tool_name: "CronCreate", agent_type: "architect:sdd-conductor", tool_input: { cron: "0 9 * * *", prompt, recurring: false } }),
    });
    assert.equal(String(r.code), at(row, "exit"), r.stderr);
    assert.equal(r.stderr, r.code === 0 ? "" : `${row === noPrefix ? LINE : lineFor(prompt)}\n`);
    assert.equal(r.stdout, "");
  });
});
