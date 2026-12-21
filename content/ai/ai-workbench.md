---
title: AI Workbench and code mode
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - ai
weight: 55
---

AI Workbench is a microservice that provides code mode for AI agents. In code mode, an agent writes and runs code against the {{< product-c8y-iot >}} APIs instead of calling a separate tool for every API operation. AI Workbench runs this code in an isolated sandbox and only returns the result to the agent.

AI Workbench is an MCP server with a single tool, `codemode`. In the AI Agent Manager, you add this tool to an agent as one or more [code modes](#using-code-mode-in-agents), each with its own selection of APIs and its own user approval. You can also connect to AI Workbench from any MCP-capable client.

![The codemode tool of AI Workbench on the Tools page](/images/agents/ai_workbench_codemode_tool.png)

### What is code mode? {#what-is-code-mode}

With classic tool calling, every tool call is a round trip to the LLM: the model calls a tool, receives the complete result into its context, and then decides on the next call. Tasks that need many steps or process large data sets therefore cost many round trips and many tokens.

In code mode, the agent writes a small asynchronous JavaScript function instead. The function finds the APIs the agent needs, calls them, and combines the results. Only the return value of the function goes back to the model. As a result, agents:

- Solve multi-step tasks with fewer round trips to the model.
- Use fewer tokens, because intermediate data stays in the sandbox.
- Produce more consistent results, especially when they work with large data sets or chain many API calls.

For example, to find the devices with an active critical alarm that run outdated firmware, the agent can run the following function in a single tool call:

```js
async () => {
  // A server-side query does the heavy lifting...
  const { alarms } = await c8y.getAlarmCollectionResource({
    status: 'ACTIVE', severity: 'CRITICAL', pageSize: 100,
  })
  const deviceIds = [...new Set(alarms.map(a => a.source.id))]

  // ...and code combines the APIs only for the small remainder.
  const outdated = []
  for (const id of deviceIds) {
    const mo = await c8y.getManagedObjectResource({ id })
    if (mo.c8y_Firmware?.version !== '4.2.0') {
      outdated.push({ id, name: mo.name, version: mo.c8y_Firmware?.version })
    }
  }
  return { outdated }
}
```

With classic tool calling, each of these API calls would be a separate round trip through the LLM.

### Available APIs {#available-apis}

Inside the sandbox, every API is available as a typed method, grouped in namespaces:

- `c8y`: The {{< product-c8y-iot >}} core REST API, for example, inventory, alarms, events, measurements, identity, device control, users, tenants, and audit logs. This namespace is always available.
- One namespace for each microservice in your tenant that provides an OpenAPI specification or an MCP server, for example, `dtm` for the Digital Twin Manager. If a microservice provides both, its MCP server is used.

Each method takes a single object as input: path, query, and header parameters are top-level keys, and the request payload is passed as `body`.

The agent discovers the available APIs at runtime with the following functions, which are also available in the sandbox:

- `codemode.describe()`: Lists the namespaces available in your tenant. `codemode.describe("<namespace>")` lists all methods of a namespace, and `codemode.describe("<namespace>.<method>")` shows the input and output types of a method.
- `codemode.search()`: Searches the methods by name, REST path, summary, and description.
- `docs.search()` and `docs.read()`: Search and read documentation topics, for example, the syntax of the inventory query language.

The description of the `codemode` tool explains this workflow to the model, so you don't need to describe it in the system prompt of your agents.

AI Workbench discovers the APIs of your tenant automatically and caches them for up to 30 minutes. After you subscribe to a new microservice, you can refresh the cache immediately with `POST /service/ai-workbench/refresh-apis`.

### Security and limits {#security-and-limits}

- The code runs in an isolated V8 sandbox without network access. Every API call passes through a single gate that adds the authentication of the user.
- API calls run with the permissions of the user who uses the agent or the MCP client. The code cannot access more data than the user, but it can change or delete data the user has access to.
- To discover the available APIs, AI Workbench uses its own service user with read permissions. This only determines which APIs are listed, not which data an agent can access.
- Each run is limited in runtime, CPU time, and the number of calls of APIs and discovery functions. The memory of the sandbox is limited as well. For the values, see [Quotas](/service-terms/quotas/#ai-agents).

{{< c8y-admon-important >}}
The [AI agent availability switch](/ai/control-panel/#ai-agent-availability) of the control panel blocks all agents of the AI Agent Manager, including their use of code mode. It does not block MCP clients that connect to AI Workbench directly. To prevent direct access, [disable the user](/standard-tenant/managing-users/#to-disableenable-a-user) that the external agent uses to connect.
{{< /c8y-admon-important >}}

### Prerequisites {#prerequisites}

The `ai-workbench` microservice must be available in your tenant. You can check this in the Administration application under **Ecosystem** > **Microservices**.

### Using code mode in agents {#using-code-mode-in-agents}

AI Workbench announces its MCP server in its microservice manifest. The AI Agent Manager discovers it automatically and lists it as the `ai-workbench` MCP server. No further configuration is required.

An agent runs code through its code modes. A code mode is the `codemode` tool under its own name, with its own selection of APIs and its own user approval. A text agent can have up to five code modes. A typical agent has two: one that only reads data and runs without approval, and one with full access that asks the user before each run. The agent then reads data and prepares a change without interrupting the user, and the user approves only the run that changes data.

When you add a code mode, you select one of the following types:

| Type | APIs | User approval |
|---|---|---|
| **Read all** | The read (GET) operations of the {{< product-c8y-iot >}} core REST API and of the APIs of all microservices. | **Never** |
| **Write all** | All operations of all APIs, including the tools of the MCP servers of microservices. | **Always** |
| **Custom** | The APIs that you select. | The option that you select, by default **Always**. |

**Read all** and **Write all** are made to work together:

- **Read all** also describes the operations that create, change, or delete data, marked as not available. The agent looks them up without asking the user and then calls them in a code mode that offers them.
- **Write all** asks the agent to describe each run and to rate its risk. The chat shows both when it asks the user to approve the run.

A code mode covers the APIs of your tenant, so the agent usually doesn't need the individual built-in tools for the same data. You can still combine code modes with other tools.

{{< c8y-admon-important >}}
The selection of APIs is not an access restriction. It sets which APIs the agent sees in a code mode, and the agent always acts with the permissions of the user who uses it. For details, see [Security and limits](#security-and-limits).
{{< /c8y-admon-important >}}

#### To add a code mode to an agent {#adding-a-code-mode}

1. Navigate to **AI Agent Manager** > **Agents** and open a custom text agent.
2. Open the **Code mode** tab.
3. Click **Add code mode**.
4. Select the type:
    - For **Read all** or **Write all**, click **Add code mode**.
    - For **Custom**, click **Next**, enter the settings of the code mode, and click **Next**. Then select the APIs and click **Add code mode**.
5. Click **Save**.

The **Code mode** tab lists the code modes of the agent with their title, name, user approval, and type. To change a code mode, expand it. To remove a code mode, click **Remove** on its row.

![The Code mode tab of an agent with two code modes and the settings of the second one](/images/agents/code_mode_tab.png)

If the tenant is not subscribed to the `ai-workbench` microservice, the tab shows "Code mode is not available", and the runs of an agent with code modes fail.

To try code mode without an agent, navigate to **AI Agent Manager** > **Tools**, select the `codemode` tool, and ask a question in the chat, for example, "How many devices are registered in my tenant?". Because the code can change data, you are asked to approve each run unless you select **Auto** below the message field.

#### Settings of a code mode {#code-mode-settings}

Each code mode has the following settings:

- **Title**: Optional. The chat shows the title instead of the name, for example, when the agent uses the code mode or asks the user to approve a run.
- **Name**: The name of the tool that the agent calls. The name is unique within the agent. It starts with a letter or an underscore and contains only letters, digits, underscores, and hyphens, with at most 64 characters.
- **User approval**: Whether the chat user approves a run before it starts: **Never**, **Ask**, or **Always**. For the meaning of each option, see [Approval options](/ai/tools-mcp/#approval-options). If you select **Never** for a code mode that can change data, the tab shows a warning.
- **Ask the agent to explain each call**: With **Description of what the code does** and **Risk level**, the agent adds a description and one of the risk levels low, medium, or high to each run. See [Runs of a code mode in the chat](#code-mode-runs-in-the-chat).
- **Description**: Tells the agent what the code mode is for. The placeholder `{{defaultDescription}}` stands for the description of the `codemode` tool, which explains to the agent how to use code mode. If you remove the placeholder, the agent gets only your text. To see the result, click **Preview: what the agent gets**.

#### Selecting the APIs of a code mode {#selecting-apis}

For a **Custom** code mode, and for every code mode that you expand in the **Code mode** tab, you select the APIs in one of two views:

- **Table**: The table lists the APIs that your tenant offers, grouped into **Cumulocity platform (c8y)** and **Microservices**. Select a whole group, an API such as `/alarm`, one of the columns **Read**, **Create**, **Update**, and **Delete**, or a single operation. For a microservice with an MCP server, select its tools.
- **JSON**: Shows the selection as it is stored with the agent. Use this view for selections that the table cannot show. An empty object means that the code mode sees all APIs.

The selection of **Read all** also covers the APIs that your tenant gets later. If you change it in the table, a fixed selection replaces it.

To let the agent read about the operations that you leave out, select **Describe unselected API operations to the agent**. The search of the code mode then also finds these operations, marked as not available. The agent cannot call them in this code mode. Use this option when another code mode of the agent offers these operations. Tools of MCP servers that you leave out are never described.

#### Runs of a code mode in the chat {#code-mode-runs-in-the-chat}

A chat shows each run of a code mode as a row with the title of the code mode, or its name if it has no title. To see the code and its output, expand the row.

If the code mode asks the agent to explain each call, the row also shows the description and the risk level of the run. This applies to all chats with agents, for example, the **Test** tab of an agent and the Assistant.

{{< c8y-admon-important >}}
The agent writes the description and the risk level itself, and nothing checks them against the code. They explain a run, but they do not prove that it is safe. Before you approve a run, expand the row and read the code.
{{< /c8y-admon-important >}}

#### Agents with the codemode tool {#agents-with-the-codemode-tool}

An agent that got the `codemode` tool in the **Tools** tab, before code modes existed, keeps working without changes. The **Code mode** tab shows the tool as the first code mode of the agent, with the name `codemode`, all APIs, and the user approval that the tool had. The **Tools** tab no longer lists the `codemode` tool.

#### Code modes in the REST API {#code-modes-rest-api}

If you configure agents through the REST API, set the code modes in the `codeModes` list of the agent. Each entry has a `name` and optionally a `title`, a `description`, an `approval` (`NEVER`, `ASK`, or `ALWAYS`, by default `ALWAYS`), the `callDetails` that the agent adds to each run (`description` and `risk`), and a `config` with the selection of APIs. An entry without `config` sees all APIs.

For example, the following code modes select the same APIs and user approval as the types **Read all** and **Write all**:

```json
{
  "codeModes": [
    {
      "name": "codemode_read",
      "title": "Read Cumulocity data",
      "approval": "NEVER",
      "config": {
        "namespaces": {
          "formatVersion": 1,
          "core": { "paths": ["GET:/**"] },
          "services": { "*": { "kind": "api", "paths": ["GET:/**"] } },
          "describeUnselected": true
        }
      }
    },
    {
      "name": "codemode_write",
      "title": "Change Cumulocity data",
      "approval": "ALWAYS",
      "callDetails": ["description", "risk"]
    }
  ]
}
```

In `config`, `core` selects operations of the {{< product-c8y-iot >}} core REST API, and `services` selects the APIs of microservices by their context path, with `*` for all other microservices. A path pattern is a path with an optional HTTP method in front, for example, `GET:/inventory/**`. `*` matches one path segment or a part of it, and `**` matches any number of segments. `excludedPaths` removes operations from the selection. The **JSON** view of a code mode shows the `config` of selections that you make in the table.

### Connecting MCP clients {#connecting-mcp-clients}

You can also use AI Workbench from MCP-capable clients outside of {{< product-c8y-iot >}}, for example, AI coding assistants or desktop chat applications. Use the following connection details:

- **URL**: `https://<your-tenant-domain>/service/ai-workbench/mcp`
- **Transport**: Streamable HTTP
- **Authentication**: An `Authorization` header with every request, either Basic authentication with your {{< product-c8y-iot >}} credentials or a Bearer token. With a session cookie only, the code runs, but its API calls fail.

Use a dedicated user for each external client, with only the permissions that the client needs. You can then disable this user without affecting other users.

For example, a configuration for an MCP client could look like this. The exact format depends on your client:

```json
{
  "mcpServers": {
    "cumulocity": {
      "type": "http",
      "url": "https://<your-tenant-domain>/service/ai-workbench/mcp",
      "headers": {
        "Authorization": "Basic <base64 of tenantId/username:password>"
      }
    }
  }
}
```

Besides the `codemode` tool, the server provides the prompt `code-mode-guide`, which explains the workflow and lists the namespaces available in your tenant.

{{< c8y-admon-info >}}
When you connect an external MCP client, the LLM of that client processes the data returned by code mode. The model configuration of the AI Agent Manager does not apply to such clients.
{{< /c8y-admon-info >}}

### Making your microservice available in code mode {#making-your-microservice-available}

If you develop your own microservice, you can make its API available in code mode:

- **OpenAPI specification**: Add the `openApiSpec` property to the manifest of your microservice. It contains the path of the OpenAPI specification relative to the microservice, for example, `"openApiSpec": "/v3/api-docs"`. For several specifications, use an array of objects with a `label` and a `path`. Each operation becomes a method named after its `operationId`, so use unique and descriptive operation IDs.
- **MCP server**: Expose an MCP server with the `exposeMcpServers` property of the manifest, using the transport type `http`. The tools of the server become available in code mode and in the AI Agent Manager, see [MCP servers](/ai/tools-mcp/#mcp-servers).

To hide an operation of your OpenAPI specification from code mode, add the vendor extension `x-workbench-exclude: true` to the operation.
