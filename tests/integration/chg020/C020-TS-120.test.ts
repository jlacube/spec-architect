// C020-TC-020 (C020-TS-120, C020-REQ-106, C020-CON-03): `sdd guard-schedule` of the bundle fails closed, one test per Examples row: the
// exit code is 2 and never 3, and standard error is the GUARD-SCHEDULE-001 line with the tool, prompt and reason of the row. The text
// `not json`, inputs without a prompt and with the number 7, and `guard-schedule --bogus` with the input of the first row of C020-TS-118.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { runBundled } from "../cli/helpers.ts";
import { examples, hookInput } from "./rows.ts";

const ALLOWED = `Allowed: prompts that start with "[sdd-scheduled] ".`;
const conductor = (toolInput: Record<string, unknown>) => hookInput({ tool_name: "CronCreate", agent_type: "architect:sdd-conductor", tool_input: toolInput });
const t118 = examples("C020-TS-118");
const first = JSON.parse(t118.rows[0]![t118.header.indexOf("prompt")]!) as string;

/** The input of each row, by its first words. */
const INPUTS: [start: string, stdin: string][] = [
  ['the text "not json"', "not json"],
  ['a hook input for tool "CronCreate", "agent_type" "architect:sdd-conductor", no', conductor({ cron: "0 9 * * *" })],
  ['a hook input for tool "CronCreate", "agent_type" "architect:sdd-conductor", the number 7', conductor({ cron: "0 9 * * *", prompt: 7 })],
  ["the hook input of the first row of C020-TS-118", conductor({ cron: "0 9 * * *", prompt: first, recurring: false })],
];

const { header, rows } = examples("C020-TS-120");
rows.forEach((row, i) => {
  const at = (h: string) => row[header.indexOf(h)]!;
  test(`C020-TS-120 row ${i + 1} — ${at("input")}`, () => {
    const stdin = INPUTS.find(([start]) => at("input").startsWith(start))?.[1];
    assert.ok(stdin !== undefined, `no input for the row "${at("input")}"`);
    const r = runBundled(at("command").split(" ").slice(1), { cwd: tmpdir(), stdin });
    assert.equal(r.code, 2, r.stderr);
    const head = `GUARD-SCHEDULE-001: ${at("tool")} on ${JSON.stringify(at("prompt"))} denied — `;
    const reason = at("reason");
    if (reason.endsWith(" followed by the detail")) {
      const fixed = reason.slice(0, -" followed by the detail".length);
      assert.ok(r.stderr.startsWith(head + fixed + " "), r.stderr);
      assert.ok(r.stderr.endsWith(`. ${ALLOWED}\n`), r.stderr);
      assert.equal(r.stderr.split("\n").length, 2, r.stderr);
    } else assert.equal(r.stderr, `${head}${reason}. ${ALLOWED}\n`);
  });
});
