---
date: '2026-11-23'
title: Apama-ctrl-starter, Apama-ctrl-smartrules and Apama-ctrl-smartrulesmt microservices removed
change_type:
  - value: change-inv-3bw8e
    label: Announcement
product_area: Analytics
component:
  - value: component-M5-cepIIS
    label: Streaming Analytics
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-5540
version: 27.325.0
---

The deprecated Apama-ctrl-starter, Apama-ctrl-smartrules and Apama-ctrl-smartrulesmt microservices are removed from Streaming Analytics. The multi-tenant Apama-ctrl-mt microservice replaces them.

With Apama-ctrl-mt, your tenant has the following capabilities:
- Analytic models, without the limit of 3 active models of Apama-ctrl-starter.
- Smart rules, as before.
- The **Analytics Builder** page in the Streaming Analytics application, also for tenants that used smart rules only.
- EPL apps on the tenant that owns the microservice, but not on its subtenants.

**Migrate your tenants**

If you manage the microservice subscriptions of your tenants, move each tenant that still uses one of the removed microservices to Apama-ctrl-mt. First subscribe the parent tenant to Apama-ctrl-mt, if it is not subscribed yet: Apama-ctrl-mt does not work on a subtenant until its parent tenant is subscribed (see [Parent tenant not subscribed](/streaming-analytics/troubleshooting/#parent-tenant-not-subscribed)). Then unsubscribe the tenant from the old microservice and subscribe it to Apama-ctrl-mt. A tenant cannot be subscribed to both at the same time. Your analytic models and smart rules continue to work after the migration.

See [Microservice runtime and applications](/streaming-analytics/introduction-analytics/#microservice-and-applications) for the capabilities of each Apama-ctrl microservice.
