---
weight: 25
title: Smart rules (NEW) and legacy smart rules
layout: redirect
---

### Comparing smart rules (NEW) and legacy smart rules {#comparing-smart-rules-new-and-legacy-smart-rules}

{{< product-c8y-iot >}} provides two versions of smart rules:

- **Smart rules (NEW)** are rules that you create with the smart rules (NEW) plugin from prebuilt Analytics Builder samples or from your own Analytics Builder models. They run in Streaming Analytics.
- **Legacy smart rules** are the rules that you create with the smart rules builder in applications such as Cockpit and Device Management, from the [Smart rules collection](/cockpit/smart-rules-collection/). They use the Smartrule microservice.

Legacy smart rules are deprecated. Their removal is planned for 2027. Use smart rules (NEW) for all new rules.

Smart rules (NEW) have the following advantages:

- **Prebuilt or your own rules**: Use a prebuilt Analytics Builder sample as it is, customize a sample, or build your own model in Analytics Builder. See [To create a smart rule from a rule template with the Custom label](/streaming-analytics/smart-rules-plugin/#to-create-a-smart-rule-from-a-custom-rule-template).
- **Changes to the hierarchy**: A rule on a group or an asset applies to all devices beneath it, including the devices in its subgroups or child assets. When devices are added to or removed from the group or asset, the rule automatically applies to the added devices and stops applying to the removed devices.

|Topic|Smart rules (NEW)|Legacy smart rules|
|:---|:---|:---|
|Status|Generally available.|Deprecated. Removal is planned for 2027.|
|Rule templates|Prebuilt Analytics Builder samples and your own Analytics Builder models.|A fixed set of rule templates.|
|Where you create rules|The **Smart rules** tab with the **New** label of a device, group, or asset in Device Management, Cockpit, and other applications with the plugin.|In Cockpit, the **Smart rules** tab of a device or group, or the **Global smart rules** page. In Device Management, **Create smart rule** on an operation.|
|Deployment target|A device, a group, or an asset. A rule on a group applies to all devices beneath the group, including the devices in its subgroups.|A device, a group and its direct children, or the whole inventory (global smart rules).|
|Restricting the available samples|With the `smartrules.samples.allowlist` tenant option.|Not available.|

### Migrating from legacy smart rules {#migrating-from-legacy-smart-rules}

There is no automatic migration. Existing legacy smart rules continue to run unchanged until their removal. To migrate a legacy smart rule, create an equivalent smart rule (NEW), and then deactivate or delete the legacy smart rule. If you need help, contact [{{< company-c8y >}} support](/additional-resources/contacting-support/).

Most legacy rule templates have a rule template with the **Official** label and the same name:

|Legacy rule template|Rule template with the **Official** label|
|:---|:---|
|On alarm send SMS|On alarm send SMS|
|On alarm send email|On alarm send email|
|On alarm escalate it|None. See the differences below.|
|On alarm duration increase severity|On alarm duration increase severity|
|On geofence create alarm|On geofence create alarm|
|On geofence send email|On geofence send email|
|Calculate energy consumption|Calculate energy consumption|
|On missing measurements create alarm|On missing measurements create alarm|
|On alarm execute operation|On alarm execute operation|
|On measurement threshold create alarm|On measurement threshold create alarm|
|On measurement explicit threshold create alarm|On measurement explicit threshold create alarm|

The parameters of a rule template with the **Official** label can differ from the parameters of the legacy rule template with the same name. When you create the new rule, check each parameter.

#### To migrate a legacy smart rule {#to-migrate-a-legacy-smart-rule}

1. In Cockpit, open the legacy smart rule and note its parameters and its device or group.
2. Navigate to the same device or group and click the **Smart rules** tab with the **New** label.
3. Click **Add rule**, select the matching rule template with the **Official** label, and click **OK**.
4. At the top of the rule, enter a name. Enter the parameter values of the legacy smart rule. If the plugin offers a choice of deployment target, select it. See [Selecting the deployment target](/streaming-analytics/smart-rules-plugin/#selecting-the-deployment-target). Click **Save**, but do not activate the rule yet.
5. In Cockpit, set the legacy smart rule to **Disabled** in its edit dialog. Do not only set a legacy rule on a group to **Inactive**, because it stays active for the children of the group. See [To enable/disable a smart rule](/cockpit/smart-rules/#to-enabledisable-a-smart-rule).
6. Switch the new rule to **Active**, and check that it works as expected. Then you can delete the legacy smart rule.

Disable the legacy smart rule before you activate the new rule. While both rules are active, both rules create alarms, emails, SMS, or operations.

Take the following differences into account:

- **Rules on a group**: A legacy smart rule on a group applies to the group and its direct children. A smart rule (NEW) on a group applies to all devices beneath the group, including the devices in its subgroups. If the group has subgroups, the new rule can apply to more devices than the legacy smart rule.
- **Global smart rules**: There is no global smart rule (NEW). A global legacy smart rule applies either to all assets or only to the assets for which it is active. See [Smart rules](/cockpit/smart-rules/). To migrate it, create a smart rule (NEW) only on the groups, assets, or devices for which the legacy smart rule is active. If a device is in more than one of these groups or assets, it is monitored by more than one rule and can trigger duplicate alarms, emails, SMS, or operations. Choose groups and assets that do not overlap.
- **On alarm escalate it**: The legacy rule combines the "On alarm send email" and "On alarm send SMS" rules. When an alarm occurs, it sends emails or SMS in one or more escalation steps. There is no rule template for it in smart rules (NEW). Create an Analytics Builder model that implements the escalation steps that you need, for example, based on the "On alarm send email" and "On alarm send SMS" samples. The model is shown in the **Add rule** dialog with the **Custom** label. See [To create a smart rule from a rule template with the Custom label](/streaming-analytics/smart-rules-plugin/#to-create-a-smart-rule-from-a-custom-rule-template).
- **Several alarm types**: In the legacy rule templates "On alarm send SMS", "On alarm send email", "On alarm execute operation", and "On alarm duration increase severity", you can enter more than one alarm type. A smart rule (NEW) monitors one alarm type. Create one rule for each alarm type.
- **On missing measurements create alarm**: The legacy rule monitors the measurements of a measurement type. The smart rule (NEW) monitors a measurement fragment and series. In **Input fragment and series**, enter the fragment and series of the measurement, for example, `c8y_Temperature.T`.
- **On measurement threshold create alarm**: In addition to the data point (KPI), enter the fragment and series of the measurement in **Input fragment and series**.
- **Calculate energy consumption**: Enter the input fragment and the input series of the legacy rule in one parameter, **Input fragment and series**, separated by a period, for example, `c8y_EnergyCounter.E`.
- **On geofence send email**: The legacy rule sends an email when a device leaves the geofence. The smart rule (NEW) has a **Trigger on** parameter. To keep the behavior of the legacy rule, select "On leaving".

For details on creating rules, see [Creating your first smart rule](/streaming-analytics/smart-rules-plugin/#creating-your-first-smart-rule).
