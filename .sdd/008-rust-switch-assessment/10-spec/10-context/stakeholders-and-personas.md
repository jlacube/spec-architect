---
id: "C008-SPEC-CTX-02"
artifact: spec/context/personas
change: "CHG-008"
phase: 10-spec
status: draft
---
# Stakeholders and personas

Persona numbers keep the meaning they have in CHG-001
(`.sdd/_archive/001-architect-agent-suite/10-spec/10-context/stakeholders-and-personas.md`) and CHG-002
(`.sdd/_archive/002-multi-platform-targets/10-spec/10-context/stakeholders-and-personas.md`); the base descriptions stay
there. Each section below records only what CHG-008 adds. Evidence references follow `current-state.md`.

## P-01 — Spec owner, maintainer and decider (primary)

| Attribute | Value |
|---|---|
| Base | CHG-001 P-01 (spec owner, sole approver of gates, waivers, profile and scope); CHG-002 P-01 (maintainer of the source plugin) |
| In CHG-008 | Sets the decision criteria of the report at G2 (C008-US-401) and records the go/no-go on the report (C008-US-404); chose the full Rust rewrite as working route against the analysis' recommendation (C008-DEC-001); fluent in Rust (Q-skills-01, C008-AS-03); accepts a one-time download of a platform binary (Q-packaging-01) |
| Environment | REF-WIN with Defender on (C008-CON-04); Node v22.13.0 (spec evidence E-35); Rust toolchain and Bun versions recorded by the plan (ideation §11) |
| Goals | No Node prerequisite, faster hooks, a more robust runtime (Q-goals-01), at a cost one maintainer can carry (ideation §2) |
| Pain points | No measurement of either route on this runtime (ideation §2); a guard process started on every Write, Edit, NotebookEdit, Bash and PowerShell call (ideation survey E-3) |
| Authority | Unchanged: only P-01 approves gates and records the go/no-go |

## P-02 — Implementer

| Attribute | Value |
|---|---|
| Base | CHG-001 P-02 |
| In CHG-008 | Builds the spike crate, the parity driver and the measurement runs, runs them on REF-WIN and the GitHub-hosted runners, and writes the assessment report from `20-plan/handoff.md` (ideation §5, hand-over). No CHG-008 story is written for P-02: the stories state what P-01 needs from that work |

## P-03 — Adopter

| Attribute | Value |
|---|---|
| Base | CHG-001 P-03, on one of the hosts of CHG-002 |
| In CHG-008 | Works on Windows, macOS or Linux, on x64 or arm64; needs Node 20 or later today for `sdd`, the hooks and `sdd-mcp` (ideation survey E-6). Nothing ships to P-03 in this change (C008-NG-03), so no story is written for P-03; P-03's needs enter as the value of the stories and as inputs of the report: the time of every guarded call (C008-CAP-02), the size of a platform binary (C008-US-204), the behaviour of unsigned binaries on Windows (C008-US-303) and no call let through when the guard cannot start (C008-US-302) |
| Constraints | May run Windows with Smart App Control on, or under policies that block unsigned executables (C008-R-001 §D) |

## P-04 — Validator and P-05 — Workspace agent

Unchanged (CHG-001 file). The `.sdd/` format and the shipped guards do not change in this change (C008-CON-01). No
CHG-008 story is written for them.

## Stakeholder map

| Stakeholder | Interest | Influence | Engagement |
|---|---|---|---|
| P-01 | A decision on figures; the cost of a port | Decides | G2 (decision criteria), G3, the go/no-go record (C008-US-404) |
| P-02 | A plan that names the arms, the corpora and the measures precisely | Indirect | Hand-off of CHG-008 |
| P-03 on Windows, macOS or Linux | No Node prerequisite; guarded calls no slower; no safety hole | Low now (nothing ships) | Inputs of the report; the migration change on a go |
| Anthropic (Claude Code) | None directly | Constraints: hook exec and shell forms, `${CLAUDE_PLUGIN_ROOT}`, a plugin copied into the cache at every version, no per-platform binary selection; behaviour of a PreToolUse hook that fails to start or times out not documented (C008-R-001 §A, follow-up questions) | C008-US-301, C008-US-302 |
| GitHub (Copilot CLI, Copilot VS Code) | None directly | Constraints: Copilot CLI hook fields `exec` and `args`, `bash`, `powershell`, `command`, and hook timeouts that fail open for every event, `preToolUse` included (C008-R-001 §B); an exit 2 observed as a blocked call (spec evidence E-38); Copilot CLI is not a target (C002-NG-01) but runs the Copilot guard hooks (C002-REQ-308); on Copilot VS Code the guard runs inside the sdd MCP server (glossary, "Copilot hooks fallback") | C008-US-301, C008-US-302 |
| OpenCode maintainers | None directly | Constraint: OpenCode reaches the guard only through the sdd-mcp server (ideation survey E-11, E-12, §7) | Stretch probe C008-US-305 |
| Microsoft (Defender, SmartScreen, Smart App Control) | None directly | Constraints: unsigned files start with no reputation; Smart App Control blocks unsigned files without a positive reputation; machine-learning detections reported on Rust binaries (C008-R-001 §D) | C008-US-303 |
| Rust crate authors, Bun maintainers | None directly | Constraints: crate maturity and licences (C008-R-002); Bun's Node compatibility on Windows (ideation §9 row 4) | C008-US-104, C008-US-201 |
