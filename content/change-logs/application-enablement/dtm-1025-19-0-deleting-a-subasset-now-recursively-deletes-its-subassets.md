---
date: '2026-12-04'
title: Deleting a subasset now recursively deletes its subassets
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-Tl88RYb4A
    label: Digital Twin Manager
build_artifact:
  - value: tc-wYIY0MBDO
    label: dtm
ticket: CTM-3367
version: 1025.19.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-04'
  - label: apj.cumulocity.com
    date: '2026-12-07'
  - label: jp.cumulocity.com
    date: '2026-12-07'
  - label: us.cumulocity.com
    date: '2026-12-08'
  - label: cumulocity.com
    date: '2026-12-08'
---
Previously, when deleting a subasset with `DELETE /assets/{id}?deleteSubAssets=true` only the direct subassets were deleted while the subassets below in the hierarchy were kept. Now all subassets in the hierarchy, not just the immediate subassets are deleted. This change only affects hierarchies deletion of a subasset; deleting a root asset was not affected.

Subassets that belong to multiple parents outside the deleted hierarchy are preserved and remain only under those other parent assets. The Asset API now correctly identifies direct parent-child relationships. Existing applications are not affected by this change.
