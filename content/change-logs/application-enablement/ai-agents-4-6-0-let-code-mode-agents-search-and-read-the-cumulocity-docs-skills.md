---
date: ""
title: AI Workbench agents can search and read the agent skills from the documentation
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
ticket: MTM-67977
version: 4.6.0
---
Agents in AI Workbench can now find and use the [agent skills](/skills/) from the {{< product-c8y-iot >}} documentation, for example, handling alarms, registering devices, or installing software. Code mode has a new `skills` global: `skills.search` finds the skills for a task, and `skills.read` loads a skill by its ID or its documentation URL. Each skill starts with a short header that lists its API requests as the `c8y` calls the agent can make, so the agent needs no curl commands or credentials.

The name `skills` is now reserved. If your tenant has a microservice named `skills`, AI Workbench now exposes it as `skills2`. Update any code that uses the old name.