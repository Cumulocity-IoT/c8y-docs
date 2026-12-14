---
date: ""
title: let Code Mode agents search and read the Cumulocity docs skills (#987)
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
## Problem

c8y-docs publishes step-by-step agent skills (`content/skills/`, 61 of
them: handle alarms, register devices, install software, …). Code Mode
agents could not find or read them, and the skills describe raw REST
calls with curl and credentials, which is not how Code Mode works.

## Change

- **Skills snapshot.** `update-docs.mjs` also builds the skills from the
same pinned c8y-docs commit: 60 skills (the `authentication` skill is
left out, since auth is handled), shortcodes stripped, links absolute,
plus a prebuilt MiniSearch index in `docs-snapshot/`. The build fails if
an `api:` list cannot be read.
- **New `skills` global.** Search only; the prompt describes the API and
lists no skills.

  ```ts
  const hits = await skills.search('acknowledge alarms')
// [{ id: 'cumulocity/handle-alarms', origin: 'cumulocity', name:
'cumulocity-handle-alarms', description }]
const s = await skills.read(hits[0].id) // or the published skill URL
  // { id, origin, name, text }
await docs.read('https://cumulocity.com/docs/skills/...') // points to
skills.read('cumulocity/...')
  ```

- **Code Mode header per read.** Each skill's text starts with a short
header: auth is handled, and `METHOD path → c8y.method` for the calls of
the skill's `api` list this agent can make. Calls are matched by method
and path, so service calls (`/service/dtm/...`) map to the service's
namespace when the agent has it. Every skill stays visible, like the
guide; only the header follows the agent's surface.
- **`skills` reserved** as a namespace name (a service called `skills`
becomes `skills2`). ADR-005 updated.
- Prompt, `codemode.describe` overview and the typo hint mention
`skills`.

## Verified

- Vitest: snapshot (count, no shortcodes, ids), every `api` entry
resolves in the bundled core spec (the 2 DTM calls are the listed
exceptions), search, read by id and URL, header with hidden calls and an
empty surface, DTM via an alias, unknown id, `docs.read` pointer,
reserved name, sandbox run. Typecheck passes.
- The snapshot stays at the pinned c8y-docs commit; the next
`update:docs` run moves guide and skills together.

Stacked on #986.