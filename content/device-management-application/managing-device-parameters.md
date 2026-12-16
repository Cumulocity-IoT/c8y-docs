---
weight: 65
title: Managing parameters
layout: bundle
skills:
  - inspect-parameter-definitions
  - read-write-device-parameters
outputs:
  - html
  - json
  - markdown
sector:
  - device_management
---
{{< c8y-admon-preview-feature >}}
{{< c8y-admon-related >}}
* [Device management & connectivity > Device integration > Fragment library > Device parameters](/device-integration/fragment-library/#device-parameter) explains how to integrate devices with this capability.
{{< /c8y-admon-related >}} 

### Introduction to device parameters {#introduction-to-device-parameters}

Every connected device has values that operators care about: a relay that is on or off, a battery level, a reporting interval, or a Modbus register that sets a pump speed. Each device type exposes these values in its own way. Without a common model, reading or changing one of them requires knowing the device's command language or its configuration file format.

**Device parameters** give these values a common shape in {{< product-c8y-iot >}}. You define a parameter once, with a name, a data type, and whether it can be changed. The device reports the current value, and the **Parameters** tab in the device details shows it together with its change history. If the parameter is editable and the device supports updates, you change the value in the UI and {{< product-c8y-iot >}} sends a `c8y_ParameterUpdate` operation to the device.

With device parameters you can:

- See individual settings and state values at a glance, in the same way for every device type.
- Change a single value without writing a command or editing a complete configuration file.
- Trace when a value changed, which operation changed it, and whether the device applied it.
- Give applications and AI agents one documented interface for reading and writing device values.

Typical device parameters include:

- **Operating state**: relay on or off, operating mode, and firmware feature flags.
- **Health indicators**: battery level, signal strength, and network connection status.
- **Settings**: reporting and sampling intervals, alarm thresholds, and Modbus register values.

Device parameters are the right tool for individual, named values with a known type. To run arbitrary commands on a device, use the **Shell** tab. To read or replace a complete configuration file, use the **Configuration** tab. For details, see [Choosing between parameters, shell commands, and configuration files](#choosing-between-parameters-shell-commands-and-configuration-files).

### How device parameters work {#how-device-parameters-work}

A device parameter is defined in the platform, reported by the device, and optionally changed through an operation. It goes through the following steps:

1. **Model the parameter.** Define it as an asset property in the **Property Library** of the Digital Twin Manager application. For details, see [Modeling device parameters](#modeling-device-parameters).
2. **Report the value.** The device sends a `c8y_ParameterUpdate` event when a value changes. {{< product-c8y-iot >}} stores the current value on the device's managed object and keeps the events as the change history. For details, see [Device management & connectivity > Device integration > Fragment library > Device parameter](/device-integration/fragment-library/#device-parameter).
3. **View the value.** The **Parameters** tab lists every parameter reported by the device with its title, key, value, and type. Expand an entry to see the operations that changed it and the history of its values.
4. **Change the value.** For an editable parameter on a device that supports updates, click **Edit**. {{< product-c8y-iot >}} creates a `c8y_ParameterUpdate` operation. The device applies the new value and reports it back with a new event.

Because the definition is stored in the platform and not in the device, the same parameter looks and behaves the same way on every device type that reports it.

### Choosing between parameters, shell commands, and configuration files {#choosing-between-parameters-shell-commands-and-configuration-files}

Device parameters, shell commands, and configuration files all change how a device behaves. They differ in what you work with: one typed value, a free-text command, or a complete file.

| | Device parameters | Shell commands | Configuration files |
|---|---|---|---|
| What you work with | One named value with a data type | Free text in the device's own command language | A complete configuration, as a text snapshot or a file from the repository |
| Example | Set the reporting interval to 60 seconds | Run an AT command on a modem to check the signal quality | Replace the complete agent configuration file on a gateway |
| What the operator needs to know | The meaning of the value | The device's command syntax | The configuration file format |
| How the platform shows it | Each value in its own row, with key, type, current value, and change history | The command and its text output, with no link to the device state | The whole file in an editor, not the individual values inside it |
| Current value visible without a request | Yes | No | No, you request a snapshot |

**Use device parameters** when you read or change a single value that operators, dashboards, or automations refer to by name, and you want its current value and history in the platform.

**Use shell commands** when you need a one-off or diagnostic action that has no model in the platform, such as checking a log, testing connectivity, or running a vendor-specific command. Shell commands are flexible but untyped. The platform does not validate them and does not track their effect on the device state.

**Use configuration files** when the settings only exist as a file that the device or its software reads, such as an agent configuration file or a vendor-specific binary format. The platform stores and transfers the file, but does not need to know the individual values inside it.

The three approaches work together. For example, install the agent configuration file on a gateway, monitor and adjust its reporting interval as a parameter, and use the shell to troubleshoot the gateway when something goes wrong. If you run the same shell command repeatedly to read or set one value, model that value as a parameter instead.

### Viewing and modifying device parameters {#viewing-and-modifying-device-parameters}

The **Parameters** tab in the device details shows the list of device parameters for a given device. 

![Parameter Tab - List of parameters](/images/users-guide/DeviceManagement/devmgmt-parameters-list.png)

Each entry in this view can be expanded into a detailed view. This view shows the history of operations used to change this parameter. You can also investigate the parameter event history that shows corresponding value changes. In the depicted example, no recent parameter change event has been recorded.

![Parameter Tab - List of parameters](/images/users-guide/DeviceManagement/devmgmt-parameters-detail.png)

If the parameter itself is defined as editable and the device supports updating its parameters, the corresponding **Edit** action is available in the row's actions column and in the parameter details view. Editing a parameter value results in a corresponding operation towards the device.

#### Modeling device parameters {#modeling-device-parameters}

To manipulate a device state via the **Parameters** tab, first model the parameter as an asset property in the **Property Library** of the [Digital Twin Manager (DTM)](/dtm/) application.

![DTM - Property Libary with Parameters](/images/users-guide/DeviceManagement/devmgmt-paramters-dtm-properties-library-new.png)

The image above depicts the property library with the three example parameters from before.

To model a device parameter, open the **Property Library** of DTM and create a new assert property.

- To create a device parameter that can only be inspected from the UI, set **Applicable To** (Context) to "asset" and "event".
- To create device parameter that can be changed using operations, set **Applicable To** (Context) to "asset", "event", and "operation".

{{< /c8y-admon-preview-feature >}}