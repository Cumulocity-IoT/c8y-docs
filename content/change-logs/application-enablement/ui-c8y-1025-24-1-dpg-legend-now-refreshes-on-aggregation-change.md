---
date: '2026-12-17'
title: Data point graph legend refreshes on aggregation change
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
ticket: MTM-67917
version: 1025.24.1
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-17'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
---
The legend of the data point graph did not update when you changed the aggregation of the graph. The legend kept showing values for the previous aggregation, so it did not match the data in the graph. Now the legend refreshes when you select a different aggregation, and it shows the values that match the displayed data.
