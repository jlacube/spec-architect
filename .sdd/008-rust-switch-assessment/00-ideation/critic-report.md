---
artifact: critic-report
change: CHG-008
phase: 00-ideation
reviewed_ids: all
---
# Critic report — CHG-008 00-ideation

Paths without a folder prefix are relative to `.sdd/008-rust-switch-assessment/00-ideation/`; paths that start with `.sdd/` or
`plugins/` are from the repository root. `sdd lint 008 --phase 00-ideation --json` reports 0 errors, 0 warnings, 0 infos.
Read: `ideation.md`, `questions-log.md`, R-001 to R-003, `evidence/baseline-survey.md`, both options analyses, DEC-001 and DEC-002,
`../change.md`; for checks also `.sdd/_constitution/constitution.md`, `plugins/architect/hooks/hooks.json` and E-35 of
`.sdd/004-cost-and-token-efficiency/00-ideation/evidence/baseline-survey.md`. P-01's choice of the full Rust rewrite against the
recommendation is P-01's decision and not a finding; only its record was checked.

## Summary
| blocker | major | minor |
|---|---|---|
| 0 | 3 | 7 |

## Findings

### CR-1 — GOAL-1 allows only a decision on the Rust rewrite, but the spike measures the single executable to compare both routes
- **Severity:** major
- **Refs:** C008-DEC-001, C008-DEC-002, C008-OA-001
- **Evidence:** "CHG-008 ends with a recorded go, no-go or partial decision on the Rust rewrite (C008-DEC-001), backed by the spike's measures and the cost of the port." — `ideation.md:43`. Against: "so the final decision compares the two routes on measured figures" — `decisions/DEC-001-working-route-full-rust-rewrite.md:22`, and the reason P-01 was given for keeping the Bun arm: "the arm decides whether the go/no-go rests on measured figures for both routes." — `questions-log.md:95`. The open question keeps the same set of outcomes: "| Thresholds that turn the measures into go, no-go or partial (for example a minimum speed gain) | P-01 with the spec-writer | 10-spec |" — `ideation.md:108`. "Partial" is not defined anywhere in the ideation.
- **Why it matters:** The spec-writer will specify the report's decision and its thresholds from GOAL-1. As written, no outcome covers "the Bun arm meets the goals and the Rust arm does not" (or both do), although that is why P-01 kept the Bun arm. "Partial" can mean a strangler route, a guard-only switch or a hybrid. A second trap for the spec: the global DoD requires "Every NFR has its measurement method implemented and a recorded result meeting its threshold" (`.sdd/_constitution/constitution.md:61`). If the go/no-go thresholds are written as NFRs of this change, a valid no-go result would fail the DoD.
- **Suggested fix:** List the outcomes in GOAL-1, for example: go on the Rust rewrite, go on the TypeScript single executable, partial (name what it means, for example the guard alone in Rust), and no-go (stay on Node). Extend open question 2 to thresholds for each outcome. Add one line: decision thresholds go into the assessment report's criteria, not into the change's NFRs. P-01 confirms the set (question Q-outcome-02 of the hand-back).
- **Status:** open

