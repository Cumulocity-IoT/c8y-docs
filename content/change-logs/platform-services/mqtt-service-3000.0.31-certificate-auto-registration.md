---
date: 2026-12-07
title: MQTT Service respects disabled auto-registration for certificate devices
change_type:
  - value: change-QHu1GdukP
    label: Feature
product_area: Platform services
component:
  - value: component-LcWEQW5gs
    label: MQTT
build_artifact:
  - value: tc-hc5Tfixeqqei
    label: mqtt-service
ticket: MTM-67579
version: 3000.0.31
---

The {{< product-c8y-iot >}} MQTT Service no longer registers a device that authenticates with a certificate if auto-registration is disabled for the trust anchor of the certificate.

Such a device can still connect and use generic topics.
It can only use [Core MQTT topics](/device-integration/mqtt-service/#core-mqtt-topics) after its device user has been created.
Until then, the MQTT Service rejects publish and subscribe requests on Core MQTT topics and raises a `c8y_MqttService_AutoRegistrationDisabled` alarm.

See [Topic permissions](/device-integration/mqtt-service/#topic-permissions-certificate-authentication) for details.
