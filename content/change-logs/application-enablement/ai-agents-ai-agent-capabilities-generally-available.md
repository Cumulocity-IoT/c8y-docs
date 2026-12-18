---
date: 'TODO: GA announcement date (January 2027)'
title: AI agent capabilities are now generally available
product_area: Application enablement & solutions
change_type:
  - value: change-inv-3bw8e
    label: Announcement
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: 'TODO: ticket'
version: 'TODO: GA version'
---
{{< company-c8y >}} is pleased to announce that AI agent capabilities are now generally available. They were previously in Public Preview.

With AI agent capabilities, agents work with the data of your tenant. Users ask the Assistant questions in plain language, you build your own agents for your use cases, and your applications call agents through a REST API. All agents use the large language model (LLM) that your administrator configures, and their tools access your data with the permissions of the user who runs the agent.

Key capabilities include:

- The Assistant, a context-aware AI chat in the header of Cockpit and other applications. It answers questions with data from your tenant and from the {{< product-c8y-iot >}} documentation, and it changes data on your request.
- Agents that you create, test, and manage in the Administration application: text agents that answer in a chat, and object agents that return JSON that matches a schema you define.
- Customization of the agents that applications provide, with your own instructions and tools.
- Built-in tools for the data of your tenant, and custom tools through Model Context Protocol (MCP) servers.
- Code mode, in which an agent writes and runs code against the APIs of your tenant in an isolated sandbox. Multi-step tasks need fewer round trips to the model and fewer tokens. MCP clients outside of {{< product-c8y-iot >}}, such as AI coding assistants, can use code mode as well.
- Tool approval per tool, so that a user approves or denies a call before the tool runs.
- A model configuration for the tenant, with Anthropic, OpenAI, Google Gemini, and Azure OpenAI as tested providers, and a different provider or model for single agents where needed.
- The AI circuit breaker, which turns off all AI agents of the tenant at once.
- An audit trail of every agent run and its tool calls, and an export of traces to your own OpenTelemetry collector.
- A REST API to call and manage agents from your own applications.

AI agent capabilities are available in tenants for which they have been activated. AI agent capabilities are activated for all tenants on the shared instance at eu-latest.cumulocity.com. To activate AI agent capabilities for a tenant on another instance, contact [product support](/additional-resources/contacting-support/). Tenants that enabled AI agent capabilities during the Public Preview keep their access for 6 months after this announcement. After that, these tenants must also contact product support to keep their access.

AI agent capabilities no longer appear under **Manage preview features** in the Administration application.

To use AI agents, an administrator adds a model configuration with the API key of your LLM provider in the [control panel](/ai/control-panel/#model-configuration). Without a model configuration, {{< product-c8y-iot >}} never connects to an external LLM provider.

For details, see [Agentic AI capabilities overview](/ai-intro/ai-overview/).
