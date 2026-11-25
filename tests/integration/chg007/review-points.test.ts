// Review points of C007-ADR-007: rules that the shipped texts state beside the words of the scenarios (CR-34 to CR-37).
// Cases 1 to 5: the planning skill (C007-TC-110 to C007-TC-114).
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, pluginText, states } from "./text-rule.ts";

const skill = (): string => body(pluginText("skills/planning/SKILL.md"));

test("C007-TC-110 — review point 1: the meaning of the covered tasks", () => {
  assert.ok(states(skill(), ["Covered tasks: in a full plan the tasks of the Tasks cell that are not dropped", "in a lite plan the tasks that are not dropped and whose results the Steps of the row use"]));
  assert.ok(states(skill(), ["last covered task", "of the covered tasks"]));
});

test("C007-TC-111 — review point 2: the archive task in the rule for After", () => {
  assert.ok(states(skill(), ["After names", "covered task", "comes last in the Ordered task list", "archive task left out unless it is the only covered task and the demo is an archive demo"]));
});

test("C007-TC-112 — review point 3: an archive demo whose archive task is no longer the only covered task", () => {
  assert.ok(states(skill(), ["revision", "archive demo", "no longer the only covered task", "replaced by another demo or by a demo exception", "ordinary form", "new carrier task"]));
});

test("C007-TC-113 — review point 4: a demo whose milestone or row then covers the archive task only", () => {
  assert.ok(states(skill(), ["revision", "then covers the archive task only", "replaced by an archive demo", "demo exception with another reason than foundation"]));
});

test("C007-TC-114 — review point 5: a row that becomes an exception with another reason than foundation", () => {
  assert.ok(states(skill(), ["revision", "becomes an exception with another reason than foundation", "loses its After", "former carrier task its step and entry"]));
});
