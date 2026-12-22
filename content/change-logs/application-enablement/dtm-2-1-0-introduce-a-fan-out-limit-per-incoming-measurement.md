---
date: '2026-10-21'
title: Introducing a fan-out limit per incoming measurement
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
ticket: CTM-3295
version: 2.1.0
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
The DTM Data Service now limits how many measurements one incoming measurement can create through data point links. By default, one incoming measurement creates at most 5 measurements, and the rest are not created. When a tenant reaches the limit, the service raises a MINOR alarm of type `c8y_DtmMeasurementFanOutLimitExceeded` on the source device, at most once a minute. You can request a different limit.

For details, see [Fan-out limit](/dtm/dtm-data-service/#fan-out-limit).
