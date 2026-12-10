---
date: ""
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
---
Object agents now use the MCP tools in their `mcp` setting, as text
agents do (ADR-008). Needed by Analytics Builder's "AI Agent" block.

- Share MCP tool loading and auditing between text and object agents.
- Object runs use the agent's maxSteps; the last step gets no tools.
- 409 with pending approvals; 400 with the finish reason if no object.
- Health check lists toolsRequiringApproval (skips servers over 5 s).
- Cancel MCP discovery and legacy SSE connects on disconnect.
- Echo provider simulates one tool call for object requests.
- ai-types: ObjectCompletion.maxSteps, McpToolReference (additive).