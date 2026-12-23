---
weight: 10
title: Getting started with the smart rules (NEW) plugin
layout: redirect
---

### What is the smart rules (NEW) plugin {#what-is-the-smart-rules-plugin}

The smart rules (NEW) plugin lets you create and manage rules directly from the context of a device, group, or asset in applications such as Device Management and Cockpit.

Each rule is an **instance** of a **rule template**. A rule template defines what the rule does and which parameters you configure. The plugin offers two kinds of rule templates:

- Rule templates with the **Official** label are Analytics Builder samples that {{< product-c8y-iot >}} provides. They are ready to use. You do not need to create or open an Analytics Builder model.
- Rule templates with the **Custom** label are Analytics Builder models that are created in your tenant and that have template parameters with the value selection set to "From Context".

The rules run in Streaming Analytics. For details about Analytics Builder, see [Analytics Builder](/streaming-analytics/analytics-builder/#getting-started).

### Prerequisites {#prerequisites}

Before you use the smart rules (NEW) plugin, make sure that the following requirements are met:

- The tenant is subscribed to an Apama-ctrl microservice variant that supports Analytics Builder, see [Microservice runtime and applications](/streaming-analytics/introduction-analytics/#microservice-and-applications).
- The smart rules (NEW) plugin is installed in the application that you want to use.
- You have the required permissions to view or manage smart rules (NEW). See [Managing permissions to smart rules (NEW) instances](#managing-permissions-to-smart-rules-instances).

#### Managing permissions to smart rules (NEW) instances {#managing-permissions-to-smart-rules-instances}

The **Smart rule instances** permission under [global roles](/standard-tenant/managing-permissions/#to-add-a-global-role) controls access to smart rules (NEW).

|Permission|Description|
|---------|-----------|
|**READ**|Grants read-only access to rule templates and rule instances. Users with this permission can view rules, but cannot create, update, activate, deactivate, or delete them.|
|**ADMIN**|Grants permission to create, read, update, activate, deactivate, and delete rule instances.|

In the REST API, the permissions are `ROLE_SMART_RULE_INSTANCES_READ` and `ROLE_SMART_RULE_INSTANCES_ADMIN`.

The Smart Rules API applies the same permissions. To read rule templates and rule instances, you need the **Smart rule instances** or the **CEP management** permission with the READ or ADMIN level. To create, update, or delete rule instances, you need one of these permissions with the ADMIN level.

The following default global roles include the **Smart rule instances** permission:

|Global role|Smart rule instances permission|
|:---|:---|
|Global Manager|READ and ADMIN|
|business|READ and ADMIN|
|Global Reader|READ|
|readers|READ|

The permission is also added to these roles in existing tenants. Users who have one of these roles receive access automatically. You do not need to assign the permission manually.

Other global roles, including the global roles that you created yourself, do not include the **Smart rule instances** permission. To grant access to smart rules (NEW) with such a role, add the permission to the role. For details, see [To add a global role](/standard-tenant/managing-permissions/#to-add-a-global-role).

Users with the **CEP management** permission with the ADMIN level can also create, edit, activate, deactivate, and delete rules in the plugin. The **Smart rule instances** permission grants read-only access to the underlying Analytics Builder model. To create, edit, or delete Analytics Builder models, you need the **CEP management** permissions. For details, see [Permissions](/streaming-analytics/introduction-analytics/#permissions).

### Creating your first smart rule {#creating-your-first-smart-rule}

This section shows you how to create a rule from the prebuilt Analytics Builder sample "On measurement explicit threshold create alarm". The rule creates an alarm when a measurement value of a device is within a threshold range, and clears the alarm when the value leaves the range.

At least one device must be registered in {{< product-c8y-iot >}}. Preferably, this device already sends measurements to {{< product-c8y-iot >}}.

#### To create a smart rule from a prebuilt sample {#to-create-a-smart-rule-from-a-prebuilt-sample}

1. In the Device Management application, navigate to **Devices** > **All devices** and select a device.
2. Click the **Smart rules** tab with the **New** label.
   ![Smart rules tab](/images/streaming-analytics/smart-rules-plugin/empty-smart-rule.png)
3. Click **Add rule**.

   The **Add rule** dialog lists the rule templates that apply to the current context. Each rule template shows an **Official** or **Custom** label. To find a rule template, enter a part of its name, description, or tag in the search field.

   ![Add rule dialog with Official and Custom labels](/images/streaming-analytics/smart-rules-plugin/add-rule-dialog.png)
4. Select the rule template "On measurement explicit threshold create alarm" and click **OK**.

   The plugin creates the rule immediately as an inactive rule with a default name, and opens it. **Cancel** discards your unsaved changes, but does not remove the rule. If you do not want to keep the rule, click **Delete**.
5. Configure the rule:
   - At the top of the rule, click the default name and enter a name for the rule. A name is mandatory. It must be unique among the rules of the device, group, or asset.
   - Optionally, add a note.
   - The **Device or group of devices** parameter takes its value from the current context. You cannot change it.
   - In **Input fragment and series**, enter the fragment and series of the measurement that the rule monitors, for example, `c8y_Temperature.T`.
   - Optionally, change **Alarm type** and **Alarm text**.
   - In **Threshold lower range** and **Threshold upper range**, enter the range of values for which the rule creates an alarm.
6. Click **Save** to save the rule. To save and activate the rule at the same time, switch the rule to **Active**.

The rule is shown in the list of rules. An active rule is shown with the **ACTIVE** tag. While the rule is active, it creates an alarm when a measurement value enters the threshold range, and clears the alarm when a value leaves the range.

![Smart rules list](/images/streaming-analytics/smart-rules-plugin/smart-rules-list.png)

You can create rules from groups and assets in the same way. For an asset, you also select the deployment target, see [Selecting the deployment target](/streaming-analytics/smart-rules-plugin/#selecting-the-deployment-target).

#### Creating your own rule templates {#creating-your-own-rule-templates}

If the samples do not cover your use case, you can create your own rule template in Analytics Builder. You need the **CEP management** permissions. You can do this in two ways:

- **Customize a sample**: Use **Create model from sample** to create a copy of a sample, and change the copy as required. Changes to the copy do not affect the original sample. See [Creating a model from a sample](/streaming-analytics/analytics-builder/#creating-a-model-from-a-sample).
- **Build your own model**: Create a new model and add the blocks that you need. See [Adding a new model](/streaming-analytics/analytics-builder/#adding-a-new-model).

To use the model as a rule template, it must have the following properties:

- The model has a template parameter for the input source, with **Value Selection** set to "From Context".
- In this template parameter, **Restrict to** includes the context types where the rule is available, for example, "Device".

For details, see [Define template parameters](/streaming-analytics/analytics-builder/#to-define-the-template-parameters-for-the-instances-of-the-current-model).

After you save the model, it is shown in the list of rule templates in the **Add rule** dialog, with the **Custom** label.

You can also create instances of the model in the Analytics Builder instance editor. These instances are shown as rules in the plugin only when their mode is set to **Production**. Instances in other modes are under development or testing and are not shown in the plugin.

### Troubleshooting {#troubleshooting}

**A rule template is not shown in the Add rule dialog**

- For a rule template with the **Official** label: Your administrator can restrict the available samples, see [Restricting the available samples](/streaming-analytics/smart-rules-plugin/#restricting-the-available-official-rule-templates). If the list of rule templates with the **Official** label is not as expected, check the microservice log for warnings about the `smartrules.samples.allowlist` tenant option, for example, about a value that is not valid JSON or about unknown sample names. For details, see [Log files of the Apama-ctrl microservice](/streaming-analytics/troubleshooting/#logfiles).
- For a rule template with the **Custom** label: Make sure that the Analytics Builder model has a template parameter with the value selection set to "From Context", and that **Restrict to** includes the current context type.
- Make sure that the current context matches the context types of the rule template. For example, a rule template that is restricted to "Groups" is not shown in the context of a device. To show it in the context of a device, select "Device" in the **Restrict to** dropdown.

**Previously created rules are not shown in the list of rules**

- Make sure that the instances are set to **Production** mode in the Analytics Builder instance editor. This requires a unique instance name.
- Make sure that you are viewing the correct device, group, or asset.

**A rule cannot be activated**

- If the rule shows a **Runtime error** tag, click it to view information about the error.
- If **Active** is disabled, make sure that the rule has a name, that no other rule of the device, group, or asset has the same name, and that all required parameters have a value.
