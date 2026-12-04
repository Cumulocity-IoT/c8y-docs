---
date: "2026-12-07"
title: "DataHub 2.0 is now generally available"
product_area: Analytics
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-A8vMaVaTg
    label: DataHub
---
DataHub 2.0 is now generally available (GA). It makes your IoT data available within minutes in an open lakehouse that any Apache Iceberg-compatible tool can read, without pipelines to build or tables to maintain.

**What you get**

* **Simpler:** Activate DataHub 2.0 and you are done. The service automatically creates the tables for measurements, events, alarms, operations, and inventory. The tables adapt automatically when devices send new fragments, and existing queries keep working. Table maintenance runs in the background. {{< company-c8y >}} operates the storage and the Iceberg catalog for you.
* **Fresher:** New data is available in the lakehouse within 5 minutes. DataHub 2.0 writes continuously rather than in scheduled offloads. This supports long-term analytics at scale and operational decisions on current data. The inventory and asset hierarchy are included, so you can join your measurements with the asset context.
* **Open:** The lakehouse stores your data as Apache Parquet files and catalogs them with Apache Iceberg. Any analytics platform that supports Iceberg can read it, for example Snowflake, Dremio, or Spark. You query the data in place and do not copy it first. The [Iceberg client compatibility](https://github.com/Cumulocity-IoT/iceberg-client-compatibility) repository lists tested clients.

**Get started**

To subscribe your tenant, contact [{{< company-c8y >}} support](/additional-resources/contacting-support/). After you subscribe, the data flow starts and the service copies your current inventory into the lakehouse. [Monitoring Streaming Lake Ingestion](/streaming-lake-ingestion/monitoring-streaming-lake-ingestion/) shows the progress.

DataHub 2.0 replaces DataHub 1.0. You can run both in parallel and migrate your queries step by step. For details, see [How can I migrate from DataHub 1.0?](/streaming-lake-ingestion/faq/#migrating-from-datahub-1).

To learn more, see the [DataHub 2.0 documentation](/streaming-lake-ingestion/datahub-2-overview/), the [service-level agreement](/service-terms/service-level/#datahub-2-sla), and the [quotas](/service-terms/quotas/#datahub-2).
