---
date: '2026-12-14'
title: Asset property selector shows number and boolean icons for 0 and false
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
ticket: MTM-69175
version: 1025.22.1
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-14'
  - label: apj.cumulocity.com
    date: '2026-12-15'
  - label: jp.cumulocity.com
    date: '2026-12-15'
  - label: us.cumulocity.com
    date: '2026-12-16'
  - label: cumulocity.com
    date: '2026-12-16'
---
In the asset property selector, each property shows an icon that indicates its data type, such as a number or a boolean. Previously, properties with the value 0 or false did not display these icons, so you could not tell their type at a glance. Now the selector shows the number icon for 0 and the boolean icon for false, so every property displays its correct type icon. This change affects only how the selector displays properties. Your existing assets, tenants, users, applications, and devices keep their data, and you do not need to take any action.
