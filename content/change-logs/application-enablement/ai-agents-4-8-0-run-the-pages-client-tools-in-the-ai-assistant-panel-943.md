---
date: '2026-12-18'
title: Assistant uses the tools of the page you are on
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-67959
version: 4.8.0
environment_availability:
  - label: eu-latest.cumulocity.com
    date: '2026-12-18'
---
The Assistant can now use tools that a page or widget gives it. In the first step, this feature is only available in the configuration of the AI Chat widget. While you configure an AI Chat widget on a dashboard, open the Assistant. It suggests what it can do for this widget, and at your request it fills in the agent, the title, the welcome text, and whether the chat shows a header. You review the values and save the widget yourself. Other widgets, forms, and pages do not give the Assistant tools yet, so the Assistant works there as before. More places follow in later versions.

The Assistant now also moves between applications. When another application helps you, the Assistant asks for your approval, opens that application, and continues the conversation there. The Assistant reopens after a page reload if it was open before.

The Assistant no longer uses a separate dashboard agent, so it does not create or edit dashboards. With each message, the Assistant now receives only the ID and the name of the dashboard on the screen, not its widgets. For details, see [Using the Assistant](/assistant/using-the-assistant/).
