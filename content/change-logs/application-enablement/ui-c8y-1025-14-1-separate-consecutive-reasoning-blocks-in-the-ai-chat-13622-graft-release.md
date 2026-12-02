---
date: '2026-11-27'
title: Separate consecutive reasoning blocks in the AI chat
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
ticket: MTM-68188
version: 1025.14.1
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-11-27'
  - label: apj.cumulocity.com
    date: '2026-11-30'
  - label: jp.cumulocity.com
    date: '2026-11-30'
  - label: us.cumulocity.com
    date: '2026-12-01'
  - label: cumulocity.com
    date: '2026-12-01'
---
OpenAI reasoning models return their reasoning summary in several parts, and each part starts with a bold heading. Previously, these parts ran together in the AI chat, which made the reasoning hard to read. Now, each summary part starts its own paragraph, and its bold heading renders as a heading. This change applies automatically to all users of the AI chat with OpenAI reasoning models, and you do not need to take any action.
