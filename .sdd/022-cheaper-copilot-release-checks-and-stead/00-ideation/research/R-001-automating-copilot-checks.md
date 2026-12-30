---
id: C022-R-001
artifact: ideation/research
change: CHG-022
phase: 00-ideation
status: draft
---
# R-001 — Automating the Copilot release checks

## Question
1. Which supported ways exist to run Copilot Chat agent sessions in VS Code without a person at the keyboard (the `code chat` command, the extension test runner, automation hooks, a recorded or stubbed model, running the same agents through the Copilot CLI or the Copilot SDK agent host), and what can each not do: answer a question dialog, choose a model, read the transcript?
2. How do comparable projects limit manual release checks to what a release changed (test impact by component, "smoke" against "full" lists, evidence carried over from the last release), and what conditions do they set for carrying evidence over?

Asked for the ideation of CHG-022, to settle how much of the VS Code checklist (`docs/checklists/vscode-copilot.md`) can be saved without weaker safety evidence. Tested versions: VS Code 1.145.2, Copilot Chat 0.73.0, Copilot CLI 1.0.98.

## Method
Routes in order: Context7 (`/microsoft/vscode-docs`, `/microsoft/copilot-sdk`), DeepWiki (`microsoft/vscode`, one question), then web fetches of VS Code source at tag `1.145.2`, VS Code and GitHub documentation, the Fedora wiki and Microsoft Learn, and two web searches (used only to locate pages). About 15 calls, the set limit. No repository content was sent to any service. No opened page contained instructions aimed at the agent.

## Findings

### Routes inside VS Code
- `code chat` takes `-m/--mode` (`ask`, `edit`, `agent` or a custom agent), `-a/--add-file`, `--maximize`, `-r`, `-n` and stdin. It has no model option, and the documentation names no response output, exit code or wait for this subcommand. — sources: https://code.visualstudio.com/docs/configure/command-line (2026-12-30), https://github.com/microsoft/vscode-docs/blob/main/release-notes/v1_102.md (2026-12-30) — confidence: high (official documentation; the page is not versioned, the command dates from 1.102)
- In 1.145.2 the workbench command `workbench.action.chat.open` accepts `query`, `mode`, `modelSelector` (throws when no model matches), `attachFiles`, `toolsInclude`, `toolsExclude` and `blockOnResponse`. With `blockOnResponse` it waits and returns the response result; a pending tool approval, confirmation or question carousel ends the wait and is described in the result (a carousel is waited out only when auto-reply is on). — sources: https://raw.githubusercontent.com/microsoft/vscode/1.145.2/src/vs/workbench/contrib/chat/browser/actions/chatActions.ts (2026-12-30) — confidence: high (source at the tested tag, read through a page summary)
- An extension, including one run by the extension test runner, would be the caller of that command; no page opened here documents it as a supported test interface for chat. — sources: https://raw.githubusercontent.com/microsoft/vscode/1.145.2/src/vs/workbench/contrib/chat/browser/actions/chatActions.ts (2026-12-30), https://deepwiki.com/search/9a78c61c-b339-4ef4-9cfc-0fa044e57966 (2026-12-30) — confidence: low (inference; the test runner documentation was not opened)
- In 1.145.2 `askQuestions` answers by itself when the session is in Autopilot or `chat.autoReply` is true. Every question then gets `selected: []` and the fixed `freeText` "The user is not available to respond and will review your work later. Work autonomously and make good decisions." No option is picked, not even a recommended one. — sources: https://raw.githubusercontent.com/microsoft/vscode/1.145.2/src/vs/workbench/contrib/chat/common/tools/builtinTools/askQuestionsTool.ts (2026-12-30) — confidence: high (source at the tested tag)
- No documented public extension API or command lets a test harness submit an answer to a question carousel; the answer notification is on an internal interface. — sources: https://deepwiki.com/search/9a78c61c-b339-4ef4-9cfc-0fa044e57966 (2026-12-30) — confidence: medium (statement of absence from a repository knowledge base that describes a current branch, not the 1.145.2 tag)
- Automation settings for tool approval are separate from question answering: "Bypass Approvals" auto-approves all tool calls but still waits on a blocking question; "Autopilot" (preview) also auto-responds to questions. — sources: https://github.com/microsoft/vscode-docs/blob/main/learn/foundations/approvals-autonomy-and-context-budget.md (2026-12-30), https://github.com/microsoft/vscode-docs/blob/main/release-notes/v1_111.md (2026-12-30) — confidence: high (official documentation, consistent with the 1.145.2 source)
- The VS Code 1.145.2 repository holds a mock model server, `scripts/chat-simulation/common/mock-llm-server.ts`, built for its chat performance benchmark: it mocks Chat Completions, Responses and Messages endpoints and a fake Copilot token, and scenarios script tool calls by tool-name pattern. — sources: https://raw.githubusercontent.com/microsoft/vscode/1.145.2/scripts/chat-simulation/common/mock-llm-server.ts (2026-12-30) — confidence: high (source at the tested tag)
- VS Code's smoke and performance tests point the real Copilot extension at that server with endpoint overrides, a fake token and `IS_SCENARIO_AUTOMATION=1`. This is internal test wiring; whether it works against an installed stable build was not checked. — sources: https://deepwiki.com/search/9a78c61c-b339-4ef4-9cfc-0fa044e57966 (2026-12-30) — confidence: medium (repository knowledge base on a current branch; the mock server file does not show the wiring)
- Transcripts: `workbench.action.chat.export` writes the focused session as JSON, and local sessions are stored under `workspaceStorage/<id>/chatSessions` as `.jsonl` or `.json` files that are not a stable external API. — sources: https://deepwiki.com/search/9a78c61c-b339-4ef4-9cfc-0fa044e57966 (2026-12-30) — confidence: medium (repository knowledge base on a current branch; the checklist already reads these files on 1.145.2)

