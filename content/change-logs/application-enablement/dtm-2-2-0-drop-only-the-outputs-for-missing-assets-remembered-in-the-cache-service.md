---
date: 2026-12-21
title: "Deleted assets no longer block measurement propagation to other assets"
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
ticket: "CTM-3375"
version: "2.2.0"
---
Previously, if an asset with linked data points was deleted, measurements propagated to other assets at the same time could be dropped as well. The DTM Data Service now drops only the measurements for the deleted asset and creates the measurements for all other linked assets.
