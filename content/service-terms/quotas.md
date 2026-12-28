---
title: Service quotas
layout: bundle
sector:
  - terms_conditions
weight: 60
aliases:
  - /concepts/limits/
---

Your {{< product-c8y-iot >}} service includes so-called **quotas**. These quotas ensure that the service operates within the guarantees of the {{< product-c8y-iot >}} service-level agreements.

The following types of quotas are used:

* **Hard**: Services enforce this quota so that it cannot be exceeded.
* **Soft**: Services are guaranteed to operate within the specified service-level agreements as long as the quotas are not exceeded; however, exceeding the quotas may result in a degraded user experience and no assurance of meeting the service-level agreements.
<!-- * **Configurable**: Services enforce this quota, but a change of the quota may be requested through technical support. A change in the quota may impact the service price.-->

The quotas listed here reflect the maximum values for the cloud subscriptions unless indicated otherwise. If you're unsure whether a specific cloud service quota is sufficient for your use case, we recommend reaching out to your sales contact to discuss your needs and explore potential options. Some quotas may be adjustable through professional services, depending on the system dimensioning and your specific requirements. For Edge deployments, consult the [{{< product-c8y-iot >}} Edge documentation](/{{< c8y-edge-current-version >}}/edge).

### Platform

The quotas below are listed separately for the Standard Dedicated Environment (SDE) and the Advanced Dedicated Environment (ADE).

#### General

| Quota             | Type | SDE value | ADE value |
| ----------------- | ---- | --------: | --------: |
| Number of tenants | Soft |       500 |      2000 |

#### Microservices

