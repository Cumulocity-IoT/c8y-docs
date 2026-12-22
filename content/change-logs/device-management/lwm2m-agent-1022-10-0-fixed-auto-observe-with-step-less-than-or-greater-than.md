---
date: '2026-12-16'
title: 'Fixed LWM2M auto observe with step, less than, or greater than'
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
ticket: DM-6885
version: 1022.10.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-16'
  - label: apj.cumulocity.com
    date: '2026-12-16'
  - label: jp.cumulocity.com
    date: '2026-12-16'
  - label: us.cumulocity.com
    date: '2026-12-17'
  - label: cumulocity.com
    date: '2026-12-17'
---
Previously, when **Auto Observe** was turned on for a resource with a value for **Step**, **Less than**, or **Greater than**, the LWM2M service failed to write these attributes to the device at registration. This also happened for whole numbers, because the LWM2M service sends these values as decimal numbers, for example `gt=50.0`.

Now, the device receives these attributes at registration.

This fix is available on the default LWM2M protocol stack, Leshan 2.0.0-M18. It is not available if the LWM2M service runs the fallback protocol stack, Leshan 2.0.0-M9.

For details, see [Auto observe](/device-integration/lwm2m/#auto-observe).
