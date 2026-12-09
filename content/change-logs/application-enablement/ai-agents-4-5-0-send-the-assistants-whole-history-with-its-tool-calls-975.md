---
date: ""
title: send the Assistant's whole history with its tool calls (#975)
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
ticket: MTM-69098
version: 4.5.0
---
## What

The Web SDK's chat sends an earlier answer to the agent as text only,
unless the answer contains a tool approval. For the Assistant, that
causes two problems:

- The model doesn't know it called a tool in an earlier turn. Asked "Was
the page reloaded?", it says it hadn't sent the reload and calls
`trigger-ui-action` again, so the page reloads twice.
- When a run stops for an approval, it resumes without the results of
the calls made before the approval. A code mode write loses the read it
was built on, and the agent runs the read again (MTM-69098).

The Assistant now sends its whole history, with every tool call and
result:

- `AssistantAgentAIService`, provided on the panel, replaces the chat's
`convertToAgentMessageFormat` with the Web SDK's
`toConversationMessages`, the conversion the chat uses to store
conversations. It sends one message per step with its tool calls and
results, and leaves out the display data (timestamp, usage, agent name).
- `pruneMessagesForAgent` passes every message through, because the
default prune removes the tool results and step boundaries before the
conversion.

Cost: every tool result is sent again with each later request, including
large code mode reads. Those results don't change, so prompt caching can
cover them, and the backend pruning in MTM-69109 will shorten the old
ones.

This is a workaround that overrides a protected Web SDK method. The fix
belongs in the Web SDK, and the service is removed once it ships there
(TODO in the code).

#972 is stacked on this PR.

## Testing

- `assistant-agent-ai.service.spec.ts` checks the history the chat
sends: an earlier answer goes out with its tool call and result, and a
run that awaits approval goes out with the read before it and ends with
the approval response.
- Manually, in the Assistant:
- Ask "Can you reload the page?", then "Was the page reloaded?". The
second answer refers to the earlier call and doesn't call the tool
again. The second request contains the `trigger-ui-action` tool call and
its result.
- Ask for a change that needs a read first (for example "Rename device X
to Y"), approve the write, and check in the network tab that the resumed
request contains the read's `tool-result`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

---------

Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>