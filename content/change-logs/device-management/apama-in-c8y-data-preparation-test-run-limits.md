---
date:
title: "Data Preparation: limits on test runs in the rule editor"
product_area: "Device management & connectivity"
change_type:
  - value: "change-2c7RdTdXo4"
    label: "Improvement"
component:
  - value: "component-dPrp1xK9z"
    label: "Data Preparation"
build_artifact:
  - value: "tc-KXXmo2SUR"
    label: "apama-in-c8y"
ticket: "PAB-5473"
version:
---
{{< c8y-admon-preview >}}
This feature is in Public Preview, that is, it is not enabled by default and may be subject to change in the future.
{{< /c8y-admon-preview >}}

Test runs in the rule editor no longer delay the processing of device messages. The platform now rejects a test run with more than 1000 messages across all tests, and runs none of them.

For details, see [Test run limits](/data-preparation/rule-editor/#test-run-limits).
