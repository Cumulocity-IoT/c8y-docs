---
date: ""
title: AI assistant registrations, client tools and the page of a message (#13571) [GRAFT][release/cd] (#13851)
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
Components and routes can now give the AI assistant client tools. The agent
calls them, the browser runs them, and the result goes back to the model.
Before this, the assistant could act on the page only through the
trigger-ui-action server tool.

- New ai/assistant entry point: AssistantService.register() and
  hookAssistant() for apps and routes. Every app gets app__navigate,
  app__reload, app__listApps and app__switchApp.
- agent-chat: new clientTools input. Approval follows the tool's
  annotations, and its approval setting overrides them.
- A tool can declare a preview component, and the approval card shows it.
- Next to Deny, the user can suggest a change. The call is denied with a
  ToolApprovalDecision.reason telling the agent what to change.
- chat__askUser asks the user a multiple-choice question, and the answer
  becomes the tool result.
- pageReference shows the page each message was typed on, and sends the
  agent a [PAGE] line when the page changes.