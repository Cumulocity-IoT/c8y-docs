---
title: AI Agent Manager and AI Workbench service-level agreement
layout: bundle
weight: 24
aliases:
  - /ai-agents-sla/
---

{{< c8y-admon-info >}}
AI Agent Manager and AI Workbench are currently in Public Preview. Preview features are not subject to a service-level agreement. The following text is for information purposes only.
{{< /c8y-admon-info >}}

This agreement is made between {{< company-c8y >}} ("Provider") and the Customer ("Customer") who uses the {{< product-c8y-iot >}} AI Agent Manager or {{< product-c8y-iot >}} AI Workbench (each a "Service", together the "Services") for running AI agents on Internet of Things ("IoT") data on Provider's cloud instances ("software-as-a-service", "SaaS").

### Service description

#### AI Agent Manager {#ai-agent-manager-service}

The [AI Agent Manager](/ai/aim-introduction/) consists of the AI Agent Manager microservice and the **AI Agent Manager** pages of the Administration application. It performs the following core functions:

* Stores the definitions of custom agents and provides the subscribed agents of applications.
* Runs agents on request through the [REST API](/ai/rest-api/) at `/service/ai/`. For each run, it sends the system prompt, the variables, the user prompt, and the tool results to the large language model ("LLM") provider configured by Customer and returns the response.
* Calls the tools assigned to an agent, including the built-in tools and the tools of [MCP servers](/ai/tools-mcp/#mcp-servers).
* Stores the model configuration of the tenant and the API keys of the LLM providers.
* Provides the [AI agent availability switch](/ai/control-panel/#ai-agent-availability) that blocks all agent runs of the tenant.

#### AI Workbench {#ai-workbench-service}

[AI Workbench](/ai/ai-workbench/) is a microservice that provides code mode for AI agents. It performs the following core functions:

* Provides a Model Context Protocol ("MCP") server at `/service/ai-workbench/mcp` with the `codemode` tool.
* Runs JavaScript code written by an agent in an isolated sandbox, with the permissions of the calling user, and returns the result.
* Discovers the APIs and MCP servers of the tenant, including those of subscribed microservices, and makes them available in the sandbox together with search in the documentation.

AI Workbench does not call an LLM. The AI Agent Manager or the MCP client that connects to AI Workbench provides the LLM.

This agreement defines the service level of {{< product-c8y-iot >}} Software-as-a-Service operated by {{< company-c8y >}}. {{< product-c8y-iot >}} Edge is outside the scope of this agreement. The Services provided to trial tenants, including the AI free trial, are outside the scope of this agreement.

### Customer responsibilities {#ai-customer-responsibilities}

Customer acknowledges the following Customer responsibilities. For details, see the [AI documentation](/ai/aim-introduction/).

* **LLM provider**: Customer selects the LLM provider and model, holds the contract with the LLM provider, and provides the API key. Customer is responsible for the availability, rate limits, cost, and data processing terms of the LLM provider. The LLM provider processes the data it receives, including prompts, variables, and tool results that contain IoT data, under its own terms and in locations other than the Data Storage Location of Customer's tenant. This processing is governed by the Data Processing Agreement between Customer and the LLM provider. Provider lists recommended providers in the [model configuration](/ai/control-panel/#model-configuration) without warranty for the provider or its models. Provider supports other LLM providers and custom or self-hosted endpoints without guarantee.
* **Verification of results**: Responses of LLMs are not deterministic and can be incomplete or incorrect. AI components always require human review ("human in the loop"). Customer is responsible for verifying agent responses and code results before acting on them, in particular before changing devices or data.
* **AI-generated code**: If Customer uses AI to generate code or scripts for use with the Services, including the code that agents write and run in code mode, Customer is responsible for validating and testing the code before execution to ensure fitness for purpose.
* **Permissions and approvals**: Agents and code runs act with the permissions of the calling user and can add, change, or delete data. Customer assigns the `ROLE_AI_AGENT_ADMIN` and `ROLE_AI_AGENT_READ` permissions, configures the approval of tool calls, and tests agents in a non-production environment.
* **Prompt injection**: Customer is responsible for sanitizing and validating input to system prompts, user prompts, and variables. The Services do not provide automatic protection against prompt injection. Refer to the [OWASP guidance on prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/).
* **Tools and MCP servers**: Customer is responsible for the MCP servers and microservices that Customer adds as tools, including their availability and behavior. Hosting of Customer microservices is subject to the [Microservice hosting service-level agreement](/service-terms/service-level/#microservices-sla).
* **Cost control**: Customer is responsible for limiting LLM usage, for example by setting the maximum output tokens, the maximum steps, and the timeout of each agent, and for monitoring the usage reported by the LLM provider. Customer uses the [AI agent availability switch](/ai/control-panel/#ai-agent-availability) to stop all agent runs immediately.
* **Inputs and contextual data**: Customer warrants that it holds all necessary rights, licenses, and permissions for the inputs and contextual data that Customer provides to agents, including prompts, variables, and tool results. Customer is responsible for third-party claims arising from unauthorized use of these inputs.
* **Personal data**: Customer ensures that inputs and contextual data provided to agents do not contain personal data as defined in Art. 4 GDPR.
* **Permitted use**: Customer does not use the Services for practices prohibited under Article 5 of the EU AI Act or for high-risk use cases as defined under Article 6 of the EU AI Act, unless the parties agree otherwise in a separate written agreement. The Services are intended for minimal-risk or limited-risk use cases only.
* **External MCP clients**: If Customer connects an MCP client outside of {{< product-c8y-iot >}} to AI Workbench, the LLM and the configuration of that client are Customer's responsibility. The AI agent availability switch does not block such clients. To prevent direct access, Customer unsubscribes the tenant from the AI Workbench microservice.

### Limitations and constraints {#ai-limitations-and-constraints}

Customer acknowledges the following limitations and constraints in using the Services:

* **LLM provider availability**: Outages, errors, rate limits, and slow responses of the LLM provider are outside the control of Provider and do not count against the service availability.
* **Response time**: Provider does not guarantee a response time for agent runs. The duration of a run depends on the model, the number of steps, the tools called, the number of MCP servers and tools assigned to the agent, and the LLM provider.
* **Response quality**: Provider does not guarantee the accuracy, completeness, or consistency of agent responses. LLM providers can change the behavior of a model without notice. Assigning a large number of tools to an agent can reduce the accuracy of tool selection and increase the usage of the LLM provider.
* **Subscribed agents**: The application that provides a subscribed agent defines its behavior.
* **Investigation of results**: Provider does not investigate individual agent responses or code results without evidence of a reproducible defect of the Services.
* **Data processing**: The processing of Customer data by the Services, including the logs and traces of agent runs, is subject to the Data Processing Agreement. This does not relax the restriction on personal data in [Customer responsibilities](#ai-customer-responsibilities).
* **Service quotas**: Customer acknowledges the existence of hard and soft quotas for agent runs and code runs, as detailed in [Service quotas](/service-terms/quotas/#ai-agents). The Services stop or reject requests that exceed a hard quota. Exceeding a soft quota can lead to a reduced service level.

### Service availability {#ai-service-availability}

{{< company-c8y >}} is committed to providing reliable service. The service availability targets for the Services are as follows:

| Deployment type                                 | Availability |
| ----------------------------------------------- | ------------ |
| Starter (Shared Cloud)                          | 95.00%       |
| Shared Cloud                                    | 99.00%       |
| Standard Dedicated Environment                  | 99.00%       |
| Advanced Dedicated Environment                  | 99.90%       |
| Advanced Dedicated Environment - Non-production | 95.00%       |

Service availability is calculated as outlined in the [platform's service availability section](/service-terms/service-level/#service-availability). Service availability of the Services is reported for information purposes and is not subject to service credits.

### Support and maintenance {#ai-support-and-maintenance}

Support and maintenance are provided as outlined in the [Platform service-level agreement](/service-terms/service-level/#support-and-maintenance).

Support can answer questions about the configuration of agents, providers, tools, and code mode. Support does not cover prompt design, the quality of model responses, or troubleshooting of Customer's LLM provider account.