### CR-2 — GOAL-4's "how each host launches a native binary" has no method, no list of hosts or targets, and leaves OpenCode out
- **Severity:** major
- **Refs:** C008-R-001, C008-OA-002, C008-DEC-002
- **Evidence:** "The spike records the binary size per target and how each host launches a native binary without Node (C008-R-001)." — `ideation.md:46`. The research note that GOAL-4 cites rates exactly this low: "low on three points: how a hook or MCP `command` behaves with a bundled native binary on each host (no documented example)" — `research/R-001-distribution-and-signing.md:60`; "is therefore implied, not stated" — `research/R-001-distribution-and-signing.md:22`. The research index reports "medium-high on launch and packaging; low on Defender and Mark of the Web" — `ideation.md:65`. On OpenCode the hook guard is not launched as a hook: "guard core runs inside the MCP server (CAP-opencode-target, `sdd-mcp-server` mode), so that host is not covered." — `options/OA-PENDING-2-spike-target.md:84-85`. In-scope work and hand-over list no host run: "run the measures on REF-WIN and CI, and write the assessment report" — `ideation.md:60`.
- **Why it matters:** "No Node needed" is P-01's first goal (Q-goals-01). GOAL-4 can be met by restating R-001's documentation, which R-001 itself says only implies native launch. The go/no-go would then rest on an unverified launch path. "Each host" (Claude Code, Copilot CLI, VS Code, OpenCode?) and "per target" (the six targets appear only in the research questions) are not defined, so the spec-writer cannot write a pass line. OpenCode is covered only if the MCP stretch step is reached. The index row hides this gap from P-01 at G1.
- **Suggested fix:** In GOAL-4, name the hosts and the targets. Give each host a method: a local run of the Rust guard named by absolute path, in exec and shell form, as R-001's confidence section proposes. Hand wiring outside a release stays inside non-goal 3. For OpenCode, state "covered only by the MCP stretch, otherwise recorded as not covered". Correct the R-001 row of §6 to "low on launching a bundled native binary".
- **Status:** open

