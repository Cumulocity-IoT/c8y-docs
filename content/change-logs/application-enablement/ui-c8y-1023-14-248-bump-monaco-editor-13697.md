---
date: ""
title: Updated the Monaco editor library
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-69241
version: 1023.14.248
---
The Monaco editor is the code editor component in {{< product-c8y-iot >}} that you use to write and edit code. Keeping the library up to date gives you the latest bug fixes and improvements from the upstream project. Previously, the editor ran on an older version of the Monaco editor library. Now, the editor runs on the newer version, so you get the updated behavior when you edit code in the product. Existing tenants, users, applications, and devices are not affected, and you do not need to take any action. Your existing code and settings remain unchanged.

This change might impact custom plugins that make use of the `monaco-editor`. If you use the `monaco-editor` as part of your plugin, verify it's functionality against newer shell applications upfront.