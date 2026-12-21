---
date: ""
title: Separate code modes for reading and changing data in AI agents and the Assistant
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
ticket: MTM-68949
version: 4.7.0
---
Until now, an agent had a single `codemode` tool with one user approval setting for all code, whether the code only read data or changed it. An agent can now have up to five [code modes](/ai/ai-workbench/#what-is-code-mode). Each code mode is a separate tool of the agent with its own name, selection of APIs, and user approval. This way, an agent can read data without approval and ask only before it changes data.

In the AI Agent Manager, text agents have a new **Code mode** tab. To add a code mode, click **Add code mode** and select its type. **Read all** calls only the read (GET) operations of the platform and microservice APIs and runs without user approval. **Write all** has full access to all APIs, including the MCP tools of microservices, and asks for user approval on every run. With **Custom**, you set the name, the description, and the user approval yourself and select the APIs in a table or as JSON. A code mode can also ask the agent to describe what its code does and to rate the risk of each call, as **Write all** does. The chat then shows the description and the risk level in the row of the call, and the code and its output when you expand the row. The agent writes both itself, and nothing checks them against the code. The selection of APIs is not an access restriction: the agent always acts with the permissions of the user it works for.

The Assistant now uses two code modes instead of the `codemode` tool. It reads data with `codemode_read`, shown in the chat as **Read Cumulocity data**, without asking. It asks for your approval only before it changes data with `codemode_write`, shown as **Change Cumulocity data**, and the approval request shows what the code does and its risk level. Before, the Assistant asked for approval before each run of code.

Existing agents keep working, and you do not need to take any action. An agent that uses the `codemode` tool shows it as its first code mode in the **Code mode** tab, and the **Tools** tab no longer lists the tool. If you configure agents through the REST API, define the code modes in the new `codeModes` field of the agent.
