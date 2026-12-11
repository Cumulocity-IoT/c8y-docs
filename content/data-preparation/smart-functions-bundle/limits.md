---
weight: 60
title: Runtime behavior and limits
layout: redirect
---

This section covers the execution environment your smart function runs in: how it is invoked, what guarantees the platform makes about ordering and concurrency, what limits apply, and what happens when things go wrong.

For the cross-component view of sandboxing and resource limits that applies to all smart functions, see [Sandbox and limits](/concepts/smart-function-concept/#sandbox-and-limits). This section adds Data Preparation-specific detail.

### Execution model {#execution-model}

Each Data Preparation rule runs across multiple shards to scale throughput. Within each shard, the platform maintains its own independent Javascript runtime for the rule.

**Sharding key**: The shard is determined by the device's `clientID`.

**Per-shard guarantees**:

- Within a single shard, smart function invocations are strictly serial and processed in arrival order.
- For a given `clientID`, the platform guarantees end-to-end serial, in-order execution: a message is fully processed before the next one starts.
- Across shards, invocations run concurrently. There is no ordering guarantee between different `clientID`s.

**Per-shard runtime isolation**:

- Each shard has its own Javascript runtime instance. Code loaded in one shard is not visible in another, even for the same rule.
- The platform may reinstantiate runtimes at any time --- for example, after rule updates, scaling events, or recovery from errors.
- This is the reason global state is not shared across invocations: even if your code runs back-to-back for the same `clientID`, the runtime may have been reinstantiated between calls.

### State handling {#statelessness}

Smart functions must not rely on global Javascript state to persist data between invocations.

- Top-level `let`, `const`, and `var` declarations may be reset between calls. Do not store mutable data in them.
- Module-level objects (caches, counters) are unreliable because runtimes can be recreated at any time.
- Static configuration loaded once at module load is acceptable, as long as you accept it may be reloaded at any time.

If you need state across messages, persist it externally (for example, by emitting it as a {{< product-c8y-iot >}} object).

### Synchronous vs. asynchronous functions {#sync-vs-async}

You can declare your smart function as synchronous or `async`. The platform handles both forms:

- **Synchronous**: returns an array directly. 
- **Asynchronous**: returns a `Promise` that resolves to an array. This promise will be immediately resolved. Use for calling libraries which use an async API.

Even when async, the function executes serially within its shard. The platform waits for the promise to resolve before moving to the next message in the same shard. Async does not give you parallelism within a shard.

### Error handling {#error-handling}

If your function throws synchronously, the returned promise rejects, or the return values are not parseable:

- The message that caused the error is dropped.
- An error is logged with the function name, error message, and (where possible) stack trace.
- An alarm is raised on the tenant with the failing device message and the error.
- The platform does not retry the message.
- The shard continues processing the next message.

To drop a message without raising an error, return an empty array (`[]`).

### Logs {#logs}

For a deployed rule, output written with `console.error`, and errors thrown by the smart function, are always written to the Apama microservice log file. Output written with `console.log`, `console.info`, `console.warn`, and `console.debug` is only written while the Data Preparation **Logs** page is open with the rule selected, or while a background capture is running for it.

By default, this increased `console` log level can be written for up to 3 rules of a tenant at the same time. See [Limit on console capture](/data-preparation/logs-and-diagnostics/#console-capture-limit).

To view the log output of your rules, open the **Logs** page of the Data Preparation application. Select a deployed rule there to see all of its `console` output. See [Logs and diagnostics](/data-preparation/logs-and-diagnostics/).

When running tests in the rule editor before deployment, all log output is also shown directly in the test UI.

### Resource limits {#resource-limits}

The platform enforces per-invocation limits to protect against runaway functions:

- **Execution time**: 1 second elapsed time per invocation. Functions that exceed this limit are terminated and the message is dropped.
- **Memory**: 100 MB per rule. This covers function compilation, input consumption, stack, processing, and output production, which implicitly limits input and output size.

When a limit is exceeded, the function is terminated mid-execution, the message is dropped, an error is logged and an alarm is raised in the tenant.

These limits are designed to protect the platform, not as a target to build towards. You should not expect to be able to consume the full limits on every function invocation within the resources deployed to the platform.

### Sandboxing {#sandboxing}

Smart functions run in a sandboxed Javascript environment. Within Data Preparation specifically:

- **No filesystem access** --- there is no `fs` or equivalent.
- **No network access** --- you cannot open sockets, perform HTTP requests, or contact external services. All I/O happens through the function's input arguments and return value.
- **No process control** --- you cannot spawn workers, threads, or subprocesses.
- **No access to other tenants' data** --- the runtime is scoped to a single tenant.
- **No access to other rules' data** --- runtimes are scoped to a single rule.
- **No access to other devices' data** --- rules execute in different contexts for each incoming device.
- **No environment variables or system info** --- `process` is not available.

For the underlying security model, see [Sandbox and limits](/concepts/smart-function-concept/#sandbox-and-limits).

### Reinstantiation and idempotency {#reinstantiation}

The platform may reinstantiate the runtime at any time, including:

- After a rule update or redeployment.
- After scaling events (shards being added or removed).
- After errors that compromise the runtime.
- During platform upgrades.

Reinstantiation never interrupts an in-progress invocation. It can only occur between the processing of two messages. It may also happen at different times across different shards --- for example, a rule redeployment may take effect on one shard before another.

When the runtime is reinstantiated, top-level code runs again. Be aware that:

- Module-load side effects may run multiple times during a function's lifetime.
- You cannot rely on top-level `console.log` calls firing exactly once.
- Initialization should be cheap and idempotent.

### Message delivery {#message-delivery}

Data Preparation delivers each device message to your rules at least once. An acknowledgment tells the source of the device messages that Data Preparation has finished with a message, so that the source does not send that message again.

Data Preparation acknowledges a device message after the rules that match it have finished with it and Data Preparation has sent any output to {{< product-c8y-iot >}}. This includes a message whose smart function fails. The microservice that runs the rules can restart, for example, during a platform upgrade or after a failure. After the restart, the source sends again every message that Data Preparation had not yet acknowledged. A restart therefore does not lose device messages.

The source does not send acknowledged messages again. Data Preparation sends acknowledgments every 5 seconds by default. A restart therefore repeats only the messages that arrived after the last acknowledgment.

{{< c8y-admon-info >}}
{{< company-c8y >}} turns on at-least-once delivery for each {{< product-c8y-iot >}} environment in turn. Until it is on for your environment, a restart of the microservice that runs the rules can lose the messages that the rules are processing, and the source does not send any message again.
{{< /c8y-admon-info >}}

### Duplicate output after a restart {#duplicate-output}

The source sends again only messages that Data Preparation had not acknowledged. When the source sends a message again, the rules that match it run, whether or not they had already processed it before the restart. Data Preparation sends their output to {{< product-c8y-iot >}} in both cases. For a message that the rules had already processed, this output is a duplicate.

The effect of a repeated output depends on its type:

| Output | Effect when repeated |
|--------|----------------------|
| Measurement | {{< product-c8y-iot >}} stores a second measurement with the same values. |
| Event | {{< product-c8y-iot >}} stores a second event. |
| Alarm | If an active alarm with the same device and `type` exists, {{< product-c8y-iot >}} updates that alarm and increments its count. It does not create a second alarm. See [Alarm](/data-preparation/smart-functions/#alarm). |
| Managed object | {{< product-c8y-iot >}} applies the same update again. Setting the same values twice has the same result as setting them once. |
| Operation | {{< product-c8y-iot >}} creates a second operation, and the device can carry out the operation twice. |

Data Preparation does not create a device twice. When a rule runs again, the external ID of the device already exists, and Data Preparation uses the existing device. See [Device onboarding](/data-preparation/device-onboarding/).

#### To write rules that tolerate duplicates {#tolerate-duplicates}

Follow these guidelines so that a repeated message does no harm:

- Set the `time` of measurements, events, and alarms from the device payload or from `msg.time`, not from the current time. `msg.time` keeps its value when the source sends a message again. A repeated measurement then has the same time as the first measurement, which makes the repeated measurement easy to recognize. If you leave out `time`, Data Preparation uses the current time.
- Use a fixed alarm `type` for each condition. A repeated alarm then updates the active alarm instead of creating a new alarm.
- If your applications count or sum measurements or events, for example, in [Streaming Analytics](/streaming-analytics/), make sure that a repeated object after a restart does not cause a wrong result.
