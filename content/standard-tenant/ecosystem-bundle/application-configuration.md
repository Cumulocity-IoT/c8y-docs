---
title: Application configuration
layout: bundle
weight: 45
sector:
  - platform_administration
---

Applications, microservices, and plugins can offer settings that you change in the Administration application. If an application or microservice offers at least one configuration that you have access to, its details show a **Configuration** tab. For an application, the tab also lists the configurations of the plugins installed in it.

<img src="/images/users-guide/Administration/admin-application-configuration.png" alt="Configuration tab of an application" style="max-width: 100%">

### To change the configuration of an application or microservice {#to-change-the-configuration-of-an-application-or-microservice}

1. In the **Ecosystem** menu in the navigator, click **Applications** or **Microservices**.
2. Click the application or microservice to open its details.
3. Switch to the **Configuration** tab. The **Configuration list** shows the available configurations.
4. Select a configuration in the list.
5. Change the values in the form and click **Save configuration**.

The message "Configuration saved." appears.

Some configurations show a page of the application instead of a form. Such a page saves its changes itself.

If a configuration does not load, "Configuration not available" appears instead of the form. Check that the application or microservice that provides the configuration is running.

{{< c8y-admon-info >}}
The provider of an application, microservice, or plugin defines its configurations in the `configurationOptions` field of its manifest (*cumulocity.json*). The provider also defines where the values are stored and which permissions you need to see a configuration. A configuration can also be limited to the tenant that owns the application. For details, see [Options service properties](https://cumulocity.com/codex/advanced-development/services/options-service/api#OptionsService-properties) in the Web developer codex.
{{< /c8y-admon-info >}}
