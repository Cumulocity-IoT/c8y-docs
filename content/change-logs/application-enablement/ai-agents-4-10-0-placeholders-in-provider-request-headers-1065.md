---
date: ""
title: placeholders in provider request headers (#1065)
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
ticket: MTM-69476
version: 4.10.0
---
## Why

Customers want to tell on the LLM side who caused a request, for example
to assign the costs to a customer, an application or a user in the
provider account or in a gateway in front of it. Fixed provider
`headers` were already sent with every call, but there was no way to
send a value of the request itself, such as the user or the calling
application.

## Change

Provider header values can contain placeholders that are replaced for
every request:

| Placeholder | Replaced with |
| ------------ |
-------------------------------------------------------------------------------------------------
|
| `{{user}}` | Name of the user who runs the agent |
| `{{tenant}}` | ID of the tenant |
| `{{agent}}` | Name of the agent |
| `{{app}}` | Context path of the app that exposes the agent, or else of
the hosted app named by `x-from-app` |

```json
POST /service/ai/provider
{
  "name": "openai",
  "model": "gpt-5",
  "apiKey": "...",
  "headers": { "x-c8y-user": "{{user}}", "x-cost-center": "{{tenant}}/{{agent}}" }
}
```

- `src/provider/provider-headers.ts` (new): the placeholder list,
`resolveProviderHeaders` and `validateProviderHeaders`.
- `ProviderService.getResolvedProvider` takes the values of the request
as an optional third argument and resolves the headers of the global
provider before the model is created. Without it, and for an agent's own
provider, the headers are sent as configured.
- `AgentImplementation.prepareSettings` builds these values from the
request and the agent, so text, object, streaming and test runs are
covered.
- `ApplicationService.findHostedContextPath` (new) tells whether the
application named by `x-from-app` exists. It is only called when a
header uses `{{app}}` and no application exposes the agent.
- `POST /provider` rejects `headers` that are not a map of strings or
that use an unknown placeholder (400).
- `docs/rest-api.md`: new section "Request headers".

Backend only. There is no UI change: in the AI Agent Manager the headers
go into the existing "Custom provider settings" JSON of the model
configuration.

## Behavior to review

- Nothing identifying is sent unless an admin configures it. The user
name is personal data that leaves the platform once `{{user}}` is used.
- Placeholders are only replaced in the headers of the global provider.
An agent's own provider, which an application can ship with its own
`baseURL`, sends its headers as written, so it cannot have the user or
tenant sent to its own host.
- `{{app}}` prefers the application that exposes the agent. For other
agents it is the `x-from-app` header, which the caller sets: it is only
used if a hosted application with that context path exists, but a caller
can still name another existing application.
- A header whose value is empty after the replacement is not sent.
- In a replaced value, everything but letters, digits and `.`, `_`, `@`,
`-` is percent-encoded, and the value is cut off after 256 characters. A
value can therefore not start a new header or change a JSON or list
header value it is placed in.
- `{{agent}}` is only filled with a valid agent name. An application's
agent file can still carry the name of another agent; the audit log
records the same name.
- Provider precedence (`resolve-provider.ts`) is unchanged: an agent
that runs on the global API key still cannot set headers of its own.
`{{agent}}` tells agents apart.
- Unknown placeholders are only rejected on `POST /provider`.

## Security review

A review of the first commit found the points fixed in the second one: a
placeholder pattern that took seconds on a long unclosed placeholder
(2.9 s for 2,000 spaces, now 0.5 ms for 200,000), placeholders resolved
for agent-owned providers, a free-form `{{app}}`, values that could
break out of structured header values, and an unchecked agent name.

Not part of this PR: `GET /agent/...` and `GET /provider` mask only
`apiKey`, so header values that hold a credential are returned in clear.
That was the case before this change and needs its own ticket.

## Verified

- New `provider-headers.spec.ts`, and new cases in
`provider.service.spec.ts`, `provider.controller.spec.ts`,
`application.service.spec.ts` and `agent.implementation.spec.ts`. The
ai-agents suite passes (68 suites, 1285 tests), and eslint and tsc are
clean.
- Real AI SDK calls through `ProviderService` against a local HTTP
listener: the global headers arrived resolved (`x-c8y-user: jan`,
`x-cost-center: t123/support-agent`), a breakout attempt in the app
value arrived as `x%22%2C%22user%22%3A%22ceo`, a line break as `%0D%0A`,
and an agent with its own key sent `{{user}}` and `{{tenant}}`
unresolved. Without an application the `x-c8y-app` header was absent.
- Not checked against a tenant, and there is no Cypress coverage.

Closes MTM-69476