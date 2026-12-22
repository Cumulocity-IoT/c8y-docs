---
title: Monitoring Streaming Lake Ingestion
description: "Check the health, data quality, schema changes, and ingestion of Streaming Lake Ingestion for your tenant."
weight: 50
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - data_analytics
helpcontent:
  - label: monitoring
    title: Monitoring the data flow
    content: "This page shows how Streaming Lake Ingestion runs for your tenant.


    The tiles at the top summarize the **Health** of the setup and the lake access, the **Data quality** of your data, the **Schema changes** of the last 7 days, and the **Ingestion** backlog. Below, **Active alarms** lists the alarms of the service, for example rejected records by cause, which you can acknowledge or clear. **Events** lists schema changes, such as new tables and columns."
---

### Monitoring page {#monitoring-page}

To monitor Streaming Lake Ingestion, open the Administration application and click **Monitoring** > **DataHub**. The **Monitoring** page does not refresh automatically. To update it, click **Reload**.

#### Summary tiles {#summary-tiles}

* **Health**: Whether Streaming Lake Ingestion is currently set up for your tenant and can write to your lakehouse. The tile also shows:
  * **Lake access**: The result of the regular check whether the service can write to your lakehouse.
  * **Initial inventory load**: The status of the load that copies the current inventory data into your lakehouse when setup completes.
  * **Connect to DataHub**: The values your Iceberg services, tools, and libraries need to read your tables, and a credential to sign in with. Shown when setup is complete. For details, see [Connecting to the lakehouse](/streaming-lake-ingestion/connecting-to-the-lakehouse/).
* **Data quality**: The number of active alarms of the service, split into recurring and quiet alarms. A schema alarm is quiet when it had no new occurrence for 7 days. The tile shows the most recent alarm and the alarm that has been quiet the longest. It shows a warning while schema alarms recur, and an error while any other alarm is active.
* **Schema changes**: The number of new tables and new columns in the last 7 days, and the date of the last change.
* **Ingestion**: How your data moves into your lakehouse. Incoming data waits as messages in a backlog until Streaming Lake Ingestion writes it to the lakehouse in the next batch, so new data reaches the lakehouse within minutes. The tile shows:
  * The share of the backlog in use. {{< company-c8y >}} sets the size of the backlog and monitors the processing, so you do not need to act on this value in normal operation. The share rises when you send a large amount of data at once, for example, in a bulk import, and falls again as Streaming Lake Ingestion writes the waiting messages to the lakehouse. From 50%, the tile shows a warning.
  * **Last processed**: The time Streaming Lake Ingestion last finished a batch, and the number of messages waiting. If no messages are waiting, no new data has arrived since the last batch. If messages are waiting and the last batch is more than 15 minutes old, the tile shows a warning. {{< company-c8y >}} monitors such delays, so you do not need to act.

{{< c8y-admon-info >}}
The **Ingestion** tile appears only if you can open the [Messaging Service](/standard-tenant/monitoring/#messaging-service) pages in the Administration application: the Messaging Service preview feature is enabled for your tenant, and you have the READ permission for "Tenant statistics".
{{< /c8y-admon-info >}}

The service automatically updates the lakehouse schema when the structure of the incoming data changes. It reports schema changes as {{< product-c8y-iot >}} events and schema violations as alarms. Until setup completes, no alarms or events are shown.

#### Active alarms {#active-alarms}

The table lists the active and acknowledged alarms of the service with severity, cause, the date the alarm became active, the last occurrence, and the number of occurrences. Recurring alarms come first, then quiet alarms.

* **Schema violation alarms** (`c8y_StreamingLakeIngestion_<cause>`): The service raises an alarm when it rejects records that do not match the expected schema, one alarm type per cause:
  * **Property too large** (`SizeExceeded`)
  * **Maximum depth exceeded** (`MaxDepthExceeded`)
  * **Too many fragments** (`NumberOfFragmentsExceeded`)
  * **Too many columns** (`NumberOfColumnsExceeded`)
  * **Illegal field name** (`IllegalFieldName`)
  * **Conflicting data types** (`UnresolvableTypeConflict`)
  * **Multi-dimensional array not supported** (`MultiDimensionalArrayDetected`)
  * **Required value missing** (`MissingRequiredValue`)

* The service writes the rejected records to the `cdc_rejected.trash` table. The number of occurrences is the number of processing batches that contained the problem, not the number of rejected records.
* Click **Acknowledge** to show that you are working on an alarm. The alarm stays in the list, marked **Acknowledged**.
* Click **Clear** after you fixed the cause. If the problem occurs again, the service raises a new alarm.
* Acknowledging and clearing need the ADMIN permission for **Alarms** (ROLE_ALARM_ADMIN).
* The **Lake access lost** alarm and the [offloading failure alarms](#offloading-failure-alarms) clear themselves when the service works again. They offer **Acknowledge** but not **Clear**.

To see alarms, your user needs the READ permission for **Identity** (ROLE_IDENTITY_READ) and **Alarms** (ROLE_ALARM_READ). For details, see [Global roles](/standard-tenant/managing-permissions/#global-roles).

#### Events {#events}

The table lists the schema change events of the service in a timeline. The service raises a schema change event (`c8y_StreamingLakeIngestion_SchemaEvolved`) when it creates new tables or adds new columns to existing tables. If several changes happen at once, the service combines them into a single event that lists all new tables and columns. Expand a schema change to see its new tables and columns. Select a range of 1, 7, 30, or 60 days, and filter by type, table, or column. Retention rules can delete events before they are 60 days old. The page loads the newest 2,000 events.

To see events, your user needs the READ permission for **Identity** (ROLE_IDENTITY_READ) and **Events** (ROLE_EVENT_READ).

### Offloading failure alarms {#offloading-failure-alarms}

If Streaming Lake Ingestion cannot write your data to the lakehouse, it raises an alarm with the severity MAJOR. You see the alarm under **Active alarms** on the [**Monitoring** page](#monitoring-page) and in the alarm viewer. Each alarm shows which tables do not receive new data:

* **Change history not updated** (`c8y_StreamingLakeIngestion_CdcWriterInitializationFailed`): New data does not reach the change data capture tables, which hold the complete history of your data.
* **Latest inventory not updated** (`c8y_StreamingLakeIngestion_LatestWriterInitializationFailed`): The `latest_inventory` tables keep the state they had when the failure began.
* **New data not queryable** (`c8y_StreamingLakeIngestion_AppenderInitializationFailed`): Streaming Lake Ingestion writes the data files but does not add them to your tables, so queries do not show new data.

In the alarm viewer, the alarm text starts with "Offloading into the data lake has stopped".

You do not need to act on these alarms. {{< company-c8y >}} receives an alert when your data waits too long to reach the lakehouse. Streaming Lake Ingestion retries automatically and clears the alarm when it can write to the lakehouse again. If an alarm stays active, contact [{{< company-c8y >}} support](/additional-resources/contacting-support/).
