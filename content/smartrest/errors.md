---
weight: 56
title: Errors
layout: bundle
sector:
  - device_management
---

If {{< product-c8y-iot >}} cannot process a SmartREST message, it publishes an error message on the topic <kbd>s/e</kbd>. Subscribe to this topic to see why a message failed.

{{< c8y-admon-info >}}
The topic <kbd>s/e</kbd> supports the development of clients. Do not subscribe to it permanently in production: the messages are verbose and can significantly increase the data usage. Do not use the topic to trigger actions on the device. It is not a response channel.
{{< /c8y-admon-info >}}

### Error message format {#error-message-format}

An error message has the following format:

```text
<error code>,<template ID>,<error description>
```

The template ID identifies the message that failed. For example, the following error message reports an invalid software list for the static template 140:

```text
41,140,The software list contains duplicates
```

### Error codes {#error-codes}

|Code|Meaning|Example|
|:---|:---|:---|
|40|The template ID is unknown.|`40,999,No static template for this message id`|
|41|The input is invalid.|`41,140,The software list contains duplicates`|
|50|An unexpected failure occurred in the platform.|`50,140,<error description>`|

{{< c8y-admon-caution >}}
**[PLACEHOLDER: The complete list of SmartREST 2.0 error codes on the topic s/e is pending from the product team. Do not publish this page before the list is complete.]**
{{< /c8y-admon-caution >}}

### Template collection status {#template-collection-status}

The topic <kbd>s/dt</kbd> reports whether a template collection exists. It uses the following codes:

|Code|Meaning|Example|
|:---|:---|:---|
|20|The template collection exists. The message contains the X-ID and the ID of the collection.|`20,myExistingTemplateCollection,<ID of collection>`|
|41|The template collection does not exist.|`41,myNotExistingTemplateCollection`|

For details, see [Creating templates via MQTT](/smartrest/smartrest-two/#creating-templates-via-mqtt).

### MQTT connection errors {#mqtt-connection-errors}

Errors during the MQTT connection, such as failed authentication, are reported as MQTT return codes and not on the topic <kbd>s/e</kbd>. For details, see [MQTT return codes](/device-integration/mqtt/#mqtt-return-codes).

For the error messages of SmartREST 1.0 over HTTP, see [Error messages](/smartrest/smartrest-one/#error-messages).
