---
date: ""
title: show what a code mode call does in its row of the Assistant chat (#995)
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
ticket: MTM-68949
version: 4.7.0
---
## What

Since `@c8y/ngx-components` 1025.21.2
(Cumulocity-IoT/cumulocity-ui#13741), every agent chat shows a code mode
call that explains itself (a code mode with `callDetails`, such as the
Assistant's `codemode_write`) with the description and the risk the
agent gave it **in its row**, in every state, with an icon that marks it
as running code. Expanding the row shows the code and its output. This
PR moves ai-plugins to that release and removes the Assistant's own copy
of that display, which until now showed the description and the risk
only in the details of a call that awaits approval.

- `package.json`: the Web SDK (`@c8y/ngx-components`, `bootstrap`,
`client`, `devkit`, `options`, `style`) goes from ^1025.15.3 to
^1025.21.2. In `yarn.lock`, `@schematics/angular` stays on the 22.3.0
already there.
- `assistant-agent/code-mode-call/` (removed): the Assistant's row,
details and `readCodeModeCall` did what the Web SDK does now.
- `assistant-agent-panel.component.ts`: the display config keeps only
`showDefaultToolDetails: 'all'`. The intersection type for
`toolLabelComponent` and its TODO are gone.

The Agent Manager's test chat, the tool test on the Tools page and the
AI chat widget render the same `<c8y-agent-chat>`, so they show these
rows too.

Two things look different from the Assistant's own row: the Web SDK
gives a call the agent rates low a green tag
(Cumulocity-IoT/cumulocity-ui#13792 makes it neutral), and it doesn't
move the risk tag down to the first line of text.

## Stack

On main, in GitHub stack #985. #975 to #984 are merged; review and merge
from the bottom up.

- #995 feat: [MTM-68949] show what a code mode call does in its row of
the Assistant chat **← this PR**
- #1020 feat: [MTM-68949] let a code mode pause while ai-workbench asks
the user itself

## Tests

- ai-plugins with 1025.21.2: all 435 unit tests pass (the specs of the
removed components went with them), the plugin builds, lint of the
changed file is clean.
- **Not checked in a browser** with 1025.21.2 yet. The Cypress e2e tests
run only once `qa-verify` is added.

🤖 Generated with [Claude Code](https://claude.com/claude-code)


[MTM-68949]:
https://cumulocity.atlassian.net/browse/MTM-68949?atlOrigin=eyJpIjoiNWRkNTljNzYxNjVmNDY3MDlhMDU5Y2ZhYzA5YTRkZjUiLCJwIjoiZ2l0aHViLWNvbS1KU1cifQ