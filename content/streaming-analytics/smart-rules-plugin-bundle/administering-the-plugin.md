---
weight: 20
title: Administering the smart rules (NEW) plugin
layout: redirect
---

### Restricting the available samples {#restricting-the-available-official-rule-templates}

By default, the **Add rule** dialog of the smart rules (NEW) plugin offers all Analytics Builder samples that can be used as rules, with the **Official** label. As an administrator, you can restrict them to a list that you define, for example, to offer only the samples that your users need.

You restrict the samples with the `smartrules.samples.allowlist` tenant option in the `streaminganalytics` category. The value is a JSON array of the English names of the samples, as a string. For example:

```json
{
   "category": "streaminganalytics",
   "key": "smartrules.samples.allowlist",
   "value": "[\"On measurement explicit threshold create alarm\", \"On alarm send email\"]"
}
```

The tenant option has the following effect:

|Value of the tenant option|Samples with the **Official** label in the **Add rule** dialog|
|:---|:---|
|The tenant option does not exist.|All samples.|
|An empty JSON array (`[]`) or an empty value|None.|
|A JSON array of sample names|Only the samples in the list.|
|A value that is not a valid JSON array|All samples. The microservice logs a warning.|

Always use the English name of a sample, also if your users work with a different language. The restriction applies to all languages. Names that do not match a sample are ignored, and the microservice logs a warning.

The restriction also applies to the **Samples** page in Analytics Builder. Samples that are not in the list are not shown there, including samples that are not offered in the **Add rule** dialog, such as "Aggregate measurements per input source". To keep such a sample available in Analytics Builder, add its name to the list.

To find the English names of the samples, change the language of the UI to English, see [To change the language of the UI](/get-familiar-with-the-ui/user-settings/#to-change-the-language-of-the-ui), and open the **Samples** page in Analytics Builder. Do this before you create the tenant option. Once the restriction is in effect, the **Samples** page only shows the samples in the list.

#### When a change of the tenant option takes effect {#when-a-change-of-the-tenant-option-takes-effect}

The microservice reads the tenant option when it starts:

- If your tenant has its own Apama-ctrl microservice, the microservice restarts automatically when you change the tenant option. It raises a "tenant_option_change" alarm before it restarts.
- If your tenant uses a multi-tenant Apama-ctrl microservice, the microservice reads the tenant option of the tenant that owns the microservice, not of your tenant. A change takes effect only after the microservice is restarted manually. Contact the owner of the microservice, or [{{< company-c8y >}} support](/additional-resources/contacting-support/).
- If the microservice cannot read the tenant option, it ignores the restriction and offers all samples. The microservice logs a warning.

#### What happens to existing rules {#what-happens-to-existing-rules-when-you-restrict-the-official-rule-templates}

When you remove a sample from the list, the existing rules that were created from it are not deleted:

- Existing rules continue to run. You can still view, edit, activate, deactivate, and delete them.
- You cannot create new rules from the sample. It is no longer shown in the **Add rule** dialog.
- If no rules were created from the sample, the system deletes the model that it manages for the sample.

When you add the sample to the list again, it is shown again in the **Add rule** dialog, and you can create new rules from it.

### Sizing guidance {#sizing-guidance}

Smart rules (NEW) run in the Apama-ctrl microservice of your tenant, together with your Analytics Builder models and EPL apps. They share the CPU and memory of the microservice. For the available microservice variants, see [Microservice runtime and applications](/streaming-analytics/introduction-analytics/#microservice-and-applications).

The smart rules (NEW) plugin requires a microservice variant with the Analytics Builder capability. The Apama-ctrl-smartrules and Apama-ctrl-smartrulesmt microservices do not support smart rules (NEW).

The Apama-ctrl-starter microservice allows at most 3 active analytic models. A rule template with one or more active rules counts as one active model, regardless of the number of its active rules. Rule templates and your other active Analytics Builder models count towards the same limit. For example, if no other model is active, you can activate any number of rules of 3 different rule templates, but no rule of a fourth rule template.

The following factors drive the resource usage of smart rules (NEW):

- **The number of active rules.** Each active rule is an active Analytics Builder model instance.
- **The number of devices per rule.** A rule on a group or an asset applies to every device beneath it. A rule on a group with 1,000 devices processes the data of 1,000 devices.
- **The complexity of the rule template.** Rule templates with many blocks, or with blocks that keep state over a time window, use more memory and CPU per device.
- **The data rate.** The number of measurements, events, and alarms per second that the rules receive.

Consider a larger microservice variant or a dedicated microservice in the following cases:

- The microservice raises alarms about high memory usage or about queues that are full. For details, see [Alarms generated by the Apama-ctrl microservice](/streaming-analytics/troubleshooting/#alarms).
- Your tenant uses a multi-tenant microservice and you plan many rules on large groups, or rules on devices with high data rates. A dedicated microservice isolates your rules from the load of other tenants.
- You plan to increase the number of rules or devices significantly. Test the expected load first.
