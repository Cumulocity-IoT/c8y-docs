---
date: '2026-12-18'
title: Separate code modes for reading and changing data in agents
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
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-18'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
---
An agent can now have up to five code modes instead of the single `codemode` tool. Each code mode is a separate tool with its own name, selection of APIs, and user approval, so an agent can read data without approval and ask only before it changes data. In the AI Agent Manager, you add code modes in the new **Code mode** tab of a text agent, with the types **Read all**, **Write all**, and **Custom**. A code mode can also ask the agent to describe each run and to rate its risk, and the chat shows both in the approval request.

The Assistant now uses two code modes. It reads the data of your tenant without asking and asks for your approval only before it changes data. Before, it asked before each run of code.

Existing agents keep working, and you do not need to take any action. An agent with the `codemode` tool shows it as its first code mode in the **Code mode** tab, and the **Tools** tab no longer lists the tool. If you override the Assistant with a custom agent, your agent keeps its `codemode` tool until you change its code modes.

For details, see [Using code mode in agents](/ai/ai-workbench/#using-code-mode-in-agents) and, for the Assistant, [Tool approval](/assistant/administering-the-assistant/#tool-approval).
