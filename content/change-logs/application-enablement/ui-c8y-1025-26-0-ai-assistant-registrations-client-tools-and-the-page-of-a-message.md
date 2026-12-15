---
date: ""
title: Client tools for the Assistant chat

product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-67959
version: 1025.26.0
---
Components and routes can now give the AI assistant client tools. The agent calls a client tool, the browser runs it, and the result goes back to the model. Before, the assistant could act on the page only through the `trigger-ui-action` server tool.

- The new `@c8y/ngx-components/ai/assistant` entry point provides `AssistantService`. It opens the assistant panel and hands it the tools registered with `AssistantRegistryService.register()` or `hookAssistant()`. Every application now gets the `app__navigate`, `app__reload`, `app__listApps`, and `app__switchApp` tools.
- The `agent-chat` component has a new `clientTools` input. The tool's annotations decide whether a call needs the user's approval. An `approval` set for the tool in the agent definition overrides them.
- A client tool can declare a preview component, which the approval card shows. On a call with a preview, the user can select **Suggest a change** next to **Deny**. The call is denied, and the agent receives a `ToolApprovalDecision.reason` that tells it what to change.
- With the new `askUser` input, the agent can use the `chat__askUser` tool to ask the user a multiple-choice question. The answer becomes the tool result. It is off by default.
- With `pageReference: 'enabled'` in the chat configuration, each user message stores the page it was typed on and shows it as a link. The agent receives a `[PAGE]` line whenever the page changes. It is off by default.