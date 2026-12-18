---
date: ""
title: Dashboards switch to one column based on their own width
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
ticket: MTM-69242
version: 1025.26.3
---
Dashboards now switch to the one-column layout when the dashboard itself is 768px wide or less, instead of the browser window. When a side panel or a wider navigator makes the dashboard narrower, widgets now stack in one column instead of being squeezed into narrow columns with cut-off titles.