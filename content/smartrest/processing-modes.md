---
weight: 52
title: Processing modes
layout: bundle
sector:
  - device_management
---

Every SmartREST message that creates or updates data supports four processing modes. The processing mode defines whether {{< product-c8y-iot >}} stores the data in the operational store and whether it sends real-time notifications. The processing modes work like the processing modes of the [{{< product-c8y-iot >}} REST implementation](https://{{< domain-c8y >}}/api/core/#section/REST-implementation). See also [Processing mode](/glossary/#processing-mode) in the glossary.

Over MQTT, the first part of the topic selects the processing mode:

|Topic prefix|Processing mode|Description|
|:---|:---|:---|
|<kbd>s/</kbd>|PERSISTENT|The default. {{< product-c8y-iot >}} stores the data in the operational store and passes it to real-time processing.|
|<kbd>t/</kbd>|TRANSIENT|{{< product-c8y-iot >}} passes the data to real-time processing only. It does not store the data in the operational store.|
|<kbd>q/</kbd>|QUIESCENT|{{< product-c8y-iot >}} stores the data in the operational store and passes it to real-time processing, but does not send real-time notifications. Applies to measurements and events only.|
|<kbd>c/</kbd>|CEP|{{< product-c8y-iot >}} sends the data to the real-time event processing engine only, with real-time notifications disabled. Applies to measurements and events only.|

For example, to publish a static template in TRANSIENT mode, publish on <kbd>t/us</kbd> instead of <kbd>s/us</kbd>. To publish with a custom template collection in QUIESCENT mode, publish on <kbd>q/uc/&lt;X-ID></kbd> instead of <kbd>s/uc/&lt;X-ID></kbd>.

During real-time processing, CEP scripts can define whether updates are stored in the operational store.

{{< c8y-admon-info >}}
Events are always delivered to CEP/Apama for all processing modes. This is independent of real-time notifications.

If your tenant subscribes to [DataHub 2.0](/streaming-lake-ingestion/datahub-2-overview/), Streaming Lake Ingestion receives the same data as Streaming Analytics. It stores the data in the lakehouse in all processing modes, including TRANSIENT and CEP.
{{< /c8y-admon-info >}}

For SmartREST 1.0 over HTTP, set the processing mode in the `X-Cumulocity-Processing-Mode` header. For details, see [Processing mode](/smartrest/smartrest-one/#processing-mode).
