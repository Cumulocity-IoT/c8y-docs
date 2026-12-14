---
weight: 20
title: Device integration
---

{{< product-c8y-iot >}} offers multiple methods for connecting devices:

- **Pre-integrated IoT gateways**: Choose a [certified device](https://ecosystem.{{< domain-c8y >}}/cumulocity-iot-ecosystem/devices/) from a {{< company-c8y >}} partner, or get [Protocol Gateway](/device-integration/protocol-gateway/) directly from {{< company-c8y >}}.

- **thin-edge.io**: [thin-edge.io](https://thin-edge.io/) is recommended for custom device integration. Follow the [Getting started with thin-edge.io](https://thin-edge.github.io/thin-edge.io/start/getting-started/) tutorial for a hands-on example.

- **Direct integration**: Connect devices via [HTTP REST](/device-integration/device-integration-rest/) or [MQTT](/device-integration/mqtt) interfaces. MQTT interfaces are designed for minimal device-side logic, suitable for microcontroller-based devices.

- **LPWAN support**: Native [LWM2M support](/device-integration/lwm2m/) and [LoRa Network Server integration](/device-integration/lpwan/#loriot-lora) for Low-Power-Wide-Area-Network devices.

Once a device is connected to {{< product-c8y-iot >}}, it can start streaming equipment data into the platform. For devices sending arbitrary payloads via the [MQTT Service](/device-integration/mqtt-service/), [Data Preparation](/data-preparation/) can transform the data and [automatically create devices](/data-preparation/device-onboarding/) as needed.

A common practice is to use a gateway device for data acquisition. These gateways are often connected to the different sensors and fieldbus devices of the equipment and responsible for collecting and forwarding relevant data to the IoT platform.

To facilitate the data integration, {{< product-c8y-iot >}} comes with an [OPC UA](/device-integration/opcua/) integration, the [Cloud Fieldbus](/device-integration/cloud-fieldbus/) technology, and [Protocol Gateway](/device-integration/protocol-gateway/). These provide configuration-driven ways to easily integrate OPC UA-enabled equipment, prominent fieldbus protocols like CAN, Profibus or Modbus, and PLCs, CNC machines, and robots through native drivers.

In addition to this, many {{< company-c8y >}} certified [partner devices](https://ecosystem.{{< domain-c8y >}}/cumulocity-iot-ecosystem/devices/) bring their own software stack with support for many other protocols.

{{< c8y-admon-info >}}
The basic lifecycle for integrating devices into {{< product-c8y-iot >}} is described in [Interfacing devices](/device-integration/interfacing-devices/).
{{< /c8y-admon-info >}}
