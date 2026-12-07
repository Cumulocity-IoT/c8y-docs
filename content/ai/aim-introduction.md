---
title: Introduction
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - ai
weight: 10
aliases:
  - /ai/rest-api/
helpcontent:
- label: aim-introduction
  title: AI Agent Manager
  content: "The AI Agent Manager enables you to create and manage AI agents — intelligent assistants that help users interact with your IoT data and systems through natural language conversations. Instead of building custom AI integrations from scratch, you configure pre-built agents that understand your specific use cases and have access to the tools they need.

  
  An AI agent consists of three main components: a system prompt that defines the agent's role and expertise, tools that perform actions such as querying device data or triggering operations, and an AI provider which is the underlying AI model that powers the agent. Once configured, users interact with agents through natural language without needing to know technical details.

  
  You create specialized assistants for specific use cases like equipment monitoring or device troubleshooting. Connect agents to Cumulocity IoT data through built-in tools or extend them with custom tools via MCP servers. The built-in test interface shows you what tools the agent is calling and how it reasons.

  
  The AI Agent Manager has four pages in the navigator: **Control panel**, **Agents**, **Tools**, and **Observability**. In the control panel, you turn all AI agents on or off for your tenant and configure the default provider, model, and API key. On the **Observability** page, you review every agent run and its tool calls.

  
To get started, open **AI Agent Manager** > **Control panel** in the Administration application and add a model configuration. Tested providers include Anthropic, OpenAI, Google Gemini, and Azure OpenAI. Use **Test configuration** to validate your settings before saving them. Without a model configuration, the Cumulocity platform is never connected to any external Large Language Model (LLM) provider."
---


{{< c8y-admon-preview >}}
The feature is currently in Public Preview and might change or is not feature complete. While we try to keep changes as low as possible, breaking changes and feature removals happen. To enable the feature, open the right drawer (by clicking on your username initials) in the Administration application and select **Manage preview features**. Then activate the toggle next to **AI Agent Manager**.
{{< /c8y-admon-preview >}}

The AI Agent Manager is the part of the [agentic AI capabilities](/ai-intro/ai-overview/) of {{< product-c8y-iot >}} in which you build, govern, and monitor AI agents.

The AI Agent Manager enables you to create and manage AI agents—intelligent assistants that help users interact with your IoT data and systems through natural language conversations. Instead of building custom AI integrations from scratch, you configure pre-built agents that understand your specific use cases and have access to the tools required to be helpful.

![Testing an agent in the AI Agent Manager](/images/agents/testing_an_agent.png)

### What is an AI agent? {#what-is-an-ai-agent}

An AI agent is a configured AI assistant with a specific purpose and behavior. Each agent consists of:

- **System prompt**: Defines the agent's role, personality, and expertise (for example, "You are a factory monitoring assistant").
- **Tools**: Actions the agent performs, such as querying device data, triggering operations, or accessing custom services.
- **AI provider**: The underlying AI model (such as Claude, GPT, or others) that powers the agent.

Once configured, users interact with agents through natural language without needing to know technical details about APIs or system prompts.

An agent is a configuration in the AI Agent Manager, not code that you write or deploy.

### How an agent run works {#how-an-agent-run-works}

An agent works in a loop. The AI Agent Manager runs this loop, and the model decides in each step what to do next:

1. The AI Agent Manager loads the agent, which means its system prompt, its model configuration, and the descriptions of its tools.
2. It sends the system prompt, the conversation, and the tool descriptions to the model.
3. The model either answers or requests one or more tool calls.
4. For each tool call, the AI Agent Manager calls the tool with the permissions of the user and adds the result to the conversation. If the tool requires approval, the user approves or denies the call first.
5. Steps 2 to 4 repeat until the model gives its final answer or the run reaches the maximum number of steps.

Note the following:

