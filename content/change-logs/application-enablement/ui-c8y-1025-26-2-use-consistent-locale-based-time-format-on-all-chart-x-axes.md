---
date: ""
title: Data points graph widget uses a consistent time format on the x-axis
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
ticket: MTM-69377
version: 1025.26.2
---
The x-axis of the **Data points graph** widget now shows time labels in the format of your language on every chart. Previously, a widget with only alarms or events ignored the language and always showed 24-hour labels such as 16:10, while a widget with a data point formatted the labels differently, for example, 12-hour labels such as 4:10 PM for English. Now both show the same format, for example, 24-hour labels for English and German and 12-hour labels for English (US). As a result, users with English as their language now see 24-hour instead of 12-hour labels on charts with data points, in line with the tooltip. The time labels of the time range slider use the same format.
