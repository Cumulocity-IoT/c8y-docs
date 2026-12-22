---
date: ""
title: "Management tenant can now access Asset API for assets and definitions"
product_area: "Application enablement & solutions"
change_type:
    - value: "change-VSkj2iV9m"
      label: "Fix"
component:
    - value: "component-Tl88RYb4A"
      label: "Digital Twin Manager"
build_artifact:
    - value: "tc-wYIY0MBDO"
      label: "dtm"
ticket: "CTM-3364"
version: "1025.20.2"
---
Previously, the Asset API rejected all requests from the {{< management-tenant >}}, preventing access to endpoints for assets and definitions. This caused the **Custom properties** tab in the {{< management-tenant >}} to display an error instead of showing properties. The {{< management-tenant >}} now has full access to the Asset API with the same user roles as other tenants, and it maintains its own definitions separately from subtenants. The setting  `definitions.multitenant.sharing.mode` of the {{< management-tenant >}} is always reported as `disabled`.

This change enables {{< management-tenant >}} users to manage custom properties, definitions, and assets without errors. Existing installations are not affected, as the {{< management-tenant >}} previously had no access to these features.
