---
date: '2026-12-07'
title: Improved text contrast for brand-colored text in Web SDK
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
ticket: MTM-67551
version: 1025.15.12
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-07'
  - label: apj.cumulocity.com
    date: '2026-12-08'
  - label: jp.cumulocity.com
    date: '2026-12-08'
  - label: us.cumulocity.com
    date: '2026-12-09'
  - label: cumulocity.com
    date: '2026-12-09'
---
Links, default button text, and active list item text in the Web SDK now use a darker shade of the brand color. This shade meets the 4.5:1 contrast ratio that the Web Content Accessibility Guidelines (WCAG) require for normal text. For tenants with a custom brand color, the Web SDK automatically creates the readable shade from that color, and borders and backgrounds keep the original brand color.
