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
Jira: [MTM-69107](https://cumulocity.atlassian.net/browse/MTM-69107)

## Issue

Calling an agent that a microservice exposes in its manifest always
failed with 404, even with `x-from-app` set to the microservice's
context path. `getAppByContextPath` resolved the application via `GET
/application/applications/{contextPath}/manifest`, which only serves
hosted applications. The platform has no other lookup of a microservice
by context path, and filtering by name doesn't work either: a
microservice's name can differ from its context path (this service is
`ai-agents`, served under `ai`).

On top of that, an agent of an application only resolved with
`x-from-app`. Calls without it, or with the header of a shell
application such as Cockpit (forwarded to agent-2-agent calls), couldn't
reach agents the Agent Manager lists.

## Fix

`getAgent` resolves an agent in this order:

1. A local agent (tenant option), as before.
2. The hosted application named by `x-from-app`, via its manifest. No
listing, so plugins called with the header stay as fast as before.
3. The applications the Agent Manager lists
(`listApplicationsWithAgents`, the service user's view, which includes
plugins). The one named by `x-from-app` wins, otherwise the only one
exposing the agent.
4. Several applications expose the name and `x-from-app` doesn't pick
one: **409**, naming them, instead of running an arbitrary one.

`ApplicationService.findAppExposingAgent` replaces
`getAppByContextPath`. The search matches the `agents` map of the listed
applications, so it fetches only the one agent definition it resolves.

Local agents stay local:

- `updateAgent` only resolves local agents. A PUT for an agent only an
application exposes is a 404, with or without `x-from-app`. Before, a
PUT with the header saved the application's agent as a local one.
- `createAgent` and `updateAgent` always store `availability: PRIVATE`
and no `source`. The agent controller has no `ValidationPipe`, so a body
could store `SHARED`, which the Agent Manager then shows as an
application's agent that can't be edited.

`checkAgent` adds the 409 message to `messages` rather than swallowing
it. The `x-from-app` description on the five endpoints says the header
is optional.

## Behavior

Checked against a preprod tenant with the service running locally:

| Request | Result |
|---|---|
| `dataprep-rule-author`, no header | 200 from microservice
`dataprep-expert` |
| `firmware-update-proposer`, `x-from-app: firmware-admissibility` |
200: manifest 404, found in the listing (404 before this PR) |
| `c8y-dashboard-agent`, `x-from-app: cockpit` | 200 from `ai-plugins`
(404 before this PR) |
| `c8y-scada-svg`, `x-from-app: devicemanagement` | 200 via the
manifest, no listing |
| `c8y-scada-svg`, no header | 409: exposed by `digital-twin-manager`,
`devicemanagement`, `cockpit` |
| `c8y-assistant-agent`, `x-from-app: ai-plugins` | 200, the local agent
wins |

## Open question

Agents bundled with several platform apps (`c8y-scada-svg` and
`c8y-html-widget` ship in Cockpit, Device Management and Digital Twin
Manager) are a 409 without `x-from-app` unless a local agent exists. The
apps send the header themselves. The alternative is to pick one and log
a warning, which could run another version's prompt. Feedback welcome.

## Related

- #894 leaves agents of other applications out of the assistant's agent
select because they only resolved with `x-from-app`. With this PR they
resolve without it.
- #845 edits `agent.controller.ts` next to the `x-from-app`
descriptions, so expect a small conflict there.
- #688 had a similar scan (`findAppDeclaringAgent`, a1b7acb5) and
reverted it in dfb98580 after passing the plugin's context path fixed
that case. This PR renames the mock it left behind in
`agent.implementation.spec.ts`.

## Tests

- `application.service.spec.ts`: hosted fast path without listing
(version suffix stripped), microservice by context path, only app
without a header, hint that doesn't expose the agent, 409 on several,
not found.
- `agent.implementation.spec.ts`: resolution with and without the
header, strict update, `PRIVATE` without `source` on create and update.
- All `ai-agents` unit tests pass except the two `tool-call audit`
tests, which also fail on `main` without this change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)


[MTM-69107]:
https://cumulocity.atlassian.net/browse/MTM-69107?atlOrigin=eyJpIjoiNWRkNTljNzYxNjVmNDY3MDlhMDU5Y2ZhYzA5YTRkZjUiLCJwIjoiZ2l0aHViLWNvbS1KU1cifQ

Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>