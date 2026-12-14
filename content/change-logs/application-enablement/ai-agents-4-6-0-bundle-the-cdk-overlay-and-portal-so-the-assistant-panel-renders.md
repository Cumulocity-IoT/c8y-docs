---
date: ""
title: bundle the CDK overlay and portal so the assistant panel renders in any app (#1021)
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
The CDK's overlay imports its portal by a relative path, which module
federation doesn't see. A host app that shares `@angular/cdk/overlay`
but not `@angular/cdk/portal` gave the plugin the host's overlay. That
overlay rejected the plugin's own ComponentPortal, so clicking the
assistant button showed nothing.

ai-plugins no longer takes the overlay and the portal from the host app,
so both always come from the plugin's own copy. The rest of the CDK is
still shared.

This is a temporary workaround. The fix is in the devkit
(Cumulocity-IoT/cumulocity-ui#13812): a host app built with it shares
every CDK entry point. Once the host apps we support are built with it,
the two entries can be shared again.