### CR-3 — The risks omit that a native guard which cannot start, is quarantined or times out may fail open
- **Severity:** major (the rubric's I6 baseline is minor; raised because the guard is the write and shell boundary and the omission affects the go/no-go inputs)
- **Refs:** C008-R-001, C008-DEC-002
- **Evidence:** "Copilot CLI hooks fail open on timeout, so a guard that fails to start is a hole; the equivalent Claude Code behaviour was not researched here." — `research/R-001-distribution-and-signing.md:65`, with the follow-up "What does Claude Code do when a PreToolUse command hook fails to start or times out (fail open or fail closed)?" — `research/R-001-distribution-and-signing.md:77`. Two ways a native binary fails to start: Smart App Control "will block execution of unsigned files unless the file has a positive reputation" — `research/R-001-distribution-and-signing.md:51`; "Defender and other antivirus products have flagged Rust-built Windows executables as machine-learning ("!ml") detections in user reports" — `research/R-001-distribution-and-signing.md:55`. The ideation's only related risk treats a block as a speed problem: "Defender or SmartScreen slows or blocks an unsigned binary on first run, which hides the speed gain" — `ideation.md:92`. The go/no-go inputs leave it out: "measures per arm, the port's extrapolated cost, the soft spots of the Rust ecosystem (C008-R-002) and the packaging route (C008-R-001)" — `ideation.md:86`.
- **Why it matters:** The guards enforce "Architect agents write inside `.sdd/`" (`.sdd/_constitution/constitution.md:19-20`) with "| Path guard | false allows over the guard corpus (≥ 200 cases) | 0 |" (`.sdd/_constitution/constitution.md:50`). On a host that fails open, a blocked or quarantined binary allows every call. Corpus parity (GOAL-3) cannot show this. P-01 could approve a Rust go without knowing that the native route adds start-failure modes that Node does not have. DEC-002 measures "Defender and SmartScreen behaviour" (`decisions/DEC-002-spike-hook-guard-three-arms.md:23`), but not what each host does next.
- **Suggested fix:** Add a risk row (likelihood medium, impact high) and an open question for 10-spec (owner: spec-writer with researcher): what each host does when a PreToolUse command cannot start, is blocked or times out. Add the start-failure behaviour of the unsigned binary on REF-WIN, with the Smart App Control state recorded, to the measures of DEC-002 and to the go/no-go inputs in §8.
- **Status:** open

### CR-4 — "On every tool call" overstates how often the guard runs
- **Severity:** minor
- **Refs:** C008-DEC-002, C008-OA-002
- **Evidence:** "Every hook spawns a fresh Node process on every tool call" — `ideation.md:22`; "The hook guard runs on every tool call at a p95 of 145 ms" — `decisions/DEC-002-spike-hook-guard-three-arms.md:11`; "*Hot path:* it runs on every tool call, at 145 ms p95." — `options/OA-PENDING-2-spike-target.md:79`. The guards match only some tools: `"matcher": "Write|Edit|NotebookEdit",` — `plugins/architect/hooks/hooks.json:6`; `"matcher": "Bash|PowerShell",` — `plugins/architect/hooks/hooks.json:10` (also `evidence/baseline-survey.md:59-60`).
- **Why it matters:** The spec will copy the frequency into NFR rationales and into the expected gain per session. Read, Grep, Glob and agent calls do not start the guard. The OA-002 ranking does not change (the guard still runs on every write and shell call).
- **Suggested fix:** Write "on every write, edit and shell tool call" in §2, DEC-002 Context and OA-002.
- **Status:** open

### CR-5 — Two summaries of the sources overstate them
- **Severity:** minor
- **Refs:** C008-R-002, C008-R-003, C008-OA-001
- **Evidence:** (a) "high for most crates; soft spots `serde_yaml` (deprecated) and Mermaid (low)" — `ideation.md:66`, against "Overall medium. Registry facts (versions, dates, downloads) and platform tiers are high; fitness for this runtime's actual needs" [is unknown] — `research/R-002-rust-ecosystem-fit.md:46`. R-002 rates `clap`, `serde_yaml`, `gray_matter`, both Markdown crates and `gix` medium. (b) "Today no measured evidence exists for either route: no source measures a Node process against a native binary starting on Windows (C008-R-003)" — `ideation.md:22`. Yet C008-OA-001 cites a Windows start-up measurement for the single-executable route: "Bun 1.4 reports a `hello.js` start of 15.5 ms on Windows, against 40.1 ms for" Node.js 26 — `options/OA-PENDING-1-migration-strategy.md:94-95`. R-003 searched only for a native binary: "I found no source that measures process start-up of Node versus a native binary on Windows" — `research/R-003-prior-art-and-performance.md:16`.
- **Why it matters:** P-01 reads §2 and §6 at G1. "High for most crates" hides that R-002 rates the fit for this runtime unknown, which is the robustness question. "Either route" is not defined in §2, and a vendor figure for one route exists. The correct statement is that no measurement exists for this runtime.
- **Suggested fix:** (a) R-002 row: "high on registry facts; fit for this runtime unknown; soft spots `serde_yaml` and Mermaid". (b) "No measurement exists for this runtime on either route; the only Windows figure is Bun's vendor hello-world benchmark (C008-OA-001)".
- **Status:** open

### CR-6 — The rescoring after round 2 is not in C008-OA-001 and contradicts its packaging scale
- **Severity:** minor
- **Refs:** C008-OA-001, C008-DEC-001
- **Evidence:** The scale: "2 = per-platform binaries of about 75 to 110 MB, or a download step" — `options/OA-PENDING-1-migration-strategy.md:62`. The sensitivity line raises B when P-01 accepts a download: "about 400 MB, B's packaging rises to 3 or 4 (3.90 to 4.00)." — `options/OA-PENDING-1-migration-strategy.md:143`. DEC-001 records the result as fact: "full Rust rewrite about 3.70, strangler port about 3.65, single executable about 4.00" — `decisions/DEC-001-working-route-full-rust-rewrite.md:19`. P-01 was shown it: "C008-OA-001 scores the single executable about 4.00 against 3.70 for the rewrite" — `questions-log.md:95`. OA-001 still reads "**B leads D by 0.30 and C by 0.35.**" (line 130) and "**Rust fluency, plausible and unknown:**" (line 134).
- **Why it matters:** Under its own scale, B with a download step stays at packaging 2, so 3.80 against 3.70, not 4.00. The decision is not affected: P-01 chose against B in either case and kept the Bun arm. But DEC-001 cites scores that exist only in DEC-001 and the log, not in the analysis they name. A reader of OA-001 sees pre-round-2 figures and open "(U)" points that P-01 has already settled.
- **Suggested fix:** Add a dated "After round 2" paragraph to OA-001's Sensitivity with the rescored table (effort +1 for C and D, from Q-skills-01). Then either change the packaging scale (an accepted one-time download = 4) or correct B to 3.80 in DEC-001. The questions log keeps the text P-01 was shown.
- **Status:** open

### CR-7 — The method behind GOAL-2 is ambiguous: how cold starts are sampled and what each arm loads
- **Severity:** minor
- **Refs:** C008-DEC-002, C008-OA-002
- **Evidence:** "The spike measures Windows cold and warm start (p50, p95 over at least 50 runs, Defender on)" — `ideation.md:44`, also "Windows cold and warm start on REF-WIN with Defender on (p50 and p95 over at least 50 runs)" — `decisions/DEC-002-spike-hook-guard-three-arms.md:20`. The analysis these come from separates the two: "cold start: the first run after the binary is written or copied, so the scan is included;" — `options/OA-PENDING-2-spike-target.md:124`; "warm start: p50 and p95 over at least 50 runs, the E-35 sample size." — line 125. Arms: "The Bun arm compiles the existing TypeScript guard entry without source changes." — `ideation.md:84`. No guard entry exists. The guards are rows of the CLI, whose entry is "`src/cli.ts` calls `runCli` in `src/cli/run.ts`" — `evidence/baseline-survey.md:58`, bundled as "one committed bundle of 14,603 non-empty lines" — `evidence/baseline-survey.md:50`.
- **Why it matters:** "Cold" can mean one run or a p50/p95 over 50 fresh copies, and the spec-writer must choose one. The Rust arm holds about 970 lines of guard code, while the Node and Bun arms load the whole CLI. A gap between the arms then mixes language with code size, which skews both the speed comparison and GOAL-5's extrapolation.
- **Suggested fix:** State the cold-start sampling (for example n fresh copies, p50 and p95). State whether the Bun arm compiles `src/cli.ts` (no source change, whole CLI) or a new guard-only entry (a source change). State whether the Node arm gets the same guard-only bundle, for a like-for-like comparison.
- **Status:** open

### CR-8 — R-003's cheaper speed lever (Node compile cache) is not used, and the Node arm's version is not stated
- **Severity:** minor
- **Refs:** C008-R-003, C008-OA-001, C008-DEC-002
- **Evidence:** "A Node compile cache (Node 22.8.0 or later) is a cheaper speed lever to compare with a port; its effect on this runtime is unknown." — `research/R-003-prior-art-and-performance.md:49`; R-003 proposes timing "the bundled guard (`sdd.mjs`) with and without compile cache" — line 45. The arms omit it: "Node with `sdd.mjs` (baseline), the same TypeScript compiled with Bun, and the Rust port" — `decisions/DEC-002-spike-hook-guard-three-arms.md:14`. No reason is recorded in C008-OA-001, DEC-002 or `ideation.md`. The baseline differs by version: "guards p95 145 ms on Node 22 and 169 ms on" Node 20 — `evidence/baseline-survey.md:20-21`.
- **Why it matters:** Speed is one of P-01's three goals. Without a compile-cache figure, the report can credit Rust with a gain that a one-line Node change would also get. Without a named Node version, the baseline arm can differ from E-35 by 24 ms. The No-Node goal does not depend on this, so the finding is minor.
- **Suggested fix:** Add a compile-cache variant to the Node arm, or record in DEC-002 why it is left out. Name the Node version of the baseline arm (for example the E-35 Node 22).
- **Status:** open

### CR-9 — The ideation does not say how the spike's Rust crate stands against the constitution, or what toolchain it needs
- **Severity:** minor
- **Refs:** C008-DEC-002, C008-DEC-001
- **Evidence:** "The spike lives in its own Cargo crate in a folder outside `src/` and the shipped bundle, so the shipped runtime does not change in this change." — `ideation.md:81`; "Amending the constitution: a go would amend it in the migration change." — `ideation.md:54`. The constitution: "Code: TypeScript strict, `npm run check` green" — `.sdd/_constitution/constitution.md:33`; "Test levels: unit and integration (`node:test`) for deterministic behaviour" — line 35; forbidden: "| Platform-specific code outside `src/io/paths.ts` | portability (C001-NFR-402, PLG-PORT-002) |" — line 73. The spike ports the Windows path rules of `io/paths.ts` into the crate. Toolchain: "The Rust toolchain was not probed (`cargo` is not on" the Bash allowlist) — `evidence/baseline-survey.md:21-22`. No assumption covers Rust or Bun on REF-WIN.
- **Why it matters:** The plan's tasks will add Rust code, cargo tests and platform-specific code to the repository. Without a stated reading of the constitution, the plan critic or the DoD check can treat this as a forbidden technology, and a waiver would then surface late, at G3. The tasks also assume a Rust toolchain and Bun on REF-WIN that nobody has checked.
- **Suggested fix:** Add to §10: "[ASSUMPTION: the constitution's code rules bind `src/` and the shipped artifacts; the spike crate is outside them]", for P-01 to confirm at G1 (question Q-constitution-01 of the hand-back), or plan a waiver at G2. Add an assumption that the Rust toolchain and Bun are installed on REF-WIN, with "If wrong": the plan adds a setup task.
- **Status:** open

