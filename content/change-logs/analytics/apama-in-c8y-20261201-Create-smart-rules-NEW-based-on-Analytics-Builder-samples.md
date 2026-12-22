---
date: '2026-12-17'
title: Create smart rules (NEW) based on Analytics Builder samples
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
ticket: PAB-5296
version: 27.306.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-17'
  - label: apj.cumulocity.com
    date: '2026-12-16'
  - label: jp.cumulocity.com
    date: '2026-12-16'
  - label: us.cumulocity.com
    date: '2026-12-14'
  - label: cumulocity.com
    date: '2026-12-15'
---

Smart rules (NEW) lets you create and manage rules directly from the context of a device, group, or asset in applications such as Device Management and Cockpit. The rules run in Streaming Analytics.

You can now create a rule directly from a built-in rule template, which is labeled **Official** in the **Add rule** dialog. Each built-in rule template is based on an Analytics Builder sample and is managed by the system. You no longer need to create an Analytics Builder model from the sample first. Template models that you build with Analytics Builder are labeled **Custom** and are shown in the same list.

This release includes the following changes:

- **Restricting the samples**: Administrators can restrict the samples that are available in smart rules (NEW) with the `smartrules.samples.allowlist` tenant option. See [Restricting the available samples](/streaming-analytics/smart-rules-plugin/#restricting-the-available-official-rule-templates).
- **Deployment target selection**: For an asset, you select whether the rule applies to all devices beneath the asset or to the asset itself. For a group, the rule applies to all devices beneath the group, including the devices in its subgroups.
- **Resource considerations**: The documentation describes the points to consider when you plan the microservice resources for smart rules (NEW). See [Resource considerations](/streaming-analytics/smart-rules-plugin/#resource-considerations).
- **Roles**: The **Smart rule instances** READ and ADMIN permissions are assigned to the default global roles. Existing users of these roles receive access automatically. The Global Manager and business roles receive READ and ADMIN. The Global Reader and readers roles receive READ.

For details, see [Smart rules (NEW) plugin](/streaming-analytics/smart-rules-plugin/#getting-started) and [Smart rules (NEW) and legacy smart rules](/streaming-analytics/smart-rules-plugin/#new-and-legacy-smart-rules).
