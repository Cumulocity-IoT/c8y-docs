---
weight: 66
title: AI/ML
layout: redirect
---

This category contains the following blocks:

<table>
<colgroup>
<col style="width: 30%; text-align: start;">
<col style="width: 70%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Block Name</th>
<th scope="col">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="#ai-agent-prompt">AI Agent Prompt</a></td>
<td><span>This block calls an AI agent of the AI Agent manager once for each activation of its input, and produces the agent's reply as output.</span>
</td>
</tr>
<tr>
<td><a href="#onnx">ONNX</a></td>
<td><span>Executes an ONNX model with named inputs and outputs.</span>
</td>
</tr>
</tbody>
</table>

### AI Agent Prompt

`apama.analyticsbuilder.blocks.AIAgent`

<p>This block calls an AI agent of the AI Agent manager once for each activation of its input, and produces the agent's reply as output.</p>
<p>The prompt is the prompt template. Its variables are replaced by the value of the input (named by the value name, which is value by default), by each property of the input, by <tt>source</tt> (the device) and by <tt>timestamp</tt> (the time of the activation, in ISO 8601 format). For example, the template <tt>Device {{source}} reported {{temperature}} at {{timestamp}}.</tt> works when the value name is <tt>temperature</tt>. A property whose name contains anything other than letters, digits and underscores is not sent. To control when the agent is called, put a Gate or a Rate Limiter in front of this block.</p>
<p>Every variable that is not a number or a boolean can hold text from a device or a user. The block puts it between <tt>&lt;device-data&gt;</tt> tags, rewrites the name <tt>device-data</tt> in the text as <tt>device data</tt> (also with other letter case, with white space, another dash or an underscore for the hyphen, with combining marks in it, and in part of a tag), removes invisible format characters (such as zero width spaces and direction marks) and control characters from the text, except tab and line breaks, and the zero width joiners that ordinary text uses, and adds a sentence to the end of the prompt that tells the agent to treat the text in the tags as data. It sends at most 4000 characters of each such variable and outputs at most 10000 characters of the reply of a text agent, unless the tenant options <tt>aiAgent.maxVariableChars</tt> and <tt>aiAgent.maxReplyChars</tt> in the category <tt>analytics.builder</tt> set other limits, up to 100000 and 1000000. The reply of an object agent is not cut. A warning in the log says that a text was cut.</p>
<p>For a text agent, the result is the reply as a string. For an object agent, it is a pulse whose properties are the fields of the reply. If a call fails for a temporary reason, such as an overloaded LLM provider, the error output has a pulse with the properties <tt>message</tt>, <tt>agentName</tt> and, where there is one, <tt>status</tt>, <tt>code</tt> and <tt>retryAfterSecs</tt>. Whether or not that output is connected, the failure is logged as a warning. A failure that persists, for example an agent that no longer exists, fails the model. A call is not repeated if it fails.</p>
<p>Each call costs money, so the block limits them. There is one call at a time for each device, and at most 4 calls at a time for all the devices and models of the tenant. An input that arrives while a call for its device is running, or is waiting for its turn among the 4, waits, and only the latest waiting input is sent when the call ends, so the inputs that it replaces are lost and produce no result or error. A call that takes longer than the time limit after its request is sent is a failure, with the error code TIMED_OUT: the time that a call waits for its turn does not count. The time limit is 110 seconds, unless the tenant option <tt>aiAgent.timeoutSecs</tt> in the category <tt>analytics.builder</tt> sets it to a number of seconds from 1 to 110. The block makes no calls in a simulation, and then produces no output.</p>
<p>The agent is checked when the model is activated. The model fails to activate if the AI Agent manager is not available, the agent does not exist or has no provider, the kill switch is on, an object agent has no schema, or the agent stores its own prompt, variables or messages. Tools of the agent that need approval cannot be approved, as nobody is there. A text agent goes on without them, because they are denied. A call of an object agent fails when the agent calls one of them, with the error code TOOL_APPROVAL_REQUIRED. For unattended use, set <tt>approval</tt> to <tt>NEVER</tt> in the entry of the tool in the agent, except for a tool that can read any URL or any tenant option, change a tenant option or call another agent: remove such a tool from the agent, or accept that the call fails. A warning in the log names the tools of the agent that can read any URL or any tenant option, change a tenant option or call another agent, and the code modes, if they run or may run without approval. For a text agent it says how to set the approval of the tools to ask, so that the block denies them. For an object agent it says that the call fails then, and that the tool is better removed from the agent.</p>
<p><b>Warning:</b> Text from devices, such as the text of an alarm, can contain instructions for the LLM. Put each variable in the prompt as a named value, never as the whole prompt. The block marks the values with &lt;device-data&gt; tags, which lowers the risk and does not remove it. The tools of the agent run with the permissions of the Streaming Analytics service user and nobody approves them, so give the agent read-only tools only. Do not connect the reply to a block that changes data or sends a message without a check.</p>
<p><b>Note:</b> This block produces its output asynchronously after the input activation completes. If you wire this output alongside outputs from other blocks into the same downstream block, they will trigger that block in separate activations rather than being processed together.</p>


#### Parameters {#ai-agent-prompt-parameters}

