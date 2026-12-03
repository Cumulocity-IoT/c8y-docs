---
date: ""
title: "Data points table supports JSON-based linked series column configuration"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-QHu1GdukP"
      label: "Feature"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3342"
version: "1025.19.0"
---
The data points table now supports advanced column configuration through JSON format, controlled by the setting `assets.linkedseries.fragments.show`, enabling you to create dynamic columns with custom templates and add copy ID actions. Previously, you could only configure columns using comma-separated values, which limited customization to built-in column keys and custom fragments. Now you can use JSON array format to define columns with templated content that combines fields from linked series (such as device names, measurement types, and values) with literal text, giving you much more flexibility in how data displays.

The new JSON format lets you configure column headers, visibility, and templated values using placeholders like `{source.name}` and `{fragment}.{series}`. You can also add a **Copy ID** row action to any column by specifying an `id` field, which copies the raw value to the clipboard when users click the action. Columns can start hidden and users can show them in **Configure columns**. Existing comma-separated configurations continue to work without any changes needed, and your saved grid configurations carry over automatically.

This change improves how you present device and measurement data in the data points table, making it easier to display complex information in a readable format and allowing users to quickly copy identifiers for further use. All users have access to the copy ID actions.
