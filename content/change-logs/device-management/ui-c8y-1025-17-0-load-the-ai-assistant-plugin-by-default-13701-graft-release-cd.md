---
date: ""
title: load the AI Assistant plugin by default (#13701) [GRAFT][release/cd] (#13733)
product_area: Device management & connectivity
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component--KIsStyzM
    label: Device Management app
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-68861
version: 1025.17.0
---
The AI Assistant plugin adds AI-based help to the Device Management application. Previously, the Device Management application did not load this plugin by default. Now, the Device Management application loads the AI Assistant plugin automatically, so the AI Assistant is available as soon as you open the application. All users who open the Device Management application see the Assistant when the provider is configured and the kill switch is off. Existing tenants, users, applications, and devices require no changes to use the Assistant.