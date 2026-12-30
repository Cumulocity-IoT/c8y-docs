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
Faster latest value queries for time series measurements, previously available as Public Preview, are now generally available. The feature toggle `core.measurements.bounded-latest-lookup` is now enabled by default.

A query for the latest value of a measurement series first searches only the last day of data. If the last day contains no matching measurement, the platform runs the original query unchanged. The results do not change, only the time to find them. For the conditions that a query must meet, see the [Public Preview announcement](/change-logs/?change-type=.change-type-preview#cumulocity-2026-423-0-faster-latest-value-queries-for-time-series-measurements).

No action is required. If you explicitly disabled the feature toggle for a tenant, it stays disabled for that tenant. To opt out, disable the feature toggle.

For details, see [Feature toggles](/standard-tenant/changing-settings/#feature-toggles).
