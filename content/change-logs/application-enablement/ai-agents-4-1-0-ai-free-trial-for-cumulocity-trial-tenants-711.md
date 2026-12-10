---
date: ""
title: Trial tenants can try AI agents with a free AI trial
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
ticket: MTM-67390
version: 4.1.0
---
Cumulocity trial tenants can now use AI agents without configuring their own AI provider first. In the AI Agent Manager, the new **Free trial** card on the **Control Panel** starts a free AI trial that runs agents on an OpenAI key provided by Cumulocity. Each trial has a spending limit and a time limit. The card shows the remaining credit and days, and warns you when 80% of the credit is used or 7 days remain. When the trial ends, you can configure your own provider or select **Talk to sales**. If you configure your own provider, Cumulocity always uses it instead of the trial. Each tenant can start the trial once.

AI provider errors now return stable error codes instead of the raw provider response, and the service no longer writes API keys or full prompts to its logs.