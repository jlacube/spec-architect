// C020-TC-019 (C020-TS-119, C020-REQ-106): `sdd guard-schedule` of the bundle leaves other callers and other tools alone, one test per
// Examples row (rows from the spec); the reason of the row "has no prefix" of C020-TS-118 read from the spec.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { runBundled } from "../cli/helpers.ts";
import { examples, hookInput } from "./rows.ts";

const t118 = examples("C020-TS-118");
const noPrefix = t118.rows.find((r) => r[t118.header.indexOf("case")] === "has no prefix")!;
const LINE = /^is the line '(.*)'$/.exec(noPrefix[t118.header.indexOf("stderr")]!)![1]!;
const PROMPT = "Remind me to stretch.";
const DENY = `GUARD-SCHEDULE-001: CronCreate on ${JSON.stringify(PROMPT)}${LINE.slice(LINE.indexOf(" denied — "))}\n`;

const { header, rows } = examples("C020-TS-119");
rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-119 row ${i + 1} — ${at("caller")}`, () => {
    const fields = at("fields");
    const tool = /tool "([^"]+)"/.exec(fields)![1]!;
    const agent = /"agent_type" "([^"]+)"/.exec(fields)?.[1];
    const r = runBundled(["guard-schedule"], { cwd: tmpdir(), stdin: hookInput({ tool_name: tool, ...(agent === undefined ? {} : { agent_type: agent }), tool_input: { prompt: PROMPT } }) });
    assert.equal(String(r.code), at("exit"), r.stderr);
    assert.equal(r.stderr, r.code === 0 ? "" : DENY);
  });
});
