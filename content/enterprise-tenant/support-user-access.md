---
weight: 50
title: Support user access
layout: bundle
sector:
  - platform_administration
---

The support user access feature enables {{< product-c8y-iot >}} platform providers ({{< company-c8y >}} in case of the public cloud instances or service providers in case of individual on-prem installations) to support their customers by accessing their users using a support user. A support user is a user in the {{< management-tenant >}} that has specific permissions, that is, to access subtenant users in case of any issues.

{{< c8y-admon-req >}}
For a support user to log in as a user of a tenant, all of the following requirements must be met:

|Requirement|Description|
|:---|:---|
|Support user access enabled|**Support user access** must be enabled for the tenant. The option is available at tenant level and applies to all users of the tenant, see [To configure support user access](#to-configure-support-user-access).|
|Configuration in the {{< management-tenant >}}|Support user access must be configured and the required support users must be created in the {{< management-tenant >}}. Contact your Operations team on how to configure this feature according to your needs.|
|Login with username and password|The support user must log in with a username and password, that is, either Basic auth or OAI-Secure, see [Authentication](/authentication/basic-settings/). A single sign-on (SSO) session in the {{< management-tenant >}} cannot be used to access a subtenant. If you log in to the {{< management-tenant >}} through SSO, you need a separate non-SSO user account in the {{< management-tenant >}}.|
{{< /c8y-admon-req >}}

{{< c8y-admon-info >}}
On the {{< product-c8y-iot >}} public cloud instances, the support user functionality can only be used by the {{< company-c8y >}} team for providing customer support. It is not available for {{< enterprise-tenant >}} customers to support their customers/subtenants.
{{< /c8y-admon-info >}}


### To configure support user access {#to-configure-support-user-access}

Support user access can either be:

* Activated for all subtenants by default.
* Deactivated for all subtenants, but explicitly be enabled by an admin user for their tenant.

This is configured globally in the {{< management-tenant >}}. Contact your Operations team on how to configure the settings according to your needs.

If activated globally, the support user can log in to all allowed subtenants as any user without restriction.

If deactivated globally, support user access can still be enabled by a subtenant user with ADMIN permission for "Tenant" (ROLE_TENANT_ADMIN) or "Tenant management" (ROLE_TENANT_MANAGEMENT_ADMIN) if required. This is done by clicking **Activate support access** in the **User** menu, see [User options and settings](/get-familiar-with-the-ui/user-settings). The support access is not restricted to the user who activated it but applies to all users of the tenant. This is necessary for tracing role/right issues.

After a user has activated support access, the menu item changes to **Deactivate support access**, so that the user can deactivate a pending support request which has been resolved actively before it expires.

{{< c8y-admon-info >}}
If you don't see either the **Activate support access** or **Deactivate support access** button in the **User** menu, support user access has been activated globally. Contact [product support](/additional-resources/contacting-support/) or your Operations team for more details.

Deactivating support access disables *all* support requests for the tenant.
{{< /c8y-admon-info >}}

The duration of the active support request can be globally configured in the {{< management-tenant >}} (default is 24 hours). Contact your Operations team on how to configure this setting according to your needs.

Each new support request will prolong the support duration for the specified number of hours. After the last support request in a subtenant has expired or has been actively disabled by the user, the support user access for the subtenant will immediately be disabled (if not activated globally).

Details on the status of support requests and support user access for a tenant can be found in the **Properties** tab of the tenant, see [Managing tenants](/enterprise-tenant/managing-tenants/).
