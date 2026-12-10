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
The Assistant plugin adds AI-based help to applications. Previously, the Administration application did not load this plugin by default. Now, the Administration application loads the Assistant plugin automatically, so the Assistant is available as soon as you open the application. All users who open the Administration application see the Assistant when the provider is configured and the kill switch is off. Existing tenants, users, applications, and devices require no changes to use the Assistant. The Assistant is shown only if your user and your tenant meet the [requirements](/assistant/administering-the-assistant/#requirements).