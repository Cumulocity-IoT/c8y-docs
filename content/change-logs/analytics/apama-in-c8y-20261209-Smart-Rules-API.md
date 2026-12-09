---
date:
title: Manage smart rules (NEW) with the Smart Rules API
change_type:
  - value: change-QHu1GdukP
    label: Feature
product_area: Analytics
component:
  - value: component-M5-cepIIS
    label: Streaming Analytics
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-5551
version: 27.336.0
---

A public, versioned REST API is now available for smart rules (NEW). With the Smart Rules API, you can list rule templates with their parameters, and create, read, list, update, and delete rule instances. You configure rule instances with the names of the parameters. The `context` object of a rule instance defines its deployment target. With only an `id`, the rule applies to the device, or to all devices beneath the group or asset, as in the smart rules (NEW) plugin.

For details, see [Deployment target in the Smart Rules API](/streaming-analytics/smart-rules-plugin/#deployment-target-in-the-smart-rules-api) and **[TODO PAB-5551: link to the published Smart Rules API specification in the {{< openapi >}} (PAB-5450, T053).]**
