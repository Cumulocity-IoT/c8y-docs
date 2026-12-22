---
date: 2026-10-05
title: "Reliable measurement processing with multiple service instances"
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
The DTM Data Service now runs as several instances. To share the work between them safely, each instance now connects to Notifications 2.0 under its own name. The platform assigns each device to one instance, so every device measurement is processed exactly once and the measurements of a device are processed in order. If an instance stops, another instance takes over its devices, and measurements that were not processed yet are delivered again, so no measurements are lost.
