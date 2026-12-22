---
date: 2026-12-21
title: "Copy custom fragments to the linked asset in the bundled smart function"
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
ticket: "CTM-3051"
version: "2.2.0"
---
[CTM-3051](https://cumulocity.atlassian.net/browse/CTM-3051).

The bundled smart function had no unit tests, and it dropped custom
fragments when it wrote a device measurement to a linked asset.

**Change**
- **Custom fragments:** each measurement created on a linked asset now
gets the custom fragments of the device measurement. A fragment counts
as a series fragment when every entry is an object with a `value`, such
as `{ T: { value, unit } }`. Series fragments still reach the asset only
through a link, so series that no link maps are not copied.
- **Platform fields:** `id`, `self`, `creationTime`, and `lastUpdated`
are not copied. `source`, `type`, and `time` are set as before.
- **Name clash:** a linked series replaces a custom fragment of the same
name on the asset.

**Tests:** `onmessage.fn.spec.ts` runs in the unit project through
`SmartFunctionsRunner`. It covers one measurement per linked asset,
several series to one asset combined into one measurement, series mapped
to different fragments, type and time kept, only `value` and `unit`
copied, custom fragments of every JSON type copied to every linked
asset, platform fields dropped, the name clash, missing, empty, or
incomplete links, a linked series missing from the measurement, and
invalid input. The spec runs in the Node VM engine. A one-off run in the
QuickJS engine, which production uses, gave the same output; that check
is not committed. In the full local unit run,
`tenant-context.service.spec.ts` › "reports the fd budget the socket
ceiling has to fit inside" fails the same way on `develop` (Windows), so
it is unrelated. The e2e suite was not run.


[CTM-3051]:
https://cumulocity.atlassian.net/browse/CTM-3051?atlOrigin=eyJpIjoiNWRkNTljNzYxNjVmNDY3MDlhMDU5Y2ZhYzA5YTRkZjUiLCJwIjoiZ2l0aHViLWNvbS1KU1cifQ