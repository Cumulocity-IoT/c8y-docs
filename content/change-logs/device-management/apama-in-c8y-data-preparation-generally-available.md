---
date: 'TODO: GA announcement date (January 2027)'
title: Data Preparation is now generally available
product_area: Device management & connectivity
change_type:
  - value: change-inv-3bw8e
    label: Announcement
component:
  - value: component-dPrp1xK9z
    label: Data Preparation
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-5557
version: 'TODO: GA version'
---
{{< company-c8y >}} is pleased to announce that Data Preparation is now generally available. It was previously in Public Preview.

Data Preparation lets you transform incoming device messages before they are stored in {{< product-c8y-iot >}}. You create rules that receive raw payloads from the MQTT Service, process them with a smart function, and produce standard {{< product-c8y-iot >}} measurements, events, alarms, and inventory objects. Devices that a rule refers to but that do not exist yet are created automatically.

Key capabilities include:

- A guided wizard for creating rules with topic and client ID filters.
- An AI assistant that generates smart function code from sample payloads.
- A rule editor with live testing against sample data before deployment.
- Draft and deployed states for safe iteration without affecting live traffic.
- Support for text and binary payloads.
- Export and import of rules, for example, to move a rule from a test tenant to a production tenant.
- A logs page and a diagnostics download for troubleshooting deployed rules.

Data Preparation is available in tenants for which AI agent capabilities have been activated. AI agent capabilities are activated for all tenants on the shared instance at eu-latest.cumulocity.com. To activate AI agent capabilities for a tenant on another instance, contact [product support](/additional-resources/contacting-support/). Tenants that enabled Data Preparation during the Public Preview keep their access.

Data Preparation no longer appears under **Manage preview features** in the Administration application.

For details, see [Data Preparation](/data-preparation/).
