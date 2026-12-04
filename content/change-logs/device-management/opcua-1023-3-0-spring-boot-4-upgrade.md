---
date: '2026-12-01'
title: OPC UA management service and device gateway now run on Spring Boot 4
product_area: Device management & connectivity
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
component:
  - value: component-Tf05_KQ-B
    label: OPC UA
build_artifact:
  - value: tc-MLn0oFRX-
    label: opcua
ticket: DM-8270
version: 1023.3.0
---
The opcua-mgmt-service microservice and the opcua-device-gateway now use the {{< product-c8y-iot >}}y Java SDK 2026.62.0, which is based on Spring Boot 4.1 and Jackson 3. The upgrade keeps both components on supported versions of their frameworks and libraries.

The JSON formats of the REST API and of the data that the gateway stores locally are unchanged. The gateway still requires Java 17. You do not need to change your configuration.