### Copilot CLI and Copilot SDK
- Copilot CLI runs unattended with `-p`, selects a model with `--model` and a custom agent with `--agent` (an agent with `model-policy: required` overrides `--model`), gives transcripts with `--share` (Markdown) or `--output-format=json` (JSONL), and denies requests that need approval unless they are allowed by flags. `--no-ask-user` stops questions; the page gives no way to answer one. — sources: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference (2026-12-30) — confidence: high (official reference; not versioned, so not pinned to 1.0.98)
- The Copilot SDK answers the CLI runtime's `ask_user` tool from code: an `onUserInputRequest` handler receives question, choices and freeform flag and returns a choice or free text. The same session API takes a model and hook handlers (pre-tool permission decisions, subagent start and stop). — sources: https://github.com/microsoft/copilot-sdk/blob/main/nodejs/README.md (2026-12-30), https://github.com/microsoft/copilot-sdk/blob/main/nodejs/docs/examples.md (2026-12-30) — confidence: medium (primary documentation of the main branch, which calls this `ask_user` mode "legacy"; not matched to CLI 1.0.98)
- Copilot CLI can use the user's own model endpoint instead of GitHub's (the model must support tool calling and streaming; `COPILOT_OFFLINE=true` stops contact with GitHub), which in principle admits a stub model. — sources: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models (2026-12-30) — confidence: medium (official page for the provider support; using it as a stub is an inference and 1.0.98 was not checked)