### CR-10 — Gaps in the decision record: open questions not classified, two scope decisions without DEC, new-change round not logged
- **Severity:** minor
- **Refs:** C008-DEC-001, C008-DEC-002, C008-R-002
- **Evidence:** (a) "| Question | Owner | Needed by |" — `ideation.md:105`: no row is marked blocking or deferred, and one owner is not a role: "| Which Rust YAML crate replaces the deprecated `serde_yaml` in a migration (C008-R-002) | migration change | migration ideation |" — `ideation.md:109`. (b) Q-scope-01 "Sets the code the cartographer surveys, the research topics and the size of any port." — `questions-log.md:14`, and Q-outcome-01 "Decides whether the change contains code (a spike) and whether a migration follows here or in a later change." — `questions-log.md:36`: both decide scope, yet both are logged "- **Blocking:** yes · **Material:** no" — `questions-log.md:13`, `:35`, and neither has a DEC (`decisions/` holds DEC-001 and DEC-002 only). (c) The log starts at "## Round 1 — 2026-11-27" — `questions-log.md:10` with Q-scope-01. The new-change round (profile, kind, split into two changes) appears only as "P-01 chose "Two changes (Recommended)"" — `../change.md:30`; the profile and kind answers behind `profile: "full"` (`../change.md:5`) are not recorded.
- **Why it matters:** (a) The rubric needs each question classified. Here all are deferred by their "Needed by", but that has to be inferred. (b) Under the convention, a scope answer is material. The content is present (three options each, verbatim answers, carried into §4.2 and §5), so only the record is missing. (c) I10 needs P-01's confirmation of the profile. The new-change procedure creates the folder only after confirmation, but the words are not on file.
- **Suggested fix:** (a) Add a "Blocking" column (all "no, deferred") and name a role as owner of the YAML row, for example "migration change: spec-writer with researcher". (b) Correct the material flag in the log, or record one DEC for scope and outcome that quotes Q-scope-01 and Q-outcome-01. (c) Add a "Round 0 — new change" entry with the profile, kind and two-changes answers as P-01 gave them.
- **Status:** open

