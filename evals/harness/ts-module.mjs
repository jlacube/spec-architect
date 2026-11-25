// Loader of a TypeScript module for eval case files, which Node runs as plain .mjs (C007-ADR-001 item 5): bundles the entry
// with the esbuild options of scripts/generate.mjs into build/evals/, one file per process and load, imports it and removes
// it. A build error (no esbuild, a syntax error, an import that does not resolve) stops the importing case file.
import { build } from "esbuild";
import { rmSync } from "node:fs";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = join(import.meta.dirname, "..", "..");
let loads = 0;

/** The exports of the TypeScript module at `entry` (absolute path). */
export async function loadTs(entry) {
  const outfile = join(ROOT, "build", "evals", `${basename(entry).replace(/\.ts$/, "")}-${process.pid}-${++loads}.mjs`);
  try {
    await build({ entryPoints: [entry], outfile, bundle: true, packages: "external", platform: "node", format: "esm", target: "node20", charset: "utf8", logLevel: "silent" });
    return await import(pathToFileURL(outfile).href);
  } finally {
    rmSync(outfile, { force: true });
  }
}
