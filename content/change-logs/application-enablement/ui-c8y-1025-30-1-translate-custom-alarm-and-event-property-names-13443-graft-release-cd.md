---
date: ""
title: Custom alarm and event property names can be translated
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-68479
version: 1025.30.1
---
Custom alarm and event property names could not be translated, so they always appeared as the readable English version of the property key, regardless of the user's language. You can now translate them under **Administration** > [**Localization**](/standard-tenant/changing-settings/#localization). The translations are applied in alarm and event views such as the event details in the Cockpit and Device management applications, the alarm and event lists on the **Status** tab of microservices and applications, and the Data broker connector alarms. Property names without a registered translation look as before.

To translate a custom property name, register a translation for the property key with the `alarm property label` or `event property label` context, for example `` c8y_ErrorCode`alarm property label` ``.
