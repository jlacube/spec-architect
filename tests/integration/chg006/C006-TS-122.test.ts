// C006-TC-022 — verifies C006-TS-122 (C006-AC-108.1, C006-REQ-108): the shipped template is used when the override path
// holds no usable template.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { join, sep } from "node:path";
import { FULL, linkFolder, liteUpgrade, put, upgrade, written, type UpgradeWs } from "./upgrade-fixture.ts";

const HOUSE = "---\nhouse_style: csv\n---\n# House title\n";
const CONTEXT = "10-spec/10-context/problem-and-goals.md";
const STORIES = "10-spec/20-capabilities/CAP-01-export-to-csv/stories.md";

/** Writes the house template at `rel` and reads it back at its place. */
function house(ws: UpgradeWs, rel: string): void {
  put(ws.root, rel, HOUSE);
  assert.equal(readFileSync(join(ws.root, ...rel.split("/")), "utf8"), HOUSE);
}

const ROWS: [state: string, build: (ws: UpgradeWs) => void, file: string, line: string, titleEnd: string][] = [
  [
    "the house template only in the folder of the lite profile",
    (ws) => house(ws, `.sdd/_templates/lite/${CONTEXT}`),
    CONTEXT,
    "artifact: spec/context/problem-and-goals",
    "# Problem and goals",
  ],
  [
    "an empty folder at the override path",
    (ws) => {
      const folder = join(ws.root, ...`${FULL}/${CONTEXT}`.split("/"));
      mkdirSync(folder, { recursive: true });
      assert.deepEqual(readdirSync(folder), []);
    },
    CONTEXT,
    "artifact: spec/context/problem-and-goals",
    "# Problem and goals",
  ],
  [
    "10-spec/10-context as a link to a folder outside the override folder",
    (ws) => {
      put(ws.root, "house-context/problem-and-goals.md", HOUSE);
      linkFolder(ws, `${FULL}/10-spec/10-context`, "house-context");
      const path = join(ws.root, ...`${FULL}/${CONTEXT}`.split("/"));
      assert.equal(readFileSync(path, "utf8"), HOUSE);
      assert.ok(!realpathSync.native(path).startsWith(join(ws.root, ...FULL.split("/")) + sep));
    },
    CONTEXT,
    "artifact: spec/context/problem-and-goals",
    "# Problem and goals",
  ],
  [
    "the house template only under the folder name of the change",
    (ws) => house(ws, `${FULL}/${STORIES}`),
    STORIES,
    "artifact: spec/stories",
    ": user stories",
  ],
];

for (const [state, build, file, line, titleEnd] of ROWS) {
  test(`C006-TS-122 — ${state}: ${file} keeps the shipped lines`, () => {
    const ws = liteUpgrade();
    try {
      build(ws);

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
