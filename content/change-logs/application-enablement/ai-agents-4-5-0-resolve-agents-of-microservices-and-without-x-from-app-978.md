---
date: '2026-12-18'
title: Resolve agents of microservices and agents without the x-from-app header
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
ticket: MTM-69107
version: 4.5.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-18'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
---
Calling an agent that a microservice exposes in its manifest failed with a 404 error, even when `x-from-app` was set to the microservice context path, because the lookup covered only hosted applications. Agents of applications resolved only with the `x-from-app` header, so calls without the header, or with the header of a shell application such as Cockpit, could not reach the agents that the AI Agent Manager lists. 

The agent lookup now checks local agents first, then the hosted application named by `x-from-app`, and then the applications that the AI Agent Manager lists. If one application exposes the agent, the call resolves even without the header. If multiple applications exist with the same name and no `x-from-app` header is attached, a 409 conflict is sent.
