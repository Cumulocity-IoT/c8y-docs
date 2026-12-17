---
date: '2026-12-16'
title: Fixed LWM2M composite read of the root path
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
ticket: DM-2976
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
Previously, the shell command `cread /` failed, because the LWM2M service could not process the response of the device to a composite read of the root path.

Now, the LWM2M service processes the response and handles the objects that the device returns.

This fix is available on the default LWM2M protocol stack, Leshan 2.0.0-M18. It is not available if the LWM2M service runs the fallback protocol stack, Leshan 2.0.0-M9.

For details, see [Handling LWM2M shell commands](/device-integration/lwm2m/#handling-shell-commands).
