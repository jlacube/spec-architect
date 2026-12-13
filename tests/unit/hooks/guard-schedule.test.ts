// C020-TC-040 (C020-TS-118, C020-TS-119, C020-IF-004): decideSchedule() in process, one test per Examples row of C020-TS-118 and of
// C020-TS-119, rows read from the spec; the deny line of the row "has no prefix" compared byte for byte; the row of 250 characters built
// here. The decision reads no file and starts no process. Steps 1 and 4 of "Decision" have a test each.
import { test } from "node:test";
import assert from "node:assert/strict";
import { decideSchedule } from "../../../src/hooks/guard-schedule.ts";
import { parseHookInput } from "../../../src/hooks/input.ts";
import { examples } from "../../integration/chg020/rows.ts";

/** The input of a PreToolUse hook as Claude Code sends it, through parseHookInput(). */
const input = (fields: Record<string, unknown>) => parseHookInput(JSON.stringify({ session_id: "s", hook_event_name: "PreToolUse", cwd: "C:/x", ...fields }));

const t118 = examples("C020-TS-118");
const cell118 = (row: string[], h: string) => row[t118.header.indexOf(h)]!;
// The row "has no prefix" gives the whole line; its reason serves every other refused row.
const noPrefix = t118.rows.find((r) => cell118(r, "case") === "has no prefix")!;
const LINE = /^is the line '(.*)'$/.exec(cell118(noPrefix, "stderr"))![1]!;
const REASON = LINE.slice(LINE.indexOf(" denied — ") + " denied — ".length, LINE.lastIndexOf(". Allowed: "));
const ALLOWED = LINE.slice(LINE.lastIndexOf(". Allowed: ") + ". Allowed: ".length);
const lineFor = (prompt: string) => `GUARD-SCHEDULE-001: CronCreate on ${JSON.stringify(prompt.length > 200 ? prompt.slice(0, 200) + "…" : prompt)} denied — ${REASON}. Allowed: ${ALLOWED}`;

t118.rows.forEach((row, i) => {
  test(`C020-TS-118 row ${i + 1} — a prompt that ${cell118(row, "case")}`, () => {
    const cell = cell118(row, "prompt");
    const prompt = cell === '250 times "a"' ? "a".repeat(250) : (JSON.parse(cell) as string);
    const d = decideSchedule(input({ tool_name: "CronCreate", agent_type: "architect:sdd-conductor", tool_input: { cron: "0 9 * * *", prompt, recurring: false } }));
    if (cell118(row, "exit") === "0") assert.deepEqual(d, { allow: true });
    else {
      assert.equal(d.allow, false);
      if (!d.allow) assert.equal(d.message, row === noPrefix ? LINE : lineFor(prompt));
    }
  });
});

const t119 = examples("C020-TS-119");
t119.rows.forEach((row, i) => {
  const cell = (h: string) => row[t119.header.indexOf(h)]!;
  test(`C020-TS-119 row ${i + 1} — ${cell("caller")}`, () => {
    const fields = cell("fields");
    const tool = /tool "([^"]+)"/.exec(fields)![1]!;
    const agent = /"agent_type" "([^"]+)"/.exec(fields)?.[1];
    const d = decideSchedule(input({ tool_name: tool, ...(agent === undefined ? {} : { agent_type: agent }), tool_input: { prompt: "Remind me to stretch." } }));
    if (cell("exit") === "0") assert.deepEqual(d, { allow: true });
    else {
      assert.equal(d.allow, false);
      if (!d.allow) assert.equal(d.message, lineFor("Remind me to stretch."));
    }
  });
});

test("step 1: an input that is no JSON object is denied with tool `tool call` and prompt `(unknown prompt)`", () => {
  const d = decideSchedule(null);
  assert.equal(d.allow, false);
  if (!d.allow) assert.equal(d.message, `GUARD-SCHEDULE-001: tool call on "(unknown prompt)" denied — the hook input is not a JSON object. Allowed: ${ALLOWED}`);
});

test("step 4: a prompt that is no string is denied with prompt `(no prompt)`", () => {
  for (const toolInput of [{}, { prompt: 3 }, { prompt: null }]) {
    const d = decideSchedule(input({ tool_name: "CronCreate", agent_type: "architect:sdd-conductor", tool_input: toolInput }));
    assert.equal(d.allow, false);
    if (!d.allow) assert.equal(d.message, `GUARD-SCHEDULE-001: CronCreate on "(no prompt)" denied — the tool input has no prompt. Allowed: ${ALLOWED}`);
  }
});
