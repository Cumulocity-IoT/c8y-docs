---
date: ""
title: run the page's client tools in the AI assistant panel (#943)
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
ticket: MTM-67959
version: 4.8.0
---
The assistant can now use the tools that components on the current page
register, and the panel shows their suggestions.

- Keep the panel open across reloads, and the conversation across app switches
- Let the assistant fill in the AI Chat Widget configuration; the user still saves
- Replace trigger-ui-action and the dashboard sub-agent with client tools
- Update @c8y packages to 1025.26.0

The assistant can no longer create dashboards on asset pages, because only
the device and group views register createDashboard.