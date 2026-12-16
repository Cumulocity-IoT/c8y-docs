---
weight: 10
title: SmartREST 1.0 over HTTP
layout: redirect
---

### How does SmartREST 1.0 work? {#how-does-smartrest-10-work}

Devices and other clients connect to the SmartREST endpoint <kbd>/s</kbd> on {{< product-c8y-iot >}} and send their data in rows of comma-separated values. The SmartREST proxy of {{< product-c8y-iot >}} expands these rows into standard {{< product-c8y-iot >}} REST API requests. In the same way, the proxy compresses the JSON responses from {{< product-c8y-iot >}} into comma-separated values before it sends them back to the device.

![SmartREST 1.0 architecture: the SmartREST proxy expands CSV rows into REST API requests](/images/smartrest/smartrest-one-architecture.svg)

To translate comma-separated values into REST requests, devices register templates with {{< product-c8y-iot >}}. The templates contain the expanded REST requests with placeholders. The SmartREST proxy fills the placeholders with the comma-separated values, in order. For responses, the templates describe which values to pick from the structured REST response to construct comma-separated values.

Templates are associated with software or firmware versions of a device. A particular implementation of a device or application usually issues only a particular set of well-defined types of requests. All devices with the same implementation share the same set of request types. Hence, you can define the templates at implementation time. The first device with a particular implementation sends its templates to {{< product-c8y-iot >}}, which makes them available to all similar devices.

The following image illustrates this process. A device with the implementation version "Device_1.0" starts communicating through SmartREST. After it retrieves its credentials, the device asks the SmartREST proxy if its template is already known. If the template is not found on the server, the device sends its template in a single static text request to {{< product-c8y-iot >}}. After this procedure, all similar devices that use the template can communicate through SmartREST without sending the template again.

![SmartREST 1.0 template registration: check the X-ID, register the templates, then send data](/images/smartrest/smartrest-one-templates.svg)

The example also illustrates the translation process. In "Template 1", `"%%"` is a placeholder that the SmartREST proxy fills. The proxy fills `"time"` with a server-side timestamp. The remaining placeholders are filled with request data. The proxy interprets the line `1,200,20.5` in the example request as follows:

* The first column references the template to use, in this case Template 1.
* `200` fills the first free placeholder in the template, in this case the ID in the `"source"` element. This is the ID of the device that sends the measurement.
* `20.5` fills the second free placeholder in the template, here the value of the temperature measurement.

### The basic SmartREST protocol {#the-basic-smartrest-protocol}

All SmartREST 1.0 requests over HTTP have the following structure:

* All requests are POST requests to the endpoint <kbd>/s</kbd>, regardless of what the requests translate to.
* The client authenticates with the standard HTTP Basic Authorization header.
* An additional `X-Id` header identifies the implementation of the client, either as device type (such as "Device_1.0") or as an identifier that the template registration process returns.
* The request body contains rows of text in comma-separated value format. Each row corresponds to one request to the standard {{< product-c8y-iot >}} REST API.
* The response is always "200 OK".
* The response body contains rows of comma-separated values. A row corresponds to a response from the {{< product-c8y-iot >}} REST API to a particular request.

With the example above, a SmartREST request looks as follows:

```http
POST /s HTTP/1.1
Authorization: <AUTHORIZATION>
X-Id: Device_1.0

1,200,20.5
```

The corresponding response looks as follows:

```http
HTTP/1.1 200 OK
Transfer-Encoding: chunked

20,0
```

To match requests and responses, a response line contains the error code and the line of the request that the response answers. In this example, `20` indicates "OK" and `0` refers to the first line of the request.

### How are templates registered? {#how-are-templates-registered}

A client that uses SmartREST 1.0 first asks if the server already knows its SmartREST templates. To do so, the client sends an empty SmartREST request:

```http
POST /s HTTP/1.1
Authorization: <AUTHORIZATION>
X-Id: Device_1.0
```

If the device implementation is known, the response returns an ID. Use this ID as a shorthand in the `X-Id` header of later requests.

```http
HTTP/1.1 200 OK

20,<id>
```

If the device implementation is unknown, the response looks as follows:

```http
HTTP/1.1 200 OK

40,"No template for this X-ID"
```

In this case, create all templates that your device implementation uses:

```http
POST /s HTTP/1.1
Authorization: <AUTHORIZATION>
X-Id: Device_1.0

10,1,POST,/measurement/measurements,application/vnd.com.nsn.cumulocity.measurement+json,,%%,NOW UNSIGNED NUMBER,{ "time": "%%", "type": ... }
```

In this example, the values have the following meaning:

* `10` marks a request template. `11` marks a response template.
* `1` is the template number. SmartREST requests that use this template have a "1" in their first column.
* `POST` and `/measurement/measurements` are the method and the endpoint of the request.
* `application/vnd.com.nsn.cumulocity.measurement+json` is the content type.
* `%%` is the placeholder.
* `NOW UNSIGNED NUMBER` are the types of the placeholders: a timestamp, an unsigned number, and a general number.
* The last column contains the body of the template to fill in the POST request.

For the full syntax, see [Registration process](#registration-process).

### How are responses handled? {#how-are-responses-handled}

For responses, [JSONPath](http://goessner.net/articles/JsonPath/) expressions translate {{< product-c8y-iot >}} REST responses into CSV. For example, a device has a display and shows a message on it. An operation to update the message looks as follows:

```json
{
	"c8y_Message": {
		"text": "Hello, world!"
	},
	"creationTime": "2019-02-25T08:32:45.435+01:00",
	"deviceId": "8789602",
	"status": "PENDING"
}
```

The device only needs the text to show. In JSONPath, the following expression extracts the `"text"` property:

```javascript
$.c8y_Message.text
```

In this syntax, `$` refers to the root of the data structure and the dot (`.`) selects an element from the data structure. For more details, see the [JSONPath](http://goessner.net/articles/JsonPath/) reference.

A device usually queries for all of its operations that have the status PENDING. The standard {{< product-c8y-iot >}} response to such a query looks as follows:

```json
{
	"operations": [{
		"c8y_Message": {
				"text": "Hello, world!"
		},
		"creationTime": "2014-02-25T08:32:45.435+01:00",
		"deviceId": "8789602",
		"status": "PENDING"
	}, {
		"c8y_Relay": {
			"status": "OPEN"
		}
	}]
}
```

The response contains a list of operations of different types. To work with such a structure, use the following response template:

```shell
11,2,$.operations,$.c8y_Message,$.c8y_Message.text
```

The values have the following meaning:

* `11`: This is a response template.
* `2`: This is template number 2.
* `$.operations`: The response is a list and the property of the list is "operations".
* `$.c8y_Message`: The template applies to list entries with the property `c8y_Message`.
* `$.c8y_Message.text`: The template extracts and returns the text of the message.

The SmartREST client receives the following response:

```http
HTTP/1.1 200 OK

2,0,"Hello, world!"
```

The response was created with template 2, the template that translates display message operations. The response refers to the first request sent. The message to show is "Hello, world!".
