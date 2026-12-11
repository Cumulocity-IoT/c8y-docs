---
date: '2026-12-04'
title: Data point table supports JSON-based linked series column configuration
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-Tl88RYb4A
    label: Digital Twin Manager
build_artifact:
  - value: tc-wYIY0MBDO
    label: dtm
ticket: CTM-3342
version: 1025.19.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-09'
  - label: apj.cumulocity.com
    date: '2026-12-10'
  - label: jp.cumulocity.com
    date: '2026-12-10'
  - label: us.cumulocity.com
    date: '2026-12-11'
  - label: cumulocity.com
    date: '2026-12-11'
---
The "Data point" table now supports advanced column configuration through JSON format, controlled by the setting `assets.linkedseries.fragments.show`, enabling you to create dynamic columns with custom templates and add copy ID actions. Previously, you could only configure columns using comma-separated values, which limited customization to built-in column keys and custom fragments. Now you can use JSON array format to define columns with templated content that combines fields from linked series (such as device names, measurement types, and values) with literal text, giving you much more flexibility in how data displays. This change improves how you present device and measurement data in the "Data point" table, making it easier to display complex information in a readable format and allowing users to quickly copy identifiers for further use.
