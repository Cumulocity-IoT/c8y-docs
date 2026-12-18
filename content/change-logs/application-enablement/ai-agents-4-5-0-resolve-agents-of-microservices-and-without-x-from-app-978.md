---
date: ""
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
---
Calling an agent that a microservice exposes in its manifest failed with a 404 error, even when `x-from-app` was set to the microservice context path, because the lookup covered only hosted applications. Agents of applications resolved only with the `x-from-app` header, so calls without the header, or with the header of a shell application such as Cockpit, could not reach the agents that Agent Manager lists. The agent lookup now checks local agents first, then the hosted application named by `x-from-app`, and then the applications that Agent Manager lists. If one application exposes the agent, the call resolves without the header. If several applications expose the same agent name and `x-from-app` does not select one, the call returns a 409 error that names the applications instead of running an arbitrary one. Updating an agent with a PUT request affects only local agents. A PUT request for an agent that only an application exposes returns a 404 error, with or without `x-from-app`. Previously, a PUT request with the header saved the application agent as a local agent. Created and updated agents are always stored as private without a source, so Agent Manager no longer shows a local agent as an application agent that cannot be edited. The agent endpoints now describe the `x-from-app` header as optional. Agents of microservices and applications now resolve in more cases. For example, the assistant can call agents of other applications without the header, and calls that previously returned a 404 error now succeed. Calls without `x-from-app` that match agents from several applications return a 409 error until you send `x-from-app` to select one application. Agents bundled with several platform applications, such as `c8y-scada-svg` in Cockpit, Device Management, and Digital Twin Manager, return a 409 error without the header unless a local agent with the same name exists, so these applications must send the header. Existing local agents remain unchanged. If you use a PUT request with `x-from-app` for an application-only agent, the request now returns a 404 error instead of creating a local agent.