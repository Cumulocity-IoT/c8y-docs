---
weight: 90
title: SmartREST 1.0 (legacy)
layout: bundle
sector:
  - device_management
---


{{< c8y-admon-important >}}
<b>SmartREST 1.0 has been superseded by SmartREST 2.0.</b>

{{< company-c8y >}} maintains SmartREST 1.0 but no longer actively develops it. Do not use SmartREST 1.0 for new device integrations. Use [static templates](/smartrest/mqtt-static-templates/) and [custom templates (SmartREST 2.0)](/smartrest/smartrest-two/) instead.
{{< /c8y-admon-important >}}

This page is the reference for existing device integrations that use SmartREST 1.0. It covers the following topics:

* [Migrating to SmartREST 2.0](#migrating-to-smartrest-two): the differences between the two versions.
* [SmartREST 1.0 over HTTP](#smartrest-over-http): the protocol, the templates, the registration process, the built-in messages, and real-time notifications on the HTTP endpoint <kbd>/s</kbd>.
* [SmartREST 1.0 over MQTT](#smartrest-over-mqtt): how to use existing SmartREST 1.0 templates with MQTT.
