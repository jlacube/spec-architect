// C020-TC-021 (C020-TS-121, C020-AC-106.2, C020-REQ-106): the hook row of C020-IF-004. The third object of the PreToolUse array of
// plugins/architect/hooks/hooks.json is the CronCreate entry with its one command, and neither generated package holds a hook that names
// CronCreate or guard-schedule: no file of either package whose path names "hook" holds them (Copilot: install/hooks.template.json,
// hooks/tool-classes.json; OpenCode has no hooks). The six commands: tests/integration/cap11/TS-1122.test.ts; PLG-HOOK-001 runs in
// `npm run check`; tests/integration/cap03/package-hooks.test.ts is unchanged.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { repoRoot } from "../../helpers.ts";
import { generated } from "./rows.ts";

const SOURCE = join(repoRoot(), "plugins", "architect");

test("C020-TS-121 — the third PreToolUse object of hooks.json is the CronCreate entry of C020-IF-004", () => {
  const doc = JSON.parse(readFileSync(join(SOURCE, "hooks", "hooks.json"), "utf8")) as { hooks: Record<string, { matcher?: string; hooks: { type: string; command: string }[] }[]> };
  const third = doc.hooks["PreToolUse"]![2]!;
  assert.deepEqual(third, { matcher: "CronCreate", hooks: [{ type: "command", command: 'node "${CLAUDE_PLUGIN_ROOT}/scripts/sdd.mjs" guard-schedule' }] });
});

/** The files of a folder, by their path relative to it. */
function files(dir: string): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(dir, join(e.parentPath, e.name)).split("\\").join("/"));
}

for (const target of ["copilot", "opencode"] as const)
  test(`C020-TS-121 — no hook of the ${target} package names CronCreate or guard-schedule`, () => {
    generated(SOURCE, target, ({ code, stderr, dir }) => {
      assert.equal(code, 0, stderr.join("\n"));
      const hookFiles = files(dir).filter((f) => /hook/i.test(f));
      if (target === "copilot") assert.ok(hookFiles.includes("install/hooks.template.json"), hookFiles.join(", "));
      for (const f of hookFiles) {
        const text = readFileSync(join(dir, f), "utf8");
        for (const name of ["CronCreate", "guard-schedule"]) assert.equal(text.includes(name), false, `${name} in ${f}`);
      }
    });
  });
