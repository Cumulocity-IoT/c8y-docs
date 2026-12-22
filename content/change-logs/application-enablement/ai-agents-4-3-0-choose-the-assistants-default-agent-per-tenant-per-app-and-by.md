---
date: '2026-12-18'
title: Choose the default agent of the Assistant per tenant and per application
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
ticket: MTM-67957
version: 4.3.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-18'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
  - label: us.cumulocity.com
    date: '2026-12-11'
  - label: cumulocity.com
    date: '2026-12-11'
---
Previously, the Assistant always ran its built-in agent, and administrators could not replace that agent for the whole tenant or for a single application. Now, administrators select the agent that the Assistant runs in the new **Assistant** section of the **Control panel** in the AI Agent Manager. They can set a tenant-wide default and a default for each application, and they can select any text agent of the tenant. An application can also set its own default agent in its application options, so that its developers do not depend on the tenant administrator.

The Assistant runs the first of these agents that exists: the administrator's default for the application, the application's own default, the tenant-wide default, and the built-in agent. If a configured agent does not exist, the chat briefly shows an error before the Assistant switches to the next agent. When administrators turn off **Set a default agent per app**, every application runs the tenant-wide default, and the saved defaults per application are kept. Without these settings, the Assistant keeps running its built-in agent, and you do not need to take any action.
