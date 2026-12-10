---
weight: 53
title: Monitoring for platform operators
layout: bundle
sector:
  - device_management
---

This section is for operators of the {{< product-c8y-iot >}} platform, including operators of self-hosted installations. It describes how to find a tenant that delays the acknowledgment of device messages for the other tenants of a multi-tenant microservice, and what to do about that tenant. In this section, "the microservice" means a multi-tenant microservice that runs Data Preparation rules.

For each tenant, the microservice uses two Apama connectivity chains:

- The **input chain** receives the device messages of the tenant and passes them to the rules of the tenant.
- The **output chain** sends the output of the rules of the tenant to {{< product-c8y-iot >}}.

### Why one tenant can delay the others {#why-one-tenant-can-delay-the-others}

Data Preparation delivers device messages at least once. See [Message delivery](/data-preparation/smart-functions/#message-delivery). The **acknowledgment interval** is the time between two acknowledgments. It is 5 seconds by default.

Before Data Preparation acknowledges a message, it waits for all earlier work in the microservice to finish. This work includes the rules and the output chains of all tenants of the microservice. One tenant with slow rules or a slow output chain therefore delays the acknowledgments of every tenant of the microservice. This tenant is the **blocking tenant**.

The rules of the other tenants still process their messages without delay. However, more of their messages wait for an acknowledgment. This has the following effects:

- If the microservice restarts, the source sends more messages again. More of these are messages that the rules had already processed, so a restart creates more duplicate output. See [Duplicate output after a restart](/data-preparation/smart-functions/#duplicate-output).
- If the number of messages that wait for an acknowledgment reaches its limit, the input chain of that tenant stops receiving new messages. It starts again when the acknowledgments catch up.

A dedicated (per-tenant) microservice runs the rules of one tenant only. That tenant can only delay its own acknowledgments.

### How Data Preparation detects a blocking tenant {#how-a-blocking-tenant-is-detected}

Once a second, Data Preparation checks how long the oldest acknowledgment has waited. The **held-up threshold** is 5 times the acknowledgment interval, that is, 25 seconds by default. When the oldest acknowledgment has waited for longer than the held-up threshold, Data Preparation looks for the tenants that delay it.

For each tenant, the microservice measures how long the rules and the output chain of the tenant have been behind the acknowledgment. For the output chain, this measurement lasts until {{< product-c8y-iot >}} has received the output. Data Preparation identifies a tenant as blocking when the tenant has been behind for at least the held-up threshold.

Data Preparation measures this time. It does not estimate it. The measurement also finds a tenant that sends many moderately slow messages. In that case, no single message is slow, but together the messages delay the acknowledgment.

A **blocking episode** starts when Data Preparation first identifies a tenant as blocking. The episode ends in either of the following cases:

- The tenant catches up.
- No acknowledgment has waited for the held-up threshold.

Data Preparation also checks the tenants that do not use at-least-once delivery. Their own messages do not wait for an acknowledgment. However, these tenants can still delay the acknowledgments of the other tenants, for example, while {{< company-c8y >}} turns on at-least-once delivery.

Some delays do not belong to a tenant. `dataPrep_ack_flushHeldUpMs` shows these delays, but Data Preparation does not name a blocking tenant for them. Examples are:

- A delay in Streaming Analytics processing in the same microservice.
- A delay in a tenant whose input chain is not yet connected.

### Metrics {#metrics}

The microservice publishes the following metrics on its Prometheus endpoint, `/service/cep/prometheus`. See [Monitoring REST endpoints](/streaming-analytics/troubleshooting/#monitoring-rest). The microservice publishes these metrics only while at least one of its tenants uses at-least-once delivery.

| Metric | Type | Labels | Description |
|--------|------|--------|-------------|
| `dataPrep_ack_flushHeldUpMs` | gauge | none | How long the oldest acknowledgment that is not yet sent has waited, in milliseconds. 0 if none is waiting. |
| `dataPrep_receiver_processingAgeMs` | gauge | `tenantId`, `transport`, `index` | How long the rules of the tenant have been processing the current message from one input chain, in milliseconds. 0 if the rules are idle. `transport` and `index` identify the input chain. |
| `dataPrep_ack_blockingMs` | gauge | `tenantId` | How long the tenant has been blocking, in milliseconds. Only present during a blocking episode. |
| `dataPrep_ack_blockingEpisodes` | counter | `tenantId` | The number of blocking episodes of the tenant since the microservice started. Only present after the first blocking episode of the tenant. |

A dedicated (per-tenant) microservice does not publish `dataPrep_ack_blockingMs` and `dataPrep_ack_blockingEpisodes`.

### Log message {#log-message}

At the start of each blocking episode, Data Preparation writes the following message at ERROR level to the log of the microservice:

```
Data preparation tenant <tenantId> is blocking acknowledgements: blocking for <ms> ms, <n> other tenants waiting (<cause>); consider moving this tenant to a dedicated microservice
```

- `<tenantId>` is the ID of the blocking tenant.
- `<ms>` is how long the tenant has been behind the acknowledgment, in milliseconds.
- `<n>` is the number of other tenants that use at-least-once delivery. These tenants wait for the acknowledgment.
- `<cause>` is the likely cause: `slow processing`, `slow processing in rule "<rule>"`, `slow Cumulocity lookup`, or `slow output to Cumulocity`.

The message counts the other tenants of the microservice. The **Logs** page of a tenant therefore does not show this message. See [Logs and diagnostics](/data-preparation/logs-and-diagnostics/).

### Alarm in the blocking tenant {#alarm-in-the-blocking-tenant}

When a tenant has been blocking for more than 1 minute, Data Preparation raises the `dataprep_AcknowledgementDelayed` alarm in that tenant. The users of the tenant can then fix their rules. The alarm does not name or count the other tenants. Data Preparation does not raise the alarm in the tenant that owns the microservice. The metrics and the log message still name it. See [Acknowledgment delayed alarm](/data-preparation/logs-and-diagnostics/#acknowledgement-delayed-alarm).

### Alert rules {#alert-rules}

Data Preparation does not set up alerting. Add the following Prometheus alert rules to your alerting:

```yaml
- alert: DataPrepTenantBlockingAcknowledgements
  expr: max by (tenantId) (dataPrep_ack_blockingMs) > 60000
  annotations:
    action: Check the tenant's rules and Cumulocity output; if it recurs, move the tenant to a dedicated microservice.
- alert: DataPrepTenantDedicatedMicroserviceCandidate
  # increase() ignores a series' first sample, so the second clause covers a counter that first appeared in the window
  expr: increase(dataPrep_ack_blockingEpisodes[24h]) >= 3 or (dataPrep_ack_blockingEpisodes >= 3 unless dataPrep_ack_blockingEpisodes offset 24h)
  annotations:
    action: Plan a move of this tenant to a dedicated (per-tenant) Data Preparation microservice.
```

- `DataPrepTenantBlockingAcknowledgements` fires when a tenant has been blocking for more than 1 minute.
- `DataPrepTenantDedicatedMicroserviceCandidate` fires when a tenant has had 3 or more blocking episodes in 24 hours.

### To handle a blocking tenant {#to-handle-a-blocking-tenant}

1. Find the cause in the log message of the blocking episode. See [Log message](#log-message).
2. If the cause is `slow Cumulocity lookup` or `slow output to Cumulocity`, check whether {{< product-c8y-iot >}} responds slowly to the tenant.
3. Otherwise, or if {{< product-c8y-iot >}} responds normally, the users of the tenant can fix the cause in their rules. The alarm in their tenant shows the cause. See [To resolve the acknowledgment delayed alarm](/data-preparation/logs-and-diagnostics/#resolve-acknowledgement-delayed-alarm).
4. If the tenant blocks again, move it to a dedicated (per-tenant) microservice.