### Limiting manual release checks
- Fedora carries manual results forward only on a stated judgement: "Test results can be carried over from one test event to a later one if it is reasonably certain that the changes between the candidate builds in question do not affect the code paths exercised in the test case in question." and "If there is any change that may affect the test case, it should be re-run." The unit is the single test case. — sources: https://www.fedoraproject.org/wiki/QA:Base_validation_testing (2026-12-30) — confidence: high (the project's own procedure page)
- Fedora tiers its cases (Basic, Beta, Final), requires the tiers due at each milestone, and wants full coverage "ideally for the final release candidate build, but at least combined across all release candidate builds". The page speaks of candidate builds, not of carrying results from one released version to the next. — sources: https://www.fedoraproject.org/wiki/QA:Base_validation_testing (2026-12-30) — confidence: high (the project's own procedure page)
- Azure Pipelines Test Impact Analysis selects impacted, previously failing and new tests; runs all tests when a change contains something it cannot reason about (for example an unknown file type); recommends a periodic full run; and suggests validating the selection by running the selected set and then all tests. It covers automated tests with a dependency map, not manual ones. — sources: https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis (2026-12-30) — confidence: high (official documentation; the transfer to manual checklists is not claimed by the source)

## Confidence
Overall medium-high. High for what the tested VS Code build does with question dialogs and with `workbench.action.chat.open`, since both were read at tag 1.145.2. Medium or lower for the stub-model wiring, transcript storage and the SDK. It would rise with a short spike on 1.145.2: call the command from a helper extension with a model selector, and start the mock server against the installed build.

## Implications
| Route | Answer a question dialog | Choose a model | Read the transcript | Same host as the checklist |
|---|---|---|---|---|
| `code chat` | No (only the auto-reply of the setting or Autopilot) | No option; the window's picker decides | Not returned; session files | Yes |
| `workbench.action.chat.open` from an extension | No documented way | Yes (`modelSelector`) | Response result and session files | Yes |
| Autopilot or `chat.autoReply` | Fixed "not available" text only | n/a | n/a | Yes |
| Mock model server | Does not answer dialogs | Replaces the model | As above | Yes, if the wiring works |
| Copilot CLI `-p` | No | Yes | `--share`, JSONL | No |
| Copilot SDK | Yes (`ask_user`) | Yes | Session events (not checked here) | No |

The following points are inferences from the findings and the checklist, not sourced facts.

Partial automation is open: starting steps, choosing the model and waiting for the end of a turn. The checklist already lets the conductor run steps with `code chat` ("Who runs the steps"). Steps that need a selected option or typed text in a dialog keep a person, unless UI automation is accepted, which is not a supported interface and was not researched. Steps that only need the auto-reply (the first half of VSC-20, VSC-29) match the unattended behaviour exactly.

A stubbed model can show that the host applies tool lists, MCP boundaries and hooks to scripted tool calls. It cannot show that a real model follows the agent instructions, so it does not replace steps whose expected result is the model's choice (for example VSC-24, or the refusal half of VSC-27).

CLI and SDK runs are another host: the checklist states that the question tool differs (`askQuestions` in VS Code, `ask_user` in the CLI) and that the CLI session type does not offer the agents. Their results cannot stand for VS Code rows without weakening the evidence.

For carry-over, the two sources support these conditions as candidates for ideation: a written map from each step to the files and host versions it depends on; re-run on any change that may affect the step; full run when a change cannot be classified (a new host version or an unmapped file); a periodic full run; and each carried result marked with the run it comes from. A limit for C021-OA-003's observation stays: if a change to the CLI copy maps to nearly every step, impact selection saves little unless the map is finer than "the package changed".

## Conflicting evidence
On Copilot CLI BYOK, a web search summary named `COPILOT_PROVIDER_BASE_URL` as the required setting, while the fetched page of 2026-12-30 names a providers file (`COPILOT_PROVIDERS_CONFIG`) and does not mention that variable. The fetched page was preferred; which form 1.0.98 takes is open.

## Follow-up questions
1. Can the workbench command be reached and the mock server be wired on the installed stable 1.145.2 (spike)?
2. Does Copilot CLI 1.0.98 offer a question to anyone in `-p` mode, and which BYOK settings does it read?
3. Do newer VS Code agent-host (Copilot session type) sessions load these custom agents and hooks? Search results suggest they read agents from other folders; no page was opened, so this is not a finding.
4. Could UI automation of the workbench, as VS Code's smoke tests do, operate the question carousel of a stable build?
