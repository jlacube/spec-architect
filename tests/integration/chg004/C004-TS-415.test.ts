// C004-TC for C004-TS-415 (C004-AC-405.1, C004-REQ-405): the pack of a first-pass fix round against the review baseline.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fixRoundEdits, mustRun, pack, packFiles, specFixture, writeCriticReport } from "./change-fixture.ts";

const CAP = "10-spec/20-capabilities/CAP-01-export";

test("C004-TS-415 — pack of a first-pass fix round", () => {
  const f = specFixture();
  try {
    writeCriticReport(f);
    mustRun(f, "review-baseline", "001", "10-spec");
    fixRoundEdits(f);
    const p = pack(f, "review");
    assert.equal(packFiles(f).length, 1);
    assert.equal(f.read("packs/.gitignore"), "*\n");

    // Changed IDs: the text, the file and the line of each.
    const changed = p.entries(1);
    assert.deepEqual([...changed.keys()], ["C001-TS-103", "C001-AC-101.1", "C001-REQ-101"]);
    assert.equal(changed.get("C001-REQ-101")!.head, `\`C001-REQ-101\` — \`${CAP}/requirements.md:6\``);
    assert.match(changed.get("C001-REQ-101")!.text!, /^### C001-REQ-101 — Retention\n- \*\*Pattern:\*\* ubiquitous\n- \*\*Statement:\*\* THE exporter SHALL hold an export file 30 days\./);
    assert.equal(changed.get("C001-AC-101.1")!.head, `\`C001-AC-101.1\` — \`${CAP}/acceptance.md:6\``);
    assert.match(changed.get("C001-AC-101.1")!.text!, /^#### C001-AC-101\.1 — Criterion\n[\s\S]*Scenario: C001-TS-101 — s[\s\S]*Scenario: C001-TS-103 — another/);
    assert.match(changed.get("C001-TS-103")!.head, new RegExp(`^\`C001-TS-103\` — \`${CAP}/acceptance\\.md:\\d+\`$`));
    assert.match(changed.get("C001-TS-103")!.text!, /^```gherkin\nScenario: C001-TS-103 — another\n {2}Given a\n {2}When b\n {2}Then d\n```$/);
    // The removed ID, without text and without its linked IDs.
    assert.match(p.section(1), /### Removed\n- `C001-REQ-102`\n/);
    assert.equal(changed.get("C001-REQ-102")?.text, undefined);

    // Linked IDs: text, file and line.
    const linked = p.entries(3);
    for (const [id, file] of [
      ["C001-US-101", `${CAP}/stories.md`],
      ["C001-TS-101", `${CAP}/acceptance.md`],
      ["C001-NFR-101", "10-spec/30-nfr/nfr.md"],
      ["C001-DOD-001", "10-spec/70-dod.md"],
    ] as const) {
      const e = linked.get(id);
      assert.ok(e, `${id} in section 3: ${[...linked.keys()].join(", ")}`);
      assert.match(e.head, new RegExp(`^\`${id}\` — \`${file.replace(/\./g, "\\.")}:\\d+\` — linked to \`C001-`));
      assert.ok(e.text?.includes(id), `${id} has its text`);
    }
    assert.match(linked.get("C001-TS-101")!.head, /— linked to `C001-AC-101\.1`$/);

    // Findings: the open ones only.
    const findings = p.entries(4);
    assert.deepEqual([...findings.keys()], ["CR-1", "CR-2"]);
    assert.match(findings.get("CR-1")!.head, /^`CR-1` — major — `10-spec\/90-critic-report\.md:\d+`$/);
    assert.match(findings.get("CR-1")!.text!, /^### CR-1 — Retention period unclear\n- \*\*Severity:\*\* major\n/);
    assert.match(findings.get("CR-2")!.head, /^`CR-2` — minor — /);

    // Not the text of an ID that is linked to no changed ID, nor of one linked only to the removed ID.
    for (const id of ["C001-NFR-102", "C001-DOD-002"]) {
      assert.ok(!p.text.includes(`\`${id}\` — \``), `${id} has an entry`);
      for (const n of [1, 2, 3, 4] as const) for (const e of p.entries(n).values()) assert.ok(!(e.text ?? "").startsWith(`### ${id}`) && !(e.text ?? "").startsWith(`| ${id} |`), `${id} text`);
    }
  } finally {
    f.cleanup();
  }
});
