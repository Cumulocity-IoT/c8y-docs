---
date: 2026-12-22
title: "Clear the service's alarms once their cause is resolved"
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
ticket: "CTM-3236"
version: "2.2.0"
---
[CTM-3236](https://cumulocity.atlassian.net/browse/CTM-3236).

No alarm the service raised was ever cleared, so one stayed ACTIVE after
its failure was resolved. That happened on t6138 and t6136, where the N2
subscription alarm stayed after the feature flag was turned on. Alarm
state and the health metrics then disagreed.

**Change**
- **Clearing:** a tenant context records, per alarm type, whether one
may still be active on the microservice's managed object, so code that
sees a failure resolve can clear its alarm on every success at no cost
once it is gone. What an earlier pod left is read once per tenant for
all types. A clear waits for creates of the same type still queued or in
flight, since the API queue runs requests concurrently.
- **Folded alarms:** the platform folds alarms of one type on one source
into one. A tenant's own alarm and those it raises on behalf of child
tenants are therefore one alarm, cleared only once neither the tenant
nor any of those children is failing. This applies to the OTEL export
alarm and to a load failure of a tenant without its own context, which
is raised on the root. The N2 subscription alarms move onto this in
place of their own copy.
- **When each alarm clears:**

| Alarm | Cleared when |
|---|---|
| `c8y_DtmN2MeasurementSubscriptionMissing`,
`c8y_DtmN2LinksSubscriptionMissing` | the subscription is in place
again, or deleted on purpose (as before) |
| `c8y_DataServiceFailure` (notification processing stopped) | a
measurement socket opens again, or the measurement subscription is
switched off |
| `c8y_DataServiceOtelExportAlarm` | export recovers, a new exporter's
first export succeeds, or OTEL is switched off or not configured; the
root's copy once neither the root nor any child it was raised for is
failing, an unsubscribed child counting as recovered |
| `c8y_DtmTenantProcessorError` (tenant setup failed) | the next setup
succeeds |
| `c8y_DtmN2MeasurementSocketError` | that socket opens again, or the
measurement subscription is switched off |
| `c8y_DtmN2LinksSocketError` | that socket opens again |
| `c8y_DtmSmartFunctionInitializationError` (load failed) | every
function of the tenant loads, or its application is gone (also when
deleted while no pod ran); on the root for a tenant without its own
context, once that tenant loads |
| `c8y_DtmSmartFunctionManifestEmpty` | the manifest declares functions
again, or the application is gone |
| `c8y_DtmMeasurementFanOutLimitExceeded` (on devices) | the tenant's
limit is raised, or its smart functions change; at most 200 per change.
A tenant without a measurement since the pod started clears with its
first one |
| `c8y_DtmSmartFunctionExecutionError` | the tenant's smart functions
change: version, code, input or params |

An alarm whose cause persists is raised again: for fan-out and execution
failures with the next measurement that hits it.

**Alarm type changes:** a clear acts on every alarm of a type, so
conditions that shared a type now have their own. WebSocket errors move
from `c8y_DtmTenantProcessorError` to `c8y_DtmN2MeasurementSocketError`
/ `c8y_DtmN2LinksSocketError`, and an empty manifest from
`c8y_DtmSmartFunctionInitializationError` to
`c8y_DtmSmartFunctionManifestEmpty`. A setup failure is always raised as
`c8y_DtmTenantProcessorError`, whatever error class caused it.

**Not covered**
- Alarms smart functions create themselves.
- A tenant that unsubscribes keeps the alarms open on its own managed
object.
- A fan-out limit raised while a pod is down is not noticed by that pod.
- An execution failure from a transient cause (a timeout, a worker
crash) stays until the functions change.
- A pod that starts does not know which tenants were failing before. The
first recovery it sees clears a folded alarm, and a tenant still failing
raises it again: after the export error cooldown for OTEL, at the next
reload for a load failure.

Nothing is added per measurement or on the echo path; the function
comparison runs only when the cached function list is rebuilt, and keeps
a hash rather than the functions' source. A raise of the default fan-out
limit lists alarms only for tenants that have handled a measurement
since the pod started, one queue task per request. No metric was added
for clears; a failed clear logs a warning.

**Review findings not fixed**

Left open on purpose, each reason checked against the code on
2026-11-25:

| Finding | Why it is not fixed here |
|---|---|
| No Prometheus metric for clears | It would add series for every
tenant. A failed clear logs a warning, and whether an alarm is open is
visible in the platform. |
| The fan-out limit watchers stay registered if tenant setup fails after
the notification processor is constructed | The retry-queue registration
in the same constructor already leaks this way. Both belong in one fix
of the constructor's cleanup. |
| A failed setup attempt and its retry use different tenant contexts, so
the retry does not wait for the setup alarm the failed attempt still has
queued | A retry runs only at the next subscription change, minutes
later, by when that alarm has been posted. |
| The execution and fan-out clears after a function change run when the
next measurement rebuilds the function list | Without measurements
neither alarm can be raised again. Clearing without traffic needs a
change event from the smart function service, which does not exist yet.
|
| Nit: clearing by type also clears an alarm a smart function created
with the same type | The `Dtm` type prefix makes a clash unlikely. |
| Nit: the startup read of open alarms is taken once per tenant | An
alarm another pod raises later is cleared by the pod that raised it. |

An earlier version of this table declined an e2e test because "the e2e
suite mocks the alarm API". That was wrong: the suite runs against a
real tenant. The test is added.

**Fixed from the reviews:** the fan-out clear runs one request per queue
task and waits for fan-out creates still queued; clears of one type no
longer overlap; the root's own OTEL alarm and its children's are tracked
as the one alarm the platform keeps; a load failure raised on the root
for a tenant is cleared there once that tenant loads, not by the root's
own next load; an unsubscribed child is taken off the root's OTEL alarm;
a limit raise skips tenants without a measurement since start; a
subscription switched off clears the stopped-processing and socket
alarms; the socket alarm type is a required argument; comments that
restated the code are removed.

**Tests:** unit tests cover each clear rule: clearing once per type,
retry after a failed clear, a clear in flight, an alarm raised during a
clear, a folded alarm kept while the tenant or a child is still failing,
the shared startup read, the fan-out limit raised or cut (and raised
before a tenant's first measurement), the functions changed for this
tenant or only for others, a fan-out clear that waits for queued creates
and runs one request per queue task, overlapping clears of one type, the
load alarm raised and cleared on the root for a tenant without a
context, an unsubscribed child, the OTEL reload that finds the endpoint
removed or disabled, and the subscription switched off. The full unit
suite passes locally except `syncSharedAgentMaxSockets › reports the fd
budget…`, which fails the same way on `develop` on Windows. ESLint is
not configured in the repo and was not run.

`test/e2e/alarm-clearing.spec.ts` raises and clears alarms on the test
tenant through the real alarm API: a resolve that waits for its create,
an alarm for the tenant and a child that stays until both recovered, and
a clear by type. It passes in CI (239 of 239 e2e tests). The CI user
cannot see the microservice's managed object, so there the alarms go on
a managed object the suite creates for the run and deletes after. Not
yet tried on a tenant: the t6138 scenario (flag off, alarm raised, flag
on, alarm cleared) and a pod restart with an alarm open.


[CTM-3236]:
https://cumulocity.atlassian.net/browse/CTM-3236?atlOrigin=eyJpIjoiNWRkNTljNzYxNjVmNDY3MDlhMDU5Y2ZhYzA5YTRkZjUiLCJwIjoiZ2l0aHViLWNvbS1KU1cifQ