| Quota                                                                                              | Type | SDE value | ADE value |
| -------------------------------------------------------------------------------------------------- | ---- | --------: | --------: |
| [Microservice name length](/microservice-sdk/general-aspects/#packing)                             | Hard |        23 |        23 |
| [Microservice image size](/standard-tenant/ecosystem/#to-add-a-microservice-as-custom-application) | Hard |    500 MB |    500 MB |
| [Threads in a microservice](/microservice-sdk/general-aspects/#images-and-containers)              | Hard |     10240 |     10240 |
| [Retained log size](/standard-tenant/ecosystem/#log-files)                                         | Hard |     35 MB |     35 MB |


### Domain model

| Quota                                                                | Type | SDE value | ADE value |
| -------------------------------------------------------------------- | ---- | --------: | --------: |
| [Document size](/concepts/domain-model/#fragments)                   | Hard |     16 MB |     16 MB |
| [Document size](/concepts/domain-model/#fragments)                   | Soft |      1 MB |      1 MB |
| [Array size within document](/concepts/domain-model/#fragments)      | Soft |      1000 |      1000 |
| [Children of an inventory object](/concepts/domain-model/#fragments) | Soft |      1000 |      1000 |
| Property size                                                        | Soft |     32 KB |     32 KB |
| Integer value                                                        | Hard |    64-bit |    64-bit |

Integer values are stored as signed 64-bit integers, from -9223372036854775808 to 9223372036854775807. Requests that store an integer outside this range in a measurement, event, alarm, or managed object are rejected with the HTTP status code 422. If you need larger integers, for example unsigned 64-bit counters, store them as strings in an event, alarm, or managed object. Measurement series only accept numeric values.


### REST API

| Quota                    | Type | SDE value | ADE value |
| ------------------------ | ---- | --------: | --------: |
| API request duration     | Hard | 5 minutes | 5 minutes |
| Database query execution | Hard | 2 minutes | 2 minutes |
| Page size                | Hard |      2000 |      2000 |

The database query execution timeout applies to every individual database query triggered by an API request. This limit is independent of the API request duration timeout.

If a request specifies a larger `pageSize`, no error is returned. The page size is reduced to 2000 instead. For details, see [REST implementation > REST usage > Query result paging](https://{{< domain-c8y >}}/api/core/#section/REST-implementation/REST-usage) in the {{< openapi >}}.

### Realtime APIs

| Quota                                                                                                                        | Type | SDE value | ADE value |
| ---------------------------------------------------------------------------------------------------------------------------- | ---- | --------: | --------: |
| [MQTT message size](/device-integration/mqtt/) (Core MQTT)                                                                   | Hard |     16 KB |     16 KB |
| [Notifications 2.0 message backlog](https://{{< domain-c8y >}}/api/core/#tag/About-notifications-2.0)                        | Hard |    25 MiB |    25 MiB |
| [Notifications 2.0 time-to-live](https://{{< domain-c8y >}}/api/core/#tag/About-notifications-2.0)                           | Hard |  36 hours |  36 hours |
| [Microservice-based data broker message backlog](/data-broker/ms-data-broker/#microservice-based-data-broker-service-quotas) | Hard |    50 MiB |    50 MiB |
| [Microservice-based data broker time-to-live](/data-broker/ms-data-broker/#microservice-based-data-broker-service-quotas)    | Hard |  36 hours |  36 hours |
| Streaming Analytics and Streaming Lake offloading message backlog                                                            | Hard |     1 GiB |     1 GiB |

### MQTT Service {#mqtt-service}

| Quota                                                                                                                  | Type |          SDE value |        ADE value |
| ---------------------------------------------------------------------------------------------------------------------- | ---- | -----------------: | ---------------: |
| [Client identifier length](/device-integration/mqtt-service/#client-id)                                                | Hard |          128 bytes |        128 bytes |
| [Topic name length](/device-integration/mqtt-service/#mqtt-topics)                                                     | Hard |          256 bytes |        256 bytes |
| [Topics](/device-integration/mqtt-service/#mqtt-topics)                                                                |      |          Unlimited |        Unlimited |
| [Concurrent client connections](/device-integration/mqtt-service/#mqtt-device-quotas-limits) (per tenant)[^1]          | Hard |   500 connections | 1000 connections |
| [Client connection rate](/device-integration/mqtt-service/#mqtt-device-quotas-limits) (per tenant)[^2]                 | Hard |     100 per second |   100 per second |
| [Inbound message publishing rate](/device-integration/mqtt-service/#mqtt-device-quotas-limits) (per tenant)[^2]        | Hard |     100 per second |  1000 per second |
| [Inbound message publishing rate](/device-integration/mqtt-service/#mqtt-device-quotas-limits) (per client)            | Soft |      50 per second |   100 per second |
| [Outbound message publishing rate](/device-integration/mqtt-service/#mqtt-device-quotas-limits) (per tenant)[^2]       | Hard |      50 per second |   100 per second |
| [Maximum message size](/device-integration/mqtt-service/#mqtt-payloads) (per tenant)                                   | Hard |            128 KiB |          128 KiB |
| Maximum aggregate throughput (per tenant, connected clients x message size x publishing rate)                          | Soft | 512 KiB per second | 1 MiB per second |
| [Message backlog](/device-integration/mqtt-service/#message-backlog-quota) (per tenant, total for **all** MQTT topics) | Hard |              1 GiB |            1 GiB |
| [Message time-to-live](/device-integration/mqtt-service/#message-time-to-live) (per tenant)                            | Hard |           36 hours |         36 hours |

### Applications and services

| Quota                                                                                         | Type |                                                      SDE value |                                                      ADE value |
| --------------------------------------------------------------------------------------------- | ---- | -------------------------------------------------------------: | -------------------------------------------------------------: |
| [Map tiles](/cockpit/widgets-collection/#map)                                                 | Soft | [Policy](https://operations.osmfoundation.org/policies/tiles/) | [Policy](https://operations.osmfoundation.org/policies/tiles/) |
| [Data points in a graph](/device-management-application/viewing-device-details/#measurements) | Hard |                                                           5000 |                                                           5000 |

### Protocols

| Quota                                                                                                   | Type | SDE value | ADE value |
| ------------------------------------------------------------------------------------------------------- | ---- | --------: | --------: |
| [File size for LWM2M bulk registration](/device-integration/lwm2m/#bulk-device-registration)            | Hard |         - |     10 MB |
| [Concurrent pending LWM2M operations per device](/device-integration/lwm2m/#device-operations-handling) | Hard |         - |        10 |
| Maximum number of Loriot devices that can be registered per deployment                                  | Soft |         - |     40000 |
| Maximum number of Loriot devices that can be registered per tenant                                      | Soft |         - |     20000 |

See also the [LWM2M service-level agreement](/service-terms/service-level/#lwm2m-sla).

### Cloud Remote Access {#cloud-remote-access}

| Quota                                                                                                   | Type | Value     |
| ------------------------------------------------------------------------------------------------------- | ---- | --------: |
| Concurrent remote access sessions per tenant                                                            | Soft |        50 |
| Concurrent remote access sessions per device                                                            | Soft |         3 |
| New remote access connection attempts per tenant                                                        | Soft | 30/minute |
| Remote access session lifetime                                                                          | Soft |   4 hours |

See also the [Cloud Remote Access service-level agreement](/service-terms/service-level/#cloud-remote-access-sla).

### AI Agent Manager and AI Workbench {#ai-agents}

#### AI Agent Manager

| Quota                                                                              | Type |             Value |
| ---------------------------------------------------------------------------------- | ---- | ----------------: |
| Concurrent agent runs per instance                                                 | Hard |               100 |
| Request body size of the [REST API](/ai/rest-api/)                                 | Hard |             1 MiB |
| Result size of a successful built-in tool call                                     | Hard | 200000 characters |
| Wait time of a built-in tool for a device restart, a shell command, or a log file  | Hard |        60 seconds |
| Conversation retention                                                             | Hard |      max 365 days (default: 30 days) |
| Agents per tenant                                                                  | Soft |              1000 |
| MCP servers per tenant                                                             | Soft |                20 |
| Tools per MCP server                                                               | Soft |               100 |

#### AI Workbench

| Quota                                                                              | Type |           Value |
| ---------------------------------------------------------------------------------- | ---- | --------------: |
| [Runtime of a code mode run](/ai/ai-workbench/#security-and-limits)                | Hard |     120 seconds |
| [CPU time of a code mode run](/ai/ai-workbench/#security-and-limits)               | Hard | 50 milliseconds |
| [Memory of a code mode run](/ai/ai-workbench/#security-and-limits)                 | Hard |           24 MB |
| [API and discovery calls per code mode run](/ai/ai-workbench/#security-and-limits) | Hard |             200 |
| Duration of a single REST API call from code mode                                  | Hard |      30 seconds |
| Duration of a single MCP request from code mode                                    | Hard |      30 seconds |

See also the [AI Agent Manager and AI Workbench service-level agreement](/service-terms/service-level/#ai-agents-sla).

### DataHub 2.0 {#datahub-2}

| Quota                                                                                            | Type |   Value |
| ------------------------------------------------------------------------------------------------ | ---- | ------: |
| Catalog principals per tenant | Hard | 100 |
| Numeric precision | Hard | (38,9) |
| Fragments per data type (inventory, alarms, …) | Hard | 1000 |
| Leaf properties per fragment | Hard | 1000 |
| Fragment or property name length | Hard | 255 |
| String length | Hard | 32768 |
| Array length | Hard | 128 |
| Fragment nesting depth | Hard | 16 |

The service rejects any part of the processed data that exceeds a limit and moves it to the `cdc_rejected.trash` table in the lakehouse. For details, see [Rejected data](/streaming-lake-ingestion/understanding-the-lakehouse/#rejected-data). The following constraints also apply:

* Leaf properties include base properties of the data type such as type, source, and time, as well as any properties additionally generated during schema conflict resolution.
* Members of an array must have a single consistent type.
* Arrays cannot be directly nested into other arrays.
* Limits apply at schema level of the lakehouse, not at individual message level. For example, if you send 1001 messages each containing a single measurement fragment different from the previous ones, the service rejects the last message.

### DataHub 1.0 {#datahub}

| Quota                                                                                            | Type | SDE value | ADE value |
| ------------------------------------------------------------------------------------------------ | ---- | --------: | --------: |
| Number of tenants                                                                                | Soft |         - |       250 |
| Number of Dremio users per tenant                                                                | Soft |         - |        40 |
| Number of active offloaders per tenant                                                           | Soft |         - |       100 |
| Number of offloadings per tenant per hour                                                        | Soft |         - |        20 |
| [Offloading frequency](/datahub/working-with-datahub/#configure-additional-settings)             | Hard |         - |    hourly |
| Offloaded leaf properties[^3]                                                                    | Soft |         - |      6400 |
| Query time out                                                                                   | Soft |         - | 4 minutes |
| Query job retention                                                                              | Hard |         - |     1 day |
| [Rows in a query job](https://cumulocity.com/api/datahub/#operation/getJobResultsApiResource)    | Hard |         - |   1000000 |
| [Rows in a high performance query](https://cumulocity.com/api/datahub/#tag/High-performance-API) | Soft |         - |   1000000 |
| Parallel high performance queries per tenant                                                     | Hard |         - |        18 |

Additional [quotas from the Dremio engine](https://docs.dremio.com/current/help-support/limits/) may apply for DataHub customers.

[^1]: These default quotas are set to support reliable operation on {{< product-c8y-iot >}}'s shared cloud environments. Significantly higher quotas can be configured for dedicated environments.
[^2]: MQTT Service hard quotas documented as *per tenant* can be increased if necessary to support your use case, with any additional usage charged for.
[^3]: *Leaf properties* are properties with elementary types (text, number, boolean). The total count of leaf properties offloaded into the same table should not exceed the limit.
