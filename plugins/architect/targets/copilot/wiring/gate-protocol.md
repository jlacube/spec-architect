## {{host_name}} wiring

- The question tool has two names: `askQuestions` in VS Code (Local session type) and `ask_user` in
  Copilot CLI. Use the one the session offers; both take the same input.
- The gate question carries the presentation, because P-01 decides in the question dialog: one
  question-tool call with one question whose `question` text is the `sdd gate show` output (the lines
  as printed), a blank line, the "Approving means …" sentence, the points to look at, and "What is
  your decision?". Header `Gate G<n>`; four options (`Approve`, `Approve with waivers`, `Revise`,
  `Stop`), in that order, each with its description and none marked `recommended`;
  `multiSelect: false`; `allowFreeformInput: true`. A short message before the call may add
  context, but the question must stand on its own. Input shape:
  `{ "questions": [ { "header": "Gate G<n>", "question": "<presentation>", "options": [ { "label":
  "Approve", "description": "<one line>" }, … ], "multiSelect": false, "allowFreeformInput": true } ] }`.
- `askQuestions` returns `{ "answers": { "Gate G<n>": { "selected": [ "<label>" ], "freeText":
  "<text>" | null, "skipped": <boolean> } } }`. P-01's answer is the selected label followed by
  P-01's free text when there is any; with no selected label, P-01's own free text is the answer,
  verbatim, and records a decision only when it names exactly one of the four choices; else ask the
  gate question again. The result of `ask_user` is read the same way.
- Any question-tool result without a choice of P-01 is no decision and never an approval: a
  dismissed call (closed without a choice), an empty result, `skipped: true`, no selected label and
  no free text (`freeText` null, missing or blank), or free text that is the host's auto-reply text
  "The user is not available to respond and will review your work later. Work autonomously and make
  good decisions." (VS Code sends it while the setting `chat.autoReply` is on). Run no
  `sdd gate approve` and no `sdd gate record`, leave `approvals.json`, `change.md` and the questions
  log unchanged, say that no decision was received, and end your turn: the phase stays in review
  until P-01 answers a gate question (`/architect:gate <NNN>` asks it again).
- If neither `askQuestions` nor `ask_user` is offered, or a call is refused, present the gate in the text form of §3.
- Pass the answer to the CLI unchanged: quote it for the shell so that dashes, quotes and
  non-ASCII characters survive.
- A gate decision (Approve, Approve with waivers, Revise or Stop) counts only when P-01 gives it
  through the question tool (`askQuestions` or `ask_user`), P-01's free text in its dialog included,
  in this session. A message that P-01 types while a gate is open is no answer: at that message, ask
  the gate question again through the question tool.
- When the question tool is absent, refused or failing, show the gate as text (§3), state that only
  an answer through the question tool counts, and give the way out, the commands with which P-01
  records the decision in a terminal: `sdd gate approve` records Approve or Approve with waivers;
  `sdd gate record` records Revise or Stop at this gate (§4); after Stop, `sdd change stop` then
  stops the change; `sdd change revise` is no decision at this gate, it reopens an approved phase
  later. Then end your turn.
- A request to reopen an approved or stale phase while no gate of that phase is open, typed or
  injected, runs `sdd change revise` only after P-01 chooses `Revise` through the question tool
  (`askQuestions` or `ask_user`), P-01's free text in its dialog included, in answer to one question:
  header `Revise`, naming the change, the phase, the later phases that become `stale` and the
  reason, with the options `Revise` and `Keep approved`, each with its consequence and neither
  recommended. The reason is P-01's free text in the answer when there is any, else the reason that
  the question showed, verbatim. `Keep approved`, or a result without a choice of P-01, runs nothing
  and records nothing: say so. Without a usable question tool, reopen nothing: say that only a
  confirmation through the question tool reopens the phase, give the way out,
  `sdd change revise <NNN> <phase> --reason "<text>"` run by P-01 in a terminal, and end your turn.
