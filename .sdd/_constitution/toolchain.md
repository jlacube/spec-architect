---
id: TOOLCHAIN
artifact: constitution/toolchain
change: none
phase: constitution
status: draft
---

# Toolchain record

Recorded 2026-12-30 by the cartographer during `/architect:doctor`, and checked again the same
day, at commit `f0f22341a7da5b89878f420827b0a1c551cbaf75`. At that check the tracked files
`.sdd/SDD.md`, `.sdd/registry.json` and this record had uncommitted changes.

`~` stands for the user profile folder. Versions are the output of the check's version calls. Paths
come from a file search (see Notes).

| Tool | Detected | Version | Path or endpoint | Fallback in use |
|---|---|---|---|---|
| node | yes | `v22.13.0` (minimum 20: met) | `~\.nvm\versions\node\v22.13.0\bin\node.exe` (file search; folder name matches the version) | none needed |
| git | yes | `git version 2.45.1.windows.1` | under `C:\Program Files\Git` (file search; which executable PATH finds first: not established) | none needed |
| Claude Code | yes | `2.1.358 (Claude Code)` (minimum 2.1.295: met) | `~\.local\bin\claude.exe` (file search; not confirmed as the binary that answered) | none needed |
| ripwire | **no** | `ripwire --version` exit 127: `ripwire: command not found` (minimum 0.6.x: not met) | none | `serena → lsp → grep` |
| Serena | yes | `Serena 1.7.0` (minimum 1.7.x: met) | `~\.local\bin\serena.exe` (file search); MCP server `serena`, launched by the plugin's `.mcp.json` through `sdd serena-launch` | none needed (else `lsp → grep`) |
| ast-grep | yes | `ast-grep 0.42.3` | on PATH (`ast-grep --version` answers); folder not established | none needed (else `grep`) |
| Context7 | yes | - | `https://mcp.context7.com/mcp` | none needed (else `WebSearch/WebFetch`) |
| DeepWiki | yes | - | `https://mcp.deepwiki.com/mcp` | none needed (else `WebFetch` of the repository) |

## Notes

- The first run reports that `command -v <tool>` was denied for all six command-line tools with
  `GUARD-BASH-001: ... command ... is not on the allowlist`. The check did not retry it. PATH order
  is therefore not established for any tool.
- Other binaries seen by the file search: `~\.nvm\versions\node\v18.3.0\bin\node.exe` (below the
  node minimum); several `git.exe` files inside the one Git install (`bin`, `cmd`, `mingw64\bin`,
  `mingw64\libexec\git-core`). The search was not exhaustive.
- Serena: the first run reports that the tools loaded and `get_symbols_overview` answered. The
  check made no Serena tool call. The version is the one of the command-line binary; the version of
  the running MCP server was not probed.
- Context7 and DeepWiki: outcome of the researcher's probe of 2026-12-30 (`ok` for both). The
  cartographer made no call to either.
- ripwire is absent, so ripwire header disclosures do not apply; evidence carries
  `ripwire absent (exit 127)` as its fallback disclosure.
