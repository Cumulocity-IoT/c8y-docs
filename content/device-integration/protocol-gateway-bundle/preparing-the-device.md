---
weight: 20
title: Preparing the device
layout: redirect
---

Prepare the device once, after you install the components listed in the requirements. Run the commands on the device, in a local console or in a Secure Shell (SSH) session.

To open an SSH session from {{< product-c8y-iot >}} without direct network access to the device, use Cloud Remote Access. In the Device Management application, open the device, open the **Remote access** tab, and add an endpoint of type **Passthrough** with the host “127.0.0.1” and the port “22”. Connect with a local proxy, such as `c8y remoteaccess connect ssh` of the go-c8y-cli. For details, see [To add a remote access endpoint via Passthrough](/cloud-remote-access/setting-up-cloud-remote-access/#to-add-a-remote-access-endpoint-via-passthrough).

{{< c8y-admon-info >}}
The commands in this documentation use Debian-based distributions. On other Linux distributions, adapt the commands to your package manager and file locations.
{{< /c8y-admon-info >}}

### To set up the license management server {#to-set-up-the-license-management-server}

Protocol Gateway checks a production license through the license management server CodeMeter Runtime. Install it on the device or on another computer in your network.

1. Download the CodeMeter User Runtime package for your operating system and processor from the [Protocol Gateway download page](https://www.faweb.net/en/download/download/#devicegateway), section "License Management Server", and install it, for example:

   ```bash
   sudo apt install ./codemeter*_arm64.deb
   ```

2. Activate your license. On the same computer, open the [license registration page](http://license.faweb.net/), enter the ticket ID of your license, and click **Next**. Then click **Activate License** and **Activate Selected Licenses Now**, and wait until the transfer is complete.
3. Open CodeMeter WebAdmin at `http://localhost:22352/dashboard.html` and check that the license is listed.
4. In WebAdmin, go to **Configuration > Server > Server Access**, set **Network Server** to **Enable** (port 22350), and click **Apply**. Then go to **Configuration > Basic > Server Search List**, delete **Automatic server search**, and click **Apply**, so that Protocol Gateway does not use licenses from other servers in your network.

{{< c8y-admon-info >}}
For an evaluation, you can get a temporary license file from your {{< company-c8y >}} sales representative. It is valid for one month and needs no license management server. Copy it as *DeviceGateway.lic* to */etc/takebishi/sd_card* and restart Protocol Gateway. Without a license, Protocol Gateway runs in demo mode with 1 data source and 32 tags for one hour.
{{< /c8y-admon-info >}}

### Set up the configuration file {#set-up-the-configuration-file}

1. Create the folders for the Protocol Gateway data:

   ```bash
   sudo mkdir -p /etc/takebishi/sd_card /etc/takebishi/data
   ```

2. Register the Protocol Gateway configuration file as a configuration type. Open */etc/tedge/plugins/tedge-configuration-plugin.toml* and add the entry to the existing `files` list, before the closing bracket:

   ```toml
   files = [
       # ... existing entries ...
       { path = '/etc/takebishi/data/config/setting.dxg', type = 'protocol-gateway.dxg', user = 'root', group = 'root', mode = 0o644 },
   ]
   ```

   Do not add a second `files =` line, because TOML does not allow duplicate keys. Restart the agent:

   ```bash
   sudo systemctl restart tedge-agent
   ```

   Check that the type is registered:

   ```bash
   tedge mqtt sub 'te/device/main///cmd/config_snapshot'
   ```

   The list of types contains `protocol-gateway.dxg`.

### Container definition {#container-definition}

The container plugin deploys a Docker Compose file as a software item of the type `container-group`. Save the following file as *docker-compose.yml*:

```yaml
x-tedge:
  remove_volumes: false      # keep the license and configuration when you remove the software item
  remove_timeout: 30s

services:
  takebishi-device-gateway:
    container_name: takebishi-device-gateway
    image: public.ecr.aws/takebishi/tkbs-dgwd20:3.7.0
    restart: unless-stopped  # start again after a reboot
    network_mode: "host"     # reach the thin-edge.io broker on 127.0.0.1:1883
    extra_hosts:
      - cm_server:host-gateway  # license management server; use its IP address if it runs on another computer
    environment:
      - webport=80           # HTTP port of the web interface
      - websport=443         # HTTPS port of the web interface
    volumes:
      - type: bind
        source: /etc/takebishi/sd_card
        target: /mnt/sdcard
      - type: bind
        source: /etc/takebishi/data
        target: /etc/dxpgateway
```

{{< c8y-admon-important >}}
Do not set a top-level `name:` in the file. The container plugin uses the name of the software item as the Compose project name.
{{< /c8y-admon-important >}}

To run Protocol Gateway on a device without the container plugin, remove the `x-tedge` block, save the file on the device, and run `sudo docker compose up -d` in its folder. Restart Protocol Gateway with `sudo docker compose restart`.

### Additional customizations {#additional-customizations}

- **Serial devices.** For a serial device, such as a USB-to-RS-232 adapter, add its device path under `devices` in the service, such as `devices: ["/dev/ttyUSB0"]`. Do not use `privileged: true`.
- **Image version.** The [Amazon ECR Public Gallery](https://gallery.ecr.aws/takebishi/tkbs-dgwd20) and the [Protocol Gateway download page](https://www.faweb.net/en/download/download/#devicegateway) list the image `public.ecr.aws/takebishi/tkbs-dgwd20`. The image tag controls which version the device runs: `latest` runs the newest version, and a version tag, such as `3.7.0`, keeps a specific version. Both are multi-architecture tags. Docker pulls the image that matches the processor of the device (arm64, x86_64, or 32-bit ARM), so you do not need to specify the architecture, and one software item serves all your devices. To force one architecture, add it to the version tag, such as `3.7.0-arm64`, `3.7.0-amd64`, or `3.7.0-arm`.
