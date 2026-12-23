---
title: Control panel
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - ai
weight: 15
---

The control panel is the central place to manage the AI features of your tenant. To open it, navigate to **AI Agent Manager** > **Control panel** in the Administration application.

![The control panel with the availability switch, the model configuration, and the OpenTelemetry export](/images/agents/control_panel.png)

The control panel has four sections:

- **AI agent availability**: The AI circuit breaker, which turns all AI agents in the tenant on or off.
- **Model configuration**: The provider, model, and API key that all agents use by default, also called the global provider.
- **Assistant**: The agent that the Assistant runs, for the whole tenant and for each application.
- **OpenTelemetry export**: Export a trace of every agent run to your own OpenTelemetry collector.

{{< c8y-admon-info >}}
The control panel is only available to users with ADMIN permission for the permission type "AI agent". Users with only READ permission see the **Agents**, **Tools**, and **Observability** pages, but not the control panel.
{{< /c8y-admon-info >}}

### AI agent availability (AI circuit breaker) {#ai-agent-availability}

The **AI agent availability** switch lets you stop all AI activity in your tenant at once, for example, if an agent behaves unexpectedly or you need to stop the costs of an LLM provider immediately. The tag next to the switch shows whether AI agents are **Enabled** or **Disabled**.

When you turn the switch off:

- The AI Agent Manager blocks every agent run in the tenant. This includes calls to text and object agents, streaming calls, and tests in the AI Agent Manager. Such calls fail with the HTTP status 403 (Forbidden) and the message "AI agents are disabled for this tenant".
- Applications and features that rely on AI agents, such as the [expert agents](/ai-intro/expert-agents/) of other applications, no longer get a response from their agents. The **Assistant** button disappears from the header of all applications.
- The **Agents** and **Tools** pages are hidden in the navigator. The **Control panel** and the [**Observability**](/ai/observability/) page remain available, so you can still review past agent runs.
- All agent definitions, MCP server configurations, and the model configuration are kept. You can still edit the model configuration in the **Control panel**.

To disable all AI agents:

1. Navigate to **AI Agent Manager** > **Control panel**.
2. Turn off the **AI agent availability** switch.

The change takes effect immediately and there is no confirmation dialog. The tag changes to **Disabled**, and the icon changes to a power symbol. To enable AI agents again, turn the switch back on.

{{< c8y-admon-info >}}
While AI agents are disabled, **Test configuration** in the model configuration fails as well, because it runs a short test agent.
{{< /c8y-admon-info >}}

You can also read and change the availability programmatically with `GET /service/ai/settings` and `PUT /service/ai/settings` and the field `killSwitch`.

### Model configuration {#model-configuration}

The model configuration defines the provider, model, and API key that all agents use by default. Throughout this documentation, it's also referred to as the global provider. An agent uses a different provider or model only if it defines a [local provider](/ai/agents/#local-providers).

{{< c8y-admon-important >}}
Without a model configuration, the {{< product-c8y-iot >}} platform is never connected to any external LLM provider, even if the agent list already shows subscribed agents.
{{< /c8y-admon-important >}}

If no model is configured yet, the section shows "No model configured yet". Otherwise, it shows the provider, the model, and an **API key stored** tag if an API key is saved.

#### Adding or editing the model configuration {#adding-model-configuration}

1. Navigate to **AI Agent Manager** > **Control panel**.
2. In the **Model configuration** section, click **Add configuration**. If a configuration already exists, click **Edit configuration**.
3. Select a provider.
   ![Select a provider in the model configuration](/images/agents/configuring_a_provider.png)
   The providers are grouped as follows:
   - **Recommended providers**: OpenAI, Anthropic, Google Generative AI, and Azure OpenAI. These providers are tested by the {{< company-c8y >}} team.
   - **Supported providers**: XAI, Groq, DeepInfra, Mistral, TogetherAI, Cohere, Fireworks, DeepSeek, Cerebras, Perplexity, Ollama, Echo, and **Custom/self-hosted**. These providers are supported but not tested and work without guarantee.
4. In the **Model** field, enter the exact model identifier from the documentation of your provider, for example, `claude-sonnet-4-6`.
5. In the **API key** field, enter the API key of your provider. The API key is optional for Ollama and **Custom/self-hosted**.
6. Fill in the provider-specific fields, if shown:
   - **Azure OpenAI**: Enter the **Resource name** of your Azure OpenAI resource.
   - **Custom/self-hosted**: Enter the **Base URL** of an OpenAI-compatible endpoint, for example, an open-source model hosted on your own infrastructure. The AI Agent Manager sends the requests with the OpenAI provider to this URL.
7. Optionally, add further provider-specific settings in JSON format in the **Custom provider settings** editor, for example, custom `headers`. The settings that have their own input fields, such as the provider, model, and API key, are ignored in this editor.
8. Click **Test configuration** to verify the configuration before you save it. The AI Agent Manager sends a short test prompt to the provider and shows the response, for example, "Connection successful. The provider responded: OK". If the test fails, the error returned by the provider is shown.
9. Click **Save**.

