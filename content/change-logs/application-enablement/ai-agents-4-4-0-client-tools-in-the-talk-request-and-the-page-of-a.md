---
date: ""
title: client tools in the talk request and the page of a user message (#940)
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
ticket: MTM-67954
version: 4.4.0
---
A text talk request can declare client tools, which the browser runs. They
reach the model next to the agent's own tools. When the model calls one, the run stops with finishReason 'tool-calls' and the client resumes it with the tool result. Approval follows the same rules as for MCP tools.

- Limits: 128 tools, 256 KiB, provider-safe names, a schema Ajv compiles.  Input that fails the schema becomes a tool-error the model retries on.
- Only accepted on a talk request. Stored agent definitions and object
  agents reject clientTools.
- A user message can store the page it was typed on. The model never
  sees it.
- @c8y/ai-types adds ClientTool, ConversationMessagePage and
  CLIENT_TOOL_METADATA. Nothing is removed or renamed.
- trigger-ui-action is deprecated in favor of app__navigate and app__reload.