---
weight: 10
title: Tools
layout: redirect
---

Tools are actions that AI agents perform to access data or execute operations. They enable agents to interact with {{< product-c8y-iot >}} and external systems beyond just generating text responses.

![Default tools can be tested in the detail view](/images/agents/mcp_tool_details.png)

### What are tools? {#what-are-tools}

A tool is a function that an agent calls during a conversation to:

- Query device data or measurements.
- Retrieve information from {{< product-c8y-iot >}} APIs.
- Execute operations or commands.
- Access external services or databases.

When you ask an agent a question that requires data, the agent determines which tools to use, calls them with appropriate parameters, and incorporates the results into its response.

**Example conversation:**

User: "What is the current temperature of device 12345?"

Agent process:

1. Recognizes it needs device data.
2. Calls the "get device measurements" tool with device ID 12345.
3. Receives the measurement data.
4. Formulates a natural language response: "The current temperature is 23.5°C."

### Using and testing built-in {{< product-c8y-iot >}} tools {#builtin-tools}

The AI Agent Manager provides default tools for accessing {{< product-c8y-iot >}} data. They are provided by the `cumulocity-default` MCP server and include, among others:

- **Inventory**: Search, retrieve, create, update, and delete managed objects such as devices, and list their child objects.
- **Measurements**: Find the supported series of a device, retrieve measurements, and create measurements.
- **Alarms and events**: Raise and list alarms and events, and update the status of alarms.
- **Operations**: Execute and list operations, and request device actions such as a restart, a shell command, or a log file.
- **API requests**: Send GET requests to the {{< product-c8y-iot >}} REST API.
- **Further tools**: Read and update tenant options, send emails, read the {{< product-c8y-iot >}} documentation, and call other agents.

{{< c8y-admon-important >}}
These tools access and also change the data that the executing user has access to. Test such tools in a testing environment.
{{< /c8y-admon-important >}}

These tools are available automatically and require no additional configuration. They always use the authorization of the current user and therefore cannot access more data than the user accesses. However, be aware that they change or delete data.

