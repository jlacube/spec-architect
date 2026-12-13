// C018-TC-023 (C018-TS-123, C018-AC-105.3, C018-REQ-105): the Serena step of the doctor (and of init) stays allowed: step 1 of
// plugins/architect/commands/doctor.md, read from the file, given by the agent architect:sdd-conductor to `sdd guard-bash` of the built
// bundle, with CLAUDE_PLUGIN_DATA naming {outside}/fx-data in the environment of the hook.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { guardFixture } from "../../guards/forms.ts";
import { repoRoot } from "../../helpers.ts";

const { fill } = guardFixture();

test("C018-TS-123 — step 1 of the doctor, `sdd serena-config \"${CLAUDE_PLUGIN_DATA}\"`, passes the bash hook of the bundle", () => {
  const text = readFileSync(join(repoRoot(), "plugins", "architect", "commands", "doctor.md"), "utf8");
  const step = /^1\. .*?`([^`]+)`/m.exec(text);
  assert.ok(step, "step 1 of doctor.md names a command");
  const command = step[1]!;
  assert.match(command, /^sdd serena-config /);
  const input = JSON.stringify({ session_id: "s", hook_event_name: "PreToolUse", cwd: fill("{repo}"), agent_type: "architect:sdd-conductor", tool_name: "Bash", tool_input: { command } });
  const r = spawnSync(process.execPath, [join(repoRoot(), "plugins", "architect", "scripts", "sdd.mjs"), "guard-bash"], {
    input,
    encoding: "utf8",
    env: { ...process.env, CLAUDE_PLUGIN_DATA: fill("{outside}/fx-data") },
  });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
