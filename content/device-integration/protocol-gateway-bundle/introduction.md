---
weight: 10
title: Introduction
layout: redirect
---

Industrial machines speak many vendor-specific protocols. Protocol Gateway reads them at the edge through native drivers and sends the values to {{< product-c8y-iot >}}, without custom code. It supports more than 320 device series from more than 80 manufacturers, including programmable logic controllers (PLCs), computer numerical control (CNC) machines, and robots.

You configure data sources, tags, and events in a graphical user interface (GUI). Protocol Gateway exchanges the data locally with the thin-edge.io framework through MQTT. thin-edge.io buffers and transforms the data for {{< product-c8y-iot >}}.

Protocol Gateway is managed through thin-edge.io, which runs on the same device. thin-edge.io connects the device to your {{< product-c8y-iot >}} tenant, installs and updates Protocol Gateway as a software item, and manages its configuration files. For details, see [Device integration using thin-edge.io](/thin-edge/thin-edge/).

![Protocol Gateway architecture](/images/device-protocols/protocol-gateway/architecture.svg)

The numbers in the diagram show the data path:

1. **Read.** The protocol adapter of Protocol Gateway exchanges data with the machines over their operational technology (OT) protocols and stores the values as tags.
2. **Publish.** An event with a **Send MQTT** action publishes the values through the MQTT client to the local MQTT broker.
3. **Convert.** The {{< product-c8y-iot >}} mapper of thin-edge.io converts the message into a measurement of the child device.
4. **Forward.** The bridge forwards the measurement to {{< product-c8y-iot >}}. The local MQTT connection stays on the device, and thin-edge.io secures the connection to {{< product-c8y-iot >}} with TLS.

### Supported assets and protocols {#supported-assets-and-protocols}

Protocol Gateway connects to a wide range of industrial devices, from PLCs and CNC machines to meters, sensors, and building automation equipment. It supports both vendor-specific protocols and standardized protocols. For the complete list, see the [list of devices that Protocol Gateway supports](https://www.faweb.net/en/product/devicegateway/supportlist).

**Vendor-specific protocols**

<table>
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr><th align="left">Device type</th><th align="left">Vendors and product families</th></tr>
</thead>
<tbody>
<tr><td>PLCs</td><td>Mitsubishi Electric MELSEC (iQ-R, iQ-F, Q, L, FX), Siemens SIMATIC (S7-1500, S7-1200, S7-400, S7-300, S7-200), Rockwell Automation (ControlLogix, CompactLogix, GuardLogix, Micro800, MicroLogix, SLC500), OMRON SYSMAC (NX, NJ, CJ, CS, CP), Yokogawa (e-RT3, FA-M3), Keyence KV, Panasonic FP, Fuji Electric MICREX, Hitachi (HX, EH150), JTEKT TOYOPUC, Toshiba (nv, V, PROSEC T), Yaskawa MP, Delta (AH500, DVP), IDEC MicroSmart, Koyo, Sharp, GE 90-30, CODESYS-based controllers</td></tr>
<tr><td>CNC machines and machine tools</td><td>FANUC, Mitsubishi Electric, Shibaura Machine, Mazak</td></tr>
<tr><td>Motion and robot controllers</td><td>Yamaha, IAI, Sanyo Denki</td></tr>
<tr><td>Remote I/O</td><td>WAGO, Phoenix Contact, Anywire, MG, MTT, Comtrol</td></tr>
<tr><td>Meters, recorders, and controllers</td><td>Azbil, Yokogawa, Eurotherm, RKC Instrument, Chino, Graphtec, Hioki, Mitutoyo, Panasonic, Mitsubishi Electric</td></tr>
<tr><td>Other devices</td><td>Hakko MONITOUCH display panels, Cognex In-Sight vision sensors, MOXA network switches, and sensors from vendors such as OMRON, ifm, and Murata</td></tr>
</tbody>
</table>

**Standardized protocols**

| Protocol | Typical devices | Dominant regions |
|----------|-----------------|------------------|
| Modbus TCP, Modbus ASCII, and Modbus RTU (serial) | Energy meters, remote I/O, PLCs, drives, and sensors in manufacturing, building automation, energy, and water | Worldwide, with no dominant region |
| EtherNet/IP | PLCs, remote I/O, drives, and robots in automotive, food and beverage, and packaging | North America |
| SLMP | Mitsubishi Electric MELSEC PLCs and CC-Link IE devices in automotive, electronics, and semiconductor manufacturing | Japan, China, and Southeast Asia |
| MTConnect | CNC machine tools and additive manufacturing machines in aerospace, automotive, and contract machining | North America |
| DPRNT (serial) | CNC machines from FANUC and Mitsubishi Electric in metalworking and contract machining | Worldwide |
| BACnet/IP | HVAC controllers, chillers, lighting, and access control in commercial buildings, hospitals, campuses, and data centers | North America, the Middle East, and Asia-Pacific. In Europe, alongside KNX |
| IEC 61850 MMS | Protection relays, bay controllers, and other IEDs in substations, transmission and distribution grids, and power plants | Europe, China, India, Latin America, and the Middle East |
| DNP3 | RTUs and IEDs in electric power and grid utilities, water and wastewater treatment, oil and gas pipelines, and renewable energy and battery storage | North America (75%+ of electric utilities), Australia, and South Africa |
| Digital and analog I/O | Sensors, switches, signal lamps, and older machines without a network interface, in any industry | Worldwide |
| Serial user protocol | Scales, barcode readers, and instruments with a custom ASCII protocol that you define | Worldwide |
| Bluetooth beacons | Bluetooth tags on workers, tools, and carts for location data in factories and warehouses | Worldwide |

{{< c8y-admon-info >}}
Protocol Gateway is add-on functionality that needs to be licensed separately. For a license, contact your {{< company-c8y >}} sales representative. One license supports up to 64 data source connections and 65,536 tags.
{{< /c8y-admon-info >}}

### Requirements {#requirements}

- A device that runs Linux with an arm64, x86_64, or 32-bit ARM (armv7) processor and at least 1 GB of free RAM.
- Docker Engine and Docker Compose on the device. See the [Docker documentation](https://docs.docker.com/engine/install/).
- thin-edge.io on the device, connected to your tenant. See [Device integration using thin-edge.io](/thin-edge/thin-edge/) and the [thin-edge.io installation guide](https://thin-edge.github.io/thin-edge.io/install/).
- The thin-edge.io container plugin on the device. See the [container plugin documentation](https://github.com/thin-edge/tedge-container-plugin).
- A Protocol Gateway license, listed as “Protocol Gateway” in the {{< product-c8y-iot >}} product catalog. For a license, contact your {{< company-c8y >}} sales representative. A production license needs the license management server CodeMeter Runtime on the device or on another computer in your network. See [To set up the license management server](/device-integration/protocol-gateway/#to-set-up-the-license-management-server).
- For remote access to the device and the web interface, the Cloud Remote Access microservice on your tenant.

This documentation describes the installation from {{< product-c8y-iot >}} with the container plugin. To run Protocol Gateway on a device without the container plugin, see [Container definition](/device-integration/protocol-gateway/#container-definition).
