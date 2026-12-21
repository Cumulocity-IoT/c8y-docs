---
date: ""
title: Unknown provider names are rejected with a clear error
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-68865
version: 4.9.0
---
If the global provider was set with a provider name that the AI Agent Manager does not support, the name was saved without an error. Every agent that used the global provider then failed with HTTP status 500 and no explanation.

Setting the global provider with an unsupported name now fails with HTTP status 400. Agents that run with an unsupported provider name, for example one saved before this fix, also return HTTP status 400, and the error message lists the supported providers.