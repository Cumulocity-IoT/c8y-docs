---
date: '2026-12-16'
title: 'Fixed LWM2M TLV write of time values after January 19, 2038'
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
ticket: DM-3153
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
Previously, when the LWM2M service wrote a time value later than January 19, 2038, 03:14:07 UTC to a device in TLV format, it encoded the value in 4 bytes only, and the device received 0. For example, the shell command `write /3/0/13 4294967296` set the current time of the device to January 1, 1970.

Now, the LWM2M service encodes such time values in 8 bytes, and the device receives the correct value.

This fix is available on the default LWM2M protocol stack, Leshan 2.0.0-M18. It is not available if the LWM2M service runs the fallback protocol stack, Leshan 2.0.0-M9.

For details, see [Handling LWM2M shell commands](/device-integration/lwm2m/#handling-shell-commands).