To give an agent access to the complete API of your tenant without a separate tool for each operation, add a code mode of AI Workbench to the agent. For details, see [Using code mode in agents](/ai/ai-workbench/#using-code-mode-in-agents).

### Testing tools {#testing-tools}

To test a tool:

1. Navigate to **AI Agent Manager** > **Tools**. The list shows all tools of all configured MCP servers, with the name of the MCP server as a tag.
2. Select a tool. The details show the description of the tool.
3. Optionally, click **Show details** to see the tool properties, such as its parameters, and the MCP server that provides the tool.
4. Enter a message in the chat to test the tool. A test agent calls the tool and shows the results.

Before you test, select under **User approval when testing this tool** whether the test agent asks for your approval before calling the tool: **Never**, **Ask**, or **Always**. It starts at the option the tool gets when you assign it to an agent. For the meaning of each option, see [Requiring user approval](#user-approval).

### Assigning tools to agents {#assigning-tools}

To enable an agent to use tools:

1. Navigate to **AI Agent Manager** > **Agents** and open the agent.
2. Navigate to the **Tools** tab.
3. Browse or search the available tools.
4. Select the tools the agent needs.
5. Click **Save**.

The agent now accesses these tools during conversations when needed. Each tool gets a user approval option that depends on what it declares, see [Setting user approval for a tool](#setting-user-approval).

The **Tools** tab does not list the `codemode` tool of AI Workbench. To let an agent run code, add a code mode in the **Code mode** tab, where you also set its user approval. For details, see [Using code mode in agents](/ai/ai-workbench/#using-code-mode-in-agents).

{{< c8y-admon-info >}}
Object agents cannot use custom tools. They use tools internally to structure their responses according to the defined schema.
{{< /c8y-admon-info >}}

### Requiring user approval {#user-approval}

Before an agent calls a tool, it can pause and ask the chat user to approve the call. The user sees the tool and its parameters, and approves or denies the call. This lets a person check calls that change data or contact external systems before they run.

User approval is required by default. A tool call runs without approval only when the tool declares that it only reads data and doesn't contact external systems, or when the agent configuration explicitly turns approval off for the tool.

#### What tools declare about themselves {#tool-declarations}

The developer of an MCP server can describe what each tool does, as hints defined by the [Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28/schema#tool-annotations). In the **Tools** tab of an agent, each tool shows these hints as tags:

| Tag | Meaning |
|---|---|
| **Read-only** | The tool only reads data. |
| **Changes data** | The tool adds or changes data but doesn't delete or overwrite it. |
| **Destructive** | The tool may delete or overwrite data. |
| **External systems** | The tool may contact systems outside {{< product-c8y-iot >}}, for example to send an email. |
| **Not declared** | The tool declares nothing, so it counts as both **Destructive** and **External systems**. |

A hint the tool doesn't declare counts as the riskier option:

- A tool that doesn't declare that it is read-only counts as changing data.
- A tool that doesn't declare that it is non-destructive counts as destructive.
- A tool that doesn't declare that it stays inside {{< product-c8y-iot >}} counts as contacting external systems.

{{< c8y-admon-important >}}
The MCP server that provides a tool also provides its hints. {{< product-c8y-iot >}} can't verify them. Assign tools only from MCP servers you trust.
{{< /c8y-admon-important >}}

#### Approval options {#approval-options}

For each tool, an agent uses one of the following options:

| Option | Behavior |
|---|---|
| **Never** | The tool runs without asking for approval, even when it changes data. The chat's **Auto** and **Manual** modes have no effect. |
| **Ask** | The chat user approves calls to the tool, also when the tool is **Read-only**. With **Auto** in the chat, calls run without asking. |
| **Always** | The chat user approves every call to the tool, even with **Auto** in the chat or after approving the tool earlier in the conversation. |

#### Setting user approval for a tool {#setting-user-approval}

When you assign a tool to an agent, it gets an option based on its hints:

- **Always** if the tool may be **Destructive** or contact **External systems**. This includes tools that declare nothing.
- **Ask** if the tool changes data but isn't destructive and doesn't contact external systems.
- **Never** if the tool is **Read-only** and doesn't contact external systems.

The **Tools** tab shows the option under **User approval** on the tool's row.

![The Tools tab of an agent shows the tags and the user approval option of each tool](/images/agents/tools_user_approval.png)

To set user approval for a tool yourself:

1. Navigate to **AI Agent Manager** > **Agents** and open the agent.
2. Navigate to the **Tools** tab.
3. On the tool's row, select **Override** next to **User approval**.
4. Select **Never**, **Ask**, or **Always**.
5. Click **Save**.

To go back to the option the tool got when it was assigned, clear **Override**.

When you save an agent configured through the REST API with the deprecated `needsApproval` or `approvalPolicy` settings, the **Tools** tab replaces them with an option per tool. Tools covered by `needsApproval` get **Always**.

#### User approval in the chat {#user-approval-in-the-chat}

Below the message field of a chat, users select how approval requests are handled. With **Manual**, the user approves each call. With **Auto**, calls of tools set to **Ask** run without asking. Calls of tools set to **Always** still ask for approval every time, even with **Auto**.

![A chat waits for the user to approve or deny a tool call](/images/agents/chat_tool_approval.png)

#### Agents configured through the REST API {#user-approval-rest-api}

In the agent configuration, each entry in the `tools` list of an MCP server is either a tool name or an object with the tool name and its `approval`: `NEVER`, `ASK`, or `ALWAYS`. For example, `{ "name": "cumulocity-delete-managed-object", "approval": "ALWAYS" }`. The `needsApproval` field is deprecated. Use `"approval": "ALWAYS"` instead.

A tool without `approval` requires approval for every call, unless the tool declares that it only reads data and doesn't contact external systems. This also applies to agents configured without any approval settings, and to MCP servers whose entry lists no tools and so grants all of them. If you maintain the MCP server, declare a tool that only reads data and stays inside {{< product-c8y-iot >}} with `{ "readOnlyHint": true, "openWorldHint": false }`, so it runs without approval. The tools API returns the hints of each tool.

Applications that call an agent through the REST API must handle approval requests: the agent stops at the tool call and returns a `tool-approval-request`. To continue, the application sends the conversation again, including the user's decision. To receive and answer approval requests, send the request with `fullResponse=true`. Without it, a text agent that waits for approval returns HTTP 409 with the pending approvals.

With `fullResponse=true`, the content of the last step contains a part with the type `tool-approval-request`, with the `approvalId` and the planned tool call, and each step contains the messages of the response in `response.messages`. To answer, send the conversation again in `messages`, with the messages of the response and a message with the role `tool` that contains a part with the type `tool-approval-response` for each approval request:

```
POST /service/ai/agent/text/{agent-name}?fullResponse=true
{
  "messages": [
    { "role": "user", "content": "Acknowledge the alarm 1752." },
    {
      "role": "assistant",
      "content": [
        { "type": "tool-call", "toolCallId": "toolu_123", "toolName": "cumulocity-update-alarm-status", "input": { "id": "1752", "status": "ACKNOWLEDGED" } },
        { "type": "tool-approval-request", "approvalId": "aitxt-abc123", "toolCallId": "toolu_123" }
      ]
    },
    {
      "role": "tool",
      "content": [
        { "type": "tool-approval-response", "approvalId": "aitxt-abc123", "approved": true }
      ]
    }
  ]
}
```

Set `approved` to `false` to deny the call, and optionally add a `reason`. The agent then receives the denial and the reason as the result of the tool call and continues without the tool. The agent can call further tools that require approval in the same run, so repeat these steps until the response contains no more approval requests.

### Best practices {#best-practices}

- **Tool selection**: Assign only the tools an agent actually needs. Too many tools confuse the agent and increase processing time.

- **Performance**: Tools that take a long time to execute slow down agent responses. Optimize tool performance or use caching where appropriate.

- **User approval**: Keep **Always** for tools that change important data or contact external systems. Use **Never** only for tools that can't do harm, such as read-only tools that stay inside {{< product-c8y-iot >}}.
