---
weight: 10
title: Introduction
layout: bundle
sector:
  - device_management
---

SmartREST is a CSV-based device protocol for {{< product-c8y-iot >}}. Devices send and receive short rows of comma-separated values over MQTT instead of JSON documents. Templates on the server translate these rows into {{< product-c8y-iot >}} REST API requests and translate the results back into rows.

SmartREST is designed for constrained devices, such as low-end microcontrollers, and for low-bandwidth or metered networks, such as mobile networks.

{{< c8y-admon-info >}}
This section describes SmartREST 2.0, the current version. SmartREST 1.0 is legacy and only documented for existing integrations. Do not use it for new integrations. For details, see [SmartREST 1.0 (legacy)](/smartrest/smartrest-one/).
{{< /c8y-admon-info >}}

### Why use SmartREST? {#why-use-smartrest}

The {{< product-c8y-iot >}} REST API is a generic and flexible IoT interface. On very constrained devices and networks, it has a cost: every request carries a JSON document with HTTP headers, and the device must build and parse JSON and keep track of the IDs of the objects it creates. SmartREST removes this cost while it keeps the full data model of {{< product-c8y-iot >}}.

SmartREST brings the following benefits:

* **Less data traffic.** A message contains only the payload values, for example, `211,24` for a temperature measurement. Field names, JSON structure, and HTTP headers are not transferred. Compared to other HTTP APIs, SmartREST can save up to 80% of mobile traffic. This reduces data costs for devices on metered connections.
* **Simple device code.** CSV is easy to create and parse in C and other embedded environments. The device does not need a JSON library.
* **No ID handling on the device.** The platform links the device to its MQTT ClientId and resolves all other objects for you. For example, a device clears an alarm by its type and updates an operation by its fragment. The device does not need to store any IDs. For details, see [Handling of IDs](/smartrest/handling-of-ids/).
* **Ready-made device management.** Static templates cover the most common device management tasks, such as creating devices and child devices, sending measurements, alarms, and events, and handling operations, software, firmware, and configuration. Every device can use them without any setup, and the Device Management application shows the data.
* **Server-side timestamps.** Timestamps are optional. If a device has no reliable clock, the platform uses the server time.
* **Operations without polling.** Over MQTT, the device keeps one connection open and subscribes to its topics. {{< product-c8y-iot >}} sends operations to the device on these topics, so the device does not need to poll the REST API.
* **Flexible where needed.** If the static templates do not cover a message, you define your own templates once per device implementation. All devices of this implementation share them, and the device protocol stays compact.

Use the {{< product-c8y-iot >}} REST API instead if your client is not a constrained device, for example, a backend integration or an application that already handles JSON.

### How does SmartREST work? {#how-does-smartrest-work}

A device connects to {{< product-c8y-iot >}} through MQTT and publishes messages on SmartREST topics. Each message is a row of comma-separated values. The first value identifies the template. The remaining values fill the template.

For example, the following row uses the static template 211 to create a temperature measurement with the value 24:

```text
211,24
```

{{< product-c8y-iot >}} expands the row into a request to the measurement API, with the device as the source and the server time as the timestamp. In the other direction, {{< product-c8y-iot >}} compresses operations and other responses from their JSON format into rows before it sends them to the device.

### Static templates and custom templates {#static-templates-and-custom-templates}

SmartREST knows two kinds of templates:

* **Static templates** are predefined by {{< product-c8y-iot >}}. They cover the most common device management messages, such as creating a device, sending measurements, alarms, and events, and handling operations. Every device can use them without registration. Devices publish them on the topic <kbd>s/us</kbd> and receive them on <kbd>s/ds</kbd>. For details, see [Static templates](/smartrest/mqtt-static-templates/).
* **Custom templates** are templates that you define for messages that the static templates do not cover. You group them in a **template collection**. A unique ID, the **X-ID**, identifies each collection. Devices publish on <kbd>s/uc/&lt;X-ID></kbd> and receive on <kbd>s/dc/&lt;X-ID></kbd>. For details, see [Custom templates (SmartREST 2.0)](/smartrest/smartrest-two/).

A template collection contains two kinds of templates:

* A **request template** describes how to turn a row from the device into a REST API request. For example, the following request template with the ID 999 creates a measurement of the type `c8y_MyMeasurement` with one custom value:

    ```text
    10,999,POST,MEASUREMENT,,c8y_MyMeasurement,,c8y_MyMeasurement.M.value,NUMBER,
    ```

    The device then sends only the template ID, the time, and the value. An empty time means server time:

    ```text
    999,,25
    ```

* A **response template** describes which values to extract from a JSON object, such as an operation, and send to the device. It uses JSONPath expressions. For example, the following response template with the ID 888 applies to operations that contain the fragment `c8y_Message` and extracts the text of the message:

    ```text
    11,888,,c8y_Message,c8y_Message.text
    ```

    When an operation with the text "Hello, world!" is created for the device, the device receives a row with the response template ID, the device identifier, and the extracted value:

    ```text
    888,mySerialNumber,"Hello, world!"
    ```

You define a template collection once per device implementation. All devices with the same implementation share the collection. Devices can create a collection themselves through MQTT, or you can create it in the Device Management application or with the REST API. For details, see [Managing template collections](/smartrest/managing-template-collections/).

### Choosing an approach {#choosing-an-approach}

Use the following order for a new device integration:

1. Use [static templates](/smartrest/mqtt-static-templates/) wherever they cover your messages.
2. Add [custom templates (SmartREST 2.0)](/smartrest/smartrest-two/) for the remaining messages.
3. Use [JSON via MQTT](/smartrest/json-via-mqtt/) only in addition to SmartREST. JSON via MQTT is not a standalone interface.

### Where SmartREST is available {#where-smartrest-is-available}

* SmartREST 2.0 is available only over MQTT, through the {{< product-c8y-iot >}} MQTT implementation. For details, see [MQTT](/device-integration/mqtt/).
* The MQTT Service provides Preview support for SmartREST 1.0, SmartREST 2.0, and JSON via MQTT. For details, see [Core MQTT device support](/device-integration/mqtt-service/#core-mqtt-support).
* SmartREST 1.0 is also available over HTTP on the endpoint <kbd>/s</kbd>. For details, see [SmartREST 1.0 (legacy)](/smartrest/smartrest-one/).

### In this section {#in-this-section}

* [Getting started](/smartrest/getting-started/) walks you through connecting a device and using static and custom templates.
* [Static templates](/smartrest/mqtt-static-templates/) lists all predefined templates.
* [Custom templates (SmartREST 2.0)](/smartrest/smartrest-two/) describes request templates, response templates, and template collections.
* [Managing template collections](/smartrest/managing-template-collections/) describes how to manage collections in the Device Management application.
* [Message format](/smartrest/message-format/), [Processing modes](/smartrest/processing-modes/), [Handling of IDs](/smartrest/handling-of-ids/), [Errors](/smartrest/errors/), and the [MQTT quick reference](/smartrest/quick-reference/) are reference pages.
* [JSON via MQTT](/smartrest/json-via-mqtt/) describes how to send JSON payloads in addition to SmartREST.
* [SmartREST 1.0 (legacy)](/smartrest/smartrest-one/) documents SmartREST 1.0 for existing integrations.
