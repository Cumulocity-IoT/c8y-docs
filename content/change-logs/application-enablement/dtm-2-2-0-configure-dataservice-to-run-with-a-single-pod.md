---
date: 2026-12-21
title: "DTM Data Service runs as a single instance"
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
ticket: "CTM-3296"
version: "2.2.0"
---
The DTM Data Service now runs as a single instance instead of two. The capacity of the service is unchanged.

During an update or restart of the service, measurement propagation pauses for all tenants until the service is available again. Device measurements received in the meantime are not lost: they are propagated to the linked assets afterwards.
