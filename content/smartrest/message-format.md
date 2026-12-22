---
weight: 50
title: Message format
layout: bundle
sector:
  - device_management
---

SmartREST messages over MQTT use a CSV-like format. The rules on this page apply to [static templates](/smartrest/mqtt-static-templates/) and to [custom templates (SmartREST 2.0)](/smartrest/smartrest-two/). For SmartREST 1.0 over HTTP, see [Data format](/smartrest/smartrest-one/#data-format).

### Messages and rows {#messages-and-rows}

A SmartREST message is a single row. Commas separate the values of a row. The first value is the ID of the template that defines the message. The remaining values are the parameters of the template.

```text
211,24
```

To send several messages in a single publish, separate them with a line break. Use one message per row:

```text
110,,MQTT test model,1.2.3
117,10
```

### Escaping {#escaping}

Follow these rules to ensure a frictionless communication:

* Terminate every row with the `\n` character sequence.
* Separate values with a comma (`,`).
* Surround a value with quotes (`"`) if it contains double-quotes (`"`), commas (`,`), leading or trailing whitespaces, line-breaks (`\n`), carriage returns (`\r`), or tab stops.
* Escape contained double-quotes (`"`) with a backslash (`\`).

The same escaping rules apply to messages that the server sends to the client.

Publish example:

```text
100,"This value, needs escaping",This value does not need escaping
```

Subscribe example:

```text
511,myDeviceSerial,"execute this\nand this\nand \"this\""
```

{{< c8y-admon-info >}}
`\n` does not create a new line in the output, for example, in a console or in the UI. To create a new line, use a new line character (ASCII 0A).
{{< /c8y-admon-info >}}

### Optional parameters and timestamps {#optional-parameters-and-timestamps}

If a parameter is not mandatory, send an empty string in its place. You do not need to send trailing commas. For details, see [Handling non-mandatory parameters](/smartrest/mqtt-static-templates/#handling-non-mandatory-parameters).

Timestamps are always optional. If you do not send a timestamp, the server uses the current server time.

### Limits {#limits}

* The maximum accepted payload size for MQTT connections to the platform is 16184 bytes. This includes the message header and body. The header size varies, but its minimum is 2 bytes.
* If a client exceeds the message rate limit per second, the platform delays the requests and keeps them in a queue. If the client exceeds the queue limit, the platform rejects the messages and disconnects the client.
