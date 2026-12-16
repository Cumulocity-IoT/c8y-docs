---
weight: 15
title: Getting started
layout: bundle
sector:
  - device_management
---

This page shows the basic SmartREST workflow over MQTT. You connect a device, send data with static templates, receive an operation, and then create and use your own template collection.

For complete client examples in C, Java, JavaScript, Node.js, and Python, see [MQTT examples](/device-integration/mqtt/#mqtt-examples).

{{< c8y-admon-req >}}
* You have a tenant, a user, and a password to access {{< product-c8y-iot >}}. If you use a trial tenant, create an additional user. The default user of a trial tenant does not work for MQTT.
* You have an MQTT client, for example, a command-line client or a desktop tool.
{{< /c8y-admon-req >}}

### To connect a device {#to-connect-a-device}

1. Configure your MQTT client with the following connection parameters:

    |Parameter|Value|
    |:---|:---|
    |Host|The domain of the instance in the format mqtt.&lt;instance_domain>, for example, _mqtt.{{< domain-c8y >}}_, or your tenant domain, for example, _mytenant.{{< domain-c8y >}}/mqtt_|
    |Port|8883 for MQTT over TCP with SSL, 443 for MQTT over WebSockets with SSL|
    |ClientId|A unique identifier of your device, for example, its serial number: `mySerialNumber`. Do not use a colon (`:`) in the identifier.|
    |Username|`<tenant_id>/<username>`, for example, `t76543210/manga`|
    |Password|The password of the user|

2. Connect the client.

The client is connected to {{< product-c8y-iot >}}. {{< product-c8y-iot >}} links the ClientId to the device. For details on the connection parameters, see [MQTT implementation](/device-integration/mqtt/#connecting-via-mqtt).

### To send data with static templates {#to-send-data-with-static-templates}

Static templates are predefined messages that every device can use without registration. Publish them on the topic <kbd>s/us</kbd>.

1. Create the device with the static template 100. The parameters are the device name and the device type:

    ```text
    100,My first MQTT device,c8y_MQTTdevice
    ```

2. Send a temperature measurement with the static template 211:

    ```text
    211,24
    ```

3. Create a critical alarm with the static template 301. The parameters are the alarm type and the alarm text:

    ```text
    301,gpio_critical,There is a GPIO alarm
    ```

4. Clear the alarm with the static template 306. The parameter is the alarm type:

    ```text
    306,gpio_critical
    ```

In the Device Management application, the device shows the measurement and the cleared alarm. You did not need to handle any IDs. For details, see [Handling of IDs](/smartrest/handling-of-ids/).

{{< c8y-admon-info >}}
You can also skip step 1. If no device is associated with your ClientId, {{< product-c8y-iot >}} creates one automatically when you send data. For details, see [Automatic device creation](/smartrest/mqtt-static-templates/#automatic-device-creation).
{{< /c8y-admon-info >}}

### To receive an operation {#to-receive-an-operation}

1. Subscribe to the topics <kbd>s/ds</kbd> for operations and <kbd>s/e</kbd> for errors.
2. Announce that the device supports shell commands. Publish the static template 114 on <kbd>s/us</kbd>:

    ```text
    114,c8y_Command
    ```

3. In the Device Management application, open the **Shell** tab of the device, enter a command, and click **Execute**.

    The client receives the operation on <kbd>s/ds</kbd>. `511` is the template for shell commands, followed by the device identifier and the command text:

    ```text
    511,mySerialNumber,<command>
    ```

4. Set the operation to EXECUTING with the static template 501 on <kbd>s/us</kbd>:

    ```text
    501,c8y_Command
    ```

5. Execute the command on the device. Then set the operation to SUCCESSFUL with the static template 503 and the result:

    ```text
    503,c8y_Command,Everything went fine
    ```

The operation shows the status SUCCESSFUL in the Device Management application.

### To create and use a template collection {#to-create-and-use-a-template-collection}

If the static templates do not cover a message, define it in your own template collection. Each collection has a unique ID, the X-ID. For naming recommendations, see [Naming X-IDs](/smartrest/smartrest-two/#naming-x-ids).

1. Subscribe to the topic <kbd>s/dt</kbd>.
2. Check whether the collection exists. Publish an empty message on <kbd>s/ut/&lt;X-ID></kbd>, for example, on <kbd>s/ut/com.acme.sensor-v1</kbd>.

    If the collection does not exist, the client receives the following message on <kbd>s/dt</kbd>:

    ```text
    41,com.acme.sensor-v1
    ```

3. Create the collection. Publish all of its templates in one message on <kbd>s/ut/com.acme.sensor-v1</kbd>. The following request template creates a measurement with a custom value:

    ```text
    10,999,POST,MEASUREMENT,,c8y_MyMeasurement,,c8y_MyMeasurement.M.value,NUMBER,
    ```

4. Subscribe to the topic <kbd>s/dc/com.acme.sensor-v1</kbd> to receive responses of the collection.
5. Use the template. Publish on <kbd>s/uc/com.acme.sensor-v1</kbd>. Leave the time empty to use the server time:

    ```text
    999,,25
    ```

The device has a new measurement of the type `c8y_MyMeasurement` with the value 25.

{{< c8y-admon-info >}}
After you create a collection, you cannot change it through MQTT. To change templates, create a new collection with a new X-ID, or edit the collection in the Device Management application. For details, see [Managing template collections](/smartrest/managing-template-collections/).
{{< /c8y-admon-info >}}

### Next steps {#next-steps}

* Find all predefined messages in [Static templates](/smartrest/mqtt-static-templates/).
* Learn how to define request and response templates in [Custom templates (SmartREST 2.0)](/smartrest/smartrest-two/).
* Save bytes per message with a [default collection](/smartrest/smartrest-two/#using-a-default-collection).
* Find all topics in the [MQTT quick reference](/smartrest/quick-reference/).
