---
date: 2026-10-05
title: "Scalability and performance improvements"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-2c7RdTdXo4"
      label: "Improvement"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3183"
version: "2.0.0"
---
The DTM Data Service includes improvements to scalability and performance, so it processes measurements reliably under higher load.

The REST endpoints `/service/dtmdata/cache`, `/service/dtmdata/otel`, and `/service/dtmdata/functions` are disabled and return the status code 404. The endpoint `/service/dtmdata/reprocess/measurements` remains available.
