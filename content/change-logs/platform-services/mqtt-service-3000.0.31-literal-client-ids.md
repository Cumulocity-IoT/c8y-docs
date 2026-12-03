---
date: 2027-01-08
title: MQTT Service treats client IDs as literal strings
change_type:
  - value: change-3BQrQ6adS
    label: API change
product_area: Platform services
component:
  - value: component-LcWEQW5gs
    label: MQTT
build_artifact:
  - value: tc-hc5Tfixeqqei
    label: mqtt-service
ticket: MTM-66747
version: 3000.0.31
---

{{< c8y-admon-caution >}}
This change only affects the {{< product-c8y-iot >}} [MQTT Service](/device-integration/mqtt-service/) capability.

The existing {{< product-c8y-iot >}} [Core MQTT](/device-integration/mqtt/) capability is **not** affected.
{{< /c8y-admon-caution >}}

The MQTT Service treats the client ID as a literal string, exactly as the device sends it in the MQTT `CONNECT` packet.
The structured [client identifiers](/device-integration/mqtt/#mqtt-clientid) of Core MQTT are not parsed.
For example, a new device that connects with the client ID `d:myDevice` is registered as `d:myDevice`, and a default SmartREST template cannot be set through the client ID.

For backward compatibility, devices previously registered through Core MQTT continue to work when they connect to the MQTT Service with the same client ID, with or without the `d:` prefix.
They keep their identity, history, and child devices, and need no configuration changes.

When working with the MQTT Service, use the full client ID exactly as the device sends it, including any `d:` prefix.
This is required for new devices and recommended for devices migrated from Core MQTT.

See [Client identifiers](/device-integration/mqtt-service/#core-mqtt-client-ids) for details.
