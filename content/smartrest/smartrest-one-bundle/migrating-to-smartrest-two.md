---
weight: 2
title: Migrating to SmartREST 2.0
layout: redirect
---

SmartREST 2.0 uses the same basic idea as SmartREST 1.0: a CSV-like payload format that templates translate into the {{< product-c8y-iot >}} REST API. SmartREST 2.0 differs from SmartREST 1.0 in the following ways:

* SmartREST 2.0 is available only over MQTT. SmartREST 1.0 is available over HTTP and MQTT.
* Templates no longer contain IDs of objects. The platform resolves IDs, for example, through the MQTT ClientId. For details, see [Handling of IDs](/smartrest/handling-of-ids/).
* You can create and retrieve managed objects directly with external IDs.
* Request templates use JSONPath, like response templates.
* Responses support lists.
* Responses are also returned if only part of the patterns are found.
* You can declare a default X-ID for the MQTT connection.

To migrate a device integration, follow these steps:

1. Check which of your messages the [static templates](/smartrest/mqtt-static-templates/) already cover. Static templates need no registration.
2. Create a SmartREST 2.0 template collection with a new X-ID for the remaining messages. For details, see [Custom templates (SmartREST 2.0)](/smartrest/smartrest-two/).
3. Change the device to publish on the SmartREST 2.0 topics. For details, see the [MQTT quick reference](/smartrest/quick-reference/).
