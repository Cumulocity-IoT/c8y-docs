---
date: '2026-12-16'
title: Fixed LWM2M write attributes with fractional values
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
ticket: DM-4894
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
Previously, the LWM2M service rejected fractional values for the write attributes step (`st`), less than (`lt`), and greater than (`gt`), although the LWM2M specification allows them. For example, the shell command `writeattr /3303/0/5700 pmin=1800&pmax=86400&st=1.0` failed with "Invalid write attributes: Unable to parse [1.0]".

Now, the LWM2M service sends fractional values for these attributes to the device.

This fix is available on the default LWM2M protocol stack, Leshan 2.0.0-M18. It is not available if the LWM2M service runs the fallback protocol stack, Leshan 2.0.0-M9.

For details, see [Handling LWM2M shell commands](/device-integration/lwm2m/#handling-shell-commands).
