---
date: ''
title: LWM2M Time resources are written in the same unit as they are read
product_area: Device management & connectivity
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-1KLUzmqfe
    label: LWM2M
build_artifact:
  - value: tc-ggH2M4hf3
    label: lwm2m-agent
ticket: DM-7841
version: 1022.14.1
---
Previously, the LWM2M service returned the value of a resource of type Time in milliseconds, but the shell commands `write` and `cwrite` interpreted the number as seconds. If you wrote back a value that you had read, the device stored a date far in the future, for example the year 58774 instead of 2026.

Now, `write` and `cwrite` accept a number in seconds, a number in milliseconds, or an ISO 8601 timestamp with a time zone. The LWM2M service determines the unit from the size of the number. To set the unit yourself, add `SECONDS` or `MILLISECONDS` after the value, for example `write /3/0/13 1792573921 SECONDS`. If you do not set a unit, the operation result shows the unit that the service used and the resulting date.

Commands that write dates up to December 31, 9999 in seconds work as before. Check the following cases:

- If a script compares the result of a Time write with the exact text `CHANGED(204)`, adapt the script or add a unit to the command.
- If a validation rule for a Time resource compares numbers or text, change the rule to milliseconds.
- If you write milliseconds for a date before January 12, 1978, add `MILLISECONDS`.

For details, see [Writing time values](/device-integration/lwm2m/#writing-time-values).
