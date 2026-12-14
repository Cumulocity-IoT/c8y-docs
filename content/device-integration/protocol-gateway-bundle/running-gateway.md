---
weight: 30
title: Running Protocol Gateway
layout: redirect
---

### To install Protocol Gateway from Cumulocity {#to-install-protocol-gateway-from-cumulocity}

1. In the Device Management application, go to **Management > Software repository** and click **Add software**. For details, see [Managing software](/device-management-application/managing-device-data/#managing-software).
2. Enter a **Name**, for example “protocol-gateway”, and set **Software type** to “container-group”. If you use device type filters, select the filter of your devices.

   {{< c8y-admon-important >}}
   Do not use the type “container”. The installation then fails with `no image detected in file`, because the plugin treats the Compose file as an image archive.
   {{< /c8y-admon-important >}}
3. Add a version that matches the image tag in the file, for example `3.7.0`, and upload the *docker-compose.yml* file. The **Software** tab of each device then shows the Protocol Gateway version that runs on it. If you change only the Compose file and not the Protocol Gateway version, add a suffix, for example `3.7.0-2`.

   ![Add the software item](/images/device-protocols/protocol-gateway/software-repository-add.png)

4. Click **Devices** > **All devices**, open the thin-edge.io device, open its **Software** tab, click **Install software**, select “protocol-gateway” and the version “3.7.0”, and click **Install**.

   ![Install the software item](/images/device-protocols/protocol-gateway/software-install.png)

The installation is complete when the operation shows the status `successful`. If it fails, refer to [Troubleshooting](/device-integration/protocol-gateway/#troubleshooting).

{{< c8y-admon-info >}}
The [**Services**](/device-management-application/viewing-device-details/#services) tab of the device lists Protocol Gateway. Click the restart icon of the service to restart Protocol Gateway, or open its menu to start or stop it. These commands need thin-edge.io 2.1.0 or later.
{{< /c8y-admon-info >}}

### To update Protocol Gateway {#to-update-protocol-gateway}

To update, you back up the data, set the new version in the Compose file, and install the file as a new version of the software item. If the update fails, you return to the previous version.

1. Back up the data folder on the device:

   ```bash
   sudo cp -a /etc/takebishi /etc/takebishi.backup
   ```

2. In *docker-compose.yml*, change the image tag to the new version, for example `image: public.ecr.aws/takebishi/tkbs-dgwd20:<new version>`. The [Amazon ECR Public Gallery](https://gallery.ecr.aws/takebishi/tkbs-dgwd20) lists the available tags. The tag in the file defines the Protocol Gateway version that the device runs.
3. In the software repository, add a version with the same number to the software item, upload the changed file, and install this version on the device. The bind mounts keep the license and the configuration. Without the container plugin, run `sudo docker compose up -d` in the folder of the file instead.
4. If the new version fails, install the previous version again and restore the folder from the backup.