{{< c8y-admon-info >}}
**Echo** is a mock provider for testing integrations without an LLM. It returns the input it receives and needs neither a model nor an API key. Do not use it for productive agents.
{{< /c8y-admon-info >}}

#### API key handling {#api-key-handling}

The API key is stored securely inside the platform and is never shown again after you saved it.

- When you edit an existing configuration, the **API key** field is locked. If you save without changing it, the stored key is kept. **Test configuration** also uses the stored key.
- To use a different key, click **Replace key** and enter the new key. To discard the new key and keep the stored one, click **Keep current key**.
- A stored key belongs to the provider it was saved for. If you select a different provider, you must enter a new API key.

#### Deleting the model configuration {#deleting-model-configuration}

1. In the **Model configuration** section, click **Delete configuration**.
2. Confirm with **Delete**.

Agents that do not define their own local provider cannot run until you configure a new model.

### Assistant {#assistant}

In the **Assistant** section, you select the agent that the [Assistant](/assistant/assistant-introduction/) runs. By default, the Assistant runs the agent `c8y-assistant-agent`. You can select another agent for the whole tenant and for each application, for example, an agent with a system prompt and tools for the tasks of one application.

You can select `c8y-assistant-agent` and every text agent that you create in the AI Agent Manager. Subscribed agents of other applications are not listed.

#### How the Assistant selects the agent {#how-the-assistant-selects-the-agent}

In an application, the Assistant runs the first of the following agents that exists:

1. The default agent that you set for the application.
2. The default agent that the application sets itself.
3. The default agent that you set for the tenant.
4. The agent `c8y-assistant-agent`.

If a selected agent does not exist, for example, because it was deleted, the Assistant runs the next agent in this order. The chat briefly shows an error before the Assistant switches to the next agent.

If you turn off **Set a default agent per app**, the Assistant skips the first two agents and runs the default agent of the tenant in every application.

#### To set the default agent of the tenant {#setting-the-default-agent-of-the-tenant}

1. Navigate to **AI Agent Manager** > **Control panel**.
2. In the **Assistant** section, under **Tenant**, select the **Default agent**.
3. Click **Save assistant settings**.

The Assistant runs the selected agent in all applications that have no default agent of their own. Users see the change after they reload the application.

#### To set a default agent for an application {#setting-a-default-agent-for-an-application}

