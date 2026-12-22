---
date: 2026-12-21
title: "Configure dataservice to run with a single pod"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-2c7RdTdXo4"
      label: "Improvement"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3296"
version: "2.2.0"
---
The service now runs as a single fixed replica instead of two. One pod
carries each environment's whole load: production ran on one pod for a
month at go-live without data loss or a rise in event loop lag. The pod
has a limit of 4 cores and 4 GB, requesting 2000m and 3 GB, with
liveness and readiness probes kept. Its main heap grows from 1024 to
1792 MB, so full queues during an upstream outage leave room for garbage
collection instead of ending in an out-of-memory restart.

The per-pod limits keep the totals two pods had: 300 concurrent upstream
requests and room for 40,000 queued batches. The worker pool and both
processing queues run 4 threads. A full retry queue now covers about 230
seconds of upstream outage, so the `MeasurementLossImminent` alert fires
on retry queue depth, before any measurement is dropped, instead of on
age.

The /logger and /otel endpoints are routed on every build, so log levels
and the OpenTelemetry export can be controlled at runtime. /cache and
/functions stay disabled in production (`ADMIN_API_ENABLED=false`).

During a deploy or restart, processing pauses for every tenant until the
new pod is ready. Notifications wait in the platform's queue and are
processed afterwards. For details, see
[BUILD_VARIANTS.md](https://github.com/Cumulocity-IoT/dtm-data-service/blob/develop/docs/BUILD_VARIANTS.md).