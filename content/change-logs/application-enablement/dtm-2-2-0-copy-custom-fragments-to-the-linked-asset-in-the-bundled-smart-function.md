---
date: 2026-12-21
title: "Propagated measurements include the custom fragments of the device measurement"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-QHu1GdukP"
      label: "Feature"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3051"
version: "2.2.0"
---
Measurements that the DTM Data Service creates on linked assets now include the custom fragments of the device measurement, that is, fragments which do not contain series. Previously, only the linked series were included.

Series that are not linked to a data point of the asset are still not included. If a custom fragment has the same name as a linked series on the asset, the linked series is used.

For details, see [How measurements are propagated](/dtm/dtm-data-service/#how-measurements-are-propagated).
