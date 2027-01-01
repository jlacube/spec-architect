// C021-TC-006 — verifies C021-TS-106 (C021-AC-101.1, C021-REQ-101): without a transcript folder, `estimate` and `gate show` say that the
// suspended window is not measured. The workspace of C021-TS-102 (`targetFixture()`) without its transcript folder; one case per row.
import { test } from "node:test";
import assert from "node:assert/strict";
import { targetFixture } from "./correction-fixture.ts";

const NOT_MEASURED = "Measured (open window since 2026-12-01 09:00): not measured";

for (const command of [["estimate"], ["gate", "show"]]) {
  test(`C021-TS-106: no transcript folder, sdd ${command.join(" ")} 001 20-plan: WARN-CLI-002 and "not measured"`, () => {
    const f = targetFixture({ transcripts: false });
    try {
      const r = f.sdd(...command, "001", "20-plan");
      assert.equal(r.code, 0, r.stdout + r.stderr);
      const out = r.stdout + r.stderr;
      assert.match(out, /WARN-CLI-002/);
      assert.ok(out.includes(f.transcripts), `names ${f.transcripts}: ${out}`);
      assert.deepEqual(r.stdout.split("\n").filter((l) => l.startsWith("Measured")), [NOT_MEASURED], r.stdout);
      const targets = r.stdout.split("\n").filter((l) => /\(C004-NFR-10[123]\)/.test(l));
      if (command[0] === "estimate") assert.deepEqual(targets, [], "no line names C004-NFR-101 to C004-NFR-103");
      else {
        assert.equal(targets.length, 3, r.stdout);
        const [total, time, calls] = ["C004-NFR-101", "C004-NFR-102", "C004-NFR-103"].map((n) => targets.find((l) => l.includes(`(${n})`))!);
        assert.match(total!, /: 15,000,000 · /);
        assert.match(time!, /: 6 h 20 min · /);
        assert.match(calls!, /: 230 · /);
        for (const l of targets) assert.ok(l.includes("open window not measured"), l);
      }
    } finally {
      f.cleanup();
    }
  });
}
