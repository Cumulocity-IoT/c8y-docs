---
weight: 60
title: External development
layout: bundle
sector:
  - device_management
---

Besides authoring rules in the Data Preparation application, you can develop, version, test, and deploy rules from your own development environment using the open-source [Data Preparation rules template](https://github.com/Cumulocity-IoT/data-preparation-rules-template) repository.

### What it is {#what-it-is}

The template repository is a ready-to-use project for developing Data Preparation rules in an IDE such as Visual Studio Code instead of the in-app editor. Each rule lives in its own folder with a TypeScript smart function, a *data-prep.yaml* configuration, and test cases. The repository ships with the tooling to type-check, lint, validate, test, and deploy rules.

### Why use it {#why-use-it}

Developing rules externally gives you:

- **Version control** --- keep rules in Git alongside the rest of your IoT solution, with full history and review workflows.
- **IDE tooling** --- TypeScript IntelliSense, inline schema validation for the YAML files, linting that flags unsupported runtime features, and AI coding assistance.
- **CI/CD pipelines** --- run offline checks on every change and deploy automatically from GitHub Actions.

### Getting started {#getting-started}

Click **Use this template** to create a copy of the [template repository](https://github.com/Cumulocity-IoT/data-preparation-rules-template) and follow its README. The typical workflow is:

1. **Create** a rule template using the provided command.
2. **Validate** it offline (type-check, lint, schema validation).
3. **Test** it against your tenant using the platform's testing endpoint.
4. **Deploy** it to your tenant.

Refer to the template repository's README for the full developer guide, including prerequisites, credentials, and CI/CD setup.

### TypeScript API reference {#typescript-api-reference}

Smart function input and output types are published as the [`@c8y/dataprep-types`](https://www.npmjs.com/package/@c8y/dataprep-types) npm package. The generated TypeScript API reference (TypeDoc) is available at [Data Preparation Smart Function API](https://cumulocity-iot.github.io/data-preparation-rules-template/).

### REST API {#rest-api}

The Data Preparation control plane REST API --- used by the template's test and deploy tooling --- is documented it the [{{< openapi >}}](https://cumulocity.com/api/data-preparation). To access interactive API documentation within your tenant, subscribe to and install the **Api-doc** extension from **Administration** > **Ecosystem** > **Extensions** and open the **API documentation** application > **Data Preparation** tab.

You can also retrieve the raw OpenAPI JSON specification directly:

```shell
curl -u '<username>' 'https://<your-tenant>/service/dataprep/v3/api-docs'
```

### Rule package format {#rule-package-format}

Rules are deployed as a gzip-compressed TAR archive (*tar.gz*). This section describes the archive structure required by the deploy endpoint. The `npm run deploy` script in the [template repository](https://github.com/Cumulocity-IoT/data-preparation-rules-template) builds archives in this format automatically. Rules exported from the Data Preparation application also use this format, with the smart function in *smartFunction.js*. For details, see [To export a rule](/data-preparation/rule-creation-management/#export-rule).

#### Archive structure {#archive-structure}

Files must be at the **root level** of the archive:

| Path | Required | Description |
|------|----------|-------------|
| *data-prep.yaml* | Yes | Rule configuration (see below). |
| `<smartFunctionFile>` | Yes | Bundled Javascript file. The filename must match the `smartFunctionFile` field in *data-prep.yaml*. |
| *tests/\*.yaml* | No | Test cases; each file becomes a named test stored on the deployed rule. |
| *ai-chat.yaml* | No | The chat history of the AI assistant for the rule. If the archive does not contain this file, the rule keeps its existing chat history. |

Any other files in the archive are silently ignored.

Archives are subject to the following limits:

- Maximum **100 entries** per archive.
- Maximum **1 MB** per file (`dataprep` / `ruleImport.maxFileSize`).
- Maximum **10 MB** total extracted size (`dataprep` / `ruleImport.maxTotalSize`).
- Entries containing path traversal segments (`..`) are rejected.

Exporting a rule from the Data Preparation application fails if the package would exceed the limits of the tenant that exports it. Importing or deploying the package into a tenant with lower limits can still fail.

The server reads YAML values strictly. Only lowercase `true` and `false` are booleans, only `null` or an empty value is null, and numbers must be plain decimals. The server reads other forms, such as `True`, `~`, or `0x1F`, as strings. The `npm run deploy` script writes test files in this form automatically, but sends *data-prep.yaml* as written.

#### *data-prep.yaml* schema {#data-prep-yaml-schema}

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `smartFunctionFile` | string | Yes | Filename of the bundled Javascript file at the archive root. |
| `input` | object | Yes | Transport and topic configuration (see below). |
| `description` | string | No | Human-readable rule description. |
| `tags` | string[] | No | Tag list. |
| `disabled` | boolean | No | Whether the rule deploys as disabled. Use lowercase `true` or `false`. Defaults to `false`. |

The `input` object:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `transport` | string | Yes | Transport type. Currently, only `"mqtt"` is supported. |
| `topicPattern` | string | Yes | Topic filter. Use `*` as a wildcard to match zero or more characters. Transport-specific wildcards such as `+` and `#` are not supported. |
| `clientIDPattern` | string | No | Device client ID filter. Use `*` as a wildcard to match zero or more characters. |
| `transportID` | string | No | Transport connection identifier. If not specified, this field falls back to the `transport` value. |

Example *data-prep.yaml*:

```yaml
smartFunctionFile: transform.js
description: "Converts temperature sensor readings to Cumulocity measurements"
tags:
  - sensor
  - temperature
input:
  transport: mqtt
  topicPattern: "sensors/temperature/*"
  clientIDPattern: "*"
```

#### Test file format {#test-file-format}

Each *.yaml* file under *tests/* defines a named test case. The filename without extension is the test name. Test files are optional — if included in the archive they are stored server-side on the deployed rule.

In a filename, `%` followed by two hexadecimal digits is a UTF-8 byte, as in a URL. Use this for characters in a test name that are not allowed in filenames, such as `/` or `:`. For example, *tests/inlet%2Foutlet.yaml* defines the test `inlet/outlet`. A `%` that is not followed by two hexadecimal digits stays as it is. Each test name must be unique within the archive.

When you export a rule, the Data Preparation application writes `%`, control characters, a `.` at the start of a test name, and the characters `/ \ : * ? " < > |` in this form.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `inputs` | array | Yes | One or more device messages to send as input (see below). |
| `expectedOutput` | array | No | Expected [{{< product-c8y-iot >}} object](/data-preparation/smart-functions/#cumulocity-objects) outputs used for comparison against actual outputs when running tests. |
| `expectedDeviceCreation` | object | No | The objects and links that `onDeviceCreate` is expected to create for all the inputs of the test (see below). |

Each item in `inputs` has the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `payload` | string | Yes | Message payload. |
| `payloadFormat` | string | Yes | Format of the `payload` field. One of `text`, `json`, or `base64`. |
| `topic` | string | Yes | Topic string matching the `topicPattern` of the rule. |
| `clientID` | string | Yes | Device client ID matching the `clientIDPattern` of the rule. |
| `time` | string | Yes | ISO 8601 timestamp, for example `2026-01-01T12:00:00.000Z`. |

Example *tests/temperature-reading.yaml*:

```yaml
inputs:
  - payload: |
      {
        "temperature": 25.5
      }
    payloadFormat: json
    topic: "sensors/temperature/sensor01"
    clientID: "sensor01"
    time: "2026-01-01T12:00:00.000Z"

expectedOutput:
  - cumulocityType: measurement
    externalSource:
      - externalId: sensor01
        type: c8y_Serial
    payload:
      type: c8y_Weather
      time: "2026-01-01T12:00:00.000Z"
      c8y_Temperature:
        T:
          value: 25.5
          unit: "°C"
```

Use `expectedDeviceCreation` to test the `onDeviceCreate` function of a rule. A test run does not create anything in the tenant. It calls `onDeviceCreate` for each external ID in the outputs of the test, as though no object has this external ID yet. Then it compares the objects and links that the platform would create with `expectedDeviceCreation`.

To write `expectedOutput` and `expectedDeviceCreation` from what the rule currently does, run `npm run test -- --update-expected` in the [template repository](https://github.com/Cumulocity-IoT/data-preparation-rules-template). Review the changes before you commit them.

Within each test, the later inputs treat an object that an earlier input creates as existing. The test does not call `onDeviceCreate` for those external IDs again. Each test starts as though no object `onDeviceCreate` returns exists yet, though it assumes that parents that it does not return, but names by an ID or a group path, already exist. It does not check the `owner` of an object.

`expectedDeviceCreation` has the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `objects` | array | Yes | The managed objects that the platform is expected to create (see below). |
| `links` | array | No | The parent links that the platform is expected to create (see below). Omit this field if you expect no links. |

Every item in `objects`, whether a device, an asset, or a group, has the following fields. Each kind can also have the fields listed for it below.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `cumulocityType` | string | Yes | One of `device`, `asset`, or `group`. |
| `managedObject` | object | Yes | The managed object that the platform creates. The comparison ignores the fields that the platform sets, so you can omit the marker fragments `c8y_IsDevice`, `com_cumulocity_model_Agent`, `c8y_IsAsset`, and `c8y_IsDeviceGroup`, the `c8y_ExternalId` of an asset, and the name and type of a group. |

A device can also have the following field:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `externalSource` | array | Yes | The external IDs of the device. Each item has a `type` and an `externalId`. |

An asset can also have the following field:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `externalAssetId` | string | Yes | The ID of the asset: its external ID of type `c8y_Asset`. |

A group also has the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `path` | array | Yes | The path of the group, as names, ending with the group's own name. |
| `rootAsset` | object | No | The asset that the groups in `path` start in, by its [`ExternalAssetId`](/data-preparation/smart-functions/#external-asset-id). If not set, the path starts at the top level. |

The test matches devices and assets by their external IDs, and groups by their path and `rootAsset`, in any order.

Each item in `links` has the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `child` | object | Yes | The child. Give a device with the `type` and `externalId` of one of its external IDs. Give an asset as an object with its `externalAssetId`, for example, `{ externalAssetId: north }`. |
| `parent` | object or number | Yes | The parent. Give a device or an asset as for `child`. Give a group as its [`GroupPath`](/data-preparation/smart-functions/#group-path): its `path`, and its `rootAsset` if it has one. You can also give the zero-based index of the parent in `objects`. |

In the following example, `onDeviceCreate` creates the site `north` as an asset in the existing region asset `east`, the group `Sensors` in the site, and the device `sensor01` in the group. The device has the client ID of the test input above, `sensor01`, as its external ID:

```yaml
expectedDeviceCreation:
  objects:
    - cumulocityType: asset
      externalAssetId: north
      managedObject:
        name: Site north
        type: acme_Site
    - cumulocityType: group
      path: [Sensors]
      rootAsset: {externalAssetId: north}
      managedObject: {}
    - cumulocityType: device
      externalSource:
        - type: c8y_Serial
          externalId: sensor01
      managedObject:
        name: Sensor sensor01
  links:
    - child: {externalAssetId: north}
      parent: {externalAssetId: east}
    - child: {type: c8y_Serial, externalId: sensor01}
      parent: {path: [Sensors], rootAsset: {externalAssetId: north}}
```

#### Deploy endpoint {#deploy-endpoint}

```
PUT /service/dataprep/v1/rules/{name}/deployed
Content-Type: application/gzip
```

The rule name comes from the URL path, not from the archive. If a rule with the given name already exists, it is overwritten. The endpoint requires the `DATA_PREPARATION_DEPLOYMENTS_ADMIN` permission.

| Response code | Meaning |
|---------------|---------|
| `200` | Rule deployed successfully. |
| `400` | Malformed archive, missing required files, invalid YAML, a `disabled` value that is not `true` or `false`, two test files with the same test name, or invalid rule name. |
| `413` | An archive entry exceeds the maximum permitted size. |
| `422` | Package is structurally valid but the rule fails domain validation (for example, `topicPattern` contains `**`). |

Example using `curl`:

```shell
curl -X PUT \
  -H "Content-Type: application/gzip" \
  -H "Authorization: <token>" \
  --data-binary @my-rule.tar.gz \
  'https://<your-tenant>/service/dataprep/v1/rules/my-rule/deployed'
```
