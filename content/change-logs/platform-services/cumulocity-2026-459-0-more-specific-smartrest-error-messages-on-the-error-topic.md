---
date: '2026-12-16'
title: More specific SmartREST error messages on the s/e topic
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
A device that subscribes to the `s/e` topic receives an error message when {{< product-c8y-iot >}} cannot process a SmartREST message of the device. Previously, when the processing failed with an unexpected error, the error message did not contain the ID of the template, for example `50,,<error description>`. Now, the error message contains the template ID, for example `50,140,<error description>`, so that the device can identify the message that failed.

The error messages for the advanced software templates 140, 141, and 142 are also more specific. Previously, invalid input, such as a software list with duplicate items, resulted in error code 50 and a message that did not describe the problem. Now, invalid input results in error code 41 and a message that describes the problem, for example `41,140,The software list contains duplicates`.

Devices that evaluate the error code for the templates 140, 141, and 142 now receive error code 41 instead of 50 for invalid input. Error code 50 still indicates a failure in the platform. For details, see [Set advanced software list (140)](/smartrest/mqtt-static-templates/#140).
