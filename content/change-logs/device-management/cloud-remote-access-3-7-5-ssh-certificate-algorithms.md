---
date: ''
title: Cloud Remote Access supports ED25519, ECDSA, and SHA-2 RSA certificates for SSH
product_area: Device management & connectivity
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-KHZSGmQm0
    label: Cloud Remote Access
build_artifact:
  - value: tc-aHRoC2cxY
    label: cloud-remote-access
ticket: DM-8212
version: 3.7.5
---
Previously, you could not save an SSH endpoint with an ED25519 or ECDSA certificate. Sign-in with an RSA certificate failed on devices with OpenSSH 8.8 or later, because Cloud Remote Access signed only with SHA-1.

Now, you can save SSH endpoints with ED25519 and ECDSA certificates. For RSA certificates, Cloud Remote Access signs with SHA-2 and uses SHA-1 only if the SSH server does not accept SHA-2. Existing endpoints with RSA certificates work without changes. If the SSH server on the device uses an OpenSSH version older than 7.8, set `MaxAuthTries` to 3 or higher. The OpenSSH default is 6.

If the SSH server rejects a key or a certificate, the error message now lists the possible causes.

For details, see [Client implementation](/cloud-remote-access/cra-api/#client-implementation).
