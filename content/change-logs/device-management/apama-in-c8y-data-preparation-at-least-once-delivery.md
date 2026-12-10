---
date:
title: 'Data Preparation: device messages are no longer lost when the microservice restarts'
product_area: Device management & connectivity
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
component:
  - value: component-dPrp1xK9z
    label: Data Preparation
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-5465
version:
---
Data Preparation now acknowledges device messages only after it has processed them. If the microservice that runs the rules restarts, for example, during a platform upgrade, the source of the device messages sends again every message that Data Preparation had not yet acknowledged. This is called at-least-once delivery. {{< company-c8y >}} turns on this change for each {{< product-c8y-iot >}} environment in turn.

Your rules can already have processed some of the unacknowledged messages before the restart. They process these messages again when the source sends them again, so a restart can create their output twice. For example, {{< product-c8y-iot >}} stores a repeated measurement twice, while a repeated alarm only increments the count of the active alarm. For details on which output a repeat affects and how to write rules that tolerate duplicates, see [Message delivery](/data-preparation/smart-functions/#message-delivery) and [Duplicate output after a restart](/data-preparation/smart-functions/#duplicate-output).

A multi-tenant microservice runs the rules of several tenants. Slow processing in one tenant delays the acknowledgments of all tenants of the microservice. Data Preparation then raises the new `dataprep_AcknowledgementDelayed` alarm in that tenant. See [Acknowledgment delayed alarm](/data-preparation/logs-and-diagnostics/#acknowledgement-delayed-alarm). Platform operators can find such a tenant with new metrics, a log message, and alert rules. See [Monitoring for platform operators](/data-preparation/monitoring-for-operators/).
