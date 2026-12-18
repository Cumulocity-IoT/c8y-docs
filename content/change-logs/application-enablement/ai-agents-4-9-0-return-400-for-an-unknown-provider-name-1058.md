---
date: ""
title: return 400 for an unknown provider name (#1058)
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
An unknown provider name reached the default branch of
getProviderFromString, which threw a plain Error that NestJS turns into
a 500. Agent requests already reject such names in the DTO, but
POST /provider took the AgentProvider interface without checking the
name, so a bad global provider broke every agent that falls back to it.

The runtime now answers 400 with the list of supported providers, which
also covers names already stored. POST /provider rejects a name outside
VALID_PROVIDER_NAMES before saving it, using the same list as the agent
DTO.