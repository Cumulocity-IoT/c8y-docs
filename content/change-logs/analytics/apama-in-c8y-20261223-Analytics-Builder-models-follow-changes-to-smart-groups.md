---
date:
title: Analytics Builder models now follow changes to smart groups
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
product_area: Analytics
component:
  - value: component-M5-cepIIS
    label: Streaming Analytics
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-4991
version:
---

An Analytics Builder model that uses a smart group as an input source now looks up the devices of the smart group again at regular intervals, by default every 24 hours. The model starts processing devices that now match the query of the smart group, and stops processing devices that no longer match. If you change the query, the model uses the new query. Previously, the model used the devices that it found when it was activated, until you deactivated and activated it again. You can change the interval with the `inventory.smartGroupRefreshSecs` tenant option.

You can now also activate a model for a smart group that has no devices. Previously, the activation failed with the error "No devices found in group".

For details, see [Support for dynamic changes to group and asset hierarchy](/streaming-analytics/analytics-builder/#dynamic-hierarchy-changes).

{{< c8y-admon-info >}}
This is also applicable to the [smart rules (NEW) plugin](/streaming-analytics/smart-rules-plugin/#what-is-the-smart-rules-plugin).
{{</ c8y-admon-info >}}
