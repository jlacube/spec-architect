// C004-T-003 (C004-ADR-002 item 1, C004-IF-003 §2): the transcript folder per platform branch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { transcriptFolder } from "../../../src/io/paths.ts";

test("Windows: the repository root becomes the slug; CLAUDE_CONFIG_DIR when absolute", () => {
  const root = "C:\\Sandbox\\ClaudeCode\\Architect";
  assert.equal(transcriptFolder({}, root, "C:\\Users\\u", "win32"), "C:/Users/u/.claude/projects/C--Sandbox-ClaudeCode-Architect");
  assert.equal(transcriptFolder({ CLAUDE_CONFIG_DIR: "D:\\cfg" }, root, "C:\\Users\\u", "win32"), "D:/cfg/projects/C--Sandbox-ClaudeCode-Architect");
  assert.equal(transcriptFolder({ CLAUDE_CONFIG_DIR: "\\\\srv\\share\\cfg" }, root, "C:\\Users\\u", "win32"), "//srv/share/cfg/projects/C--Sandbox-ClaudeCode-Architect");
  assert.equal(transcriptFolder({}, "c:/my repo/x_y", "C:\\Users\\u", "win32"), "C:/Users/u/.claude/projects/C--my-repo-x-y", "drive upper-cased, every non-alphanumeric a dash");
});

test("Windows: a relative or drive-relative CLAUDE_CONFIG_DIR is ignored", () => {
  for (const v of ["cfg", "C:cfg", "\\cfg", ""]) {
    assert.equal(transcriptFolder({ CLAUDE_CONFIG_DIR: v }, "C:\\r", "C:\\Users\\u", "win32"), "C:/Users/u/.claude/projects/C--r", JSON.stringify(v));
  }
});

test("POSIX: absolute CLAUDE_CONFIG_DIR, else <home>/.claude; a relative value is ignored", () => {
  assert.equal(transcriptFolder({}, "/home/a/my.repo", "/home/a", "posix"), "/home/a/.claude/projects/-home-a-my-repo");
  assert.equal(transcriptFolder({ CLAUDE_CONFIG_DIR: "/cfg" }, "/r", "/home/a", "posix"), "/cfg/projects/-r");
  assert.equal(transcriptFolder({ CLAUDE_CONFIG_DIR: "cfg" }, "/r", "/home/a", "posix"), "/home/a/.claude/projects/-r");
});
