---
date: ""
title: add the assistant tool registry and its WebMCP bridge [GRAFT][release/cd] (#13848)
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
version: 1025.25.0
---
Components and routes need one place to offer tools to the AI assistant,
and browser agents should get the same tools through WebMCP. Keeping the
two apart means WebMCP can be turned off or replaced without touching the
assistant.

- assistant-registry: AssistantRegistryService registers tools for the
  lifetime of an owner, builds id__name tools plus getContext, applies
  roles and rejects invalid or duplicate names; hookAssistant() for apps
  and routes
- webmcp: modelContext() with a stand-in for browsers without WebMCP, and
  WebMcpService to publish tools for the lifetime of an owner
- browser-agent-access: provideBrowserAgentAccess() publishes the
  assistant tools on WebMCP and offers external WebMCP tools to the
  assistant, wrapping errors as { error }
- ApplicationOptions: disableBrowserAgentAccess turns the bridge off; the
  assistant keeps the tools of its own registrations