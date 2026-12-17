---
weight: 40
title: Managing template collections
layout: bundle
aliases:
  - /device-management-application/smartrest-templates/
skills:
  - manage-smartrest-templates
outputs:
  - html
  - json
  - markdown
sector:
  - device_management
helpcontent:
  - label: smartrest-templates
    title: SmartREST templates
    content: "SmartREST templates are a collection of request and response templates used to convert CSV data and Cumulocity REST API calls. For example, you can use SmartREST templates to easily add devices to the platform instead of manually writing the requests each time. To add a new template, you may either import an existing template or create a new one.


    To import a template, click **Import template** at the top right, select a file to be uploaded and provide a name and unique ID.


    To create a new template, click **Create template** at the top right, provide a name and unique ID and add the required messages or responses as described in the user documentation."
---

A SmartREST template collection is a set of request and response templates that converts CSV data into {{< product-c8y-iot >}} REST API calls and back. Devices refer to a collection by its unique ID, the X-ID. For details on the templates, see [Custom templates (SmartREST 2.0)](/smartrest/smartrest-two/).

You can manage template collections in two ways:

* In the Device Management application, on the **SmartREST templates** page. This page describes how.
* With the {{< product-c8y-iot >}} REST API. For details, see the skill [Manage SmartREST 2.0 template collections](/skills/device-management/manage-smartrest-templates/).

Devices can also create a template collection themselves through MQTT. For details, see [Creating templates via MQTT](/smartrest/smartrest-two/#creating-templates-via-mqtt).

{{< c8y-admon-info >}}
You do not need a template collection for the most common device management messages. {{< product-c8y-iot >}} provides [static templates](/smartrest/mqtt-static-templates/) that every device can use.
{{< /c8y-admon-info >}}

{{< c8y-admon-related >}}
* [Device management & connectivity > SmartREST > Custom templates (SmartREST 2.0)](/smartrest/smartrest-two/) for details on the anatomy of request and response templates.
* [Device management & connectivity > Device integration > MQTT](/device-integration/mqtt/) for information on integrating devices via MQTT.
{{< /c8y-admon-related >}}

In the Device Management application, click **SmartREST templates** in the **Device types** menu in the navigator.

![SmartREST template view](/images/users-guide/DeviceManagement/devmgmt-devicetypes-smartrest.png)

For each template collection, the page shows the following information:

* Template name
* Template ID
* Number of messages
* Number of responses

There are two ways to add a template collection:

* Import an existing template collection
* Create a new template collection

### To import an existing SmartREST template {#to-import-an-existing-smartrest-template}

1. Click **Import template** at the right of the top menu bar.
2. In the resulting dialog box, select a file to upload by browsing for it.
3. Enter a template name and a unique template ID. Both fields are mandatory. The template ID is the X-ID that devices use.
4. Click **Import**.

The template collection appears in the list.

### To create a new SmartREST template {#to-create-a-new-smartrest-template}

1. Click **Create template** at the right of the top menu bar.
2. In the resulting dialog box, enter a template name and a unique template ID. Both fields are mandatory. The template ID is the X-ID that devices use.
3. Click **Continue** to add messages or responses.

{{< c8y-admon-info >}}
Choose the template ID carefully. For recommendations, see [Naming X-IDs](/smartrest/smartrest-two/#naming-x-ids).
{{< /c8y-admon-info >}}

#### To add a message {#to-add-a-message}

A message is a request template. It contains all information to convert a SmartREST request into the corresponding REST API call to the platform.

1. In your template collection, open the **Messages** tab and click **Add message**.
2. Complete the following fields:

    |Field|Description|Protocol field|
    |:---|:---|:---|
    |Message ID|Unique integer that identifies the message. It must be unique among all message and response templates of the collection.|`messageId`|
    |Name|Name of the message. Mandatory.|-|
    |Target REST API|The REST API that the message targets. Select one of Measurement, Inventory, Alarm, Event, or Operation.|`api`|
    |Method|The request method. Select one of POST, PUT, or GET. The available methods depend on the target REST API.|`method`|
    |Include Responses|Select this checkbox to process the result of the request with the response templates.|`response`|
    |REST API built-in fields|Optional fields that depend on the target REST API. If you leave a field empty, the device sets the value in each message.|`mandatoryValues`|
    |REST API custom fields|Additional fields. Click **Add field**, enter the API key, and select the data type.|`customValues`|

    ![Add message](/images/users-guide/DeviceManagement/devmgmt-devicetypes-smartrest-addmessage.png)

    Under **Preview**, you see a preview of your request message.

3. Click **Save**.

The message is added to the template collection.

#### To remove a message {#to-remove-a-message}

* Open the message and click **Remove** at the bottom.

The message is removed from the template collection.

#### To add a response {#to-add-a-response}

A response is a response template. It contains the information to extract data values from the response of a REST API call or from an operation. The platform sends these values back to the device in CSV format.

1. In your template collection, open the **Response** tab and click **Add response**.
2. Complete the following fields:

    |Field|Description|Protocol field|
    |:---|:---|:---|
    |Response ID|A unique string that identifies the response.|`messageId`|
    |Base Pattern|A path in a JSON document that acts as a prefix to all patterns. Enter a base pattern and add patterns with the subpath below it, or leave this field empty and provide patterns with the full path.|`base`|
    |Condition|A path that must exist in the object for the platform to use the response.|`condition`|
    |Pattern|At least one pattern is required. Click **Add pattern** and enter a pattern value.|`pattern`|

    ![Add template with filled out response](/images/users-guide/DeviceManagement/devmgmt-devicetypes-smartrest-addresponse.png)

3. Click **Save**.

The response is added to the template collection. For details on how the platform applies responses, see [Response templates](/smartrest/smartrest-two/#response-templates).

#### To remove a response {#to-remove-a-response}

* Open the response and click **Remove** at the bottom.

The response is removed from the template collection.

### To edit a SmartREST template {#to-edit-a-smartrest-template}

1. Click the template collection, or click the menu icon <i class="dlt-c8y-icon-menu-vertical text-muted icon-20"></i> at the top right of its card and then click **Edit**.
2. Change the settings and click **Save**.

### To delete a SmartREST template {#to-delete-a-smartrest-template}

* Click the menu icon <i class="dlt-c8y-icon-menu-vertical text-muted icon-20"></i> at the top right of the card of the template collection and then click **Remove**.

The template collection is deleted.

### To export a SmartREST template {#to-export-a-smartrest-template}

* Click the menu icon <i class="dlt-c8y-icon-menu-vertical text-muted icon-20"></i> at the top right of the card of the template collection and then click **Export**.

The template collection is downloaded to your file system. You can import the file again with **Import template**.

To export a template collection as CSV, follow these steps:

1. Open the template collection and select the **CSV preview** tab.
2. Specify the field separator, the decimal separator, and the character set.
3. Click **Copy to clipboard**.

The template collection is copied to your clipboard in CSV format.
