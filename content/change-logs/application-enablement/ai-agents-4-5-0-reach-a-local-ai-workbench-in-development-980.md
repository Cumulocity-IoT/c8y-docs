---
date: ""
title: reach a local ai-workbench in development (#980)
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-68949
version: 4.5.0
---
## What

`AI_WORKBENCH_URL` points the plugins' dev proxy and ai-agents at a
locally running ai-workbench, so a change to its code mode can be tried
without deploying ai-workbench to the tenant. Nothing changes in
production: ai-agents reads the variable only in development.

- `.env.example` documents the variable.
- `proxy.conf.mjs`: one helper, `localService(contextPath, target)`,
routes `/service/ai-agents` (`AI_SERVICE_URL`) and
`/service/ai-workbench` (`AI_WORKBENCH_URL`) to a local service when its
URL is set.
- ai-agents: `ConfigurationService.getWorkbenchUrl()`, and
`McpServerService` sends an MCP server under `/service/ai-workbench/` to
that URL.
- `.claude/CLAUDE.md` names the variable next to `AI_SERVICE_URL`.

The ai-workbench change in #982 can only be tried this way: the
ai-workbench deployed on a tenant ignores `describeUnselected` until it
is released.

## Stack

Split from the old #972, each on top of the one below (GitHub stack
#985). Depends on #975; review and merge from the bottom up.

- #975 fix: [MTM-69098] send the Assistant's whole history with its tool
calls
- #980 chore: [MTM-68949] reach a local ai-workbench in development **←
this PR**
- #981 feat: [MTM-68949] several code modes per agent in ai-agents
- #982 feat: [MTM-68949] a code mode can describe the operations it
leaves out
- #983 feat: [MTM-68949] the Assistant reads and writes with two code
modes
- #972 feat: [MTM-68949] add and configure several code modes in the
Agent Manager
- #984 feat: [MTM-68949] select the APIs of a code mode in a table
- #995 feat: [MTM-68949] show what a code mode call does in its row of
the Assistant chat (draft, waits for the Web SDK)

## Tests

- ai-agents: `mcp-server.service.spec.ts` covers the rewrite, and that a
service whose path only starts with `/service/ai-workbench` stays on the
tenant. All other tests pass except the two audit tests "marks a call
the user approved…" in `agent.implementation.spec.ts`, which fail on
#975 without this stack as well.

🤖 Generated with [Claude Code](https://claude.com/claude-code)


[MTM-69098]:
https://cumulocity.atlassian.net/browse/MTM-69098?atlOrigin=eyJpIjoiNWRkNTljNzYxNjVmNDY3MDlhMDU5Y2ZhYzA5YTRkZjUiLCJwIjoiZ2l0aHViLWNvbS1KU1cifQ

---------

Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>