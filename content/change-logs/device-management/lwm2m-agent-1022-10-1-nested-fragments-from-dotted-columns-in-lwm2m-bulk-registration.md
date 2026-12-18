---
date: '2026-12-16'
title: LWM2M bulk registration creates nested fragments from column names with dots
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
ticket: DM-8506
version: 1022.10.1
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-16'
  - label: apj.cumulocity.com
    date: '2026-12-18'
  - label: jp.cumulocity.com
    date: '2026-12-18'
---
Previously, the LWM2M bulk registration stored a CSV column with a dot in its name, such as `c8y_Hardware.serialNumber`, as one property with that exact name on the device, for example `"c8y_Hardware.serialNumber": "352337202217832"`.

Now, the LWM2M agent creates a nested fragment from such a column, as the general bulk device registration of {{< product-c8y-iot >}} does, for example `"c8y_Hardware": {"serialNumber": "352337202217832"}`. The agent combines all columns with the same prefix, such as `c8y_Hardware.serialNumber`, `c8y_Hardware.model`, and `c8y_Hardware.revision`, into one fragment. A column name with several dots, such as `a.b.c`, creates a fragment with several levels.

An empty cell now sets the property to `null` instead of an empty string. If the `name` cell is empty, the endpoint ID remains the device name.

The same applies to the extra fragments of a device that you register with the LWM2M device registration REST API. If your applications read the previous properties with a dot in their name, update them to read the nested fragments.
