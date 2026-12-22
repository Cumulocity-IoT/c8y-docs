---
date: '2026-12-15'
title: DTM Data Service alarms are cleared when the cause is resolved
product_area: Application enablement & solutions
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
component:
  - value: component-Tl88RYb4A
    label: Digital Twin Manager
build_artifact:
  - value: tc-wYIY0MBDO
    label: dtm
ticket: CTM-3236
version: 2.2.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-15'
  - label: apj.cumulocity.com
    date: '2026-12-16'
  - label: jp.cumulocity.com
    date: '2026-12-16'
  - label: us.cumulocity.com
    date: '2026-12-17'
  - label: cumulocity.com
    date: '2026-12-17'
---
Previously, alarms raised by the DTM Data Service stayed active after the cause was resolved. The DTM Data Service now clears its alarms automatically once the cause is resolved. For example, when a subscription or connection is restored, all smart functions of the tenant load again, or the fan-out limit of the tenant is raised. If the cause persists, the alarm is raised again.

To allow each alarm to be cleared separately, some conditions now use their own alarm type:

- Connection errors of the measurement and link notifications are raised as `c8y_DtmN2MeasurementSocketError` and `c8y_DtmN2LinksSocketError` instead of `c8y_DtmTenantProcessorError`.
- An empty smart function manifest is raised as `c8y_DtmSmartFunctionManifestEmpty` instead of `c8y_DtmSmartFunctionInitializationError`.

If you filter or forward alarms by type, update your configuration to the new alarm types.

For details, see [Troubleshooting measurement propagation](/dtm/dtm-data-service/#troubleshooting-measurement-propagation).
