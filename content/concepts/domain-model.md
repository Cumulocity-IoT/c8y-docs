---
weight: 20
title: Cumulocity's domain model
layout: bundle
sector:
  - getting_started
---

The following image shows the relevant aspects of devices and assets in the Internet of Things:

![Domain model](/images/concepts-guide/model.png)

* The **inventory** stores all master data related to devices, their configuration and their connections. It also contains all related assets (like vehicles, machines, buildings) and their structure.

* **Measurements** contain numerical data produced by sensors (like temperature readings) or calculated data based on information from devices (service availability of a device).

* **Events** contain other real-time information from the sensor network, such as the triggering of a door sensor. Events can also be **alarms**.The user or operator of the system must take action to resolve the alarm (like a power outage). In addition, security-related events are shown as **audit logs**.

* **Operations** relate to data that is sent to devices for execution or processing, such as switching a relay in a power meter or sending a credit to a vending machine.

One of the great innovations in {{< product-c8y-iot >}} is its standardized representation of common devices and sensors as well as concepts for flexibly extending and modifying this representation. By default, {{< product-c8y-iot >}} comes with detailed visualizations of sensors, smart meters, trackers and other devices. It has many options to fit in local customizations.

As a result, Internet of Things applications can be written independently from connected devices and underlying sensor networks, customized for specific cases in different web configurations or different devices from manufacturers.

### Fragments {#fragments}

The key concept that allows for flexibly extending and modifying all objects in the {{< product-c8y-iot >}} domain model is called fragment.

To understand the fragment concept, imagine, for example, that you want to describe electric meters from different vendors. Depending on the make of the meter, one may have a relay and one may be able to measure a single phase or three phases. These characteristics are identified by storing fragments for each of them:

```json
{
    "id": "47035",
    "type": "elstermetering_AS220",
    "lastUpdated": "2010-11-13T18:28:36.000Z",
    "c8y_Position": {
        "alt": 67,
        "lng": 6.15173,
        "lat": 51.211977
    },
    "c8y_ThreePhaseElectricitySensor": {},
    "c8y_Relay": {
        "state": "CLOSED"
    }
}
```

In this example, a fragment `c8y_ThreePhaseElectricitySensor` identifies a three phase electric meter. In addition, the device includes a relay, which can be used to turn the power supply on and off.

Using this approach, the modeling devices can make a difference between modeling elementary sensors and controls as fragments, and modeling the entire device as a combination of sensors, controls and possibly proprietary aspects of the device.

The approach also enables developing generic application components. For example, as soon as a managed object has a position fragment (`c8y_Position`), it can be placed on a map. As soon as it has a relay (`c8y_Relay`), it can be switched on and off using the respective device control command as described below.

For more information about various Device Management functionalities and their associated fragments, see also [Fragment library](/device-integration/fragment-library/).

#### Fragments, properties, and values {#fragments-properties-and-values}

Each object in the domain model consists of fragments, properties, and values:

* A **fragment** groups related properties of an object, for example `c8y_Position` with the latitude, longitude, and altitude of a device.
* A **property** is a named field in a fragment or at the top level of an object, for example `lat` in `c8y_Position`.
* A **value** is the content of a property, for example `51.211977`.

Follow these rules when you design your own fragments:

* **Put data into values, never into names.** Names describe the kind of information. Values contain the information. Timestamps, IDs, serial numbers, customer numbers, status values, and counters are data. If a name differs between two devices of the same kind, the name contains data.
* **Group related properties into one fragment.** Properties that describe the same subject or that a device writes at the same time belong in one fragment. Avoid many small fragments.

The following managed object breaks both rules. It puts the status and the customer number into names and splits the contract data into four fragments:

```json
{
    "acme_Status_ACTIVE": {},
    "acme_Customer_4711": {},
    "acme_ContractStart": { "date": "2026-01-01" },
    "acme_ContractEnd": { "date": "2028-12-31" }
}
```

The following managed object stores the same data as values in one fragment:

```json
{
    "acme_Contract": {
        "status": "ACTIVE",
        "customerId": "4711",
        "startDate": "2026-01-01",
        "endDate": "2028-12-31"
    }
}
```

Data in names and many small fragments degrade performance. To filter, sort, or aggregate data by values, use [DataHub 2.0](/streaming-lake-ingestion/querying-the-lakehouse/).

When you design your data model, check the [domain model quotas](/service-terms/quotas/#domain-model) and the [DataHub 2.0 quotas](/service-terms/quotas/#datahub-2). Keep your data model within the DataHub 2.0 quotas, even if you do not use DataHub 2.0 currently. If you exceed a soft quota, performance can degrade, and {{< company-c8y >}} no longer guarantees the service-level agreements. If you exceed a hard quota, the service rejects the data.

#### Naming conventions of fragments {#naming-conventions-of-fragments}

Fragment names use a prefix to avoid conflicts between the parties that supply fragments, similar to package names in Java. In the electric meter example, `c8y_Position` combines "c8y" (short for {{< product-c8y-iot >}}), an underscore, and "Position". Use a prefix for your organization in your own fragments, for example `acme_`.

Fragment and property names must follow these rules:

* The first character must be a letter (a-z, A-Z).
* Names must not contain whitespace or the special characters `. , * [ ] ( ) @ $ / '`.

Note that {{< product-c8y-iot >}} follows a document-oriented approach for storing data. All characteristics of an object can be inferred from the document with the object data itself. There is no explicit separate metadata model that must be configured and managed. However, applications can add own metadata and store values in the inventory additionally. For example, a vending application can maintain metadata about slot configurations of the diverse vending machine types in the inventory.

The following sections are a walk-through of these concepts and will describe the ideas behind it and give you examples which use {{< product-c8y-iot >}}'s REST APIs as format. To use them with different programming languages, refer to the specified samples in the [{{< openapi >}}](https://{{< domain-c8y >}}/api/core).
