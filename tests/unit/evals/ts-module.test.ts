// C007-TC-124 — the loader of TypeScript modules for eval case files (evals/harness/ts-module.mjs; C007-ADR-001 item 5).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "../../helpers.ts";

const { loadTs } = (await import(pathToFileURL(join(repoRoot(), "evals", "harness", "ts-module.mjs")).href)) as { loadTs: (entry: string) => Promise<Record<string, unknown>> };
const BUILD = join(repoRoot(), "build", "evals");
const leftovers = (name: string): string[] => (existsSync(BUILD) ? readdirSync(BUILD).filter((f) => f.startsWith(`${name}-${process.pid}-`)) : []);

async function withEntry(name: string, text: string, body: (entry: string) => Promise<void>): Promise<void> {
  const dir = mkdtempSync(join(tmpdir(), "sdd-ts-module-"));
  try {
    const entry = join(dir, `${name}.ts`);
    writeFileSync(entry, text);
    await body(entry);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("C007-TC-124 — an entry is bundled, imported and removed; a second load is a module of its own", async () => {
  await withEntry("entry-ok", "interface A { n: number }\nconst a: A = { n: 41 };\nlet calls = 0;\nexport const value: number = a.n + 1;\nexport const next = (): number => ++calls;\n", async (entry) => {
    const one = await loadTs(entry);
    assert.equal(one["value"], 42);
    assert.deepEqual(leftovers("entry-ok"), []);
    const two = await loadTs(entry);
    (one["next"] as () => number)();
    assert.equal((two["next"] as () => number)(), 1);
    assert.deepEqual(leftovers("entry-ok"), []);
  });
});

test("C007-TC-124 — a syntax error and an import that does not resolve stop the load with their text", async () => {
  await withEntry("entry-syntax", "export const x: = 1;\n", async (entry) => {
    await assert.rejects(loadTs(entry), /Unexpected/);
    assert.deepEqual(leftovers("entry-syntax"), []);
  });
  await withEntry("entry-import", 'import { y } from "./absent.ts";\nexport const x = y;\n', async (entry) => {
    await assert.rejects(loadTs(entry), /Could not resolve "\.\/absent\.ts"/);
  });
});
