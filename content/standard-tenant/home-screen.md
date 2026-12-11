---
title: Home screen
layout: bundle
sector:
  - platform_administration
weight: 5

---

{{< c8y-admon-req >}}
APPLICATION ACCESS:

The user must have access to the Administration application.

ROLES & PERMISSIONS:

* To see usage statistics for the current tenant: READ permission for the permission type "Tenant statistics".
* To view subscribed applications: READ permission for the permission type "Application management".

{{< /c8y-admon-req >}}

The Home screen of the Administration application provides the following content:

* A welcome message
* Quick links to the main parts of the Administration application
* Your capacity usage for the current and for the last month
* The optional applications you are subscribed to

<img src="/images/users-guide/Administration/admin-home.png" alt="Home screen">

The capacity sections show:

* API requests - the total number of API requests, counting whenever some function in {{< product-c8y-iot >}} is invoked, regardless of whether the function is invoked from a device (for example sending a measurement) or from an application (for example viewing the list of devices).
* Device API requests - counting only when the API is called from a device (for example sending a measurement). Messages sent over MQTT are counted as well: each line of an MQTT or SmartREST message counts as one request. The values are stored as daily totals. To retrieve them per day for a longer period, use the [Usage statistics API](https://{{< domain-c8y >}}/api/core/#tag/Usage-statistics).
* Storage - the total amount of data stored in your account. This amount can be changed by [retention rules](/standard-tenant/managing-data/#retention-rules) and by the amount and size of [stored files](/standard-tenant/managing-data/#file-repository).
* Root devices - the number of root devices connected to your account, excluding child devices.
* Devices - the total number of devices connected to your account. This is the sum of the devices listed in the [All devices](/device-management-application/viewing-all-devices/) page of the Device Management application and their direct and indirect child devices.
* Users - the sum of all users configured in this account, active and inactive.
