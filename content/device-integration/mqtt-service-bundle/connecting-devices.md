---
weight: 20
layout: redirect
title: Connecting MQTT devices
---

This section covers the details of connecting and authenticating an MQTT device to the MQTT Service.
It will be of interest to anyone integrating MQTT devices with {{< product-c8y-iot >}}.
In general, the MQTT Service behaves the same way for all devices, whether they use the {{< product-c8y-iot >}} [Core MQTT](/device-integration/mqtt) protocols or a non-{{< product-c8y-iot >}} protocol.
If there are differences related to the application protocol used by the device, these will be documented where relevant.

### Ports {#ports}

MQTT connections to the MQTT Service must use TCP.
WebSocket connections are not supported.
Use your tenant domain as the target host for the connection, for example `<MY-TENANT>.cumulocity.com`.

Because the MQTT Service operates alongside the pre-existing Core MQTT, devices using the MQTT Service must connect to different ports:

* Port 9883 (TLS) is the default port for secure, encrypted communication with the MQTT Service.
  Both one-way (server certificate only) and two-way (both client and server certificates) TLS are supported.
  When client certificates are not used, the server authenticates the client using basic authentication.

* Port 2883 (non-TLS) is **not enabled in {{< product-c8y-iot >}} shared public environments** due to the security risks of allowing unencrypted traffic.
  To enable port 2883 in a dedicated environment, please contact [Product support](/additional-resources/contacting-support/).

### Client Identifiers {#client-id}

Every device connecting to the MQTT Service within a given tenant must use a unique _Client Identifier_ (client ID).
If a device connects using a client ID that is already connected, the _existing_ connection will be terminated, in accordance with the MQTT specification.
Devices in different tenants can be connected at the same time using the same client ID.
Empty client IDs are not permitted.

