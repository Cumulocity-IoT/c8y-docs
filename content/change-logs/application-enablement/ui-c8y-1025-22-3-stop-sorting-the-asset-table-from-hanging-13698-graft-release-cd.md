---
date: '2026-12-15'
title: Sorting the Asset table by computed columns no longer hangs
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-YdSEScrEC
    label: Cockpit
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-69086
version: 1025.22.3
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-15'
  - label: apj.cumulocity.com
    date: '2026-12-16'
  - label: jp.cumulocity.com
    date: '2026-12-16'
  - label: us.cumulocity.com
    date: '2026-12-17'
  - label: cumulocity.com
    date: '2026-12-17'
---
In the Asset table widget, sorting by some computed columns, such as **Last measurement**, previously never finished if an asset had no measurement. The **Loading items...** spinner stayed on and the table did not respond. Now, the sort finishes and assets without a value are listed last.

The **Last measurement**, **Last device message**, and **Fieldbus item status** cells now load a single value, like the other computed columns. They update when the table is refreshed automatically or reloaded, and no longer update in real time.
