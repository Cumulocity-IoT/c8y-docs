---
weight: 10
title: Loriot LoRa
layout: redirect
skills:
  - provision-loriot-device
---

### Introduction {#loriot-introduction}

{{< product-c8y-iot >}} connects to the Loriot Network Server (LNS) in two ways:

* **MQTT connector (recommended)** - The Loriot Network Server publishes the uplink messages of your LoRa devices to the {{< product-c8y-iot >}} [MQTT Service](/device-integration/mqtt-service/) through its MQTT output. [Data Preparation](/data-preparation/) maps the messages to {{< product-c8y-iot >}} measurements, events, and alarms. See [Connecting Loriot through the MQTT connector](#loriot-mqtt-connector).
* **Loriot agent (legacy)** - The Loriot agent microservice manages the connection to the Loriot Network Server, registers devices on both platforms, and decodes payloads with device protocols. See [Loriot agent (legacy)](#loriot-agent-legacy).

Use the MQTT connector for new integrations. Data Preparation decodes payloads with JavaScript smart functions, while the device protocols of the Loriot agent only decode values at fixed byte positions.

The MQTT connector has the following limitations:

* Downlink messages are not supported. The MQTT output of the Loriot Network Server forwards uplink messages only, so you cannot send operations from {{< product-c8y-iot >}} to the devices.
* Device registration from {{< product-c8y-iot >}} is not supported. You set up each device in the Loriot Network Server. {{< product-c8y-iot >}} creates the device automatically when its first uplink message arrives.

### Connecting Loriot through the MQTT connector {#loriot-mqtt-connector}

With the MQTT connector, you set up your LoRa devices and gateways in the Loriot Network Server. The Loriot Network Server connects to the MQTT Service as an MQTT client and publishes each uplink message as JSON. A Data Preparation rule converts the messages and creates the devices in {{< product-c8y-iot >}} when their first message arrives.

{{< c8y-admon-preview >}}
Data Preparation is currently in Public Preview. For details, see [Data Preparation](/data-preparation/).
{{< /c8y-admon-preview >}}

{{< c8y-admon-req >}}
* Your tenant is subscribed to the MQTT Service, and Data Preparation is enabled. See [Prerequisites](/data-preparation/data-preparation-introduction/#permissions) for the permissions that you need to create and deploy rules.
* Your LoRa devices and gateways are set up in an application of your Loriot Network Server account.
{{< /c8y-admon-req >}}

#### To create a user for the MQTT connection {#loriot-mqtt-to-create-a-user}

1. In the Administration application, create a global role with ADMIN permission for the "Mqtt service" permission type.
2. Create a user, for example "loriot-mqtt", and assign the role to it.
3. Note your tenant ID. You find it in the right drawer, which opens when you click your user initials.

The Loriot Network Server uses this user to authenticate to the MQTT Service. For details, see [Authentication](/device-integration/mqtt-service/#authentication).

#### To configure the MQTT output in the Loriot Network Server {#loriot-mqtt-to-configure-the-output}

1. In your Loriot Network Server account, open the application that contains your devices and select **Output** in the sidebar menu.
2. Click **Add new output**, select **MQTT**, and click **Continue**.
3. Enter the following settings:

    | Setting | Value |
    |---|---|
    | **MQTT Broker host** | Your tenant domain, for example `<MY-TENANT>.cumulocity.com`. |
    | **MQTT Broker port** | `9883` |
    | **Client ID** | A unique ID of your choice, for example `loriot-app-1`. Don't change it later, because the external IDs of your devices in {{< product-c8y-iot >}} contain it. |
    | **MQTT Topic** | `loriot/<cmd>/<DevEUI>`. The Loriot Network Server replaces `<cmd>` with the message type and `<DevEUI>` with the EUI of the device. |

4. Click **Advanced** and enter the following settings:

    | Setting | Value |
    |---|---|
    | **Credentials** | The username in the format `<tenantID>/<username>`, for example `t12345/loriot-mqtt`, and the password of the user. |
    | **Enable TLS (MQTTs)** | Enabled. You don't need to upload a CA certificate, because {{< product-c8y-iot >}} uses certificates from public certificate authorities. |

5. In the message settings of the output, set **Gateway Messages** to **Location Data** and **Rx Messages** to **Disabled**.

The Loriot Network Server now publishes a "gw" (gateway information) message to the topic `loriot/gw/<DevEUI>` for each uplink of a device. The "gw" message contains the uplink data and the list of gateways that received the uplink. The "rx" message contains the same uplink data without the gateway list, so forwarding both creates duplicates.

The following example shows a "gw" message:

```json
{
    "cmd"   : "gw",
    "seqno" : 5,
    "EUI"   : "0102030405060708",
    "ts"    : 1690901303830,
    "fcnt"  : 4,
    "port"  : 1,
    "freq"  : 868300000,
    "toa"   : 1319,
    "dr"    : "SF12 BW125 4/5",
    "bat"   : 143,
    "data"  : "0102AABB",
    "gws"   : [
        {
            "rssi"  : -42,
            "snr"   : 12,
            "ts"    : 1690901303830,
            "time"  : "2023-08-01T14:48:23.830Z",
            "gweui" : "1020304080706050",
            "ant"   : 0,
            "lat"   : 25.281056,
            "lon"   : 51.608056
        }
    ]
}
```

#### To create the Data Preparation rule {#loriot-mqtt-to-create-the-rule}

1. Open the Data Preparation application and click **Create rule**.
2. Select "MQTT" as **Source transport** and enter `loriot/gw/*` as **Topic filter**.
3. Optionally, click **Start live capture from device** and select a captured message as test data. Then click **Next**.
4. Enter a name for the rule, for example "Loriot uplink decoder", and click **Create**.
5. In the rule editor, replace the code with your smart function. See the example below. Alternatively, describe the payload format of your device to the AI assistant.
6. Click **Run tests** and check that the output contains the expected measurements for the device.
7. Click **Save and deploy**.

The rule now processes the uplink messages. With the first message of a device, {{< product-c8y-iot >}} creates the device automatically with the name "Auto generated device for c8y_Serial/`<client ID>`:`<DevEUI>`". To find it, open the Device Management application and click **Devices** > **All devices**. For details, see [Device onboarding](/data-preparation/device-onboarding/) and [Getting started](/data-preparation/getting-started-dataprep/).

The following smart function creates a signal strength measurement for each uplink. As an example of device-specific decoding, it also reads a temperature from the first two bytes of the payload. Replace this part with the payload format from the documentation of your device.

```javascript
export function onMessage(msg, context) {
  const data = JSON.parse(new TextDecoder("utf-8").decode(msg.payload));

  // Only process gateway information messages with a decrypted payload
  if (data.cmd !== "gw" || !data.data) {
    return [];
  }

  const device = [{ externalId: `${msg.clientID}:${data.EUI}`, type: "c8y_Serial" }];
  const time = new Date(data.ts);
  const bytes = Uint8Array.from(data.data.match(/.{2}/g), (b) => parseInt(b, 16));
  const result = [];

  // Signal strength at the gateway with the best reception (first entry of gws)
  const best = (data.gws ?? [])[0];
  if (best) {
    result.push({
      cumulocityType: "measurement",
      payload: {
        type: "c8y_SignalStrength",
        time: time,
        c8y_SignalStrength: {
          rssi: { value: best.rssi, unit: "dBm" },
          snr: { value: best.snr, unit: "dB" }
        }
      },
      externalSource: device
    });
  }

  // Device-specific decoding. Example: on port 1, bytes 0-1 contain the
  // temperature in 0.1 °C as a signed 16-bit big-endian integer.
  if (data.port === 1 && bytes.length >= 2) {
    const view = new DataView(bytes.buffer);
    result.push({
      cumulocityType: "measurement",
      payload: {
        type: "c8y_Temperature",
        time: time,
        c8y_Temperature: { T: { value: view.getInt16(0, false) / 10, unit: "C" } }
      },
      externalSource: device
    });
  }

  return result;
}
```

For the example message above, the function creates a `c8y_SignalStrength` measurement and a `c8y_Temperature` measurement of 25.8 °C for the device with the external ID `loriot-app-1:0102030405060708`.

{{< c8y-admon-important >}}
Every external ID must contain `msg.clientID`, as in the example. With basic authentication, the MQTT Service does not check which user connects with which client ID. Only give the credentials of the MQTT user to the Loriot Network Server. For details, see [External IDs must contain the client ID](/data-preparation/smart-functions/#external-ids).
{{< /c8y-admon-important >}}

#### Monitoring the LoRa network {#loriot-mqtt-monitoring-the-lora-network}

Each "gw" message lists the gateways that received the uplink in `gws`, with the EUI, the signal quality, and the location of each gateway. Use this data to represent your gateways as devices in {{< product-c8y-iot >}} and to troubleshoot the LoRa network, for example to find a gateway that no longer forwards uplinks or that receives devices with a weak signal.

Add the following code to the smart function before the `return result;` statement. It creates a measurement on a separate device for each gateway and updates the position of the gateway.

```javascript
  for (const gw of data.gws ?? []) {
    const gateway = [{ externalId: `${msg.clientID}:gw:${gw.gweui}`, type: "c8y_Serial" }];

    result.push({
      cumulocityType: "measurement",
      payload: {
        type: "c8y_SignalStrength",
        time: new Date(gw.ts),
        c8y_SignalStrength: {
          rssi: { value: gw.rssi, unit: "dBm" },
          snr: { value: gw.snr, unit: "dB" }
        }
      },
      externalSource: gateway
    });

    if (gw.lat !== undefined && gw.lon !== undefined) {
      result.push({
        cumulocityType: "managedObject",
        payload: { c8y_Position: { lat: gw.lat, lng: gw.lon } },
        externalSource: gateway
      });
    }
  }
```

A gateway that is offline or has connection issues forwards no uplinks, so its device in {{< product-c8y-iot >}} receives no more measurements. To get an unavailability alarm in this case, set a required interval for the gateway device. For details, see [To monitor the connection of a particular device](/device-management-application/monitoring-and-controlling-devices/#to-monitor-the-connection-of-a-particular-device).

### Loriot agent (legacy) {#loriot-agent-legacy}

{{< c8y-admon-info >}}
The Loriot agent is the legacy way to connect the Loriot Network Server. For new integrations, use the [MQTT connector](#loriot-mqtt-connector).
{{< /c8y-admon-info >}}

The rest of this page applies to the Loriot agent only. It does not apply to the MQTT connector. The sections cover the following topics:

* Registering devices, either [via uplink message](#device-registration-via-uplink-message) or [via the {{< product-c8y-iot >}} platform](#device-registration-via-the-platform).
* [Assigning ADMIN permission for Loriot](#assigning-the-loriot-admin-role-permission) to the user that the Loriot Network Server connects with.
* [Creating device protocols](#loriot-creating-device-protocols) to decode the payload, and [assigning a device protocol](#assigning-the-loriot-lora-device-protocol) to a device.
* [Sending operations](#loriot-sending-operations) to devices as downlink messages.
* [Uplink message processing](#loriot-uplink-message-processing), which lists the data that the Loriot agent creates for each uplink message.
* [Troubleshooting](#loriot-troubleshooting) the Loriot agent.

{{< product-c8y-iot >}} can interface with the Loriot Network Server through the Loriot agent microservice. You can:

* Register the device in two ways:
  - Create a Loriot LNS connection and register the device using {{< product-c8y-iot >}}.
  - Configure the Loriot agent endpoint via Loriot Network Server and register the device via uplink message. In order to be able to send downlink messages, the devices created using this method must be re-registered via {{< product-c8y-iot >}} to be associated with a connection and device type.  
* Assign a device protocol for the LoRa device for payload processing.
* Decode upstream payload packets using a web-based user interface.
* Post-process raw device data through {{< product-c8y-iot >}} events.
* Make use of existing {{< product-c8y-iot >}} features with LoRa devices, for example: connectivity monitoring, device management, data visualization with dashboards, real-time analytics and more.

The following illustration gives an overview of the {{< product-c8y-iot >}} Loriot LoRa integration.

![{{< product-c8y-iot >}} Loriot LoRa integration](/images/device-protocols/lora-loriot/loriot-cumulocity-integration.png)


{{< c8y-admon-info >}}
Your subscription must include this feature to be able to use it. If you do not see the functionality described in this document please contact [product support](/additional-resources/contacting-support/).
{{< /c8y-admon-info >}}

### Device registration via uplink message {#device-registration-via-uplink-message}

{{< c8y-admon-info >}}
Device registration via uplink message applies to the [Loriot agent](#loriot-agent-legacy) only. With the MQTT connector, you set up the devices in the Loriot Network Server, and {{< product-c8y-iot >}} creates them automatically when their first uplink message arrives. See [Connecting Loriot through the MQTT connector](#loriot-mqtt-connector).
{{< /c8y-admon-info >}}

Before using LoRa devices with {{< product-c8y-iot >}}, you must configure the {{< product-c8y-iot >}} Loriot agent endpoint details in Loriot Network Server.

#### Configuring the Loriot endpoint using basic authentication {#configuring-the-loriot-endpoint-using-basic-authentication}

In Loriot Network Server you can create multiple applications. Each application allows you to configure LoRa devices.

To specify the Loriot agent endpoint with user credentials, navigate to one of the applications in your Loriot Network Server account and select **Output** in the **Application** menu in the navigator.

Loriot Network Server forwards the LoRa device messages to the external applications using different connectors which are available in the **Output** section.

![Output page with https forwarder](/images/device-protocols/lora-loriot/loriot-output-https-page.png)

Use {{< product-c8y-iot >}} data forwarder for configuring the Loriot endpoint using basic authentication.

{{< c8y-admon-info >}}
In order to send an uplink request, the user configured in the Loriot Network Server must have ADMIN permission for the "Loriot" permission type in {{< product-c8y-iot >}}.
For details, see [Assigning ADMIN permission for the Loriot](#assigning-the-loriot-admin-role-permission).
{{< /c8y-admon-info >}}

![Setting endpoint credentials](/images/device-protocols/lora-loriot/loriot-endpoint-assignment.png)

Always keep the **Gateway Information** option enabled because the Loriot agent only processes "gw" (gateway information) messages.

![Enable gateway information option](/images/device-protocols/lora-loriot/loriot-gateway-option-enabled.png)

The Loriot devices can now be registered in {{< product-c8y-iot >}} when uplink messages are received.

#### Device creation via Loriot uplink message {#device-creation-via-loriot-uplink-message}

While processing the Loriot LoRa device request, the Loriot agent automatically creates the device in the {{< product-c8y-iot >}} platform, if it does not yet exist.
This means that you do not have to register the Loriot LoRa device explicitly.

The Loriot Network Server forwards two types of messages to the Loriot agent: "rx" (uplink message) and "gw" (gateway information).

The Loriot LoRa agent only processes "gw" messages to avoid duplicate measurements or events in {{< product-c8y-iot >}}, because most of the information matches with "gw" message whereas "gw" message also carries all gateway information.

{{< c8y-admon-info >}}
You must enable the "gw" message option on the Loriot Network Server while connecting to the Loriot LoRa agent, see [Device registration via {{< product-c8y-iot >}}](#device-registration-via-the-platform).
{{< /c8y-admon-info >}}

In the Loriot LoRa device message below, `gws` represents a list of gateways involved in the network:

```
{
    "cmd"  : "gw",
    "EUI"  : "0102030405060708",
    "ts"   : 1470850675433,
    "ack"  : false,
    "fcnt" : 1,
    "port" : 1,
    "data" : "0102AABB",
    "freq" : 868500000,
    "dr"   : "SF12 BW125 4/5",
    "gws"  : [
        {
            "rssi"  : -130,
            "snr"   : 1.2,
            "ts"    : 43424140,
            "gweui" : "1122334455667788.0",
            "lat"   : 47.284687,
            "lon"   :  8.565746
        }
    ]
}

```

The Loriot LoRa agent picks `gw` with the oldest timestamp for processing.
The Loriot LoRa agent maps the `rssi` value to the standard {{< product-c8y-iot >}} `SignalStrength` object and updates the device managed object with the `lat` and `lon` values.

In order to be able to send downlink operations, the devices registered via uplink message must be re-registered using {{< product-c8y-iot >}} (see [Device registration via {{< product-c8y-iot >}}](#device-registration-via-the-platform)), to be associated with a connection and a device type.




### Device registration via the {{< product-c8y-iot >}} platform {#device-registration-via-the-platform}

{{< c8y-admon-info >}}
Device registration via the {{< product-c8y-iot >}} platform applies to the [Loriot agent](#loriot-agent-legacy) only. With the MQTT connector, you set up the devices in the Loriot Network Server, and {{< product-c8y-iot >}} creates them automatically when their first uplink message arrives. See [Connecting Loriot through the MQTT connector](#loriot-mqtt-connector).
{{< /c8y-admon-info >}}

#### Creating a Loriot LNS connection in {{< product-c8y-iot >}} {#creating-a-loriot-lns-connection-in-cumulocity}

Before using LoRa devices with {{< product-c8y-iot >}}, you must configure the {{< product-c8y-iot >}} Loriot agent endpoint details in the Administration application. Click the **Connectivity** tab in the **Settings** menu to create, edit, delete or update multiple Loriot connections.

##### To add a new connection {#loriot-to-add-a-new-connection}

When you select **Connectivity** for the first time, you are asked to create a connection. Click **Add Connection**.

Enter the following information:

- **Name** - the name of the Loriot connection being created
- **Base URL** - the URL associated with the Loriot provider account
- **Username** - your Loriot account username
- **Password** - your Loriot account password

Click **Save**. If the information you have entered is correct, the message "Connection created" appears.

To add another connection, click **Add Connection** and follow the steps above.

{{< c8y-admon-info >}}
Always keep the **Gateway Information** option enabled because the Loriot agent only processes "gw" (gateway information) messages.
{{< /c8y-admon-info >}}

![Enable gateway information option](/images/device-protocols/lora-loriot/loriot-gateway-option-enabled.png)

##### To update a connection {#loriot-to-update-a-connection}

Select the connection to be updated, make your edits, and save the connection.

If there are devices associated with the connection, an error message appears, stating "Can not update the LNS Connection with `<name of LNS Connection>` as it's associated with `<number of devices>`. Click the link to download the file with the details of the associated devices: `/service/<agent-context-path>/lns-connection/<lns-connection-name>/device`".

![Update connection information](/images/device-protocols/lora-loriot/loriot-admin-settings-update.png)

##### To delete a connection {#loriot-to-delete-a-connection}

Select the connection to be deleted and click **Delete**.

If there are devices associated with the connection, an error message appears, stating "Can not delete the LNS Connection with `<name of LNS Connection>` as it's associated with `<number of devices>`. Click the link to download the file with the details of the associated devices: `/service/<agent-context-path>/lns-connection/<lns-connection-name>/device`".

![Delete connection](/images/device-protocols/lora-loriot/loriot-admin-settings-delete.png)

{{< c8y-admon-info >}}
To create, update, or delete LNS connections, you must have the Loriot ADMIN permission assigned to your user. To view the LNS connections, the Loriot READ permission is sufficient.
{{< /c8y-admon-info >}}

#### Loriot device registration {#loriot-device-registration}

To register a Loriot device in {{< product-c8y-iot >}} navigate to **Devices** > **Registration** in the Device Management application, click **Register device** at the top right and select **Single device registration** > **Loriot LoRa** from the dropdown.

{{< c8y-admon-req >}}
To register a device, you need WRITE or ADMIN permission for the "Inventory" permission type, or ADMIN permission for the "Loriot" permission type.
{{< /c8y-admon-req >}}

![Register devices](/images/device-protocols/lora-loriot/loriot-selection.png)

{{< c8y-admon-info >}}
If Loriot is not one of the available options, your tenant is not subscribed to the relevant applications, see information at the top.
{{< /c8y-admon-info >}}

In the next window, fill in the required information:

- **Title** - title of the device to be registered.
- **Device EUI** - this is the unique identifier for the device. It is a 16 character (8 byte) long hexadecimal number. You can find it on the device itself.
- **Application EUI** - this is a global application ID in the IEEE EUI64 address space that uniquely identifies the application provider of the device. It is a 16 character (8 byte) long hexadecimal number.
- **Application key** - this is an AES-128 application key specific for the device that is assigned to the device by the application owner and is responsible to encrypt. The application key is a 32 character (16 byte) long hexadecimal number.
- **Connection** - lists all configured Loriot connections in the tenant. The **Application name** option (see below) is populated based on the selected Loriot connection.
- **Application name** - select the appropriate application name under which the device must be registered in the Loriot provider.
- **Device protocol** - select the appropriate device protocol from the dropdown list. For more information on how to create a device protocol refer to [Creating device protocols](#loriot-creating-device-protocols).

![Register devices](/images/device-protocols/lora-loriot/loriot-registration.png)

Click **Register** to submit the device registration request and create the device.

You can verify that the device is connected by incoming events. Click on a device and open its **Events** tab. All events related to this device are listed.

For more information on viewing and managing your connected devices, also refer to the [Device Management application](/device-management-application/).

In order to migrate the device from one LNS connection to another, the device must be re-registered:

1. Navigate to the **LPWAN** tab of the Device.
2. Click the **Provider connection** dropdown.
3. A prompt will appear stating that in order to migrate the device from one LNS connection to another, you must re-register the device. Click the **Re-Register** button.
4. You are directed to the device registration page where you can perform the re-registration following the steps above and selecting the desired LNS connection.

### Assigning ADMIN permission for Loriot {#assigning-the-loriot-admin-role-permission}

{{< c8y-admon-info >}}
The ADMIN permission for Loriot applies to the [Loriot agent](#loriot-agent-legacy) only. With the MQTT connector, the user that the Loriot Network Server connects with needs ADMIN permission for the "Mqtt service" permission type, see [To create a user for the MQTT connection](#loriot-mqtt-to-create-a-user).
{{< /c8y-admon-info >}}

In the {{< product-c8y-iot >}} platform, assign the Loriot admin role permission to the user configured in the Loriot Network Server.

In the Administration application, click **Roles** in the navigator and select the **ADMIN** checkbox for "Loriot".

![Set loriot admin role](/images/device-protocols/lora-loriot/loriot-user-admin-role.png)
}

### Creating device protocols {#loriot-creating-device-protocols}

{{< c8y-admon-info >}}
Device protocols apply to the [Loriot agent](#loriot-agent-legacy) only. With the MQTT connector, a Data Preparation rule decodes the payload, see [To create the Data Preparation rule](#loriot-mqtt-to-create-the-rule).
{{< /c8y-admon-info >}}

To process data from LoRa devices, {{< product-c8y-iot >}} needs to understand the payload format of the devices. Mapping payload data to {{< product-c8y-iot >}} data can be done by creating a LoRa device protocol.

During the [device registration](#loriot-device-registration), you can associate this device protocol. The received uplink message for this device with a hexadecimal payload will then be mapped to the ones you have configured in your device protocol.

{{< c8y-admon-info >}}
Device protocol mapping only supports decoding for fixed byte positions based on the message type.
The length for the device payload parts, which is set in the **Number of bits** field, can be maximum 32 bits (4 bytes).
{{< /c8y-admon-info >}}

In order to create a device protocol, navigate to the Device Management application and select **Device protocols** in the **Device types** menu in the navigator. You can either import an existing device protocol or create a new one.

#### Importing a predefined device protocol {#loriot-importing-a-predefined-device-protocol}

1. In the **Device protocols** page, click **Import**.
2. Select the predefined device type, for example "LoRaWAN Demonstrator" or upload from a file.
3. Click **Import**.

![Import device protocol](/images/device-protocols/lora-actility/lora-protocols-import.png)

Alternatively, you may also load the device protocol from a file and import it.

#### Creating a new device protocol {#loriot-creating-a-new-device-protocol}

In the **Device protocols** page, click **New device protocol** in the top menu bar. The following window will open:

![Create new LoRa protocol](/images/device-protocols/lora-actility/lora-protocols-new.png)

Select **LoRa** as the device protocol type, provide a name for it and click **Create**.

Under **Message types**, specify the message types. LoRa devices can send messages of different types with different encodings per type.

Select the way the message type is encoded in the **Source** dropdown box:

- **FPort** - if the message type can be determined by looking at the FPort parameter of a message.
- **Payload** - if the message type can be determined by looking at the subset of the message payload itself.

In the following example payload structure, the first byte indicates the message type source (as highlighted).

<img src="/images/device-protocols/lora-actility/lora-payload-example1.png" alt="Example payload: message type source" style="max-width: 100%">

In the user interface you can enter this type of message type source information as follows: In the **Start bit** field, indicate where the message type information starts in the payload and in the **Number of bits** field, indicate how long this information is, for example start bit = "0" and number of bits = "8".

![LoRa protocol payload](/images/device-protocols/lora-actility/lora-protocols-payload.png)

Click **Add value** to create the value configuration.

![LoRa protocol add value](/images/device-protocols/lora-actility/lora-protocols-addvalue.png)

In the upcoming window, configure the relevant values as shown in this example.

**New value window part 1**
![LoRa protocol add new value](/images/device-protocols/lora-actility/lora-protocols-newvalue.png)

**New value window part 2**
![LoRa protocol add new value](/images/device-protocols/lora-actility/lora-protocols-newvalue2.png)

The value configuration maps the value in the payload of a message type to the {{< product-c8y-iot >}} data.

Under **Message type**, configure the **Message ID** according to your device message specification and map it to the {{< product-c8y-iot >}} data. The message ID is the numeric value identifying the message type. It will be matched with the message ID found in the source specified on the device protocol main page (that is, Payload or FPort). The message ID must be entered in decimal numbers (not hex).

In this example payload structure the message ID is "1".

<img src="/images/device-protocols/lora-actility/lora-payload-example2.png" alt="Example payload: message type source" style="max-width: 100%">

![LoRa bits](/images/device-protocols/lora-actility/lora-protocols-loraid.png)

Under **General**, specify a name for the value and the category under which it will be displayed in the values list. The associated name for this value will be displayed under the **Display category** given.

Under **Value selection**, define from where the value should be extracted. In order to do so, indicate where the value information starts in the **Start bit** field and how long this information is in the **Number of bits** field. The maximum value for the number of bits is 32 bits (4 bytes).

In this example the "Channel 1 Type" information starts in byte 2 (that means, start bit = "16") and is 1 byte long (that means, number of bits = "8").

<img src="/images/device-protocols/lora-actility/lora-payload-example3.png" alt="Example payload: value selection" style="max-width: 100%">

![LoRa bits](/images/device-protocols/lora-actility/lora-protocols-lorabits.png)

The hexadecimal value is converted to a decimal number and afterwards a "value normalisation" is applied.

Under **Value normalisation** define how the raw value should be transformed before being stored in the platform and enter the appropriate values for:

- **Multiplier** - this value is multiplied with the value extracted from the **Value selection**. It can be decimal, negative and positive. By default it is set to 1.
- **Offset** - this value defines the offset that is added or subtracted. It can be decimal, negative and positive. By default it is set to 0.
- **Unit** (optional) - a unit can be defined which is saved together with the value (for example temperature unit "C" for degree Celsius).

For detailed information on how to decode the payload, refer to the documentation of the device.

{{< c8y-admon-info >}}
"Little endian" support to decode the payload has been added.
{{< /c8y-admon-info >}}

Under Options, select one of the following options, if required:

* **Signed** - if the value is a signed number.
* **Packed decimal** - if the value is BCD encoded.

Under **Functionalities**, specify how this device protocol should behave:

- **Send measurement** - creates a measurement with the decoded value.
- **Raise alarm** - creates an alarm if the value is not equal to zero.
- **Send event** - creates an event with the decoded value.
- **Update managed object** - updates a fragment in a managed object with the decoded value.

You can also have a nested structure with several values within a measurement, event or managed object fragment. In case of a measurement all the properties of the same type will be merged to create a nested structure. In case of an event or a managed object all the properties with the same fragment are merged to create a nested structure. Also refer to the [example](#loriot-example-with-nested-structure) of a nested structure for a "Position" device protocol below.

Click **OK** to add the values to your device protocol.

![Value configurations of created device protocol](/images/device-protocols/lora-actility/lora-protocols-loraprotocol.png)

After clicking **Save**, your device protocol is created with the values you defined.

##### Example with single property {#loriot-example-with-single-property}

The following image shows an example for a message which sends a measurement when the battery level changes.

**New value window part 1**
![Battery level changes example](/images/device-protocols/lora-actility/lora-protocols-battery.png)

**New value window part 2**
<br><br>
![Battery level changes example](/images/device-protocols/lora-actility/lora-protocols-battery2.png)

##### Example with nested structure {#loriot-example-with-nested-structure}

The following image shows an example of a nested structure for a device protocol reporting the current position of a GPS device. The display category is named "Position" and contains values for longitude and latitude.

The message ID should be the same for all the values. Enter the rest of the parameters according to the instructions above. Enter "c8y_Position" in the **Managed object fragment** field and create a new value for each: longitude and latitude.

**New value window, Longitude**

![Value creation: Longitude-nested](/images/device-protocols/lora-actility/lora-protocols-lng.png)

**New value window, Latitude**

![Value creation: Latitude-nested](/images/device-protocols/lora-actility/lora-protocols-lat.png)

This will be the result:

![Value configuration in detail: nested structure](/images/device-protocols/lora-actility/lora-protocols-gpsexample.png)

#### Using custom decoding {#loriot-using-custom-decoding}

The Loriot agent also supports the decoding functionality by plugging in the custom microservice. Refer to [LPWAN custom protocols](#lpwan-custom-protocols) for further details.

### Assigning the Loriot LoRa device protocol {#assigning-the-loriot-lora-device-protocol}

{{< c8y-admon-info >}}
Device protocols apply to the [Loriot agent](#loriot-agent-legacy) only. With the MQTT connector, a Data Preparation rule decodes the payload, see [To create the Data Preparation rule](#loriot-mqtt-to-create-the-rule).
{{< /c8y-admon-info >}}

Once the Loriot LoRa device is available in the {{< product-c8y-iot >}} platform, you must assign a device protocol from the **LPWAN** tab.

![Assign device protocol](/images/device-protocols/lora-loriot/loriot-device-protocol-assignment.png)

Select the respective protocol from the dropdown list and click **Apply**. If successfully applied, the message "Device protocol set" will show up.

### Sending operations {#loriot-sending-operations}

{{< c8y-admon-info >}}
Sending operations applies to the [Loriot agent](#loriot-agent-legacy) only. The MQTT connector does not support downlink messages.
{{< /c8y-admon-info >}}

If the device supports sending hexadecimal commands, you can send them using shell operations. Note that these commands are not serial monitor commands.

In order to send an operation, navigate to the device you want to send an operation to in the Device Management application under **All devices** and switch to the **Shell** tab.

In the following screenshot you can find some examples of a device protocol's predefined commands and their format:

![Predefined shell commands](/images/device-protocols/lora-loriot/loriot-devices-predefinedshell.png)

Enter the shell command or view/edit the predefined command in the **Command** field.

If you enter the command without defining a port, it will be sent to the default target port (that is, port 1) of the device. If you enter the command and define a port (format "command:port"), it will be sent to the specified target port instead of the default port.

![Port configuration](/images/device-protocols/lora-loriot/loriot-devices-port.png)

Click **Execute**. The operation is sent to the device. The timing depends on the Loriot platform.

The status of the operation is set to SUCCESSFUL when the operation has successfully been sent to the Loriot platform. The status of the operation is set to FAILED when a problem occurred with the validation of the command or after the operation has been sent to the Loriot platform.

### Uplink message processing {#loriot-uplink-message-processing}

{{< c8y-admon-info >}}
This section describes the data that the [Loriot agent](#loriot-agent-legacy) creates. With the MQTT connector, your Data Preparation rule defines which measurements, events, and alarms {{< product-c8y-iot >}} creates, see [To create the Data Preparation rule](#loriot-mqtt-to-create-the-rule).
{{< /c8y-admon-info >}}

On receiving an uplink message, the {{< product-c8y-iot >}} platform creates the following measurements and events, and updates the corresponding device managed object.

- **Unprocessed data** - An event of type <code>c8y_LoriotUplinkRequest</code> is created with the unprocessed data.
- **Position** - The <code>c8y_Position</code> fragment of the device managed object is updated to capture the latitude, longitude, altitude and accuracy information of the device. Also, an event is created with the position information.
- **Spreading factor** - The <code>c8y_SpreadingFactor</code> fragment of the device managed object is updated to capture the spreading factor of the device.
- **Signal strength** - A measurement is created with RSSI and SNR values of the device signal strength.

### Troubleshooting {#loriot-troubleshooting}

{{< c8y-admon-info >}}
This section applies to the [Loriot agent](#loriot-agent-legacy) only. To troubleshoot a Data Preparation rule of the MQTT connector, see [Logs and diagnostics](/data-preparation/logs-and-diagnostics/).
{{< /c8y-admon-info >}}

#### Device registration {#loriot-troubleshooting-device-registration}

**No LoRa device registered in {{< product-c8y-iot >}} after configuring the Loriot agent endpoint in the Loriot Network Server account**

The Loriot agent verifies if the user has appropriate permissions. Check whether the user configured in the Loriot Network Server has assigned the Loriot admin role.

Make sure that the **Gateway Information** is enabled in the Loriot Network Server since the Loriot agent only processes "gw" messages.

**Device type error warning**

The warning message "Device type error" shows up in the log if no device protocol has been assigned to the device.
To assign a device protocol refer to the section [Assign the Loriot LoRa device protocol](#assigning-the-loriot-lora-device-protocol).
