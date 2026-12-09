---
date: ""
title: Asset properties widget from Digital Twin Manager plugins replaces the legacy widget
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-67862
version: 1025.18.0
---
The asset properties widget in {{< product-c8y-iot >}} previously relied on a legacy implementation, while Digital Twin Manager plugins provide a newer asset properties widget. Now, the legacy asset properties widget is replaced by the new asset properties widget from the Digital Twin Manager plugins, so you see the updated layout and behavior when you view asset properties in dashboards and the asset details. Existing dashboards and applications that display the asset properties widget use the new widget after this change, so review any custom layouts or settings that depend on the legacy widget and confirm they display the information you expect.