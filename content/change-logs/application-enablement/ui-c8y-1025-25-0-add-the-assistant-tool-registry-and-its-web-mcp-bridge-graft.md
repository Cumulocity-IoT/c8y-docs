---
date: ""
title: Added Assistant tool registry and WebMCP bridge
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
Components and routes can now offer tools to the AI assistant from one central place. Browser agents, such as a browser's built-in agent, can call the same tools through WebMCP.

- `AssistantRegistryService` registers the tools of an owner, such as a component or a route, for as long as the owner exists. Each tool is named `<id>__<name>`. A registration with a `getContext` callback also gets a `<id>__getContext` tool. The service applies the roles a tool requires and rejects invalid or duplicate names. To register tools from an application or a route without a component, use `hookAssistant()`.
- `provideBrowserAgentAccess()` publishes the assistant tools on WebMCP. It also offers the assistant the WebMCP tools that other code on the page published. If a tool throws when a browser agent calls it, the agent receives `{ error: message }`. Cockpit, Device management and Administration already include it. To give browser agents access in your own application, add it to the application's root providers.
- To turn the WebMCP bridge off, set `disableBrowserAgentAccess` in the application options. The assistant keeps the tools of its own registrations.

WebMCP is a draft, not a standard, so the WebMCP APIs are experimental and can change in a minor release.