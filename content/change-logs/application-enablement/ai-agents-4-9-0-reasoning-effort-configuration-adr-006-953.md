---
date: ""
title: Set the reasoning effort of AI agents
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
ticket: MTM-68188
version: 4.9.0
---
You can now set how much reasoning effort a model spends before it answers. In the **Control panel** of the AI Agent Manager, the new **Reasoning effort** field offers the levels that the selected provider supports. With **Provider default**, the model uses its own default.

Agents use the reasoning effort from the Control panel unless you override it in the model configuration of the agent. Agents with their own API key must set their own reasoning effort. For Ollama, you can turn reasoning on or off. Perplexity and the echo provider do not support a reasoning effort.

Existing agents keep working as before, and you do not need to take any action.