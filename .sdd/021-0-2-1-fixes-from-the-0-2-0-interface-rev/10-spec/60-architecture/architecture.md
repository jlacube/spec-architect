---
id: "C021-SPEC-ARCH"
artifact: spec/architecture
change: "CHG-021"
phase: 10-spec
status: draft
---
# C021 — Architecture (delta)

"E-nn": E-01 to E-40 are in `00-ideation/evidence/baseline-survey.md`, later ones in `../evidence/spec-evidence.md`.

## 1. Context and scope

The change repairs commands of the sdd CLI and adds one small module, the overlap check. No process, file format, dependency or host
integration is added. The components of CHG-004 and CHG-001 keep their cut; only the parts touched stand in the catalogue. Behaviour and
exact texts: `../50-interfaces/`.

## 2. Component catalogue

### C021-COMP-001 — CLI front-end
- **Name:** CLI front-end (`src/cli/commands.ts`, `src/cli/errors.ts`)
- **Status:** modified
- **Responsibility:** checks every phase value in one place, before any lookup; prints what the gate engine recorded; prints the overlap warnings before it plans the archive; holds the new code WARN-CLI-007
- **Realizes:** C021-REQ-102, C021-REQ-105, C021-REQ-201, C021-REQ-301
- **Interfaces:** provides C021-IF-001 and the codes of `../50-interfaces/errors.md`; consumes C021-IF-002 §1
- **Depends on:** C021-COMP-002, C021-COMP-003, C021-COMP-004, C021-COMP-005, the archive planner (unchanged)
- **Owned data:** none
- **Evidence:** E-02 (`src/cli/commands.ts:808-812` › `checkOptions()`, layer: grep), E-19 (`src/cli/commands.ts:247-252` › `gateRecord()`, layer: grep), E-20 (`src/cli/commands.ts:235-239` › `changeStop()`, layer: serena), E-29 (`src/archive/plan.ts:229-252` › `planArchive()`, one caller, `archiveCmd`; layer: serena)

### C021-COMP-002 — Gate engine
- **Name:** Gate engine (`src/gate/gate.ts`)
- **Status:** modified
- **Responsibility:** decides on a revise or a Stop by the status of the change before the usage reading and every write; gives a Stop the current phase; puts the overlap lines into the gate summary
- **Realizes:** C021-REQ-102, C021-REQ-103, C021-REQ-104, C021-REQ-105, C021-REQ-106
- **Interfaces:** provides C021-IF-001 "Gate events", C021-IF-002 §2 and §3
- **Depends on:** C021-COMP-003, C021-COMP-004
- **Owned data:** `change.md` (status, phases, Gate log) and `approvals.json` of a change, as before
- **Evidence:** E-24 (`src/gate/gate.ts:274-291` › `record()`, layer: grep), E-17 (`src/gate/gate.ts:101-110` › `usageLines()`, layer: serena)

### C021-COMP-003 — Usage engine and estimator
- **Name:** Usage engine and estimator (`src/usage/index.ts`, `src/usage/estimate.ts`)
- **Status:** modified
- **Responsibility:** measures the open window of a given phase, active or suspended, for the `Measured` and `Target` lines; `sdd usage` and the gate events go on with the active window
- **Realizes:** C021-REQ-101, C021-NFR-001
- **Interfaces:** provides C021-IF-001 "Output of `usage`" and "Output of `estimate`", C021-IF-002 §4
- **Depends on:** the window model `src/usage/windows.ts` (unchanged), which already knows suspended windows and their active intervals
- **Owned data:** `.sdd/usage.jsonl`, format unchanged (C021-CON-02)
- **Evidence:** E-14 (`src/usage/index.ts:277-279` › `openWindow()`, layer: serena), E-18 (`src/usage/index.ts:394-414` › `openWindowFigures()`, layer: grep), E-15 (`src/usage/estimate.ts:100-105` › `estimate()`, layer: grep), E-16 (`src/usage/estimate.ts:202-208` › `targetLines()`, layer: grep)

