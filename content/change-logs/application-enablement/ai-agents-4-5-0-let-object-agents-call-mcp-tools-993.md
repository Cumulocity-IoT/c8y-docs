---
date: '2026-12-17'
title: Object agents can call MCP tools with API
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
ticket: MTM-68132
version: 4.5.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-17'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
---
Object agents can now use MCP tools with the API. Previously, only text agents used the tools defined in the `mcp` setting. Now, object agents use the same tools as text agents. 

Object runs follow the agent's `maxSteps` setting, and the last step runs without tools, so each agent run always ends with a response. If an object run has pending approvals, the API returns a 409 response. If the model returns no object, the API returns a 400 response that includes the finish reason. 
The health check now lists the tools that require approval. 
The echo provider simulates one tool call for object requests, which helps you test this behavior.
These additions are backward compatible. Existing text agents continue to work as before.
