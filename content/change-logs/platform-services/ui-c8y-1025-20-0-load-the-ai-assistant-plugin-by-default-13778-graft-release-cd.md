---
date: ""
title: Assistant plugin loaded by default in the Administration application
product_area: Platform services
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-0UgqXH1Ys
    label: Administration
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-69089
version: 1025.20.0
---
The Assistant plugin did not load by default in the Administration application, unlike its behavior in the Cockpit and Device Management applications. The Administration application now loads the Assistant plugin by default. The Assistant is shown only if your user and your tenant meet the [requirements](/assistant/administering-the-assistant/#requirements).