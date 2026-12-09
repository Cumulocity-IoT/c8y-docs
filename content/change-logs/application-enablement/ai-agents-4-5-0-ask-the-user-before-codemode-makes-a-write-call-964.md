---
date: ""
title: ask the user before codemode makes a write call (#964)
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-67978
version: 4.5.0
---
Top PR of the stack that starts with #956. It adds the approval flow
inside a running `codemode` call and ships it turned off.

## Off by default

The team decided on 2026-11-20 not to use this flow for now. The code is
merged, and one workbench setting turns it on:

- Nitro runtime config `codemodeApprovals`, default `false`. Set
`NITRO_CODEMODE_APPROVALS=true` to turn it on.
- Off: platform calls and MCP tool calls inside `codemode` run directly,
as today. The workbench opens no MongoDB connection.
- Off: a call that still carries a `requestState` from an earlier pause
is refused with "Approvals unavailable." and runs nothing.
- The `codemode` tool is always listed with `destructiveHint: true`, so
ai-agents asks the user before each `codemode` call, as it does today.

There is no setting in ai-agents. When the flow is on, the workbench
lists the tool with `_meta: { "com.cumulocity/asksForApproval": true }`.
ai-agents leaves the asking to the workbench only for a tool that
carries this flag with the value `true` and that comes from the
workbench URL. This narrows the rule from #956, which skipped the
ai-agents approval for every tool of a workbench connection.

## What the flow does when it is on

- `codemode` pauses before a platform request that is not a read
(anything but GET and HEAD) and before an MCP tool that is not marked
read-only.
- It answers the tool call with an MCP `input_required` result, with one
question per waiting call. Parallel calls can each get a question in the
same round.
- When the answers come back, the code runs again from the start. Calls
that already finished are answered from the stored run and are not sent
again.
- A denied call throws an error the code can catch.
- `codemode.step(name, fn)` records a value that changes between runs
(time, random values, generated IDs) and gives it back on the next run.
- A paused run is tied to tenant and user, can be continued once, and
expires after 24 hours.
- A client that cannot show a question gets an error before anything is
stored or sent.
- A stored answer wins over the current rules: a call the user denied is
not sent, even if the tool is marked read-only by the time of the retry.
- ai-agents continues a call only with the `requestState` of its
question, passes on only the answers to questions that were asked, and
checks the tool call's own name.

## QA

With the default setting, check that the new flow is **not** shown:

- [ ] In the Agent Manager test chat, ask an agent with the workbench
tool to create a managed object. The normal tool approval for `codemode`
appears before the call. No approval question from the workbench appears
while the code runs.
- [ ] After approving, the object is created and the agent answers.
- [ ] A read (for example "list five devices") behaves as before.
- [ ] The workbench log has no MongoDB connection line and no line about
a missing connection string.

## Known gaps

- **A result can be lost when the model call fails after a resume
(non-streaming only).** ai-agents continues the approved call first, so
the write happens, and then calls the model. If the model call fails,
the request ends with a 400 and the result of the write is dropped. A
retry gets "expired or already used" from the workbench, because a
paused run is continued only once. Nothing is sent twice, and streaming
is not affected. A comment in `agent.implementation.ts` marks the place.
The fix has to return or keep the results and should cover the same loss
after a normal tool approval, so it is left for the later look at this
flow.
- **An approval for a tool on another MCP server does not cover which
server it goes to.** The answer covers the namespace, the tool, and the
arguments. The server list is read from the agent's config on every
request, so if that config changes the server's URL or headers between
question and answer, the approved call goes to the server configured at
the time of the answer. Only someone who may edit the agent's config can
cause this. A comment in `src/gate/request.ts` and the workbench README
mark it. To be revisited before the flow is turned on.

## Not in this PR

- The chat UI card for the workbench questions. It is not needed while
the flow is off.
- Cancelling a continued call. ai-agents has no cancel signal for a
request today; a comment marks the place.

## Tests

- ai-workbench: typecheck clean, Vitest 27 files, 408 tests pass.
- ai-agents: typecheck clean, Jest 42 suites, 668 tests pass.
- Cypress: `cypress/e2e/no-llm/workbench-approval.cy.ts` reads the tool
listing first. With the flow off it sends no write and checks that
`codemode` is listed as destructive without the approval flag. The pause
test runs only when the flag is there. Not run locally.
- Not run: the other Cypress suites and the contract tests.

---

<sub>Stack created with <a
href="https://github.com/github/gh-stack">GitHub Stacks CLI</a> • <a
href="https://gh.io/stacks-feedback">Give Feedback 💬</a></sub>