### C021-COMP-004 — Overlap check
- **Name:** Overlap check (new module of the sdd CLI)
- **Status:** new
- **Responsibility:** compares the citations of a change with those of the other active changes by the one rule of C021-IF-002 §1, for the archive side or the gate side, and returns the ordered overlaps; it prints and writes nothing
- **Realizes:** C021-REQ-106, C021-REQ-201
- **Interfaces:** provides C021-IF-002 §1
- **Depends on:** the workspace model `src/model/graph.ts` (unchanged; E-32)
- **Owned data:** none

### C021-COMP-005 — Input pack writer
- **Name:** Input pack writer (`src/gate/pack.ts`)
- **Status:** modified
- **Responsibility:** writes a pack directly into `packs/` of the change; refuses a label outside `[a-z0-9-]{1,40}` before it creates anything (§6.1)
- **Realizes:** C021-REQ-302
- **Interfaces:** provides C021-IF-001, row `pack`; the format of a pack stays C004-IF-004 §4
- **Depends on:** the workspace model (unchanged)
- **Owned data:** `packs/` of a change
- **Evidence:** E-04 (`src/gate/pack.ts:149-153` › `writePack()`, layer: grep)

### C021-COMP-006 — Archive command text
- **Name:** Text of `/architect:archive` (`plugins/architect/commands/archive.md`)
- **Status:** modified
- **Responsibility:** has the conductor show P-01 each overlap warning of the preview before the confirmation; the generator carries the text into the Copilot and OpenCode packages
- **Realizes:** C021-REQ-202
- **Interfaces:** provides C021-IF-001, "Text of the archive command"
- **Depends on:** C021-COMP-001 (`sdd archive`)
- **Owned data:** none
- **Evidence:** E-59 (`plugins/architect/commands/archive.md:15` › `AskUserQuestion`, layer: grep); E-57 and E-58 on the lines that two scenarios pin

### C021-COMP-007 — Release texts and version
- **Name:** Release texts and version (`CHANGELOG.md`, `plugins/architect/targets/copilot/install.md`, `plugins/architect/.claude-plugin/plugin.json` and the places that follow it)
- **Status:** modified
- **Responsibility:** tells users what 0.2.0 and 0.2.1 contain and how a command is named in VS Code; gives every package the version 0.2.1
- **Realizes:** C021-REQ-401, C021-REQ-402, C021-REQ-403, C021-REQ-404, C021-REQ-405, C021-REQ-406
- **Interfaces:** none
- **Depends on:** the build and the generator (unchanged)
- **Owned data:** none
- **Evidence:** E-35 (`CHANGELOG.md:7` › `not yet tagged`, layer: grep), E-37 (`plugins/architect/targets/copilot/install.md:78-81` › `architect`, layer: grep), E-40 (`plugins/architect/.claude-plugin/plugin.json:3` › `version`, layer: grep)

## 3. Runtime flows

| Flow | Steps | Realizes |
|---|---|---|
| F1 | archive of a change with an overlap: preview, warning shown, confirmation, archive (§8.2) | C021-REQ-201, C021-REQ-202 |

The other changed paths have one actor and a fixed order, which the contract gives as a list: a phase value in C021-IF-001 "Phase
values", a revise or Stop in C021-IF-001 "Gate events". `sdd gate show` calls the overlap check for `10-spec` and `20-plan` of an active
change and prints its result at the place that C021-IF-002 §2 gives.

## 4. Data view

No file format changes (C021-CON-02).

| Data | Read by | New use |
|---|---|---|
| `change.md` and the requirements in `10-spec/` of every other change folder under `.sdd/` | C021-COMP-004 | `status` first; the requirements only of a change that is active |
| session transcripts since the opening of a suspended window | C021-COMP-003 | an earlier start of the period read than 0.2.0 has during a correction; numbers only, as before |

State rules and invariants: `../40-domain/state-machines.md`.

## 5. Deployment view

Unchanged. The CLI is the one bundle `plugins/architect/scripts/sdd.mjs`, rebuilt and tracked, which the generator copies into the
packages. The packages and who publishes them: C021-REQ-406, C021-CON-06.

