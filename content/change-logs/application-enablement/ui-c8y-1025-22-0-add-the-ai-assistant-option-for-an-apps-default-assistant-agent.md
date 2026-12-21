---
date: '2026-12-17'
title: >-
  Applications can set the default agent of the Assistant with the aiAssistant
  option
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-67957
version: 1025.22.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-17'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
  - label: us.cumulocity.com
    date: '2026-12-17'
  - label: cumulocity.com
    date: '2026-12-17'
---
Previously, only tenant administrators could choose the agent that the Assistant runs in an application, so every tenant had to configure it. Now, the Web SDK provides the `aiAssistant` application option. With this option, an application names its own default agent in the `runTime` options of its `cumulocity.config.ts` file:

```ts
runTime: {
  aiAssistant: { defaultAgent: 'data-prep-assistant' }
}
```

If another application or plugin ships the agent, set `fromApp` to the context path of that application or plugin. A default that an administrator sets for the application in the AI Agent Manager takes precedence over this option. Existing applications keep their current behavior, and you do not need to take any action.
