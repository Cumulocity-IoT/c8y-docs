---
title: Audit and observability
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - ai
weight: 57
---

The AI Agent Manager records every agent run and tool call as an audit record in the {{< product-c8y-iot >}} audit log for governance purposes. For full observability, you can also forward the traces of all agent runs to your own OpenTelemetry endpoint.

{{< c8y-admon-req >}}
ROLES & PERMISSIONS:

- To view the **Observability** page: READ or ADMIN permission for the permission type "AI agent".
{{< /c8y-admon-req >}}

### AI agent runs {#ai-agent-runs}

The **Observability** page shows all agent runs in your tenant and the tool calls of each run. Use it to see which agents run, who runs them, whether they succeed, how long they take, and how many tokens they use. To open it, navigate to **AI Agent Manager** > **Observability** in the Administration application. The page remains available while AI agents are disabled with the [AI circuit breaker](/ai/control-panel/#ai-agent-availability), so you can still review past agent runs.

The list shows the agent runs of your tenant, newest first. For the information that is shown for each run, see [What is recorded](/ai/observability/#what-is-recorded).

![The Observability page lists the agent runs of the tenant](/images/agents/observability_runs.png)

Use the following options to find runs:

- **Date range**: Click the date range button in the action bar, which shows **All time** by default. Select a **From date** and a **To date** and click **Apply**. Click **Clear** to show all runs again.
- **Agent**: Click the column header **Agent** to filter the runs by the agent name. The filter matches every agent name that contains the text, regardless of upper or lower case. It only searches the 2000 newest runs of the selected date range. To find older runs, narrow the date range.
- **Time**: Click the column header **Time** to sort the runs by time.

### Tool calls of a run {#tool-calls-of-a-run}

Click the arrow at the start of a row to expand the run. The tool calls of the run are shown as a timeline in the order they were called.

![An expanded run shows its tool calls as a timeline](/images/agents/observability_tool_calls.png)

For each tool call, the timeline shows the time, the name of the tool, and the duration in milliseconds. The icon shows whether the tool call succeeded or failed. If a tool call [requires approval](/ai/tools-mcp/#user-approval), it is marked as **Approved** or **Denied**. Denied tool calls never run, so they have no duration. Tool calls that did not require approval have no marker.

If the agent did not call any tools, "No tool calls for this run." is shown.

### What is recorded {#what-is-recorded}

The AI Agent Manager records every agent run regardless of how an agent was invoked (e.g. via the REST API, the [Assistant](/assistant/assistant-introduction/), the [subscribed agents](/ai/agents/#subscribed-agents) of other applications, and tests). Audit records contain the metadata that governance needs. They never contain prompts, system prompts, responses, or tool call arguments and results. To analyze the content of runs you can enable [agent traces](/ai/observability/#agent-traces).

For each run, the audit record contains the following information, which the **Observability** page shows in columns:

- **Time**: The time when the run ended.
- **Agent**: The name of the agent. The audit record also contains whether the agent was called as a text agent, as a streaming text agent, or as an object agent.
- **Success**: A green check mark if the run succeeded, a red cross if it failed. The audit record also contains the reason why the model stopped.
- **Duration (ms)**: The duration of the run in milliseconds.
- **Tokens**: The total number of input and output tokens of the run. The audit record contains the input, output, and total tokens separately.
- **User**: The user who ran the agent.
- **Trace**: The trace ID (`telemetryId`) of the run. For details, see [Linking runs to traces](/ai/observability/#linking-runs-to-traces).

For each tool call, the audit record contains the agent and tool name, the trace ID of the run, the user, whether the call succeeded, failed, or was denied, and its duration. For failed tool calls, it only contains the type of the error, not the error message.

If a tool call required approval, the audit record also contains the approval decision in the `approvalDecision` field, with the value `approved` or `denied`, and the text of the audit record includes the decision, for example, `Tool "x" approved, succeeded`. The `user` of the audit record is the user whose chat session sent the approval. An approval that **Auto** mode or a remembered "always approve" answer gives in the [chat](/ai/tools-mcp/#user-approval-in-the-chat) is recorded in the same way as an approval that the user clicked. So `approved` means that the user's session approved the tool call, not that the user approved it manually.

### Where the audit records are stored {#where-the-records-are-stored}

The AI Agent Manager stores the audit records in the [audit log](/standard-tenant/monitoring/#audit-logs) of your tenant with the following types:

| Type | Description |
|------|-------------|
| `c8y_AiAgentRun` | An agent run. |
| `c8y_AiToolCall` | A tool call of an agent run. |
| `c8y_AiAgentDefinition` | A custom agent was created, updated, or deleted. These audit records are not shown on the **Observability** page. |

You can also view the audit records in the **Administration** application, under **Accounts** > **Audit logs**.

The source of all audit records is a managed object named "AI Agents" of type `c8y_AiAgentService`, which the AI Agent Manager creates automatically with the first audit record. The audit records are kept according to the [retention rules](/standard-tenant/managing-data/#retention-rules) for the audit log of your tenant.

To read the audit records programmatically, use `GET /service/ai/observability` for the runs and `GET /service/ai/observability/tools?telemetryId=<telemetryId>` for the tool calls of a run. Both requests require READ or ADMIN permission for the permission type "AI agent". For the query parameters, see the OpenAPI specification in your tenant at `/service/ai/api-json`.

### Agent traces {#agent-traces}

You can forward the full trace of every run to your own OpenTelemetry endpoint. This includes the runs of custom agents and of subscribed agents. Use the traces to troubleshoot an agent and to improve it continuously. For details, see [OpenTelemetry export](/ai/control-panel/#opentelemetry-export).

### Linking runs to traces {#linking-runs-to-traces}

Every run has a trace ID, also called `telemetryId`. It is the ID of the OpenTelemetry trace of the run and connects the run with its tool calls on the **Observability** page and with the trace in your tracing backend, if you export traces with the [OpenTelemetry export](/ai/control-panel/#opentelemetry-export).

To find the trace of a run in your tracing backend, copy the trace ID in the **Trace** column and search for it in your backend. To open traces with one click instead, configure a **Trace viewer URL template** in the OpenTelemetry export, for example, `https://grafana.example.com/explore?traceID={telemetryId}`.