Note that in general, the client ID will be treated as an unstructured identifier that is not interpreted by the MQTT Service in any way.
Devices previously registered through Core MQTT are the exception.
See [Client identifiers](#core-mqtt-client-ids) for details.

See the table of [limits and quotas](/service-terms/quotas/#mqtt-service) for details of the maximum allowed client ID length.

### Authentication {#authentication}

The MQTT Service supports the following authentication methods.
In all cases it is important to ensure that the MQTT username is set correctly so that the MQTT Service can identify the {{< product-c8y-iot >}} tenant associated with the device:

*   **Username and password (basic authentication)**<br>
    The credentials of any user on the tenant can be used to authenticate a device to the MQTT Service.
    The username in the MQTT `CONNECT` packet **must** include the tenant ID and username in the format `<tenantID>/<username>`.
    The password in the `CONNECT` packet **must** be the unencrypted password of the user.
    The user associated with this authentication method must have at least one of the permissions described in [Topic permissions](#topic-permissions). Otherwise, the MQTT Service rejects the connection.
    <br><br>

*   **X.509 device certificates (certificate authentication)**<br>
    To authenticate using a certificate, a device must provide a _certificate chain_ that is trusted by a _trust anchor_ configured for the {{< product-c8y-iot >}} tenant.
    The Common Name (CN) field of the certificate **must** match the client ID field in the MQTT `CONNECT` packet.
    The device **should** specify the tenant ID in the username field of the MQTT `CONNECT` packet.
    See the [Using TLS certificates](#using-tls-certificates) section below for more details on creating and managing trust anchors and device certificates.
    The topics that the device can use depend on its registration, see [Topic permissions](#topic-permissions).

### Topic permissions {#topic-permissions}

The MQTT Service distinguishes two kinds of topic:

* **Core MQTT topics**: the SmartREST and JSON via MQTT topics listed in [Core MQTT topics](/device-integration/mqtt-service/#core-mqtt-topics).
* **Generic topics**: all other topics.

When a client connects, the MQTT Service determines which kinds of topic the client can use.
Any change to the permissions of a client takes effect only after the client reconnects.

#### Basic authentication {#topic-permissions-basic-authentication}

A client that uses basic authentication can use the kinds of topic granted by the permissions of its user:

| Permission type | Permission level | Topics |
|-----------------|------------------|--------|
| **Mqtt service** | **Admin** | Generic topics |
| **Mqtt service smartrest** | **Admin** | Core MQTT topics |

To grant a permission, open a [global role](/standard-tenant/managing-permissions/#global-roles) of the user in the Administration application and select the **Admin** checkbox next to the permission type.

A client that uses both kinds of topic needs both permissions.
If the user has neither permission, the MQTT Service rejects the connection.

The **Mqtt service smartrest** permission is part of the "devices" [global role](/standard-tenant/managing-permissions/#global-roles), in new and in existing tenants.
Devices that already use Core MQTT can therefore connect to the MQTT Service without any change to their permissions.
To prevent devices from using Core MQTT topics through the MQTT Service, remove the permission from the "devices" role.

The **Mqtt service** permission is not part of any global role by default.
Assign it only to users that need generic topics.

#### Certificate authentication {#topic-permissions-certificate-authentication}

A client that uses certificate authentication can use all topics if one of the following applies:

* The device user already exists.
* Auto-registration is enabled for the trust anchor of the device certificate.

Otherwise, the client can use generic topics only.

#### Wildcard subscriptions {#topic-permissions-wildcards}

The MQTT Service classifies the topic filter of a [wildcard subscription](/device-integration/mqtt-service/#wildcard-subscriptions) in the same way as a topic name, using the rules in [Core MQTT topics](/device-integration/mqtt-service/#core-mqtt-topics).
For example, `s/ds/+` is a Core MQTT topic, while `#`, `s/#`, `+/ds`, and `error/+` are generic topics.
A client that can only use Core MQTT topics therefore cannot subscribe to `#`.

#### Requests outside the permission {#topic-permissions-enforcement}

The MQTT Service cannot determine at connect time which topics a client will use, so it accepts the connection and checks each request.
If a client does not have the permission for a topic, the MQTT Service handles it as follows:

* **Publish and subscribe**: the MQTT Service rejects the request as not authorized (reason code `0x87`).
  How the client is notified depends on the MQTT version and QoS level, see [Error reporting](/device-integration/mqtt-service/#mqtt-error-reporting).
  For certificate authentication, the MQTT Service also raises an alarm, see [Alarms](/device-integration/mqtt-service/#mqtt-alarms).
* **Will Message**: unlike other requests, the Will Message is checked at connect time.
  If its topic is outside the permission, the MQTT Service rejects the connection as not authorized.
* **Messages to the device**: a message on a topic outside the permission, for example one matched by a wildcard subscription, is dropped without notice to the client.

### Using TLS certificates {#using-tls-certificates}

This section contains a simplified overview of the TLS certificate support in the MQTT Service.
For more details, see the general [device certificates](/device-certificate-authentication/device-certificates/) documentation for {{< product-c8y-iot >}}.

#### Server certificates {#server-certificates}

The MQTT Service uses the same server certificates that are assigned to the main {{< product-c8y-iot >}} environment domain.
{{< enterprise-tenant >}}s are not able to customize these certificates via the SSL Management feature.

#### Device (client) certificates {#device-certificates}

Device certificates used with the MQTT Service share the same [prerequisites](/device-certificate-authentication/device-certificates/#prerequisites) outlined in the general documentation.
In addition, for devices connecting to the MQTT Service:

1. The _Common Name_ (CN) field of the certificate **must** match the client ID field in the MQTT `CONNECT` packet.
   If the client ID and the certificate CN do not match, the connection will be rejected.
   For backward compatibility with devices previously registered through Core MQTT, a client ID with the `d:` prefix also matches a CN without it.
   For example, a device connecting with the client ID `d:myDevice` can use a certificate with the CN `d:myDevice` or `myDevice`.
2. The device **should** specify the tenant ID in the username field of the MQTT `CONNECT` packet.
   If the tenant ID is provided, it must correspond to a tenant that trusts the given certificate; otherwise, the connection will be rejected.
   Similarly, if a trust anchor is trusted by multiple tenants and the tenant ID is _not_ provided, the connection will be rejected.
   Multi-tenant trust anchors are not currently supported in {{< product-c8y-iot >}}, but this feature may be introduced in the future. 
   We recommend always specifying the tenant ID in the username field so that your devices will continue to connect if the trust anchor configuration changes.

#### Configuring certificate trust anchors {#configuring-trust-anchors}

TLS trust anchors in the {{< product-c8y-iot >}} platform are defined per tenant.
To use device certificates for authentication, the root or intermediate certificate that signs the device certificates must be uploaded to the platform and added to the tenant’s list of trusted certificates.
For example, if only a root certificate has been configured as a trust anchor, the device should send a certificate chain containing (at least) the unique certificate for the the device, and an intermediate certificate trusted by the root.
Conversely, if the intermediate certificate has been configured as a trust anchor, the device can send only the unique per-device certificate that is trusted by the intermediate certificate.

Trust anchors can be configured through the [**Trusted certificates**](/device-certificate-authentication/managing-trusted-certificates/) page in the UI, or through the [REST](https://{{< domain-c8y >}}/api/core/#tag/Trusted-certificates) API.

Additionally, ensure that the _Auto registration_ option is enabled when adding certificates. This allows any device presenting a valid certificate to be automatically registered on the platform when it first connects.
If auto-registration is disabled, a device can only use Core MQTT topics after its device user has been created, see [Certificate authentication](#topic-permissions-certificate-authentication).

#### Creating self-signed certificates {#creating-self-signed-certificates}

In order to self-sign the device certificates, the root Certificate Authority (CA) certificate must be created.
Using the OpenSSL CLI tool, create a private key and then generate a self-signed root certificate from it.
```console
openssl genpkey -algorithm RSA -out ca.key
openssl req -x509 -new -nodes -key ca.key -sha256 -days 3650 -out ca.crt -subj "/C=UK/O=YourCompany/OU=YourOrg/CN=MQTTServiceCA"
```
Then create a private key for the device, generate the Certificate Signing Request (CSR) from this private key, and then sign the CSR.
```console
openssl genpkey -algorithm RSA -out client.key
openssl rsa -in client.key -out client-key.pem -outform PEM
openssl req -new -key client.key -out client.csr -subj "/C=UK/O=YourCompany/OU=YourOrg/CN=mqtt-client"
openssl x509 -req -in client.csr -CA ca.crt -CAkey ca.key -CAcreateserial -out client.crt -days 3650 -sha256
cat client.crt ca.crt > client-chain.pem
```

If you have more advanced requirements regarding certificate creation, see [Generating and signing certificates](/device-certificate-authentication/device-certificates#generating-and-signing-certificates).

You may also be able to use {{< product-c8y-iot >}}'s built-in [Certificate Authority](/device-certificate-authentication/certificate-authority/), if your devices can support the <a href="https://en.wikipedia.org/wiki/Enrollment_over_Secure_Transport" target="_blank">Enrollment over Secure Transport</a> (EST) protocol.

#### Using certificates {#using-certificates}

Once the CA certificate has been uploaded and trusted in {{< product-c8y-iot >}}, devices can authenticate using client certificates signed by your trusted CA.
To connect using any MQTT client, use the previously generated client certificate and key.
This example uses the Mosquitto MQTT client:

```console
mosquitto_pub --cafile cumulocity.com.pem -d -q 1 \
  -h "cumulocity.com" -p "9883" -i myclient \
  -u t11101 \
  -t "v1/devices/me/telemetry" \
  --key client-key.pem \
  --cert client-chain.pem \
  -m '{"temperature":25}'
```

Explanation:
- `--cafile cumulocity.com.pem`: This file contains the CA certificate of {{< product-c8y-iot >}}’s MQTT Service broker, used to validate the server's identity.
- `--key client-key.pem` and `--cert client-chain.pem`: These are your client certificate and private key, signed by your trusted CA.
- `-u t11101`: (Optional) Specifies the MQTT username, which must be your tenant ID.

##### Downloading the CA certificate {#downloading-ca-certificate}

{{< product-c8y-iot >}} uses certificates signed by well-known public CAs.
Some clients (like Mosquitto) require explicitly providing the CA file, while others (like MQTTX) trust these certificates automatically.
To download the {{< product-c8y-iot >}} MQTT Service broker's CA certificate:
1. Open *cumulocity.com* in a browser.
2. Click the padlock icon in the address bar and view the certificate details.
3. Download or export the root certificate, and save it as *cumulocity.com.pem*.

Alternatively, you can use `openssl` to retrieve and extract the certificate:

```console
echo | openssl s_client -connect cumulocity.com:9883 -showcerts 2>/dev/null | \
    sed -ne '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' > cumulocity.com.pem
```