<table>
<colgroup>
<col style="width: 15%; text-align: start;">
<col style="width: 50%; text-align: start;">
<col style="width: 25%; text-align: start;">
<col style="width: 10%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Description</th>
<th scope="col">Type</th>
<th scope="col">Notes</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Agent name</th>
<td><span>The agent to use in the AI Agent manager.</span>
</td>
<td><span>string</span>
</td>
<td></td>
</tr>
<tr>
<th scope="row">Prompt template</th>
<td><span>The prompt to send to the agent. It must not be empty. The variables {{value}}, {{source}}, {{timestamp}} and one for each property of the input are replaced by their values in the prompt. The block marks the text that comes from a device with &lt;device-data&gt; tags.</span>
</td>
<td><span>string</span>
</td>
<td><span>Default: Follow your instructions for this input: {{value}}</span></td>
</tr>
<tr>
<th scope="row">Value name</th>
<td><span>The name of the prompt variable that holds the value of the input. If not set, it is value. The name can contain only letters, digits and underscores, and must not be source or timestamp.</span>
</td>
<td><span>string</span>
</td>
<td><span>Optional</span>
</td>
</tr>
</tbody>
</table>

#### Input Port Details {#ai-agent-prompt-inputs}

<table>
<colgroup>
<col style="width: 15%; text-align: start;">
<col style="width: 60%; text-align: start;">
<col style="width: 25%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Description</th>
<th scope="col">Type</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Input</th>
<td><span>The value to send to the agent, and its properties. The value is in the variable named by the value name, each property in one of its own name.</span>
</td>
<td><span>any</span>
</td>
</tr>
</tbody>
</table>

#### Output Port Details {#ai-agent-prompt-outputs}

<table>
<colgroup>
<col style="width: 15%; text-align: start;">
<col style="width: 60%; text-align: start;">
<col style="width: 25%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Description</th>
<th scope="col">Type</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Result</th>
<td><span>The reply of the agent. For a text agent, the text of the reply. For an object agent, a pulse whose properties are the fields of the reply.</span>
</td>
<td><span>any</span>
</td>
</tr>
<tr>
<th scope="row">Error</th>
<td><span>A pulse for a call that failed for a temporary reason. Its properties are <tt>message</tt>, <tt>agentName</tt> and, where there is one, <tt>status</tt> (the HTTP status), <tt>code</tt> (the code of the AI Agent manager or of the block) and <tt>retryAfterSecs</tt>.</span>
</td>
<td><span>pulse</span>
</td>
</tr>
</tbody>
</table>


### ONNX

`apama.analyticsbuilder.blocks.ONNX`

<p>Executes an ONNX model with named inputs and outputs.</p>
<p>The input pulse must contain a properties dictionary where keys are the ONNX input names and values are scalars (float, integer, boolean, string) or tensors (nested sequences of those types).</p>
<p>The output pulse contains a properties dictionary where keys are the ONNX output names and values are scalars or tensors matching the model's output schema.</p>
<p>The ONNX model runs only when the input pulse has a property for every one of its inputs. Until then, the block sends no output and reports nothing. This is what happens while properties that come from several sources have not all arrived yet, and also if the name of a property does not match the name of an ONNX input. To see what the block receives, connect a Logger block to the same wire.</p>
<p>If a run of the ONNX model fails, for example because an input has the wrong type or shape, or does not finish within the time limit, the analytic model fails with a message that gives the reason, and stops processing for all devices. The time limit is 1 second unless the tenant option <tt>onnx.timeoutSecs</tt> in the category <tt>analytics.builder</tt> sets another value, up to 30 seconds.</p>
<p>The ONNX model is downloaded from the Files repository and checked when the analytic model is activated. If it cannot be found, is larger than the size limit, or cannot be loaded, the analytic model fails to activate with a message that gives the reason. If several files in the Files repository have the same name, the most recently updated one is used. An ONNX model's inputs and outputs must all be tensors.</p>


#### Parameters {#onnx-parameters}

<table>
<colgroup>
<col style="width: 15%; text-align: start;">
<col style="width: 50%; text-align: start;">
<col style="width: 25%; text-align: start;">
<col style="width: 10%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Description</th>
<th scope="col">Type</th>
<th scope="col">Notes</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">ONNX model name</th>
<td><span>The name of the ONNX model to run, which must include one of the following file extensions: <ul> <li><b>.onnx</b> - for a standalone ONNX model file (for example, <tt>MyModel.onnx</tt>).</li> <li><b>.zip</b> - for a zip archive containing an ONNX model of the same base name (for example, <tt>MyModel.zip</tt> containing <tt>MyModel.onnx</tt>). Useful when the model requires additional files alongside the <tt>.onnx</tt> file.</li> </ul> The model/zip must be deployed to the platform's Files repository under this name. The file, and for a zip archive its extracted contents, must not be larger than the size limit, which is 100 MB unless the tenant option <tt>onnx.maxModelSizeMB</tt> in the category <tt>analytics.builder</tt> sets another value.</span>
</td>
<td><span>string</span>
</td>
<td></td>
</tr>
</tbody>
</table>

#### Input Port Details {#onnx-inputs}

<table>
<colgroup>
<col style="width: 15%; text-align: start;">
<col style="width: 60%; text-align: start;">
<col style="width: 25%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Description</th>
<th scope="col">Type</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Model Inputs</th>
<td><span>Input pulse containing properties dictionary with named ONNX inputs.</span>
</td>
<td><span>pulse</span>
</td>
</tr>
</tbody>
</table>

#### Output Port Details {#onnx-outputs}

<table>
<colgroup>
<col style="width: 15%; text-align: start;">
<col style="width: 60%; text-align: start;">
<col style="width: 25%; text-align: start;">
</colgroup>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Description</th>
<th scope="col">Type</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Model Outputs</th>
<td><span>Output pulse containing properties dictionary with named ONNX outputs. Each output property value is either a scalar (float, integer, boolean, string) or a tensor (nested sequences of those types).</span>
</td>
<td><span>pulse</span>
</td>
</tr>
</tbody>
</table>

