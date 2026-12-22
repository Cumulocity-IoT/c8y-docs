---
date: ""
title: "Asset properties widget now displays properties from Digital Twin Manager property definitions for devices."
product_area: "Application enablement & solutions"
change_type:
    - value: "change-VSkj2iV9m"
      label: "Fix"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3423"
version: "1025.20.2"
---
Property definitions in Digital Twin Manager is now the single source for custom properties across {{< product-c8y-iot >}}. Previously, when you configured the Asset properties widget for a device, it only displayed properties from the legacy Properties library in the Administration application. The widget now displays all property definitions from Digital Twin Manager that apply to devices, including those migrated from the legacy Properties library. You can use them in device dashboards in the Cockpit and Device Management applications.

For details, see [New Properties library plugin to manage asset properties](/change-logs/#dtm-1023-1-0-new-properties-library-plugin-to-manage-properties)