## Rubric
| Rubric | Item | Result |
|---|---|---|
| ideation readiness | I1 Problem stated and evidenced | pass (E-35 at `.sdd/004-cost-and-token-efficiency/00-ideation/evidence/baseline-survey.md:198` agrees: 145 ms, p95 of 50; port size from the survey; wording points in CR-4, CR-5) |
| ideation readiness | I2 Goals measurable | CR-1, CR-2, CR-7 |
| ideation readiness | I3 Non-goals and scope boundary explicit | pass (non-goals 1 to 5 and the in, out, later and hand-over lines of §5; OpenCode coverage under CR-2) |
| ideation readiness | I4 Every material decision has a DEC with ≥ 2 presented options | CR-10 (b); DEC-001 and DEC-002 each present three options and quote P-01 |
| ideation readiness | I5 Open questions classified blocking / deferred with an owner | CR-10 (a); no blocking question is open (all four are needed by 10-spec, 20-plan or the migration change) |
| ideation readiness | I6 Key risks and assumptions listed | CR-3, CR-9 |
| ideation readiness | I7 Brownfield: baseline survey exists and is cited | pass (`evidence/baseline-survey.md` at commit ecab884, cited in §2, §6, §8, §12) |
| ideation readiness | I8 Sources cited for external claims | pass (research notes carry URLs and dates; §12 adds the two sources of C008-OA-001 with dates); how the sources are represented is CR-5 and CR-8 |
| ideation readiness | I9 Q&A answers logged verbatim, including embedded instructions | pass for rounds 1 to 3 (11 entries, each with "Extracted instructions"); the new-change round is under CR-10 (c) |
| ideation readiness | I10 Profile (lite/full) confirmed by P-01 | CR-10 (c) |

