---
date: '2026-12-04'
title: Support access actions are shown only to tenant admins
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-0UgqXH1Ys
    label: Administration
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-68768
version: 1025.15.10
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-04'
  - label: apj.cumulocity.com
    date: '2026-12-07'
  - label: jp.cumulocity.com
    date: '2026-12-07'
  - label: us.cumulocity.com
    date: '2026-12-08'
  - label: cumulocity.com
    date: '2026-12-08'
---
In the **Support** section of the right drawer, the **Activate support access** and **Deactivate support access** actions are now shown only to users with ADMIN permission for "Tenant" (`ROLE_TENANT_ADMIN`) or "Tenant management" (`ROLE_TENANT_MANAGEMENT_ADMIN`). Before this fix, other users also saw these actions, but the request failed with a `403` error. The **Request support** link is still available to everyone. The confirmation dialog for deactivating support access now always warns that this also disables all other support requests on your tenant.
