// Fixtures of the CHG-004 CLI scenarios: a workspace with change 002 (10-spec in review), a constitution whose
// `## Usage` section is set per case, a transcript folder under a temporary CLAUDE_CONFIG_DIR, and a run of the bundled
// CLI with the file-access log of access-log.mjs.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { normalisePath, transcriptFolder } from "../../../src/io/paths.ts";
import { findRepositoryRoot } from "../../../src/io/repo-root.ts";
import { repoRoot } from "../../helpers.ts";
import { makeWorkspace, minimalChange, runBundled, type Result } from "../cli/helpers.ts";
import { phaseHash, recordApproval } from "../../../src/gate/hash.ts";
import { changeMd } from "../workspace-fixtures.ts";

export const ACCESS_LOG_PRELOAD = pathToFileURL(join(repoRoot(), "tests", "integration", "chg004", "access-log.mjs")).href;

/** A constitution with a `## Version control` and a `## Usage` section; `usage` replaces the Usage section's body. */
export function constitution(o: { usage?: string | null; versionControlExtra?: string } = {}): string {
  const usage =
    o.usage === null
      ? ""
      : `## Usage\n\n${o.usage ?? "| Setting | Value |\n|---|---|\n| Read session usage | no |\n\n<!-- yes: the CLI reads session transcripts. -->\n"}\n`;
  return [
    "---",
    "id: CONSTITUTION",
    "artifact: constitution",
    "status: approved",
    "---",
    "# Constitution",
    "",
    "## Version control",
    "",
    "| Setting | Value |",
    "|---|---|",
    "| Commit `.sdd/` at each gate approval | no |",
    o.versionControlExtra ?? "",
    "",
    usage,
    "## Language & conventions",
    "",
    "English.",
    "",
  ].join("\n");
}

export const USAGE_TABLE = (value: string) => `| Setting | Value |\n|---|---|\n| Read session usage | ${value} |\n`;

export interface UsageWorkspace {
  root: string;
  /** Temporary CLAUDE_CONFIG_DIR. */
  config: string;
  /** The transcript folder of the workspace under `config`. */
  transcripts: string;
  cleanup: () => void;
}

/** Two sample main-session transcripts with `requests` requests in all, dated `day` (ISO date) from 10:05. */
export function writeSampleTranscripts(folder: string, requests = 10, day = "2026-11-20"): void {
  mkdirSync(folder, { recursive: true });
  const per = [Math.ceil(requests / 2), Math.floor(requests / 2)];
  per.forEach((n, s) => {
    const lines = [JSON.stringify({ type: "user", timestamp: `${day}T10:00:00.000Z`, sessionId: `s${s}`, message: { role: "user", content: "/architect:specify 002" } })];
    for (let i = 0; i < n; i++) {
      const t = `${day}T10:${String(5 + i).padStart(2, "0")}:00.000Z`;
      lines.push(
        JSON.stringify({
          type: "assistant",
          timestamp: t,
          sessionId: `s${s}`,
          message: { id: `msg_${s}_${i}`, model: "claude-opus-5-5", role: "assistant", content: [{ type: "text", text: "ok" }], usage: { input_tokens: 100, cache_creation_input_tokens: 20, cache_read_input_tokens: 500, output_tokens: 30 } },
        }),
      );
    }
    writeFileSync(join(folder, `session-${s}.jsonl`), lines.join("\n") + "\n");
  });
}

/**
 * Change 002 (full; the lint-clean change of minimalChange() renumbered) with 00-ideation approved and 10-spec in
 * review, the given constitution (null: no file), and a transcript folder with two sample transcripts.
 */
export function usageWorkspace(o: { constitution?: string | null; requests?: number } = {}): UsageWorkspace {
  const files: Record<string, string> = {};
  for (const [path, text] of Object.entries(minimalChange())) files[path.replace("/004-x/", "/002-x/")] = text.split("004").join("002");
  files[".sdd/002-x/00-ideation/ideation.md"] = "---\nid: C002-IDEA\nartifact: ideation\nstatus: approved\n---\n# Ideation\n\nThe idea.\n";
  if (o.constitution !== null) files[".sdd/_constitution/constitution.md"] = o.constitution ?? constitution();
  const ws = makeWorkspace(files);
  const dir = join(ws.root, ".sdd", "002-x");
  const hash = phaseHash(dir, "00-ideation").hash;
  writeFileSync(
    join(dir, "change.md"),
    changeMd({ nnn: "002", title: "x", phase: "10-spec", phases: { "00-ideation": { status: "approved", approved_hash: hash, approved_at: "2026-11-19", approved_by: "p01" }, "10-spec": { status: "in-review" } } }),
  );
  recordApproval(dir, "00-ideation", "2026-11-19");
  const config = mkdtempSync(join(tmpdir(), "sdd-claude-config-"));
  const transcripts = transcriptFolder({ CLAUDE_CONFIG_DIR: config }, findRepositoryRoot(ws.root));
  writeSampleTranscripts(transcripts, o.requests ?? 10);
  return {
    root: ws.root,
    config,
    transcripts,
    cleanup: () => {
      ws.cleanup();
      rmSync(config, { recursive: true, force: true });
    },
  };
}

export interface LoggedResult extends Result {
  /** Every path the CLI gave to a file-system function, resolved. */
  accessed: string[];
}

/** Runs the bundled CLI in the workspace with CLAUDE_CONFIG_DIR set and the file-access log on. */
export function runLogged(ws: UsageWorkspace, args: string[]): LoggedResult {
  const log = join(ws.config, "..", `${ws.config.split(/[\\/]/).pop()}-access.log`);
  writeFileSync(log, "");
  try {
    const env = {
      CLAUDE_CONFIG_DIR: ws.config,
      SDD_TEST_ACCESS_LOG: log,
      NODE_OPTIONS: [process.env["NODE_OPTIONS"], `--import ${ACCESS_LOG_PRELOAD}`].filter(Boolean).join(" "),
    };
    const r = runBundled(args, { cwd: ws.root, env });
    return { ...r, accessed: readFileSync(log, "utf8").split("\n").filter(Boolean) };
  } finally {
    rmSync(log, { force: true });
  }
}

const key = (p: string) => {
  const n = normalisePath(p);
  return process.platform === "win32" ? n.toLowerCase() : n;
};

/** The logged paths at or below `folder`. */
export function below(accessed: readonly string[], folder: string): string[] {
  const f = key(folder);
  return accessed.filter((p) => {
    const k = key(p);
    return k === f || k.startsWith(f + "/");
  });
}

export const recordExists = (ws: UsageWorkspace) => existsSync(join(ws.root, ".sdd", "usage.jsonl"));
