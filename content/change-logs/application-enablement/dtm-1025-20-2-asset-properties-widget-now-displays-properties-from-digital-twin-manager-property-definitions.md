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
The Property definitions in Digital Twin Manager is now the single source for custom properties across Cumulocity. Previously, the Asset properties widget only displayed properties from the legacy Properties library in the Administration application, which prevented users from accessing properties created in Digital Twin Manager for devices.

The Asset properties widget now displays all properties from the Digital Twin Manager Property definitions that apply to assets. This includes the migrated roperties from the former Properties library, ensuring users can select and configure any custom property on their devices. Each property appears only once in the widget, eliminating duplicate entries.

Users can now access a complete set of custom properties when configuring device dashboards in Cockpit or Device Management. Existing properties migrated from the Properties library remain available without requiring any action.
