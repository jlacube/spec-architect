// C020-TC-029 (C020-TS-129, C020-AC-108.2, C020-REQ-108, C020-REQ-110, C020-REQ-113): the wiring sections of gate-protocol and
// interview-protocol of each scheduling host count a gate decision, a round answer or a revision only through the question tool, one test
// per Examples row (rows from the spec): the pinned sentences of C020-IF-006 §1 and §4 points 1 to 4 for the host (rules.ts), and none
// of the forbidden lines (the next message after the text form as the answer, a typed number or label as a choice).
import { test } from "node:test";
import assert from "node:assert/strict";
import { examples } from "./rows.ts";
import {
  FORBIDDEN_IN_WIRING,
  GATE_COUNTS,
  GATE_NO_TOOL,
  GATE_TYPED,
  holds,
  QUESTION_TOOL,
  REVISE_ASK,
  REVISE_NO_TOOL,
  REVISE_RECORD,
  ROUND_COUNTS,
  ROUND_NO_TOOL,
  ROUND_TYPED,
  type SchedulingPackage,
  texts,
  wiringSection,
} from "./rules.ts";

const { header, rows } = examples("C020-TS-129");
rows.forEach((row, i) => {
  const pkg = row[header.indexOf("package")] as SchedulingPackage;
  test(`C020-TS-129 row ${i + 1} — the ${pkg} counts a gate decision, a round answer or a revision only through the question tool`, () => {
    const tool = QUESTION_TOOL[pkg];
    assert.ok(tool !== undefined, `no question tool for the ${pkg}`);
    const t = texts(pkg);
    const gate = wiringSection(t.gateSkill);
    const round = wiringSection(t.interviewSkill);
    for (const s of [GATE_COUNTS(tool), GATE_TYPED, GATE_NO_TOOL, REVISE_ASK(tool), REVISE_RECORD, REVISE_NO_TOOL]) assert.ok(holds(gate, s), `the gate wiring of the ${pkg} lacks: ${s}`);
    for (const s of [ROUND_COUNTS(tool), ROUND_TYPED, ROUND_NO_TOOL]) assert.ok(holds(round, s), `the interview wiring of the ${pkg} lacks: ${s}`);
    for (const [name, w] of [["gate", gate], ["interview", round]] as const)
      for (const line of w.split("\n")) for (const f of FORBIDDEN_IN_WIRING) assert.equal(f.test(line), false, `${name} wiring of the ${pkg}: ${line}`);
  });
});
