---
date: '2026-11-30'
title: >-
  Tenant identification as Enterprise tenant no longer depends on feature-broker
  availability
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
ticket: MTM-68878
version: 1025.15.2
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-11-30'
  - label: apj.cumulocity.com
    date: '2026-11-30'
  - label: jp.cumulocity.com
    date: '2026-11-30'
  - label: us.cumulocity.com
    date: '2026-12-01'
  - label: cumulocity.com
    date: '2026-12-01'
---
{{< product-c8y-iot >}} previously identified a tenant as an {{< enterprise-tenant >}} by checking for the availability of a set of applications. This set included the feature-broker application. This has now been changed, and {{< product-c8y-iot >}} no longer checks the availability of the feature-broker application when trying to identify a tenant as an {{< enterprise-tenant >}}.

This change has no impact on existing {{< enterprise-tenant >}}s, and you do not need to take any action.
