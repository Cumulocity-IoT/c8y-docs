---
date:
title: Faster latest value queries for time series measurements moved to General Availability
product_area: Platform services
change_type:
  - value: change-inv-3bw8e
    label: Announcement
component:
  - value: component-OG_650_b2
    label: Core platform
build_artifact:
  - value: tc-QHwMfWtBk7
    label: cumulocity
ticket: MTM-69025
version: 2026.487.0
environment_availability:
---
[Faster latest value queries for time series measurements](/change-logs/?change-type=.change-type-preview#cumulocity-2026-423-0-faster-latest-value-queries-for-time-series-measurements), previously available as Public Preview, are now generally available and enabled by default. The query results do not change.

To opt out, disable the feature toggle `core.measurements.bounded-latest-lookup`. Tenants that already disabled it are not affected. For details, see [Feature toggles](/standard-tenant/changing-settings/#feature-toggles).