The list under **Apps** shows one entry for each application that has a default agent. You can only add applications in which the Assistant plugin is installed. For details, see [To add the Assistant to other applications](/assistant/administering-the-assistant/#adding-the-assistant-to-other-applications).

1. Navigate to **AI Agent Manager** > **Control panel**.
2. In the **Assistant** section, under **Apps**, make sure that **Set a default agent per app** is turned on.
3. Click **Add default for an app**.
4. Select the application and the agent.
5. Click **Save assistant settings**.

The new entry shows the tag **custom**. **Save assistant settings** is only available when every entry has an application and an agent.

To remove a default agent, click the remove button (minus sign) next to the entry and click **Save assistant settings**.

#### Default agents that applications set {#default-agents-that-applications-set}

An application can set its own default agent with the `aiAssistant` option of the Web SDK, in the `runTime` options of its *cumulocity.config.ts* file:

```ts
runTime: {
  aiAssistant: { defaultAgent: 'data-prep-assistant' }
}
```

If another application or plugin provides the agent, set `fromApp` to the context path of that application or plugin.

The list under **Apps** shows these defaults with the tag **set by app**. You cannot change or remove them, but you can override them:

1. Click **Override** next to the entry.
2. Select the agent.
3. Click **Save assistant settings**.

The entry shows the tags **overrides** and **app default overridden**. To use the default agent of the application again, remove your entry and click **Save assistant settings**.

#### To turn off the default agents per application {#turning-off-the-default-agents-per-application}

1. In the **Assistant** section, under **Apps**, turn off **Set a default agent per app**.
2. Click **Save assistant settings**.

The Assistant runs the default agent of the tenant in every application, also in the applications that set their own default agent. The list of entries collapses, but your entries are kept. When you turn the switch on again, your entries apply again.

You can also read and change these settings programmatically with `GET /service/ai/settings` and `PUT /service/ai/settings` and the `assistant` object, with the fields `defaultAgent`, `defaultAgentByApp`, and `allowAppDefaults`. `defaultAgentByApp` maps the context path of an application to the name of an agent.

### OpenTelemetry export {#opentelemetry-export}

The **OpenTelemetry export** section sends a trace of every agent run to your own [OpenTelemetry](https://opentelemetry.io/) collector, for example, to analyze agent runs in Grafana, Jaeger, or another tracing backend. The export uses the OTLP/HTTP protocol.

The export is independent of the [**Observability**](/ai/observability/) page:

- The **Observability** page is always on. It only shows the metadata of agent runs, which is stored in your tenant as audit logs and never leaves the {{< product-c8y-iot >}} platform.

![The OpenTelemetry export section of the control panel](/images/agents/control_panel_telemetry_export.png)

#### Configuring the export {#configuring-the-opentelemetry-export}

1. Navigate to **AI Agent Manager** > **Control panel**.
2. In the **OpenTelemetry export** section, turn on **Export agent traces to an OTLP/HTTP collector**. The other fields are only editable while this switch is on.
3. In the **Collector endpoint** field, enter the OTLP/HTTP base URL of your collector, for example, `https://collector.example.com:4318`. The path `/v1/traces` is appended automatically. The collector must be reachable from the {{< product-c8y-iot >}} platform, not only from your browser.
4. If your collector requires authentication, enter the **Auth header name** and the **Auth token**. The token is sent as the value of the header, so include the scheme if needed, for example, `Bearer <token>`. If you leave the header name empty, `Authorization` is used.
5. Select which data is exported:
   - **Include prompt and response content in exported traces**: Exports the prompts, system prompts, tool definitions, tool call arguments and results, and responses. This switch is on by default. If you turn it off, the traces only contain metadata such as timings, token usage, the model, and the agent and tool names.
   - **Include the user ID in exported traces**: Adds the ID of the user who ran the agent. This switch is off by default.
6. Optionally, enter a **Trace viewer URL template** to link the runs on the [**Observability**](/ai/observability/#ai-agent-runs) page to their trace in your tracing backend. Use the placeholder `{telemetryId}` for the trace ID, for example, `https://grafana.example.com/explore?traceID={telemetryId}`.
7. Click **Save export settings**.

The changes apply to the next agent run. To stop the export, turn off **Export agent traces to an OTLP/HTTP collector** and click **Save export settings**.

{{< c8y-admon-important >}}
If **Include prompt and response content in exported traces** is on, the content of every agent run leaves the {{< product-c8y-iot >}} platform and is stored in your collector. This includes any data that tools return to the agent, such as device data. Make sure that your collector and tracing backend meet your data protection requirements, or turn off the content to export metadata only.
{{< /c8y-admon-important >}}

The auth token is stored encrypted inside the platform and is never shown again after you saved it. The **Auth token** field shows `***` for a stored token:

- To keep the stored token, leave `***` in the field. You can change the **Auth header name** without entering the token again.
- To replace the token, enter the new token.
- To remove the token, clear the field and click **Save export settings**.

The protocol (`http/protobuf` or `http/json`), the service name, and the sample ratio of the export can only be changed via the REST API, with the fields `protocol`, `serviceName`, and `sampleRatio` of the `telemetryExport` object in `PUT /service/ai/settings`. For all fields, see the OpenAPI specification in your tenant at `/service/ai/api-json`.

#### Content of the traces {#content-of-the-traces}

Each agent run creates one trace. Its root span is named `agent:<agent name>`, and its child spans cover the calls to the LLM provider and the tool calls of the run. The spans follow the [OpenTelemetry semantic conventions for generative AI](https://opentelemetry.io/docs/specs/semconv/gen-ai/) (`gen_ai.*` attributes) and also carry the following attributes:

| Attribute | Description |
|-----------|-------------|
| `c8y.agent.name` | The name of the agent. |
| `c8y.agent.mode` | `generate` or `stream` for text agents, `object` for object agents. |
| `c8y.tenant` | The ID of the tenant. Also set as a resource attribute. |
| `c8y.telemetry_id` | The trace ID, which is also shown on the [**Observability**](/ai/observability/) page. |
| `user.id` | The ID of the user who ran the agent. Only if **Include the user ID in exported traces** is on. |

The resource attribute `service.name` is `c8y-ai-agents`, unless you set a different service name via the REST API.

{{< c8y-admon-info >}}
Depending on your {{< product-c8y-iot >}} environment, the AI Agent Manager can also export traces to a collector operated by {{< company-c8y >}}. This export is independent of the export that you configure here. Turning off the content of your export does not change it. To opt out of it, see [{{< company-c8y >}}-managed telemetry export](#managed-telemetry-export).
{{< /c8y-admon-info >}}

### {{< company-c8y >}}-managed telemetry export {#managed-telemetry-export}

Depending on your {{< product-c8y-iot >}} environment, the AI Agent Manager also exports a trace of every agent run to an OpenTelemetry collector operated by {{< company-c8y >}}. {{< company-c8y >}} uses these traces to monitor the performance of AI agents, identify errors and technical issues, understand how the AI Agent Manager is used, and improve it. {{< company-c8y >}} deletes the traces after 14 days.

The traces include the prompts, responses, and tool call arguments and results of the agent runs. They are pseudonymized: the ID of the user who ran the agent is never exported, but each trace has the tenant ID and the trace ID, which is also stored in the [audit record of the run](/ai/observability/#where-the-records-are-stored) in your tenant. Prompts and tool results can still contain personal data, for example, if a user enters it in a prompt.

This export is independent of your own [OpenTelemetry export](#opentelemetry-export) and of its content setting.

To opt out of the {{< company-c8y >}}-managed telemetry export, set `telemetryOptOut` to `true` in the settings of the AI Agent Manager. This requires ADMIN permission for the permission type "AI agent":

```
PUT /service/ai/settings
{
  "telemetryOptOut": true
}
```

The opt-out is only available via the REST API. It does not affect your own OpenTelemetry export or the [**Observability**](/ai/observability/) page, which keep working.
