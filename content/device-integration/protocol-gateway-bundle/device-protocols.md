---
weight: 50
title: Device protocols
layout: redirect
---

A data source represents a machine, such as a PLC. You define the data source and its tags in the web interface.

### To add a data source {#to-add-a-data-source}

1. Open **Data source** and click the plus button at the top right.
2. Enter the name “plc01”, select **MODBUS Ethernet**, and click the check mark. The check mark stays disabled until you enter a name.
3. Click the cog wheel of “plc01”, enter the IP address of the PLC, and click the check mark.
4. Open **Tag**, click the plus button, click **Tag**, enter the name “temperature” and the register address of the value in the PLC, and click the check mark.
5. Click **Save**, and start the data source with the play button.

![Data source](/images/device-protocols/protocol-gateway/gateway-datasource.png)

![Tag](/images/device-protocols/protocol-gateway/gateway-tag.png)

A new tag is a holding register at address 1, which Protocol Gateway lists as “40001”. For each machine, create one data source.
