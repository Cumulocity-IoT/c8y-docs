---
date: '2026-12-15'
title: Restoring a dashboard version is attributed to the correct user
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-67967
version: 1025.21.2
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-15'
  - label: apj.cumulocity.com
    date: '2026-12-15'
  - label: jp.cumulocity.com
    date: '2026-12-15'
  - label: us.cumulocity.com
    date: '2026-12-15'
  - label: cumulocity.com
    date: '2026-12-15'
---
When you restore a previous version of a dashboard, the restored version now shows you as the user who performed the restore. Previously, the restored version showed the user who originally created that version, which made it unclear who changed the dashboard.
