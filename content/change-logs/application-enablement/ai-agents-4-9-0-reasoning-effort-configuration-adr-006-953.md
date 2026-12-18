---
date: ""
title: reasoning effort configuration (ADR-006) (#953)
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
Agents set the reasoning effort with the AI SDK v7 portable `reasoning`
option. The effort is a provider field, inherited from the Control panel
like the model.

- Add `reasoning` to the provider ('provider-default', 'none', 'minimal'
  ... 'max'); 'provider-default' sends nothing to the provider
- Inherit it from the Control panel unless the agent sets its own; a
  forced Control panel provider also forces the effort
- Turn on Google's includeThoughts for an effort, unless the agent sets
  it; explicit providerOptions still win
- Reject unknown levels and a top-level `agent.reasoning` with HTTP 400
- Control panel: effort select with the levels of each provider, and a
  warning with the number of agents that set their own effort when the
  provider changes
- Agent model configuration: effort row, inherited or overridden, with
  notes when providerOptions already set an effort or for a custom
  endpoint; validated in the JSON editor too
- An agent with its own key locks the model, effort and endpoint on,
  prefilled from the Control panel, as the backend does not merge them
  into such a provider
- Hide the effort for Perplexity and echo; Ollama offers Off and On