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
<td><a href="#onnx">ONNX</a></td>
<td><span>Executes an ONNX model with named inputs and outputs.</span>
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

