---
date: '2026-12-01'
title: >-
  The Microservice package Maven plugin can now build dual-platform images for
  Linux ARM64 and AMD64
product_area: Application enablement & solutions
change_type:
  - value: change-2c7RdTdXo4
    label: Improvement
component:
  - value: QWPx3rFfn
    label: Java SDK
build_artifact:
  - value: tc-QHwMfWtBk7
    label: cumulocity
ticket: MTM-68526
version: 2026.61.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-01'
  - label: apj.cumulocity.com
    date: '2026-12-02'
  - label: jp.cumulocity.com
    date: '2026-12-02'
  - label: us.cumulocity.com
    date: '2026-12-02'
  - label: cumulocity.com
    date: '2026-12-02'
---
The `microservice-package-maven-plugin` can now build one multi-platform image for `amd64` and `arm64` with `docker buildx`. To turn on this build, set `-Dmicroservice.package.buildx=true` and choose the target platforms with `-Dmicroservice.package.dockerBuildArchs`. The default build through the Docker daemon is unchanged. For details, see [Building images for several platforms](/microservice-sdk/java/#package-goal-multi-platform).

Background: Starting in 2027 {{< product-c8y-iot >}} will also support the `linux/arm64` platform for hosted microservices. 

Action required:
If you deploy to {{< product-c8y-iot >}} SaaS or Dedicated using the Continuous Deployment model, update your microservice build system to create dual-platform images for linux/amd64 and linux/arm64.
