// C004-T-006 (C004-REQ-107; C004-IF-003 §4): the naming rule, `namedChange()`. Every Examples row of C004-TS-117 and
// C004-TS-166 is a case, then one case per row of the table of §4 item 2. A later revision of §4 replaces the function and
// this table together (C004-ADR-003).
import { test } from "node:test";
import assert from "node:assert/strict";
import type { ChangeState } from "../../../src/usage/history.ts";
import { namedChange } from "../../../src/usage/naming.ts";
import { promptFact } from "../../../src/usage/reader.ts";

const at = (h: number, m = 0) => Date.UTC(2026, 11, 1, h, m);
const prompt = (text: string, numbers: Iterable<string>, t = at(9, 20)) => promptFact({ type: "user", message: { content: text } }, t, new Set(numbers))!;
/** `a` active, `i` ideation, `s` spec, `p` plan approved. */
const state = (flags: string): ChangeState => ({ active: flags.includes("a"), approved: { "00-ideation": flags.includes("i"), "10-spec": flags.includes("s"), "20-plan": flags.includes("p") } });
const names = (text: string, changes: Record<string, string>) => namedChange(prompt(text, Object.keys(changes)), Object.keys(changes), (n) => state(changes[n]!));

for (const [text, change] of [
  ["go on", null],
  ["/architect:ideate 003", "003"],
  ["continue CHG-003", "003"],
  ["look at C003-REQ-101 again", "003"],
  ["compare 002 with 003", null],
] as const)
  test(`C004-TS-117: "${text}" names ${change ?? "no change"}`, () => assert.equal(names(text, { "002": "ai", "003": "a" }), change));

/** The changes of C004-TS-166 by the time they are created: before it they are not active. */
const CREATED: Record<string, number> = { "001": at(8), "002": at(8, 30), "003": at(9, 22), "004": at(10) };
const stateOf = (n: string, t: number): ChangeState => ({ ...state(n === "002" ? "ai" : "a"), active: CREATED[n]! <= t });
for (const [others, changes, change] of [
  ["no other change", ["002", "003"], "003"],
  ["change 001, created at 08:00, qualifies too", ["001", "002", "003"], null],
  ["change 004, created at 10:00, does not exist yet", ["002", "003", "004"], "003"],
] as const)
  test(`C004-TS-166: "/architect:ideate" at 09:30, ${others}: names ${change ?? "no change"}`, () => {
    assert.equal(namedChange(prompt("/architect:ideate", changes, at(9, 30)), changes, stateOf), change);
    assert.equal(namedChange(prompt("/architect:new export to CSV", changes, at(9, 20)), changes, stateOf), null);
    assert.equal(namedChange(prompt("/architect:specify 002", changes, at(9, 10)), changes, stateOf), "002");
  });

test("a phase command without a number takes the one change that qualifies by the table of §4 item 2", () => {
  const all = { "001": "a", "002": "ai", "003": "ais", "004": "aisp" };
  assert.equal(names("/architect:ideate", all), "001");
  assert.equal(names("/architect:specify", all), "002");
  assert.equal(names("/architect:plan", all), "003");
  assert.equal(names("/architect:revise spec", all), null, "four active changes");
  assert.equal(names("/architect:revise spec", { "003": "ais", "004": "isp" }), "003", "004 is not active");
  assert.equal(names("/architect:plan", { "002": "ai" }), null, "none qualifies");
});

test("/architect:new names a change by number only; a prompt that names two changes takes none, a phase command included", () => {
  assert.equal(names("/architect:new export to CSV", { "001": "a" }), null);
  assert.equal(names("/architect:new follow-up of 001", { "001": "a" }), "001");
  assert.equal(names("/architect:plan 002 or 003", { "002": "ai", "003": "ais" }), null);
});

test("a number of no change of the workspace names nothing, so a phase command still takes its single change", () => {
  assert.equal(names("/architect:ideate 009", { "001": "a", "002": "ai" }), "001");
});

test("the state is asked for phase commands without a number only, at the prompt's time", () => {
  const asked: [string, number][] = [];
  const spy = (n: string, t: number) => (asked.push([n, t]), state("a"));
  for (const text of ["go on", "/architect:new x", "/architect:ideate 002", "002"]) namedChange(prompt(text, ["002"]), ["002"], spy);
  assert.deepEqual(asked, []);
  namedChange(prompt("/architect:ideate", ["002"]), ["002"], spy);
  assert.deepEqual(asked, [["002", at(9, 20)]]);
});
