---
weight: 30
title: MQTT protocol features
layout: redirect
---

This section presents details of the MQTT protocol versions and features supported by the MQTT Service.
As with [Connecting MQTT devices](#connecting-devices) it will be of interest to anyone integrating MQTT devices with {{< product-c8y-iot >}}.
See the [Core MQTT device support](#core-mqtt-support) section for specific information about using {{< product-c8y-iot >}} MQTT protocols (SmartREST and JSON-over-MQTT) with the MQTT Service, but note that Core MQTT support shares the same general features and restrictions documented in this section.

### MQTT protocol versions {#mqtt-protocol-versions}

The MQTT Service supports connections from clients using version 3.1, 3.1.1 or 5.0 of the MQTT protocol.
Refer to the [MQTT specifications](https://mqtt.org/mqtt-specification/) for details of the differences between these versions.

MQTT version 3.1 is obsolete and not recommended.
Most of the details below for version 3.1.1 will be valid for version 3.1; however, the specific differences in protcol version 3.1 are not explicitly documented.

### MQTT version 3.1.1 features {#mqtt-311-features}

These features are also applicable to devices connecting using [version 5.0](#mqtt-50-features) of the MQTT protocol.

#### Clean Session {#clean-session}

The MQTT Service **requires** devices to connect with the _Clean Session_ flag in the MQTT `CONNECT` packet set to "1" (true).
This flag is called _Clean Start_ in MQTT version 5.0.
If this flag is not set, the client connection will be rejected by the MQTT Service.

{{< c8y-admon-caution >}}
This means that messages sent _to_ a device on generic topics while it is disconnected will **not** be automatically delivered to it when it reconnects.
Your devices and clients should implement an application-level protocol to send missed messages if this is important for your use case.

The exception is pending operations for MQTT clients using [Core MQTT topics](#core-mqtt-topics), which are re-sent by the {{< product-c8y-iot >}} core when the client subscribes to its operation topics.
{{< /c8y-admon-caution >}}

#### Quality of Service {#quality-of-service-qos}

The MQTT Service supports two levels of MQTT Quality of Service (QoS).
The desired QoS level is specified in the MQTT `PUBLISH` packet when a device sends a message to the MQTT Service, and in the MQTT `SUBSCRIBE` packet when a device subscribes to a MQTT topic.

| Level                 | Supported | Description   |
|-----------------------|-----------|---------------|
| QoS 0 (at most once)  | Yes       | The service does not acknowledge messages sent by the device, and there is no guarantee that messages will be delivered.<br>For subscriptions, the service does not expect any acknowledgment from the device and will not send any message more than once. |
| QoS 1 (at least once) | Yes       | The service will acknowledge messages sent by the device, and the device may re-send a message if no acknowledgment is received.<br>Acknowledged messages are guaranteed to be delivered at least once to Messaging Service clients.<br>For subscriptions, the device must acknowledge messages sent to it by the service, and the service may send the same message more than once.<sup>(1)</sup> |
| QoS 2 (exactly once)  | No        | Not supported |

Notes:
1. Because the MQTT Service requires devices to connect with a clean session, unacknowledged messages will not be re-sent by the MQTT Service after a device has disconnected and reconnected.
<br><br>

#### Duplicate Message Indicator {#duplicate-messages}

The _Duplicate Message Indicator_ (DUP flag) in an MQTT `PUBLISH` packet indicates that this _may_ be an attempted re-delivery of an earlier attempt to send the same packet.
It will only ever be set on messages sent using QoS level 1.
The DUP flag is supported by the MQTT Service in accordance with the MQTT specification.

#### Will Message {#will-message}

The MQTT _Will Message_ feature allows a device to provide a message in the `CONNECT` packet that will be published on behalf of the device if it disconnects unexpectedly.
Will Message is supported by the MQTT Service with these restrictions:
* Because of _device isolation_, the Will Message will not be delivered to any other connected MQTT device.
  The Will Message will be published to the Messaging Service `from-device` topic where it can be consumed by a microservice or external application client, just like any other device message.
  Consumers can distinguish Will Messages from regular device messages using the `tx.lastWillMessage` Pulsar message property.
  See [Message payloads and properties](#message-payloads-properties) for details.
* The QoS level of the Will Message can be QoS 0 (at most once) or QoS 1 (at least once).
  QoS level 2 (exactly once) is not supported.
* Retained Will Messages are not supported.
  If the retain flag is set on the Will Message, the connection will be rejected.

#### Retained Message {#retained-message}

The MQTT _Retained Message_ feature is not supported by the MQTT Service.
If the RETAIN flag is set on a `PUBLISH` message from a device, the message will not be accepted and the connection will be closed.

Messages published by the MQTT Service to devices will never have the retain flag set.

#### Wildcard subscriptions {#wildcard-subscriptions}

A _wildcard subscription_ allows a device to subscribe to multiple MQTT topics using a _pattern_ instead of a fixed topic name.
The MQTT Service supports wildcard subscriptions in compliance with MQTT version 3.1.1 and 5.0 standards.

* **Single-level (+)**: Matches exactly one topic level. 
  For example, `sensors/+/temperature` matches `sensors/room1/temperature` but not `sensors/room1/basement/temperature`.
* **Multi-level (#)**: Matches any number of nested levels. 
  It must be the last character in the topic string. 
  For example, `sensors/#` matches `sensors/room1/temperature` and `sensors/room2/basement/humidity`.

##### Device isolation {#device-isolation}
Device isolation remains active when using wildcards. 
A wildcard subscription does not grant access to topics that the client is not already authorized to see.

##### Overlapping subscriptions {#overlapping-subscriptions}
If a client has multiple overlapping subscriptions that match the same topic (for example, a subscription to `sensors/+/status` and another to `sensors/thermostat/status`), the MQTT Service delivers the message *only once*. 
In cases where the overlapping subscriptions have different QoS settings, the service delivers the message using the highest QoS level defined among the matching subscriptions.

{{< c8y-admon-caution >}}
While the MQTT Service will accept wildcard subscriptions to [Core MQTT topics](#core-mqtt-topics), this is **not supported**.
Using wildcards with Core MQTT topics can lead to unpredictable behavior.
We strongly recommend using fixed topic strings for all subscriptions to Core MQTT topics.
{{< /c8y-admon-caution >}}

### MQTT version 5.0 features {#mqtt-50-features}

These features apply to devices using version 5.0 of the MQTT protocol, in addition to the [MQTT version 3.1.1](#mqtt-311-features) features described above.

#### Device connection properties {#mqtt-50-connect-features}

The MQTT version 5.0 `CONNECT` packet allows many optional properties of the MQTT session to be configured when a device connects.
The level of support in the MQTT Service for these features varies, as shown in the table below.
When a feature is described as "ignored", this means that it can be requested at connection time but this will have no effect on the behaviour of the MQTT Service.
Using features described as "not supported" may cause messages to be rejected, or the device to be disconnected.

| Feature                      | Support level | Notes                                                                                                            |
|------------------------------|---------------|------------------------------------------------------------------------------------------------------------------|
| Client Identifier            | Mandatory     | As for [version 3.1.1](#client-id).                                                                              |
| Clean Start                  | Mandatory     | As for [version 3.1.1](#clean-session). _Clean Start_ is **required** on all device connections.                 |
| Will Message                 | Supported     | With the same restrictions on QoS level, retained messages and device isolation as for [version 3.1.1](#will-message).<br>These additional version 5.0 properties on the Will Message are forwarded to Messaging Service consumers:<br>_Delay Interval_, _Payload Format Indicator_, _Content Type_, _Response Topic_, _Correlation Data_, _Message Expiry Interval_ and _User Property_. |
| Receive Maximum              | Supported     | The MQTT Service will limit the number of unacknowledged QoS 1 messages for the device to the requested maximum. |
| Maximum Packet Size          | Supported     | The MQTT Service will not send any message larger than the requested size to this device.<br>Note that messages larger than the reqeusted size will be **silently discarded**. |
| Request Problem Information  | Supported     | A device should not assume that the MQTT Service will send a reason string, even when this has been requested.   |
| Session Expiry Interval      | Ignored       | The requirement to set _Clean Start_ on all connections means that session data is not retained.                 |
| Topic Alias Maximum          | Ignored       | The MQTT Service will not use topic aliases on messages sent to devices.                                         |
| Request Response Information | Ignored       | The MQTT Service will not send request/response hints in the `CONNACK` packet.                                   |
| User Property                | Ignored       | User properties on the `CONNECT` packet will be ignored by the MQTT Service.                                     |
| Authentication Method        | Ignored       | Extended authentication methods are not supported.                                                               |
| Authentication Data          | Ignored       | Extended authentication methods are not supported.                                                               |

#### Message publishing features {#mqtt-50-publish-features}

These features are relevant for `PUBLISH` packets sent from a device to the MQTT Service, or from the MQTT Service to a device.
In many cases, the additional MQTT version 5.0 properties on a message will be "passed through" from the device to a Messaging Service client, or vice-versa.
It is the responsibilty of the device or client receiving the message to handle these properties appropriately.

| Feature                      | Support level | Notes                                                                                       |
|------------------------------|---------------|---------------------------------------------------------------------------------------------|
| Quality of Service level     | QoS 0 and 1   | As for [version 3.1.1](#quality-of-service-qos). QoS level 2 is not supported.              |
| Duplicate Message Indicator  | Supported     | As for [version 3.1.1](#duplicate-messages). Supported according to the MQTT specification. |
| Payload Format Indicator     | Supported     | Passed through between MQTT devices and Messaging Service clients.                          |
| Response Topic               | Supported     | Passed through between MQTT devices and Messaging Service clients.<br>Clients are responsible for sending a response message on the specified topic. |
| Correlation Data             | Supported     | Passed through between MQTT devices and Messaging Service clients.<br>Clients are responsible for including the correlation data on any response message(s). |
| User Property                | Supported     | Passed through between MQTT devices and Messaging Service clients.                          |
| Content Type                 | Supported     | Passed through between MQTT devices and Messaging Service clients.                          |
| Message Expiry Interval      | Ignored       | The message expiry interval on messages published from devices will have no effect.<br>All messages published to devices will use the same message expiry interval. |
| Retained Message             | Not supported | As for [version 3.1.1](#retained-message). Retained messages are not supported.             |
| Topic Alias                  | Not supported | Messages published using a topic alias will be rejected by the MQTT Service.                |
| Subscription Identifier      | Not supported | The subscription identifier will not be set on messages published by the MQTT Service.      |

#### Topic subscription features {#mqtt-50-subscribe-features}

These features relate to MQTT version 5.0 flags and properties that can be included in a `SUBSCRIBE` packet sent to the MQTT Service.

| Feature                      | Support level | Notes                                                                               |
|------------------------------|---------------|-------------------------------------------------------------------------------------|
| Maximum QoS level            | QoS 0 and 1   | As for [version 3.1.1](#quality-of-service-qos). QoS level 2 is not supported.      |
| User Property                | Ignored       | User properties on the `SUBSCRIBE` packet will be ignored by the MQTT Service.      |
| No Local                     | Ignored       | Local forwarding is not supported regardless of the setting of this option.         |
| Retained As Published        | Ignored       | Retained messages are not supported, so this option has no effect.                  |
| Retain Handling              | Ignored       | Retained messages are not supported, so this option has no effect.                  |
| Subscription Identifier      | Not supported | Subscriptions using a subscription identifier will be rejected by the MQTT Service. |
| Shared Subscription          | Not supported | Subscriptions to topic names beginning with `$share` are not supported.             |

### Topics {#mqtt-topics}

In general, the MQTT Service does not impose any restrictions on topic structure, and devices may use any topic name allowed by the MQTT specification.
However, there are a small number of topic names that are reserved for historical compatibility or potential future use.
These topic name cannot be used by devices:

* All _system topics_ (topic name beginning with `$`) unless specifically documented

There is a hard limit on the maximum length of a topic name.
See the [Service Quotas](/service-terms/quotas#mqtt-service) section for details of the limit.

Certain topics are reserved for devices using the Core MQTT protcols.
See [Core MQTT topics](#core-mqtt-topics) for the complete list.
There is no overlap between the Core MQTT and generic device topic spaces, and all other topics are available for use by "generic" MQTT devices.
Generic devices should avoid using any topic name treated by the MQTT Service as a Core MQTT topic, even though some of these topics are not currently used by Core MQTT.
This will help to avoid situations where it is not obvious how a given topic should be handled, which may be difficult to debug.

### Payloads {#mqtt-payloads}

The MQTT Service does not impose any specific message payload format.
Message payloads are treated as opaque sequences of bytes that are delivered exactly as they were received.
The content of a message payload will not have any effect on the behaviour of the MQTT Service.

There is a per-tenant hard quota on the maximum size of an MQTT message.
The message size calculation includes the message header as well as the payload.
Message header size can vary significantly, particularly for MQTT version 5.0 devices, but it will always be at least 2 bytes, and usually more.
See the [Service quotas](/service-terms/quotas#mqtt-service) section for details of the current quota values.

### Error reporting {#mqtt-error-reporting}

The MQTT Service follows the MQTT specification for responses from the server to devices.

According to the specification, if the server receives a malformed packet or a protocol error, it must disconnect the device.
For MQTT version 3.1.1 devices, the device will simply be disconnected with no warning.
For MQTT version 5.0 devices, the MQTT Service may send the device a packet containing a _reason code_, indicating the reason for the disconnection, before closing the connection.
This will be a `CONNACK` packet in response to an error in a `CONNECT` packet, or a `DISCONNECT` packet in response to any other incorrect packet.

The server may receive a packet that is correct according to the protocol, but that it rejects for some other reason, such as a limit being exceeded.
For devices using MQTT version 3.1.1, the protocol provides no way to indicate why a packet was rejected, so the connection will simply be dropped.
The only exception is the `SUBACK` packet, which can indicate that a subscription failed, although without giving any more detailed reason.
For devices using MQTT version 5.0, the protocol allows a reason code to be sent in response packets including `SUBACK` and `PUBACK`.
The reason code provides the device with more information about why a specific request was rejected.
The connection may still be dropped after sending the response packet.

The available reason codes are listed in [section 2.4 of the MQTT version 5.0 specification](https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901031).

### MQTT device quotas and limits {#mqtt-device-quotas-limits}

The MQTT Service enforces several different quotas and limits on MQTT devices.
See the [Service Quotas](/service-terms/quotas#mqtt-service) section for details of the current values.
As with other error conditions, a device exceeding a quota or limit will be handled according to the MQTT specification.

Unless specified otherwise, limits are enforced at the tenant level.
For example, this means that the incoming message rate limit applies to the total rate across all devices connected for a tenant.

For devices using MQTT version 3.1.1, the protocol provides no way to indicate that a limit has been reached, so the connection will simply be dropped.
The only exception is the `SUBACK` packet, which can indicate that a subscription failed, although without giving any more detailed reason.

For devices using MQTT version 5.0, where the protocol allows a reason code to be sent, the code `0x97` (Quota exceeded) will be used.
The connection may still be dropped after sending this reason code.

For all protocol versions, an alarm will also be raised, subject to the rate limiting described in [Alarms](#mqtt-alarms).

See also the discussion of [Messaging Service quotas and limits](#messaging-service-quotas-limits) imposed by the MQTT Service.
These do not affect device connections directly, but "back pressure" from the Messaging Service can lead to device errors, for example if the Messaging Service is unable to accept more messages from a device.

#### Alarms {#mqtt-alarms}

The MQTT Service raises {{< product-c8y-iot >}} alarms in response to some error conditions on device connections.
This gives better visibility of problems to tenant users and applications, which is especially useful when obtaining good diagnostic data from a device is difficult.
Alarms are _rate limited_, to avoid overloading the {{< product-c8y-iot >}} platform with too many alarms.
This means that if, for example, many devices publish messages larger than the allowed maximum size in a short period of time, an alarm will not be raised for every instance of the problem.
However, tenant users will still be aware that devices are publishing too-large messages, and can take steps to correct this.

The table below describes the alarms that will be raised for problems related to device connections:

| Alarm type                                          | Description                                                                                                                                                                              |
|-----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `c8y_MqttService_MaximumPacketSize_Connect`         | A device sent a `CONNECT` packet larger than the allowed maximum size.                                                                                                                   |
| `c8y_MqttService_MaximumPacketSize_Publish`         | A device sent a `PUBLISH` packet larger than the allowed maximum size.                                                                                                                   |
| `c8y_MqttService_MaximumPacketSize_Subscribe`       | A device sent a `SUBSCRIBE` packet larger than the allowed maximum size.                                                                                                                 |
| `c8y_MqttService_MaximumPacketSize_Unsubscribe`     | A device sent an `UNSUBSCRIBE` packet larger than the allowed maximum size.                                                                                                              |
| `c8y_MqttService_TenantConnectionsLimitExceeded`    | The number of connected devices has exceeded the allowed maximum.                                                                                                                        |
| `c8y_MqttService_TenantConnectionRateLimitExceeded` | The number of device connection attempts per second has exceeded the allowed maximum.                                                                                                    |
| `c8y_MqttService_IncomingPublishRateLimitExceeded`  | The number of incoming (from device) messages per second has exceeded the allowed maximum.                                                                                               |
| `c8y_MqttService_OutgoingPublishRateLimitExceeded`  | The number of outgoing (to device) messages per second has exceeded the allowed maximum.                                                                                                 |
| `c8y_MqttService_SubscriptionNotAllowed`            | A device subscribed to a topic it is not allowed to receive messages on, see [Subscriptions to not allowed topics](#core-mqtt-not-allowed-subscriptions).                                |
| `c8y_MqttService_AutoRegistrationDisabled`          | A device authenticated with a certificate was not allowed to publish or subscribe to a Core MQTT topic, because auto-registration is disabled for its trust anchor and its device user does not exist, see [Requests outside the permission](#topic-permissions-enforcement). |

### Core MQTT device support {#core-mqtt-support}

The [Core MQTT](/device-integration/mqtt) support in the MQTT Service has some differences in behaviour, compared to connecting devices directly to the {{< product-c8y-iot >}} core.
Some of these differences happen because the MQTT Service is _decoupled_ from the {{< product-c8y-iot >}} core, with messages transferred _asynchronously_ between them, as shown in the [architecture diagram](#architecture).
This means that messages received, and potentially acknowledged, by the MQTT Service have not necessarily been processed by the Core MQTT implementation yet.

Core MQTT devices connected through the MQTT Service are subject to the same [MQTT protocol features and restrictions](#implementation) as all other devices.
In contrast to connecting devices directly to the {{< product-c8y-iot >}} core:
* WebSocket connections are not supported
* QoS level 2 is not supported
* MQTT version 5.0 clients are supported
* Messages with the RETAIN flag set will be rejected, rather than the flag being ignored
* [Wildcard subscriptions](#wildcard-subscriptions) to Core MQTT topics are accepted, but not supported

#### Core MQTT topics {#core-mqtt-topics}

The Core MQTT protocols use a specific set of topic names and topic name prefixes.
The MQTT Service assumes that all publication and subscription activity on these topics is for Core MQTT devices and routes messages to and from the {{< product-c8y-iot >}} core.
A device may use both Core MQTT and generic topics, but messages on a given topic will always be routed to _either_ the {{<product-c8y-iot >}} core _or_ to a generic messaging service client, never to both.

The following topic names are handled as Core MQTT topics:

1. The SmartREST topics documented in the [MQTT quick reference](/smartrest/quick-reference/#topic-format). 
2. The JSON via MQTT topics documented in [JSON via MQTT](/smartrest/json-via-mqtt/#topic-structure). These are matched as _prefixes_ so any topic name _starting with_ a JSON via MQTT topic name is considered to be a Core MQTT topic. For backwards compatibility, these topic names are also accepted with a leading slash (`/`) character.
3. The special topics `error` and `devicecontrol/notifications`. These are matched _exactly_, so names such as `errorTopic` or `/error` are _not_ considered to be Core MQTT topics.

We strongly recommend that generic MQTT devices avoid using any topic names that could be confused with Core MQTT topics.

#### Connect-time behaviour {#core-mqtt-connections}

##### Client identifiers {#core-mqtt-client-ids}

The structured MQTT [client identifiers](/device-integration/mqtt/#mqtt-clientid) allowed by Core MQTT are not supported by the MQTT Service.
The MQTT Service treats the client ID as a literal string, exactly as the device sent it in the MQTT `CONNECT` packet.
As a result, a default SmartREST template cannot be set through the client ID.

For backward compatibility, devices that were previously registered through Core MQTT continue to work when they connect to the MQTT Service with the same client ID, with or without the `d:` prefix.
For example, a device registered through Core MQTT with the client ID `d:myDevice` is recognized as the same device when it connects to the MQTT Service as either `d:myDevice` or `myDevice`.
The device keeps its identity, history, and child devices, and needs no configuration changes.
The exception is a default SmartREST template set through the client ID, which is not supported by the MQTT Service.
Devices must set the template ID explicitly in the topic name instead.

Note that after a device has connected through the MQTT Service, it must keep using the same client ID.
If it switches between the forms with and without the `d:` prefix, it may not receive its operations.

{{< c8y-admon-important >}}
When working with the MQTT Service, use the full client ID exactly as the device sends it, including any `d:` prefix.
This is required for new devices and recommended for devices migrated from Core MQTT.
{{< /c8y-admon-important >}}

#### Device error handling {#core-mqtt-error-handling}

Invalid Core MQTT messages are handled in the same way as by the Core MQTT implementation.
Errors are reported on the `s/e` topic for SmartREST and on the `error` topic for [JSON via MQTT](/smartrest/json-via-mqtt/#error-handling).

##### Device disconnection {#core-mqtt-device-disconnection}

Device disconnection works slightly differently compared to Core MQTT, because the MQTT Service cannot determine at connect time whether a device will use Core MQTT topics or generic topics.
A connection is therefore always accepted, even in cases where Core MQTT would reject it, and the device may be disconnected later, when it publishes or subscribes to a Core MQTT topic, for example if:

* The device sends a message that cannot be processed.
* The device is authenticated with username and password, and its user is not the owner of the device identified by the client ID.

A device that is not allowed to use Core MQTT topics is handled as described in [Topic permissions](#topic-permissions).

##### Subscriptions to not allowed topics {#core-mqtt-not-allowed-subscriptions}

Core MQTT rejects a subscription when the device is not allowed to receive messages on that topic, for example a subscription to the operation topics by a device that is not an agent.
The MQTT Service accepts the subscription instead, but the device receives nothing on those topics.

To simplify onboarding and debugging, such an idle subscription is reported in two places:

* An error message is sent on the `s/e` topic, for example `41,,Subscription to topic 's/ds' is not allowed`.
* A `c8y_MqttService_SubscriptionNotAllowed` alarm is created for the device, or for the MQTT Service device of the tenant if the device does not exist yet.

#### MQTT version 5.0 behavior {#core-mqtt-mqtt-5-behavior}

Devices may connect to the MQTT Service using either MQTT version 3.1.1 or MQTT version 5.0, and publish or subscribe to [Core MQTT topics](#core-mqtt-topics) in both cases.

Handling of Core MQTT topics is **identical** for both protocol versions. None of the additional [MQTT version 5.0 features](#mqtt-50-features) described elsewhere in this section are honored on Core MQTT topics, namely:

* MQTT version 5.0 reason codes on `PUBACK`, `SUBACK` or `DISCONNECT` packets, described in [Error reporting](#mqtt-error-reporting), are not used to report problems related to processing on Core MQTT topics. Instead, the existing mechanism is applied:
  * On the `s/e` topic for SmartREST.
  * On the `error` topic for [JSON via MQTT](/smartrest/json-via-mqtt/#error-handling).
* Client disconnect behavior is identical for both protocol versions. Regardless of whether a client is using MQTT version 3.1.1 or MQTT version 5.0, the disconnect behavior on Core MQTT topics is exactly the same, for example when sending an invalid message or in the case of a server error.
* MQTT version 5.0 publish properties — _Content Type_, _Response Topic_, _Correlation Data_ and _User Property_ — are not used, set or forwarded on Core MQTT topics, even though they are [supported](#mqtt-50-publish-features) for generic MQTT topics.

{{< c8y-admon-caution >}}
Devices using MQTT version 5.0 that are using Core MQTT topics must not rely on any MQTT version 5.0 feature being honored on those topics.
{{< /c8y-admon-caution >}}

#### Rate limiting {#core-mqtt-rate-limiting}

The {{< product-c8y-iot >}} [rate limiting](/enterprise-tenant/managing-tenants/#to-limit-the-subtenant-request-rate) mechanism will not be used for MQTT devices connected through the MQTT Service.
See the table of [limits and quotas](/service-terms/quotas/#mqtt-service) for details of the rate and other limits applied to the MQTT Service.
