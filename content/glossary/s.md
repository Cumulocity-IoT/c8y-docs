---
weight: 150
title: S
layout: bundle
sector:
  - getting_started
build:
  render: false

---

### Schema evolution {#schema-evolution}

Schema evolution is the automatic change of the table structure of the [lakehouse](#lakehouse) when the structure of incoming data changes. When [Streaming Lake Ingestion](#streaming-lake-ingestion) finds a new [fragment](#fragment), it creates a table. When it finds a new property, it adds a column. It never changes the type of an existing column, so that existing queries keep working.

See [Schema evolution](/streaming-lake-ingestion/understanding-the-lakehouse/#schema-evolution) in the documentation.

{{< c8y-details title="Developer details" >}}
The service reports each schema change as an [event](#event) of type `c8y_StreamingLakeIngestion_SchemaEvolved`.
{{< /c8y-details >}}


### Service user {#service-user}

A service user is a non-human user account that is created automatically when a [tenant](#tenant) subscribes to a [microservice](#microservice). It allows the microservice to interact with the tenant's data via the [REST API](#rest-api) for background tasks, independent of any end-user's session.  

{{< c8y-details title="Developer details" >}}
A microservice retrieves the credentials for its service user by making an authenticated GET request to `/application/currentApplication/subscriptions` using its bootstrap credentials. To obtain the service user, a service bootstrap user must be used. The service bootstrap user is provisioned to the microservice in its [microservice runtime](/microservice-sdk/general-aspects/#microservice-runtime) environment variables.
{{< /c8y-details >}}

### Smart function {#smart-function}

A smart function is user-supplied Javascript code embedded directly into a {{< product-c8y-iot >}} component to extend its behavior. Smart functions are more powerful and flexible than static configuration, but much simpler than building a [microservice](#microservice) --- there is no container to build, no infrastructure to manage, and no separate deployment pipeline. They run in a secure, isolated environment with platform-enforced resource limits, and are used across components such as [Data Preparation](#data-preparation) to process data, transform messages, build analytics, or customize behavior.

See also [Smart functions](/concepts/smart-function-concept/) in the documentation.

### Smart group {#smart-group}

Smart groups are [groups](#group) whose membership is dynamically determined based on [device](#device) properties matching defined criteria, rather than static assignment. This is a feature of the [Device Management application](#device-management-application).

See also [Using smart groups](/device-management-application/grouping-devices/#using-smart-groups) in the documentation.

{{< c8y-details title="Developer details" >}}
A smart group is a standard managed object of type `c8y_DeviceGroup` containing a `c8y_DynamicGroup` fragment that stores a filter query. To get the set of devices contained in this smart group at any given time, the filter query must be executed on the [Inventory API](https://cumulocity.com/api/core/#tag/Inventory-API).
{{< /c8y-details >}}  


### SmartREST {#smartrest}

SmartREST is a lightweight, CSV-based [device protocol](#device-protocol) to exchange data between [devices](#device) and the platform. SmartREST uses standard MQTT. The protocol enables devices to send and receive structured messages using templates that map message fields to object properties, reducing the message size and simplifying the integration for resource-constrained IoT devices.

{{< c8y-details title="Developer details" >}}
Devices communicate dedicated MQTT topics with {{< product-c8y-iot >}}. Each row of CSV data begins with a message ID that corresponds to either a specific, pre-registered request template or an extensive suite of built-in templates.
{{< /c8y-details >}}

### Smart rules (NEW) instance {#smart-rule-new-instance}

A smart rules (NEW) instance is a rule that you create with the smart rules (NEW) plugin from a [smart rules (NEW) template](#smart-rule-new-template) for a specific [device](#device), [group](#group), or [asset](#asset), with its own name and parameter values. An instance is either active or inactive.

See also [Smart rules (NEW) plugin](/streaming-analytics/smart-rules-plugin/#rule-templates-and-rule-instances) in the documentation.

{{< c8y-details title="Developer details" >}}
A smart rules (NEW) instance is an Analytics Builder model instance in **Production** mode. In the inventory, it is stored as a managed object of type `c8y_TemplateInstance`.
{{< /c8y-details >}}

### Smart rules (NEW) template {#smart-rule-new-template}

A smart rules (NEW) template is the basis from which you create a [smart rules (NEW) instance](#smart-rule-new-instance) in the **Add rule** dialog of the smart rules (NEW) plugin. The dialog labels each smart rules (NEW) template with its origin:

- **Official**: A built-in rule template that is based on an [Analytics Builder](#analytics-builder) sample and is managed by the system. Administrators can restrict these with the [smart rules (NEW) sample allowlist](#smart-rules-new-sample-allowlist).
- **Custom**: A template [model](#model) that is created in your tenant with Analytics Builder.

See also [Smart rules (NEW) plugin](/streaming-analytics/smart-rules-plugin/#rule-templates-and-rule-instances) in the documentation.

### Smart rules {#smart-rules}

With smart rules, you can analyze real-time data and perform actions based on predefined conditions without writing any code. For example, you can create a rule to send an email or generate an [alarm](#alarm) when a [measurement](#measurement) exceeds a specific threshold.

The platform provides two versions of this feature:
- Smart rules (NEW) plugin: Provides built-in [smart rules (NEW) templates](#smart-rule-new-template) that are based on [Analytics Builder](#analytics-builder) samples, and template models that you build with Analytics Builder. You create [instances](#smart-rule-new-instance) from them as simple forms in any application with the plugin (such as [Cockpit](#cockpit-application) and [Device Management](#device-management-application)).
- Legacy smart rules (Smart rules collection): Provides a fixed set of rule templates, configured using a simple wizard in the [Cockpit application](#cockpit-application). Legacy smart rules are deprecated, and their removal is planned for 2027.

See also [Smart rules (NEW) plugin](/cockpit/cockpit-smart-rules-plugin/), [Smart rules (NEW) and legacy smart rules](/streaming-analytics/smart-rules-plugin/#new-and-legacy-smart-rules), or [Smart rules collection](/cockpit/smart-rules-collection/) in the documentation.

{{< c8y-details title="Developer details" >}}
Rules are configured by applications that have the smart rules (NEW) plugin installed such as Cockpit or Device Management. Smart rules are powered by the Apama engine for Smart rules (NEW) and the “smartrule” microservice for the previous generation of smart rules.
{{< /c8y-details >}}

### Smart rules (NEW) sample allowlist {#smart-rules-new-sample-allowlist}

The smart rules (NEW) sample allowlist is a tenant option that restricts which [Analytics Builder](#analytics-builder) samples are available as built-in [smart rules (NEW) templates](#smart-rule-new-template) in the smart rules (NEW) plugin. It contains the English names of the samples. If the tenant option does not exist, all samples are available.

See also [Restricting the available official rule templates](/streaming-analytics/smart-rules-plugin/#restricting-the-available-official-rule-templates) in the documentation.

{{< c8y-details title="Developer details" >}}
The tenant option has the category `streaminganalytics` and the key `smartrules.samples.allowlist`. Its value is a JSON array of sample names, as a string.
{{< /c8y-details >}}


### {{< standard-tenant >}} {#standard-tenant}

A standard tenant is a [tenant](#tenant) that does not have tenant management capabilities. Unlike an [{{< enterprise-tenant >}}](#enterprise-tenant) or [{{< management-tenant >}}](#management-tenant), a {{< standard-tenant >}} lacks [multi-tenancy](#multi-tenancy) features and cannot create [subtenants](#subtenant).

See also [Standard tenant administration](/standard-tenant/standard-tenant-introduction/) in the documentation.

{{< c8y-details title="Developer details" >}}
The Standard tenant uses core REST APIs but lacks access to multi-tenant administrative APIs available to {{< enterprise-tenant >}}s and {{< management-tenant >}}s.
{{< /c8y-details >}}


### Streaming Lake Ingestion {#streaming-lake-ingestion}

Streaming Lake Ingestion is the feature of [{{< product-c8y-iot >}} DataHub](#datahub) 2.0 that streams the IoT data of a tenant continuously from the [Messaging Service](#messaging-service) into a [lakehouse](#lakehouse). The data is available for analysis within minutes. Streaming Lake Ingestion writes the data to [Apache Iceberg](#iceberg) tables, adapts the tables when the structure of the data changes ([schema evolution](#schema-evolution)), and requires no setup.

See [DataHub 2.0 overview](/streaming-lake-ingestion/datahub-2-overview/) in the documentation.


### Subscription

In {{< product-c8y-iot >}}, a subscription denotes the process by which a [tenant](#tenant) is granted access to an [web application](#web-application) from the [Administration application](#administration-application). A superior tenant (like an [{{< enterprise-tenant >}}](#enterprise-tenant) or the [{{< management-tenant >}}](#management-tenant))) subscribes [applications](#application) and [microservices](#microservice) to its subtenants.

- For microservices: Subscription is a mandatory step. A microservice must be subscribed to a tenant to become available.
- For web applications: Subscription makes a shared or marketplace application (like the [Cockpit application](#cockpit-application)) available to a specific tenant.

See also [Subscribing applications](/enterprise-tenant/managing-tenants/#subscribing-applications) in the documentation.

{{< c8y-details title="Developer details" >}}
Subscriptions are managed via the [Tenant API](https://cumulocity.com/api/core/#tag/Tenant-API) (`POST /tenant/tenants/{tenantId}/applications`) and the [Application API](https://cumulocity.com/api/core/#tag/Application-API) (`POST /application/applications/{applicationId}/subscription`). Microservices use `GET /application/currentApplication/subscriptions` to list subscribed tenants.
{{< /c8y-details >}}


### Subtenant {#subtenant}

A subtenant is a [tenant](#tenant) created and managed under a parent tenant (either an [{{< enterprise-tenant >}}](#enterprise-tenant) or the [{{< management-tenant >}}](#management-tenant)) within the {{< product-c8y-iot >}} [tenant hierarchy](#tenant-hierarchy).

{{< c8y-details title="Developer details" >}}
Subtenants are created and managed via the [Tenant API](https://cumulocity.com/api/core/#tag/Tenant-API) (`/tenant/tenants`) by an administrator of a parent {{< enterprise-tenant >}} or {{< management-tenant >}}.
{{< /c8y-details >}}
