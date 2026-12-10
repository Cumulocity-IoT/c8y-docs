---
date: '2026-12-01'
title: Enabling and disabling support user access requires ADMIN permission
product_area: Platform services
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: q3kclF6pO
    label: Authentication
build_artifact:
  - value: tc-QHwMfWtBk7
    label: cumulocity
ticket: MTM-67983
version: 2026.448.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-01'
  - label: apj.cumulocity.com
    date: '2026-12-02'
  - label: jp.cumulocity.com
    date: '2026-12-02'
  - label: us.cumulocity.com
    date: '2026-12-03'
  - label: cumulocity.com
    date: '2026-12-03'
---

Only users with ADMIN permission for "Tenant" (ROLE_TENANT_ADMIN) or "Tenant management" (ROLE_TENANT_MANAGEMENT_ADMIN) can enable or disable support user access for their tenant. The following endpoints reject requests from other users with HTTP status 403:

- **PUT /tenant/support-user/enable**
- **PUT /tenant/support-user/disable**