- The model never runs anything itself. It only states which tool to call with which arguments. The AI Agent Manager calls the tool.
- The model keeps nothing between the steps. Each step sends the complete conversation again, including all tool results so far. Runs with many steps therefore use many tokens. [Code mode](/ai/ai-workbench/#what-is-code-mode) reduces the number of steps.
- An agent only does what its tools allow. For example, an agent only runs code if it has a tool for it, such as `codemode`.
- By default, a run stops after 40 steps. To change the limit, see [Common settings](/ai/agents/#ai-agent-common-settings).
- With streaming, the text and the tool calls reach the user interface while the run is still in progress.

For how agents, tools, and the LLM provider fit together, see [Architecture and capability overview](/ai-intro/ai-overview/#architecture-and-capability-overview).

### What you do with AI agents {#what-you-do-with-ai-agents}

- **Create specialized assistants**: Configure agents for specific use cases like equipment monitoring, predictive maintenance analysis, or device troubleshooting. Each agent has its own expertise and access to relevant data.

- **Add tools and capabilities**: Connect agents to {{< product-c8y-iot >}} data through built-in tools or extend them with custom tools via MCP (Model Context Protocol) servers. This allows agents to query device data, retrieve measurements, or trigger actions. For each tool, you set whether a user approves its calls before the tool runs.

- **Test and refine**: Use the built-in test interface to interact with your agents and see how they respond. The test interface shows you exactly what tools the agent is calling and how it reasons about your questions.

- **Provide conversational interfaces**: Once configured, agents maintain conversations with context, using variables to personalize responses and access to tools to fetch real-time data.

- **Manage AI providers**: Configure the default provider and model for all agents in the control panel and override them for specific agents. The system supports multiple providers including OpenAI, Anthropic, Google, and others, abstracting away the complexity of working with different APIs.

- **Control AI usage**: Turn off all AI agents in your tenant at once with the AI circuit breaker in the control panel, for example, to stop AI activity immediately.

- **Monitor AI usage**: Review every agent run with its tool calls, duration, token usage, and user in an audit trail, and export traces of the runs to your own OpenTelemetry collector.

### Navigating the AI Agent Manager {#navigating-the-ai-agent-manager}

Once the preview feature is enabled, the **AI Agent Manager** appears as its own entry in the navigator of the Administration application. It contains the following pages:

- **Control panel**: Turn all AI agents on or off for your tenant, configure the default provider, model, and API key, and set up the OpenTelemetry export. This page is only visible to users with ADMIN permission for the permission type "AI agent". See [Control panel](/ai/control-panel/).
- **Agents**: Browse, create, configure, and test agents. See [Agents](/ai/agents/).
- **Tools**: Browse and test the available tools and configure MCP servers. See [Tools and MCP](/ai/tools-mcp/).
- **Observability**: Review the agent runs of your tenant and their tool calls. See [Observability](/ai/observability/).

If AI agents are disabled in the control panel, the **Agents** and **Tools** pages are hidden. The **Observability** page remains available.

### Getting started by configuring a model {#getting-started-by-configuring-a-global-provider}

{{< c8y-admon-important >}}
Without a model configuration (global provider), the {{< product-c8y-iot >}} platform is never connected to any external Large Language Model (LLM) provider, even if the list already shows subscribed agents.
{{< /c8y-admon-important >}}

Start by configuring the default provider and model in the control panel. This model configuration, also called the global provider, is used by default on each agent interaction as long as the agent does not define another provider or model in its local provider configuration.

1. Navigate to **AI Agent Manager** > **Control panel**.
2. In the **Model configuration** section, click **Add configuration**.
3. Select a provider. The tested providers are:
   - Anthropic
   - OpenAI
   - Google Gemini (**Google Generative AI**)
   - Azure OpenAI

   Additional providers are supported but not tested by the {{< product-c8y-iot >}} team. They work without guarantee. The same applies to open-source models based on the OpenAI API, which are supported by selecting **Custom/self-hosted** and entering the base URL of the endpoint.
4. Enter the model to use.
5. Add an API key provided by your provider. This is securely stored inside the platform and cannot be read afterwards.
6. Add provider-specific settings in the **Custom provider settings** editor, if necessary.
7. Click **Test configuration**. The provider responds to a short test prompt if the configuration is correct.
8. Click **Save**.

For details on all fields, see [Model configuration](/ai/control-panel/#model-configuration).

You can also validate your configuration by creating a new agent:

1. Navigate to **AI Agent Manager** > **Agents**.
2. Click **Add agent** in the action bar, keep the generated name, and click **Add agent**. The new agent opens with the **Test** tab selected.
3. Write "Hello world" and send the message.
4. The agent responds with a hello message.

If successful, your provider is correctly configured, and you can start to use and test AI agents. Next, learn more about subscribed agents, object agents, local providers, and MCP tools:
 - Learn how to turn AI agents on or off and manage the model configuration in the [control panel](/ai/control-panel/).
 - Learn what [subscribed agents](/ai/agents/#what-are-subscribed-agents) are and how you can override them.
 - Understand the difference between an [object and a text agent](/ai/agents/#text-and-object-agents).
 - See how you can leverage [local providers](/ai/agents/#local-providers) to overwrite the provider or model of a global provider.
 - Understand the available [tools and how you can extend them with MCP](/ai/tools-mcp/).
 - Let agents work with the complete API of your tenant in [code mode with AI Workbench](/ai/ai-workbench/).
 - Monitor agent runs on the [**Observability**](/ai/observability/) page and export them to your own collector with the [OpenTelemetry export](/ai/control-panel/#opentelemetry-export).
 - You can also manage agents programmatically via the REST API of the AI Agent Manager for integration into your own applications and workflows. Its OpenAPI specification is available in each tenant at `/service/ai/api-json`. 
