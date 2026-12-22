---
date: '2026-12-16'
title: MQTT connection is closed after a message that exceeds the maximum size
product_area: Platform services
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-LcWEQW5gs
    label: MQTT
build_artifact:
  - value: tc-QHwMfWtBk7
    label: cumulocity
ticket: DM-7958
version: 2026.459.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-16'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
---
Previously, when an MQTT client sent a message that was larger than the maximum accepted size, {{< product-c8y-iot >}} kept the connection open but did not process any further messages from this connection. The client did not receive an error, so the device appeared to be connected while its data was lost.

Now, {{< product-c8y-iot >}} closes the connection when it receives a message that exceeds the maximum size or that it cannot decode for another reason. The client detects the closed connection and can connect again.

Devices that send messages above the maximum size are now disconnected. To avoid this, split the data into several smaller messages. For details, see [SmartREST payload](/device-integration/mqtt/#smartrest-payload).
