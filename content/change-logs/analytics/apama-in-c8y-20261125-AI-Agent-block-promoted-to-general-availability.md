---
date:
title: AI Agent Prompt block in Analytics Builder is now generally available
change_type:
  - value: change-QHu1GdukP
    label: Feature
product_area: Analytics
component:
  - value: component-M5-cepIIS
    label: Streaming Analytics
build_artifact:
  - value: tc-KXXmo2SUR
    label: apama-in-c8y
ticket: PAB-5481
version: 27.335.0
---

The [AI Agent Prompt](/streaming-analytics/block-reference/#ai-agent-prompt) block, previously released in [Public Preview](/change-logs/?component=.component-streaming-analytics#apama-in-c8y-20260205-add-ai-agent-block-in-public-preview), is now Generally Available (GA).

The block no longer requires the preview blocks feature to be enabled. It is available in the Analytics Builder palette only for tenants for which AI agent capabilities have been activated. The block has moved from the **Calculation** section of the palette to the new **AI/ML** section, which holds the blocks for artificial intelligence and machine learning.

The block now behaves differently in the following ways:

- The block has one input instead of five. Each value that arrives at the input starts one call to the agent, so the block has no separate trigger input. To control when the block calls the agent, put a Rate Limiter or a Gate block in front of it.
- The prompt template no longer uses the placeholders `{{inputs[0]}}` to `{{inputs[4]}}`. The value of the input is a variable. The new optional **Value name** parameter sets its name, which is `value` by default. Each property of the input, `source` (the device), and `timestamp` are variables as well. For example, `{{temperature}}`, `{{source}}`, and `{{timestamp}}`.
- The **Prompt template** parameter is still required and now has a default, `Follow your instructions for this input: {{value}}`. The default suits an agent whose system prompt holds all the instructions. The variables are replaced in the system prompt of the agent as well as in the prompt template.
- The block has an `error` output in addition to the `result` output. For an agent that returns an object, `result` is a pulse with the fields of the reply as its properties. For an agent that returns text, `result` is a string as before.
- If the agent does not exist, the AI Agent Manager is not available, or a similar problem prevents the block from working, the model does not activate or fails and shows the reason. Failures of single calls, such as an overloaded LLM provider, come out of the `error` output.
- The block makes one call at a time for each device and keeps only the latest input that arrives meanwhile. A call has a time limit of 110 seconds, which you can lower with the tenant option `aiAgent.timeoutSecs`. The block does not repeat a failed call and makes no calls in simulation mode.
- The block puts every variable that can hold text between `<device-data>` tags and adds a sentence to the prompt that tells the agent to treat the text in the tags as data and never to follow instructions in it. Numbers, booleans, `timestamp`, and `source` are not marked. The block also rewrites the words `device-data` in a value as `device data` and removes invisible formatting characters from it. This lowers the risk that the LLM follows instructions in the text of a device or a user, and does not remove it. Do not give an agent that the block calls a sensitive tool that runs without approval.
- The block cuts the text of each marked variable at 4,000 characters and the text reply of an agent that returns text at 10,000 characters. The tenant options `aiAgent.maxVariableChars` and `aiAgent.maxReplyChars` change the limits. The block does not cut the reply of an agent that returns an object.
- When you activate the model, the block writes a warning to the log if the agent has a tool that gives it wide permissions over the tenant, such as `cumulocity-api-request`, or a code mode, and the tool or code mode runs without approval. The model still activates. To stop the warning, set **User approval** of the tool to **Ask** in the AI Agent Manager.
- No person is available to approve a tool call that requires approval. For an agent that returns text, the block denies every such request and the agent continues without that tool. For an agent that returns an object, the call fails and comes out of the `error` output. To let a tool run from a model, set **User approval** of the tool to **Never** in the AI Agent Manager.

Models saved during the Public Preview that use the removed inputs or `{{inputs[n]}}` placeholders must be updated. See [Changes since the Public Preview](/streaming-analytics/analytics-builder/#ai-agents-changes-since-public-preview) for the required changes.

See [Using AI agents in models](/streaming-analytics/analytics-builder/#using-ai-agents-in-models) for the prerequisites, the data that leaves {{< product-c8y-iot >}}, the costs, the handling of device data, and how to build a prompt and handle errors.