## 6. Cross-cutting concerns

| Concern | Approach |
|---|---|
| Safety of paths | §6.1 |
| Errors | a refusal comes before the first read of a transcript and before the first write; codes in `../50-interfaces/errors.md` |
| Privacy | no text of a transcript or of another change is printed: the overlap lines and warnings hold IDs and tags only |
| Performance | C021-NFR-001; the overlap check reads the specs of active changes only |
| Compatibility | output is added only where there is an overlap or a suspended window; workspaces of 0.2.0 need no step |

### 6.1 Second check on the path of an input pack

Open point of ideation §11. **Question:** does the pack get a check next to the allowlist of the phase values?

**Decision:** yes, but on the file name and not on the resolved path. The rule that `--name` has today, `[a-z0-9-]{1,40}`, holds for every
label, the default one included, and the pack writer applies it itself, before it creates a folder or a file.

| Candidate | For | Against |
|---|---|---|
| A. Allowlist of the phase only | closes D1; nothing more to build | C021-REQ-302 then rests on a check in another module; a later value in the default label would be unchecked again, as the phase was |
| **B. A and the label rule in the writer (chosen)** | the writer guarantees C021-REQ-302 by itself; the rule exists; the same on Windows and POSIX, since it reads characters and resolves no path | on the command line it can never fire, so only a unit test shows it |
| C. A and a containment check of the resolved path | independent of the characters in the label | has to get each Windows case of C021-R-001 right: another drive or share, for which `path.relative` returns an absolute path; `C:` without a backslash; a sibling such as `packs-x`; a base that is too high. With A in place it finds nothing that B lets through |

**Reason:** a name of letters `a` to `z`, digits and `-`, with `.md` added, holds no separator, no `..` and no colon. Joined to `packs/` it is
always a file directly in that folder, so none of the Windows cases of C021-R-001 can arise. The longest default label,
`00-ideation-approval-<YYYYMMDD-HHMMSS>`, has 36 characters, so the rule refuses no default. A label that breaks the rule means a defect
of the CLI, hence ERR-CLI-016 and no new code.

**Limits, as in 0.2.0:** the rule allows a Windows device name such as `nul`, and it does not look whether `packs/` itself is a link.

**Reconsider** when a label may hold other characters or a pack may get another folder. The plan records the decision as an ADR.

## 7. Constraints

See `constraints.md`.

## 8. Diagrams

### 8.1 Component view

```mermaid
flowchart LR
  P01(["P-01, conductor, specialists"])
  subgraph plugin["Plugin texts"]
    C021_COMP_006["C021-COMP-006<br/>Archive command text"]
  end
  subgraph cli["sdd CLI"]
    C021_COMP_001["C021-COMP-001<br/>CLI front-end"]
    C021_COMP_002["C021-COMP-002<br/>Gate engine"]
    C021_COMP_003["C021-COMP-003<br/>Usage engine and estimator"]
    C021_COMP_004["C021-COMP-004<br/>Overlap check"]
    C021_COMP_005["C021-COMP-005<br/>Input pack writer"]
    planner["Archive planner"]
    model["Workspace model"]
  end
  C021_COMP_007["C021-COMP-007<br/>Release texts and version"]
  sdd[(".sdd/")]
  transcripts[("Session transcripts")]
  packages["Packages of 0.2.1"]

  P01 -->|"runs commands"| C021_COMP_001
  C021_COMP_006 -->|"has the conductor run sdd archive"| C021_COMP_001
  C021_COMP_001 -->|"gate show, revise, Stop"| C021_COMP_002
  C021_COMP_001 -->|"estimate, usage"| C021_COMP_003
  C021_COMP_001 -->|"overlaps, archive side"| C021_COMP_004
  C021_COMP_001 -->|"pack"| C021_COMP_005
  C021_COMP_001 -->|"plan and apply"| planner
  C021_COMP_002 -->|"overlaps, gate side"| C021_COMP_004
  C021_COMP_002 -->|"figures, usage entry"| C021_COMP_003
  C021_COMP_004 -->|"requirements of active changes"| model
  C021_COMP_005 -->|"text of IDs"| model
  model -->|"reads"| sdd
  planner -->|"merges, moves the folder"| sdd
  C021_COMP_002 -->|"change.md, approvals.json"| sdd
  C021_COMP_003 -->|"usage.jsonl"| sdd
  C021_COMP_005 -->|"packs/ only"| sdd
  C021_COMP_003 -->|"reads numbers"| transcripts
  C021_COMP_007 -->|"version and notes"| packages

  classDef added fill:#d5f5d5,stroke:#2e7d32,color:#000
  classDef modified fill:#fff3cd,stroke:#b8860b,color:#000
  classDef same fill:#eeeeee,stroke:#888888,color:#000
  class C021_COMP_004 added
  class C021_COMP_001,C021_COMP_002,C021_COMP_003,C021_COMP_005,C021_COMP_006,C021_COMP_007 modified
  class planner,model,sdd,transcripts,packages same
```

