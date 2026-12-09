---
weight: 15
title: Understanding the smart rules (NEW) plugin
layout: redirect
---

### Analytics Builder workflow versus smart rules (NEW) plugin {#analytics-builder-workflow-versus-smart-rules-plugin}

#### Standard Analytics Builder workflow {#standard-analytics-builder-workflow}
In the standard Analytics Builder workflow, to deploy analytics instances, users must switch from their primary workflow to the Analytics Builder:

1. Navigate to the Streaming Analytics application.
2. Go to **Analytics Builder**.
3. Select your model and navigate to the **Instances** page.
4. Create instances/rules for the model in the instance editor.
5. Configure and deploy rules from the instance editor.

This process requires switching between applications and can be time-consuming when managing rules for multiple devices or groups.

For detailed information about the instance editor workflow, refer to [Instance editor](/streaming-analytics/analytics-builder/#using-the-instance-editor).

#### With the smart rules (NEW) plugin {#with-smart-rules-plugin}
The smart rules (NEW) plugin lets you create, configure, and activate rules directly from the context of a device, group, or asset. You do not switch to a different application. You also do not need to create an Analytics Builder model to use a rule template with the **Official** label.

### Rule templates and rule instances {#rule-templates-and-rule-instances}

A **rule template** defines the logic of a rule and the parameters that you configure. A **rule instance** is a rule that you create from a rule template for a specific device, group, or asset, with your own parameter values. In the plugin, a rule instance is shown as a rule.

The plugin shows all rule templates in one list, sorted by name. Each rule template has an origin label:

<table>
<col style="width: 20%;">
<col style="width: 80%;">
<thead>
<tr><th align="left">Origin</th><th align="left">Description</th></tr>
</thead>
<tbody>
<tr><td align="left"><b>Official</b></td><td align="left">An Analytics Builder sample that {{< product-c8y-iot >}} provides as a rule template. It is managed by the system. You cannot edit or delete it, and it is not shown in the Analytics Builder model list.</td></tr>
<tr><td align="left"><b>Custom</b></td><td align="left">A rule template that is created in your tenant. It is an Analytics Builder model with a template parameter with the value selection set to "From Context" and <b>Restrict to</b> set to the context types where the rule is available.</td></tr>
</tbody>
</table>

![Add rule dialog with Official and Custom labels](/images/streaming-analytics/smart-rules-plugin/add-rule-dialog.png)

When {{< product-c8y-iot >}} updates a rule template with the **Official** label, existing rules keep their configuration and continue to run.

Your administrator can restrict which samples are available, see [Restricting the available samples](#restricting-the-available-official-rule-templates).

### Understanding the smart rules interface {#understanding-the-smart-rules-interface}

A rule has the following fields and properties:

|   Field              | Description           |
|----------------------| ----------------------|
| **Name**             | The name of the rule. A name is mandatory. The name must be unique among the rules of the device, group, or asset.<br>The field is populated with the name of the rule template. When you create more than one rule from the same rule template without changing the name, the plugin appends #1, #2, #3, and so on. Rules are sorted by name. |
| **Note**             | You can add a note for the rule.                                                                                                                                                                                                                                |
| **Created**          | Shows the timestamp when the rule was created.                                                                                                                                                                                                               |
| **Last updated**     | Shows the timestamp when the rule was last updated.                                                                                                                                                                                                          |
| **Model name**       | Displays the name of the model associated with the rule. This field is read-only.                                                                                                                                        |
| **Origin**           | The origin of the rule template, **Official** or **Custom**. This field is read-only. |
| **Parameters**       | The parameters of the rule template.<br>The input source parameter takes its value from the current device, group, or asset context. You cannot change the context. For a group or an asset, you select the deployment target, see [Selecting the deployment target](#selecting-the-deployment-target).<br>You can edit all other parameters. |
| **Active/Inactive**  | Switch the rule to **Active** to save and activate it.<br>While the rule is active, all fields and properties are read-only. To edit the rule, switch it to **Inactive**. |

![Rule from a template in the smart rules (NEW) plugin](/images/streaming-analytics/smart-rules-plugin/rule-editor.png)

### Selecting the deployment target {#selecting-the-deployment-target}

The deployment target defines which objects a rule applies to. The plugin shows it in the **Input source** section of the rule, below the name of the input source parameter.

When you create a rule in the context of an asset, you select the deployment target with radio buttons. For a device, a group, or a smart group, there is no choice, and the plugin shows the deployment target as text.

|Context|Deployment target|Description|
|:---|:---|:---|
|Device|Device &lt;name&gt;|The rule applies to the device.|
|Group|All devices of group &lt;name&gt;|The rule applies to all devices beneath the group, including the devices in its subgroups.|
|[Smart group](/glossary/#smart-group)|All devices of smart group &lt;name&gt;|The rule applies to all devices in the smart group.|
|Asset|All devices of asset &lt;name&gt;|The rule applies to all devices beneath the asset, including the devices of its child assets. This is the default.|
|Asset|Asset &lt;name&gt;|The rule applies only to the asset itself, not to the devices beneath it.|

To change the deployment target of an existing rule, switch the rule to **Inactive** first. While a rule is active, its deployment target is read-only.

The following image shows the deployment target for an asset:

![Deployment target for an asset](/images/streaming-analytics/smart-rules-plugin/deployment-target-asset.png)

#### Deployment target in the Smart Rules API {#deployment-target-in-the-smart-rules-api}

In the Smart Rules API, the deployment target of a rule instance is defined by its `context` object. The `context` object contains the `id` of the device, group, or asset, and the following optional lookup options:

|Lookup option|Description|Default when omitted|
|:---|:---|:---|
|`subDevices`|Includes the child devices of the context.|`true`|
|`recurseGroups`|Includes the subgroups of a group, recursively.|`true`|
|`recurseAssets`|Includes the child assets of an asset, recursively.|`true`|
|`subAssets`|Includes the child assets of the context.|`false`|
|`selectRoot`|Includes the context object itself. A device is always included, regardless of this option.|`false`|

A `context` object with only an `id` behaves like the default deployment target in the plugin: for a device, the rule applies to the device. For a group or an asset, the rule applies to all devices beneath it. The API stores the resolved values of all five lookup options with the rule instance, and returns them in every response.

The deployment targets of the plugin correspond to the following lookup options:

|Deployment target|`subDevices`|`recurseGroups`|`recurseAssets`|`subAssets`|`selectRoot`|
|:---|:---|:---|:---|:---|:---|
|Device &lt;name&gt;, All devices of group &lt;name&gt;, All devices of smart group &lt;name&gt;, All devices of asset &lt;name&gt; (the defaults)|`true`|`true`|`true`|`false`|`false`|
|Asset &lt;name&gt;|`false`|`false`|`false`|`false`|`true`|

When you update a rule instance, the lookup options that you omit keep their current values. You cannot change the `id` of the context. To apply a rule to a different device, group, or asset, delete the rule instance and create a new one.

For the complete description of the Smart Rules API, see **[TODO PAB-5551: link to the Smart Rules API in the {{< openapi >}} once it is published (PAB-5450, T053). The URL is https://cumulocity.com/api/<subfolder>, where <subfolder> is the value that the Smart Rules entry in the release-preview.yml workflow of Cumulocity-IoT/cumulocity-openapi sets. That entry does not exist yet (T003). Data Preparation uses the subfolder data-preparation, not its group name dataprep.]**

### Activating or deactivating all instances of a template model {#activating-or-deactivating-all-instances-of-a-template-model}

You can activate or deactivate all instances of an Analytics Builder template model in one step. This includes the rules that you create from the template model with the smart rules (NEW) plugin, and the instances that you create in the instance editor. You do this in Analytics Builder, in the model editor or the instance editor of the template model. You need the **CEP management** permission with the ADMIN level. The **Smart rule instances** permission is not sufficient.

Rule templates with the **Official** label are not shown in the Analytics Builder model list. To activate or deactivate their rules, switch each rule to **Active** or **Inactive** in the smart rules (NEW) plugin.

#### To activate or deactivate all instances of a template model {#to-activate-or-deactivate-all-instances-of-a-template-model}

1. In Analytics Builder, open the model editor or the instance editor of the template model.
2. In the top bar, click the instance summary, for example, "3/5 instances active".
3. Select **Activate all** or **Deactivate all**.

   **Activate all** is only shown if the template model has at least one instance in **Production** mode and not all instances are active. **Deactivate all** is only shown if the template model has active instances.

   ![Instance summary menu with Activate all and Deactivate all](/images/streaming-analytics/smart-rules-plugin/activate-all-instances-menu.png)
4. Check the summary in the confirmation dialog and click **Activate all** or **Deactivate all**.

   ![Confirmation dialog for activating all instances](/images/streaming-analytics/smart-rules-plugin/activate-all-instances-dialog.png)

The instances are changed one at a time, and the dialog shows the progress. You can cancel the operation. In this case, the operation stops after the current instance.

**Deactivate all** deactivates all active instances of the template model. **Activate all** activates the inactive instances in **Production** mode, except for the following instances, which the summary lists as skipped:

- Instances without a name.
- Instances with a required parameter that has no value.

Instances in other modes are not activated.

If an instance cannot be activated or deactivated, the dialog shows the number of failed instances. Click **Show details** to see the affected instances and the reason. The instances that were changed successfully keep their new state. The operation does not undo them.

### Integration with Analytics Builder instance editor {#integration-with-analytics-builder-instance-editor}

Rules of a rule template with the **Custom** label that you create with the smart rules (NEW) plugin are also shown in the instance editor of the rule template in Analytics Builder. You can edit or delete them there. Rule templates with the **Official** label are not shown in the Analytics Builder model list. You manage their rules only in the plugin.

Rules created in the Analytics Builder instance editor appear in the plugin only when the mode is set to **Production**. Non-production modes indicate the rule is under development or testing and not ready for production use.

In the instance editor, the instance name must be unique among the instances of the model. In the plugin, it must be unique among the rules of the device, group, or asset.

{{< c8y-admon-info>}}
This validation applies only to models configured with template parameters with the value selection set to "From Context".
{{< /c8y-admon-info>}}

- When the instance name is empty, a message **Set distinct instance name to select production mode** is displayed below the mode field.
- If you enter a duplicate instance name, an error message **Instance name already exists** appears below the instance name field. You cannot select **Production** mode or activate the instance until you change the name.

![Production mode validation](/images/streaming-analytics/smart-rules-plugin/production-mode-validation.png)

This validation ensures that all production-ready rules have proper identification and prevents deployment conflicts.