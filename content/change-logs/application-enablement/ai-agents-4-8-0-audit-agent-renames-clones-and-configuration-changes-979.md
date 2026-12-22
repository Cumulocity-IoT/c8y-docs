---
date: '2026-12-18'
title: 'Audit agent renames, clones, and configuration changes'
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
ticket: MTM-68462
version: 4.8.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-18'
---
Audit logs help you track who changed what in your tenant. Previously, some changes to agents did not appear in the audit log. Now, renaming an agent, cloning an agent, and changing an agent configuration each create an audit log entry. You can review these entries in the audit log of your tenant to see the full history of agent changes. Existing agents, devices, applications, and users are not affected, and you do not need to take any action. Audit log entries for these changes are created from now on, so changes made before this version do not appear retroactively.