Green: new. Yellow: modified. Grey: unchanged or outside the CLI.

### 8.2 F1 — Archive of a change with an overlap

Scenarios: C021-TS-201 to C021-TS-207.

```mermaid
sequenceDiagram
  actor P01 as P-01
  participant CON as Conductor with C021-COMP-006
  participant C021_COMP_001 as C021-COMP-001 CLI front-end
  participant C021_COMP_004 as C021-COMP-004 Overlap check
  participant PLAN as Archive planner
  P01->>CON: /architect:archive 004
  CON->>C021_COMP_001: sdd archive 004 --dry-run
  C021_COMP_001->>C021_COMP_004: overlaps of 004, archive side
  C021_COMP_004-->>C021_COMP_001: overlaps, in order
  C021_COMP_001-->>CON: one WARN-CLI-007 per overlap (TS-201, TS-202, TS-203, none in TS-204)
  C021_COMP_001->>PLAN: plan the archive
  alt preconditions unmet (TS-205)
    PLAN-->>CON: ERR-CLI-009, exit code 2
    CON-->>P01: the list, end
  else plan stands
    PLAN-->>C021_COMP_001: operations
    C021_COMP_001-->>CON: operations, exit code 0
    CON->>P01: warnings, then operations (TS-206)
    CON->>P01: Apply or Cancel?
    P01-->>CON: Apply
    CON->>C021_COMP_001: sdd archive 004
    C021_COMP_001->>C021_COMP_004: overlaps of 004, archive side
    C021_COMP_001->>PLAN: plan and apply
    C021_COMP_001-->>CON: warnings, operations, last line archived (TS-201)
    CON-->>P01: last line and living files written
  end
```

## 9. As-is to to-be delta

| Component | As-is in 0.2.0 | To-be in 0.2.1 | Requirements |
|---|---|---|---|
| C021-COMP-001 | `--phase` is checked for `lint` only (E-02); `gate record` passes on and prints the named phase (E-19) | one rule for every phase value; prints the phase recorded, "already stopped" and the overlap warnings | C021-REQ-102, C021-REQ-105, C021-REQ-201, C021-REQ-301 |
| C021-COMP-002 | revise and Stop look at no status (E-24) | status check first; a Stop takes the current phase; overlap lines | C021-REQ-102 to C021-REQ-106 |
| C021-COMP-003 | only the active window is measured (E-14, E-18), so a later phase shows no figures during a correction (E-15, E-16) | the open window of the phase asked for is measured | C021-REQ-101 |
| C021-COMP-004 | no command compares two changes (E-29, E-33) | one rule, used by `sdd archive` and `sdd gate show` | C021-REQ-106, C021-REQ-201 |
| C021-COMP-005 | the label goes into the path unchecked when it is the default one (E-04) | every label is checked by the writer | C021-REQ-302 |
| C021-COMP-006 | the planned operations are shown (E-59) | the overlap warnings are shown before them | C021-REQ-202 |
| C021-COMP-007 | wrong or missing release texts (E-35, E-37), version 0.2.0 (E-40) | corrected texts, version 0.2.1 | C021-REQ-401 to C021-REQ-406 |
