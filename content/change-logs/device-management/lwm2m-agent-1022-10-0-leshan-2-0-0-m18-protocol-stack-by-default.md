---
date: '2026-12-16'
title: LWM2M service uses the Leshan 2.0.0-M18 protocol stack by default
product_area: Device management & connectivity
change_type:
  - value: change-inv-3bw8e
    label: Announcement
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
The LWM2M service uses a protocol stack, Eclipse Leshan together with Eclipse Californium, to communicate with LWM2M devices over LWM2M, CoAP, and DTLS. Since version 1022.10.0, the LWM2M service uses Leshan 2.0.0-M18 with Californium 4.0.0-M6 by default. Previous versions use Leshan 2.0.0-M9 with Californium 3.7.0.

The new default protocol stack fixes several issues in the communication with LWM2M devices. Separate change log entries for version 1022.10.0 describe these fixes. Device registrations and observations stay in place when the protocol stack changes, and devices do not register again.

The previous protocol stack, Leshan 2.0.0-M9, remains available as a fallback protocol stack. The fixes of the new default protocol stack are not available on the fallback protocol stack.
