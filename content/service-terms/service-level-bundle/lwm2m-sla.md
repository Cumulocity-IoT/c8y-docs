---
title: LWM2M service-level agreement
layout: bundle
weight: 24
aliases:
  - /lwm2m-sla/
---

This agreement is made between {{< company-c8y >}} ("Provider") and the Customer ("Customer") who utilizes the {{< product-c8y-iot >}} LWM2M service ("Service") for connecting and managing Internet of Things ("IoT") devices ("devices") with the Lightweight M2M ("LWM2M") protocol through Provider's cloud instances ("software-as-a-service", "SaaS").

### Service description

The {{< product-c8y-iot >}} LWM2M service connects devices that implement the LWM2M protocol of the Open Mobile Alliance to {{< product-c8y-iot >}}. The Service operates an LWM2M server and an LWM2M bootstrap server for LWM2M 1.0 and LWM2M 1.1 over CoAP and UDP, with and without DTLS. The Service maps the data of the devices to the {{< product-c8y-iot >}} domain model and delivers device operations to the devices. For more information, see [LWM2M](/device-integration/lwm2m/).

This agreement defines the service level of the {{< product-c8y-iot >}} LWM2M service as part of {{< product-c8y-iot >}} Software-as-a-Service operated by {{< company-c8y >}}. {{< product-c8y-iot >}} Edge is outside the scope of this agreement.

### Service features

The {{< product-c8y-iot >}} LWM2M service provides the following features.

* **Device connectivity:** LWM2M bootstrap, registration, registration update, and deregistration, with the security modes described in [Security settings](/device-integration/lwm2m/#security-settings).
* **Data mapping:** Mapping of LWM2M objects and resources to measurements, events, alarms, and inventory data with [LWM2M device protocols](/device-integration/lwm2m/#device-protocols).
* **Device operations:** Delivery of device operations to devices, including [firmware updates](/device-integration/lwm2m/#firmware-update) and [shell commands](/device-integration/lwm2m/#handling-shell-commands).
* **Device registration:** [Single and bulk registration](/device-integration/lwm2m/#registering-lwm2m-devices) of devices in the {{< product-c8y-iot >}} Device Management application or via REST API.
* **Service monitoring:** {{< company-c8y >}} continuously monitors the availability of the Service with synthetic device registrations, see [Service availability](#lwm2m-service-availability).

### Customer responsibilities {#lwm2m-customer-responsibilities}

Customers are encouraged to review the [{{< product-c8y-iot >}} LWM2M documentation](/device-integration/lwm2m/). In particular, Customer acknowledges the following Customer responsibilities:

* **Device side:** Customer selects, operates, and maintains the devices, including the LWM2M client, the firmware, and the connectivity stack of each device. The devices must comply with the LWM2M specification and support its UDP binding. Device-side software is under Customer's sole responsibility, as outlined in the [platform service-level agreement](/service-terms/service-level/#platform-sla).
* **Device security:** Customer selects the security mode of each device and manages the device credentials, for example, pre-shared keys and X.509 certificates, including their rotation and expiration. Devices that are registered without security (NO_SEC) communicate unencrypted and unauthenticated.
* **Retry behavior:** Customer's devices repeat failed or rejected requests with an [exponential backoff strategy](https://en.wikipedia.org/wiki/Exponential_backoff) and distribute their registrations and registration updates over time, for example, after a connectivity outage or a firmware rollout.
* **Device configuration:** Customer configures the device protocols and the LWM2M settings of the devices, for example, the registration lifetime, the binding mode, and the awake time, in line with the capabilities of the devices and of the network.
* **Network:** Customer ensures that the devices can reach the LWM2M endpoints of the Service over UDP, including the configuration of firewalls, network address translation (NAT), and cellular networks.

### Limitations and constraints {#lwm2m-limitations-and-constraints}

Customer acknowledges the following limitations and constraints in using Service.

* **Connectionless transport:** LWM2M over CoAP and UDP does not maintain a connection. Individual messages can get lost, delayed, or duplicated on the network. Singular lost messages and failed requests are considered normal and do not constitute a service failure, as outlined in the [platform service-level agreement](/service-terms/service-level/#platform-sla).
* **Service interruptions:** The Service can be interrupted briefly, for example, by service restarts or upgrades. During an interruption, the Service does not answer requests. Devices repeat their requests and, if required, register again.
* **Load protection:** To maintain overall service stability, the Service can reject requests during load peaks with the CoAP response code 5.03 (Service Unavailable). Devices repeat rejected requests after the time advertised in the response.
* **Device reachability:** The Service can only deliver device operations to a device that is registered and reachable. Operations for devices that are offline or asleep remain pending until the device contacts the Service again. The availability of the devices and of Customer's networks is outside the scope of this agreement.
* **Third-party connectivity:** Connectivity between the devices and the Service can involve third-party services, such as mobile network operators and LPWAN providers. {{< company-c8y >}} does not operate, monitor, or troubleshoot these networks, as outlined in the [platform service-level agreement](/service-terms/service-level/#platform-sla).
* **Response times:** Response times of the Service depend on the load of the Service and of the platform, and on the network connection of the device. {{< company-c8y >}} does not guarantee response times for individual requests.
* **Service quotas:** Customer acknowledges the quotas for LWM2M as detailed in [Service quotas](/service-terms/quotas/#protocols).

### Service availability {#lwm2m-service-availability}

{{< company-c8y >}} is committed to providing reliable service and continuously monitors the availability of the {{< product-c8y-iot >}} LWM2M service. The availability objective for the Service is 99.00% per calendar month. Availability is measured and reported for information purposes and is not subject to service credits.

Service availability for the {{< product-c8y-iot >}} LWM2M service is measured as follows:

* {{< company-c8y >}} tests the availability of the Service every minute with synthetic LWM2M registrations of reference devices operated by {{< company-c8y >}}. One reference device registers without security, one reference device registers with DTLS and a pre-shared key. The synthetic registrations use the LWM2M server endpoints of the respective environment.
* A minute counts as available if the Service accepts the synthetic registrations of both reference devices within 2 seconds each.
* The service availability for a month is the share of available minutes in the calendar month, excluding planned downtimes and emergency maintenance, as outlined in the [platform's service availability section](/service-terms/service-level/#service-availability).

Connections of Customer's devices are not part of the availability calculation, as they depend on factors outside of the control of {{< company-c8y >}}.

### Support and maintenance

Support and maintenance are provided as outlined in the [platform service-level agreement](/service-terms/service-level/#support-and-maintenance).

Support can assist with the registration of devices and with the configuration of device protocols in {{< product-c8y-iot >}}. Support can generally not assist with troubleshooting LWM2M clients, device firmware, or Customer's networks.
