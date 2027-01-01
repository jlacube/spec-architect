// C020-TC-037 (C020-TS-137, C021-AC-103.1, C021-REQ-103): the revise command of each package runs `sdd change revise` only after the
// confirmation that the wiring section of gate-protocol for its host asks for, one test per Examples row (rows from the spec): the pinned
// step (rules.ts) stands before the step that runs `sdd change revise` and names no host and no tool; the Claude Code and Copilot gate
// wiring asks for the confirmation through its question tool (C020-TS-129); the OpenCode wiring files are those of B (C020-TS-132).
import { test } from "node:test";
import assert from "node:assert/strict";
import { examples } from "./rows.ts";
import { flat, holds, OPENCODE_WIRING_AT_B, type Package, QUESTION_TOOL, REVISE_ASK, REVISE_STEP, texts, wiringHash, wiringSection } from "./rules.ts";

test("C020-TS-137 — the step names no host and no tool of a host", () => {
  for (const name of ["Claude Code", "Copilot", "OpenCode", "AskUserQuestion", "askQuestions", "ask_user", "`question`"]) assert.equal(REVISE_STEP.includes(name), false, name);
});

const { header, rows } = examples("C020-TS-137");
rows.forEach((row, i) => {
  const pkg = row[header.indexOf("package")] as Package;
  test(`C020-TS-137 row ${i + 1} — the revise command of the ${pkg} runs sdd change revise only after the confirmation`, () => {
    const t = texts(pkg);
    const command = flat(t.reviseCommand);
    const step = command.indexOf(flat(REVISE_STEP));
    assert.ok(step >= 0, `the revise command of the ${pkg} lacks the step`);
    const run = command.indexOf("Run `sdd change revise");
    assert.ok(run > step, "the step stands before the step that runs sdd change revise");
    if (pkg === "OpenCode package") {
      for (const [name, hash] of Object.entries(OPENCODE_WIRING_AT_B)) assert.equal(wiringHash(name), hash, name);
      assert.equal(/Keep approved/.test(wiringSection(t.gateSkill)), false, "the OpenCode wiring asks for no confirmation");
    } else assert.ok(holds(wiringSection(t.gateSkill), REVISE_ASK(QUESTION_TOOL[pkg])), `the gate wiring of the ${pkg} asks for the confirmation`);
  });
});
