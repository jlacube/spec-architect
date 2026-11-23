// C006-TC-021 — verifies C006-TS-121 (C006-AC-108.1, C006-REQ-108): a file without an override keeps the lines of the
// shipped template at the upgrade to full.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { addPlanLine, HOUSE_EDITS, liteUpgrade, overrideCopy, upgrade, written } from "./upgrade-fixture.ts";

type Row = [file: string, line: string, titleEnd: string];
const STRATEGY = "20-plan/10-strategy.md";
const CAP = "10-spec/20-capabilities/CAP-01-export-to-csv";

const FILES: Row[] = [
  ["10-spec/00-index.md", "artifact: spec/index", "Specification index"],
  ["10-spec/10-context/problem-and-goals.md", "artifact: spec/context/problem-and-goals", "# Problem and goals"],
  [`${CAP}/stories.md`, "artifact: spec/stories", ": user stories"],
  [`${CAP}/requirements.md`, "artifact: spec/requirements", " — Requirements"],
  [`${CAP}/acceptance.md`, "artifact: spec/acceptance", " — Acceptance criteria and scenarios"],
  ["10-spec/30-nfr/nfr.md", "artifact: spec/nfr", " — Non-functional requirements"],
  ["10-spec/40-domain/domain-model.md", "artifact: spec/domain-model", " — Domain model"],
  ["10-spec/50-interfaces/README.md", "artifact: spec/interfaces-registry", " — Interface registry"],
  ["10-spec/60-architecture/architecture.md", "artifact: spec/architecture", " — Architecture"],
  ["10-spec/70-dod.md", "artifact: spec/dod", " — Definition of Done"],
  ["20-plan/00-index.md", "artifact: plan/index", " — Plan index"],
  [STRATEGY, "artifact: plan/strategy", " — Strategy"],
  ["20-plan/60-test-plan.md", "artifact: plan/test-plan", " — Test plan"],
  ["20-plan/70-risks.md", "artifact: plan/risks", " — Risks"],
];

function run(overrides: string, [file, line, titleEnd]: Row): void {
  test(`C006-TS-121 — ${overrides}: ${file} keeps the shipped lines`, () => {
    const ws = liteUpgrade();
    try {
      addPlanLine(ws);
      if (overrides === "no file") assert.ok(!existsSync(join(ws.root, ".sdd", "_templates", "full")));
      else overrideCopy(ws, STRATEGY, ...HOUSE_EDITS);

      const r = upgrade(ws);
      assert.equal(r.code, 0, r.stderr);
      const w = written(ws, file);
      assert.ok(w.frontmatter.includes(line), w.text);
      assert.ok(!w.frontmatter.includes("house_style: csv"), w.text);
      assert.ok(w.title?.endsWith(titleEnd), w.text);
    } finally {
      ws.cleanup();
    }
  });
}

for (const row of FILES.filter(([file]) => file !== STRATEGY)) run(`only the override of ${STRATEGY}`, row);
for (const row of FILES) run("no file", row);
