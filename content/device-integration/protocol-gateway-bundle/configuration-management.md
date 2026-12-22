---
weight: 70
title: Configuration management
layout: redirect
---

Protocol Gateway keeps all its configuration in one JSON file, *setting.dxg*. The container reads the file when it starts. The web interface writes the same file when you click **Save**. Two folders on the host hold the data, so that the data stays in place when you replace the container.

| Host folder | Container folder | Content |
|-------------|------------------|---------|
| */etc/takebishi/sd_card* | */mnt/sdcard* | Logs, offline buffering, file actions, and a temporary license file. |
| */etc/takebishi/data* | */etc/dxpgateway* | Protocol Gateway configuration (*config/setting.dxg*) and certificates. Back up this folder. |

The thin-edge.io configuration plugin retrieves and replaces files on the device. Register the Protocol Gateway configuration first, as described in [Set up the configuration file](/device-integration/protocol-gateway/#set-up-the-configuration-file). In the Device Management application, click **Devices** > **All devices**, open the thin-edge.io device, and click **Configuration**.

![Configuration tab](/images/device-protocols/protocol-gateway/configuration-tab.png)

You change the Protocol Gateway configuration with the standard file-based configuration management of {{< product-c8y-iot >}}, as described in [Managing configurations](/device-management-application/managing-device-data/#managing-configurations), and then restart Protocol Gateway from the **Services** tab, because the container reads the file only at start.

### To deploy the same configuration to many devices {#to-deploy-the-same-configuration-to-many-devices}

1. Configure one reference device in the web interface.
2. Click **Get snapshot from device** for “protocol-gateway.dxg”, so that the repository holds the reference configuration.
3. Prepare each new device as described in [Preparing the device](/device-integration/protocol-gateway/#preparing-the-device), install the software item, and send the reference configuration to the device.
4. Restart Protocol Gateway.

Replace the web interface password in the file before you send it, so that each device has its own password.
