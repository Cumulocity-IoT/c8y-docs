---
weight: 50
title: Monitoring REST endpoints
layout: redirect
---


The following monitoring endpoints are available for REST requests. These require authentication as a valid user, but do not require any special roles.

- `/service/cep/health`  
    GET only. JSON.  
    Obtains information on whether the Apama-ctrl microservice is up or not.

- `/service/cep/prometheus`  
    GET only. Plain text format.  
    Prometheus metrics from the correlator and microservice. For details, see [Monitoring with Prometheus]({{< link-apama-webhelp >}}/deploying-and-managing-apama-applications/monitoring-with-prometheus) in the Apama documentation.
