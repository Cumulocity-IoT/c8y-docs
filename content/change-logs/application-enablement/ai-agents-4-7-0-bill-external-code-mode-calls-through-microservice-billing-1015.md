---
date: ""
title: bill external Code Mode calls through microservice billing (#1015)
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-69245
version: 4.7.0
---
**Problem:** Code Mode calls from outside our own apps should be billed
per tenant through Cumulocity microservice billing (MTM-69245).

**Change:**
- `/mcp` passes `tenant` and `fromApp` (whether the `x-from-app` header
is present) into the MCP context. `codemode` counts every call without
the header per tenant, in memory, before execute, so failed calls count
too.
- Manifest: billing metric `ai_workbench_codemode_calls_external`
(NUMBER, SUM) and the tenant option `billing.reportIntervalMinutes`
(default 15, 0 pauses, 1 to 60 valid, anything else falls back to 15
with a WARN). The option is cached for 60 s so changes apply within a
minute.
- Reporter (`src/billing/reporter.ts`, plugin
`server/plugins/billing.ts`): a once-a-minute tick posts each tenant's
count to `/application/currentApplication/billing` as the tenant's
service user when the interval has passed. Unique increasing `dateTime`
per pod, 30 s timeout per POST, 20 s timeout on the option and
credential reads. Kept reports are resent first with the same
`dateTime`; a 409 is a duplicate; other 4xx and 10 consecutive failures
drop with an ERROR.
- Shutdown: the close hook sends a last report for all tenants within 10
s, no retry. Calls counted after it are logged as dropped. Off in `nitro
dev`.
- Prometheus counter `ai_workbench_billing_reports_total{reason,
status}`; `docs/billing.md` describes the behavior and how to read
stored values back.

**Verified:** typecheck and vitest (364), including tests against a
local HTTP server for every response row, shutdown deadline, hung reads
and passes never overlapping. Still to check on a staging tenant:
reports arrive at interval 1, and the platform accepts a `dateTime` up
to 1 s ahead.