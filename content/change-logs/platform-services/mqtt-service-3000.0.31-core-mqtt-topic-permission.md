---
date: 2026-12-07
title: MQTT Service has a dedicated permission for Core MQTT topics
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
ticket: MTM-67851
version: 3000.0.31
---

The {{< product-c8y-iot >}} MQTT Service has a new **Mqtt service smartrest** permission type.
Its **Admin** permission gives clients with basic authentication access to [Core MQTT topics](/device-integration/mqtt-service/#core-mqtt-topics).
The "devices" global role includes this permission in new and in existing tenants, so devices can move from Core MQTT to the MQTT Service without manual changes.

The **Admin** permission for the **Mqtt service** permission type now gives access to generic topics only.

See [Topic permissions](/device-integration/mqtt-service/#topic-permissions) for details.
