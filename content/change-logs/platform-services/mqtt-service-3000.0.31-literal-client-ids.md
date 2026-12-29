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

The {{< product-c8y-iot >}} MQTT Service treats the client ID as a literal string, exactly as the device sends it in the MQTT `CONNECT` packet.
The structured [client identifiers](/device-integration/mqtt/#mqtt-clientid) of Core MQTT are not supported.
For example, a new device that connects with the client ID `d:myDevice:myTemplate` is registered as `d:myDevice:myTemplate`, not as `myDevice`.

For backward compatibility, devices previously registered through Core MQTT continue to work with the same client ID, except for a default SmartREST template set through the client ID, which is not supported.

We recommend always using the client ID exactly as the device sends it (including any prefixes) when working with the MQTT Service.

See [Client identifiers](/device-integration/mqtt-service/#core-mqtt-client-ids) for details.
