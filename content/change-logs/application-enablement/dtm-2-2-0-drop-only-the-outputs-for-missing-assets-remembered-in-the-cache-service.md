---
date: 2026-12-21
title: "Drop only the outputs for missing assets, remembered in the cache service"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-VSkj2iV9m"
      label: "Fix"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3375"
version: "2.2.0"
---
## Problem

Cumulocity rejects a whole measurement collection with 422 when one
source asset no longer exists, and does not say which. One stale link
therefore dropped every output that shared a batch with it.

## Change

- Only the 422 whose message says `Source object does not exist in
inventory` triggers a lookup. Every other 422 is dropped as
`non_retryable`, as before.
- The lookup reads the batch's target assets through the asset cache,
under one deadline (`UPSTREAM_REQUEST_TIMEOUT_MS`). A cached 404 is
trusted; a cached object is read again. A batch naming more than 10
assets skips the lookup and is dropped whole as `non_retryable`.
- Outputs for missing assets are dropped as `missing_source` (one drop
per batch, WARN with `missingAssetIds`), and the rest of the batch is
sent again. If nothing is found missing or the reads fail, the whole
batch is dropped as `non_retryable`, with `sourceLookupError` in the
WARN.
- Missing assets are remembered for 1 h, at most 1,000 per tenant per
pod, in a new synchronous `missingSources` cache. Later batches drop
their outputs before the POST, logged at DEBUG.
- New drop reason `missing_source` on
`dtmdata_upstream_collection_drops_total`. Like `non_retryable`, it is
left out of the `MeasurementDataLoss` alert and the SLI panels.
- New `cache_type="missing_sources"` on `dtmdata_cache_entries`,
reported only when non-empty. Cleared by the cache endpoints, per
managed object, and on dispose.
- Docs and dashboards: the stated default of
`MEASUREMENT_COLLECTION_BATCH_SIZE` is corrected from 300 to 3.

## Review notes

- With the default batch size of 3, a batch names at most 3 assets, so
the 10-asset cap only applies if the batch size is raised above 10.
- The lookup holds its API queue slot (up to the deadline). Only batches
in flight when a link goes stale reach it; after that, the missing asset
is dropped before the POST.
- An unsubscribed tenant's remaining outputs are discarded instead of
resent; on a pod shutdown they are still resent.

🤖 Generated with [Claude Code](https://claude.com/claude-code)