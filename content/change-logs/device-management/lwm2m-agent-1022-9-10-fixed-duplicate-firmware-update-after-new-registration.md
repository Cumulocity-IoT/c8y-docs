---
date: '2026-12-03'
title: Fixed duplicate LWM2M firmware updates after a device registers again
product_area: Device management & connectivity
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-1KLUzmqfe
    label: LWM2M
build_artifact:
  - value: tc-ggH2M4hf3
    label: lwm2m-agent
ticket: DM-8240
version: 1022.9.10
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-03'
  - label: apj.cumulocity.com
    date: '2026-12-08'
  - label: jp.cumulocity.com
    date: '2026-12-08'
  - label: us.cumulocity.com
    date: '2026-12-08'
  - label: cumulocity.com
    date: '2026-12-08'
---
Previously, when an LWM2M device lost its connection during a firmware update and registered again while the LWM2M agent was still delivering the firmware, the agent could run the update twice in parallel for the same operation. As a result, the firmware operation could be set to SUCCESSFUL although the device had not installed the firmware, fail with the reason "Invalid firmware update state", or stay in EXECUTING.

Now, the LWM2M agent runs a single firmware update for the operation and continues it on the new registration of the device.

If the registration of a device expires while the LWM2M agent pushes the firmware to the device, the agent now delivers the firmware again as soon as the device registers again, instead of waiting for the firmware delivery timeout.
