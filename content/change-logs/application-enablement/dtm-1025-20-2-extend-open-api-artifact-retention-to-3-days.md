---
date: ""
title: "Extend OpenAPI artifact retention to 3 days"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-VSkj2iV9m"
      label: "Fix"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3399"
version: "1025.20.2"
---
The OpenAPI workflow of the Digital Twin Manager microservice kept the
generated `openapi.yaml` only for 1 day. If generating or committing the
JS/TS client failed, the spec could expire before it was downloaded to
rerun the generation. The spec is now kept for 3 days, so a failed run
can be retried within that time.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-authored-by: Claude Haiku 5.5 <noreply@anthropic.com>