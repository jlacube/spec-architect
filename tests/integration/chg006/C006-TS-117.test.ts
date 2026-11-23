// C006-TC-017 — verifies C006-TS-117 (C006-AC-107.1, C006-REQ-107): the interview-protocol skill of the source plugin
// numbers rounds per log file, and keeps the fatigue-guard sentence.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "../../helpers.ts";

test("C006-TS-117 — interview-protocol SKILL.md: rounds numbered from 1 per log file", () => {
  const lines = readFileSync(join(repoRoot(), "plugins", "architect", "skills", "interview-protocol", "SKILL.md"), "utf8").split(/\r?\n/);
  assert.ok(lines.some((l) => l.includes("numbered from 1 per log file")), "a line numbers rounds per log file");
  assert.ok(!lines.some((l) => l.includes("numbered from 1 per phase")), "no line numbers rounds per phase");
  assert.ok(lines.some((l) => l.includes("Count rounds per phase")), "the fatigue-guard sentence is present");
});
