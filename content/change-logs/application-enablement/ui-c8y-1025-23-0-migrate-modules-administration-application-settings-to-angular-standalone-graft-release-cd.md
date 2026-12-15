---
date: ""
title: migrate modules/administration-applicationSettings to Angular standalone [GRAFT][release/cd] (#13813)
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-YbYJ3gLU_
    label: Web SDK
build_artifact:
  - value: tc-pjJiURv9Y
    label: ui-c8y
ticket: MTM-69332
version: 1025.23.0
---
The **Settings** > **Application** page in the Administration application now uses Angular standalone components and looks and works as before. The AngularJS module `c8y.parts.applicationSettings` is deprecated: custom applications that import it must switch to `applicationSettingsProviders` from `@c8y/ngx-components/administration-application-settings` and must not load both.
