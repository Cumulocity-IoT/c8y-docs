---
date: '2026-11-13'
title: Enabling or disabling the DTM Data Service takes effect within 30 seconds
product_area: Application enablement & solutions
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
component:
  - value: component-Tl88RYb4A
    label: Digital Twin Manager
build_artifact:
  - value: tc-wYIY0MBDO
    label: dtm
ticket: CTM-3330
version: 2.1.2
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-15'
  - label: apj.cumulocity.com
    date: '2026-12-16'
  - label: jp.cumulocity.com
    date: '2026-12-16'
  - label: us.cumulocity.com
    date: '2026-12-17'
  - label: cumulocity.com
    date: '2026-12-17'
---
When you enable or disable the DTM Data Service for your tenant, in the **Manage DTM Data Service** dialog or with the REST API, the change now takes effect within 30 seconds. Previously, it could take up to 5 minutes until measurement propagation started or stopped.

For details, see [To manage the DTM Data Service](/dtm/dtm-data-service/#enable-measurement-propagation).
