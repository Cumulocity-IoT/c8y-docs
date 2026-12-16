---
date: ''
title: Data Preparation test files use hexadecimal instead of binary for hex payloads
product_area: Device management & connectivity
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
component:
  - value: component-dPrp1xK9z
    label: Data Preparation
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-XXXX
version: ''
---
{{< c8y-admon-preview >}}
This feature is in Public Preview, that is, it is not enabled by default and may be subject to change in the future.
{{< /c8y-admon-preview >}}

In the [`@c8y/dataprep-types`](https://www.npmjs.com/package/@c8y/dataprep-types) npm package, used to develop Data Preparation rules outside the platform, the `payloadFormat` value for test payloads written as hex digits is now `hexadecimal` instead of `binary`.

Test files that use `payloadFormat: binary` fail validation with the new package version. Replace `binary` with `hexadecimal` in your test files when you update the package.

For details, see [Test file format](/data-preparation/external-development/#test-file-format).
