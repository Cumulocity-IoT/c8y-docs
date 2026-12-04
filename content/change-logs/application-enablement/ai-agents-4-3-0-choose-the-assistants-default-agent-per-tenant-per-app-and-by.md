---
date: ""
title: choose the assistant's default agent, per tenant, per app and by the app itself (#894)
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
---
>
[ADR-010](https://github.com/Cumulocity-IoT/c8y-ai-agents/blob/hnaether-c8y/assistant-default-agent/docs/decisions/ADR-010-assistant-default-agent.md)
records the decisions and why. #887 (delegation between agents) was
built on an earlier state of this branch and needs rebuilding on it.

## Problem

The assistant panel always runs its built-in agent,
`c8y-assistant-agent`. An admin can't put another agent behind it,
neither for the whole tenant nor for one app. A team that ships its own
app, for example Data Preparation, can't make the assistant start with
its own agent there either.

## Decision

1. **Admins choose the agent the assistant runs** in the Control panel:
a tenant-wide default, and optionally a default per app. Any text agent
of the tenant can be chosen; there is no allowlist.
2. **An app can set its own default** in the `aiAssistant` option of its
`cumulocity.config.ts`, so its team sets it once, without each tenant's
admin:
   ```ts
   runTime: { aiAssistant: { defaultAgent: 'data-prep-assistant' } }
   ```
3. **The assistant tries, in this order:** the admin's default for the
app, the app's own default, the admin's tenant-wide default, the
built-in agent. It runs the first one that exists.
4. **Admins can turn off the defaults per app** with one switch, their
own and the apps'. Then every app runs the tenant-wide default, and the
list collapses but keeps its entries, as in the OpenTelemetry export
section. It is on by default.
5. **Without admin settings and app options nothing changes.**

There is no agent picker for users (MTM-67958 is not part of this PR).

## Screenshots

The Control panel's new "Assistant" section, on a development tenant.
The defaults of `administration` and `data-prep` are added to the apps
list reply in the browser, because no app sets the option yet.

**Two apps set their own default**

![The Assistant section with the fieldsets Tenant and Apps; under Apps
the switch is on and two entries are tagged "set by app", each with an
Override
button](https://github.com/Cumulocity-IoT/c8y-ai-agents/blob/c4707d4a/docs/specs/assistant-default-agent/app-defaults.png?raw=true)

**The admin overrides one of them and adds a default for another app**

![The entry of data-prep with an agent select and the tags "overrides"
and "app default overridden", the entry of cockpit tagged "custom", and
the entry of administration tagged "set by
app"](https://github.com/Cumulocity-IoT/c8y-ai-agents/blob/c4707d4a/docs/specs/assistant-default-agent/override.png?raw=true)

**Defaults per app turned off**

![The switch under Apps turned off; the list of defaults per app is
collapsed](https://github.com/Cumulocity-IoT/c8y-ai-agents/blob/c4707d4a/docs/specs/assistant-default-agent/switch-off.png?raw=true)

## Changes

- **`ai-types`:** `AgentSettings.assistant?: { defaultAgent?,
defaultAgentByApp?, allowAppDefaults? }`, stored in the existing
settings tenant option. Additive.
- **`ai-agents`:** `AssistantSettingsDto` validates the block: agent
names follow the agent API's name rule, at most 100 defaults per app
keyed by context path, and the switch is a boolean.
- **`ai-plugins`, Control panel:** a new "Assistant" section
(`c8yai-assistant-settings`) with two fieldsets: "Tenant" with the
tenant-wide default, and "Apps" with the switch and, below it, one list
with an entry per app that collapses with the switch. The list shows the
admin's rows and the defaults the apps set themselves, with the tags of
overridden and cloned agents and an "Override" action. Each section of
the Control panel now saves only its own settings field.
- **`ai-plugins`, assistant:** `AssistantAgentSelectionService` works
out the agent for the current app and skips agents that don't exist. An
agent an app ships is looked up in that app.
- **App option type:** [cumulocity-ui
#13712](https://github.com/Cumulocity-IoT/cumulocity-ui/pull/13712) adds
`aiAssistant` to `ApplicationOptions`. Until ai-plugins uses a Web SDK
release with it, a local type mirrors it.
- **Docs:** ADR-010 records the decisions.

## Test plan

- [x] `ai-plugins` unit tests: 343 pass (order and fallback, the Control
panel section, the health check)
- [x] `ai-agents` settings and agent name tests pass (DTO through the
`ValidationPipe`)
- [x] Manual, Control panel against a development tenant, with the apps'
own defaults stubbed in the browser: list, switch, Override, and the
saved request body
- [ ] Cypress `no-llm/control-panel.cy.ts`: needs this build on the
Cypress tenant
- [ ] Manual: an app that really sets `aiAssistant`, and the assistant
starting with that agent. No app sets the option yet.

## Risks

- **Old services reject the new settings fields.** The Control panel
hides the section while `GET /settings` has no `assistant` key. If the
service is rolled back while assistant settings are stored, it still
returns them, so the section shows but its Save fails. The other
sections keep saving, as each sends only its own field.
- **The app option is not final.** Its name and shape follow
cumulocity-ui #13712.
- **A missing agent costs a moment.** The assistant starts with the
first candidate before it knows whether the agent exists, so the chat
can show "agent not found" briefly before it switches.