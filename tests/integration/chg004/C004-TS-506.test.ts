// C004-TC-151 (C004-TS-506, C004-AC-504.1, C004-REQ-504): the post-write lint is unchanged. `plugins/architect/hooks/hooks.json` of the
// source plugin still registers `sdd hook post-write` on `PostToolUse` for Write and Edit (C001-REQ-705).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";

type Entry = { matcher?: string; hooks: { type: string; command: string }[] };

test("C004-TS-506 — hooks.json registers sdd hook post-write on PostToolUse for Write and Edit", () => {
  const file = join(repoRoot(), "plugins", "architect", "hooks", "hooks.json");
  const hooks = (JSON.parse(readFileSync(file, "utf8")) as { hooks: Record<string, Entry[]> }).hooks;
  const post = (hooks["PostToolUse"] ?? []).filter((e) => e.hooks.some((h) => h.type === "command" && /scripts\/sdd\.mjs" hook post-write$/.test(h.command)));
  assert.equal(post.length, 1, "one PostToolUse entry runs sdd hook post-write");
  const tools = post[0]!.matcher!.split("|");
  assert.ok(tools.includes("Write") && tools.includes("Edit"), `matcher ${post[0]!.matcher}`);
});
