---
date: ""
title: The AI assistant panel no longer opens empty in some custom applications
product_area: Application enablement & solutions
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-69097
version: 4.6.0
---
In some custom applications built with the Web SDK, clicking the AI assistant button opened an empty panel, and no error was shown. This happened when the application used the Angular CDK overlay but not the CDK portal. The assistant plugin now ships its own copy of both, so the panel opens in every application, whichever CDK parts the application uses.

If you can't update the plugin yet, import `PortalModule` from `@angular/cdk/portal` in your application.