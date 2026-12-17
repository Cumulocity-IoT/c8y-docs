---
date: '2026-12-17'
title: Legacy smart rules are deprecated
change_type:
  - value: change-inv-3bw8e
    label: Announcement
product_area: Analytics
component:
  - value: component-M5-cepIIS
    label: Streaming Analytics
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-5296
version: 27.306.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-17'
  - label: apj.cumulocity.com
    date: '2026-12-16'
  - label: jp.cumulocity.com
    date: '2026-12-16'
  - label: us.cumulocity.com
    date: '2026-12-14'
  - label: cumulocity.com
    date: '2026-12-15'
---

Legacy smart rules in applications such as Cockpit and Device Management are now deprecated. Their removal is planned for H2 2027. Existing legacy smart rules continue to work until their removal, and there is no change to the user interface.

We recommend that you use smart rules (NEW) for all new rules and migrate your existing legacy smart rules. To migrate a legacy smart rule, create an equivalent rule in smart rules (NEW), and then deactivate or delete the legacy smart rule. To see which Analytics Builder sample matches each legacy rule template, see [Migrating from legacy smart rules](/streaming-analytics/smart-rules-plugin/#migrating-from-legacy-smart-rules). If you need help with the migration, contact [{{< company-c8y >}} support](/additional-resources/contacting-support/).

For details, see [Smart rules (NEW) and legacy smart rules](/streaming-analytics/smart-rules-plugin/#new-and-legacy-smart-rules).