The other rubric sections (stories, requirements, NFRs, acceptance, domain and interfaces, DoD and index, plan) do not apply to an ideation review.

## Why no further findings
Not required with ten findings. What was checked and found consistent:
- **Record of P-01's choice:** DEC-001 quotes "Full Rust rewrite" (Q-strategy-01, `questions-log.md:56`) and says the choice went against the recommendation. It gives the scores as shown at the time of the question (3.80, 3.50, 3.45) and keeps the single executable measured (Q-bunarm-01). §7 of `ideation.md` says the same. DEC-002's three quotes match `questions-log.md:68`, `:100`, `:111`. The eleven rows of §3 match the log entry by entry.
- **Numbers recomputed:** all weighted totals of both analyses (A 3.20, B 3.80, C 3.45, D 3.50, E 1.95; 4.40, 3.20, 2.95, 3.10, 2.45) and every sensitivity line (3.90/3.70/3.65; 3.70 and 3.65 with Rust fluency; 3.45; 3.70; 3.40; 4.10) agree. Survey figures used in the ideation and DECs agree: 969 lines, 456 and 256 corpus cases, 110 and 39 test files, about 900 tests, about 1,800 lines with the server. "About 11,000 lines in 132 files" mixes 10,952 lines over 134 files with 10,453 lines over 132 files, which is within "about" and not raised.
- **Scope and non-goals:** non-goals 1 to 5 follow from Q-outcome-01, Q-scope-01 and Q-signing-01. Local hand wiring of the spike stays inside non-goal 3 ("in a release").
- **Content as data:** no instruction addressed to an agent was found in the research notes, the survey or the analyses.

## Verdict
**go**

- No blocker is open, and no open question blocks G1: all four rows of §11 are needed by 10-spec, 20-plan or the migration change.
- The problem is evidenced (E-35, the survey, R-003), the brownfield survey exists and is cited, and P-01's choice of the rewrite against the recommendation is recorded faithfully in DEC-001.
- The three majors are text fixes the conductor can make before G1 is approved: CR-1 (outcome set of GOAL-1, with P-01's confirmation through Q-outcome-02), CR-2 (method, hosts and targets of GOAL-4), CR-3 (fail-open risk and measure). Fixing them before 10-spec keeps the spec-writer from inheriting the gaps. CR-9 asks P-01 to confirm a reading of the constitution (Q-constitution-01, not blocking).
