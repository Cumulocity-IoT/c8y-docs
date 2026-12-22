---
date: '2026-10-05'
title: DTM Data Service now reports billing metrics
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-Tl88RYb4A
    label: Digital Twin Manager
build_artifact:
  - value: tc-wYIY0MBDO
    label: dtm
ticket: CTM-3272
version: 2.0.0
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
The DTM Data Service now reports measurement metrics to {{< product-c8y-iot >}} billing for every subscribed tenant. The metrics count the measurements received, created, and reprocessed. Created and reprocessed measurements are counted separately as persistent, that is, stored, or transient, that is, processed without being stored.
