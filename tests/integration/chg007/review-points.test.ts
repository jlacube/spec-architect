// Review points of C007-ADR-007: rules that the shipped texts state beside the words of the scenarios (CR-34 to CR-37).
// Cases 1 to 5: the planning skill (C007-TC-110 to C007-TC-114). Cases 6 to 9: the plan rubric (C007-TC-115 to C007-TC-118).
import { test } from "node:test";
import assert from "node:assert/strict";
import { body, itemsWith, pluginText, rubricItems, section, states } from "./text-rule.ts";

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

// Supporting test, no case of C007-ADR-007: P-01's answer of 2026-11-25 to the second stop of case F (docs/chg007-evidence.md).
test("C007-T-008 — the tasks of the first slice: set-up in its first task, none for one layer alone", () => {
  assert.ok(states(skill(), ["tasks of the first milestone or checkpoint row", "Set-up belongs to its first task", "no task of it builds one layer alone"]));
});

const rubric = (): string => section(body(pluginText("skills/critique-rubrics/SKILL.md")), "Rubric — plan");
/** The item of C007-TS-209. */
const demoRunItem = (): string[] => itemsWith(rubricItems(rubric()), ["demo run", "last covered task", "Ordered task list", "handoff.md", "archive demo"]);

test("C007-TC-115 — review point 6: the last covered task is the one that After names", () => {
  assert.equal(itemsWith(demoRunItem(), ["each demo run written into its last covered task in that list, which its After names", "an After that names another task", "A finding names the milestone or the row"]).length, 1);
});

test("C007-TC-116 — review point 7: the n/a of a plan without a row that has Steps", () => {
  assert.equal(itemsWith(demoRunItem(), ["n/a when no row has Steps: the plan has no demo run"]).length, 1);
});

test("C007-TC-117 — review point 8: the archive task for an archive demo only", () => {
  assert.equal(itemsWith(demoRunItem(), ["archive task left out unless it is the only covered task and the demo is an archive demo; any other demo run in the archive task is a finding"]).length, 1);
});

test("C007-TC-118 — review point 9: the section names neither the glossary nor an interface contract nor another skill", () => {
  const text = rubric().toLowerCase();
  for (const word of ["glossary", "-if-", "contract", "skill", "planning"]) assert.ok(!text.includes(word), word);
});

// Supporting test, no case of C007-ADR-007: the first round of the blind review (docs/chg007-evidence.md, C007-DOD-004).
test("C007-T-015 — the item on demo exceptions does not count what the smallest check of a set-up starts and shows", () => {
  assert.equal(itemsWith(rubricItems(rubric()), ["each demo exception", "smallest check", "a set-up adds so that its smallest check can start something", "such as a usage line", "is no such thing"]).length, 1);
});
