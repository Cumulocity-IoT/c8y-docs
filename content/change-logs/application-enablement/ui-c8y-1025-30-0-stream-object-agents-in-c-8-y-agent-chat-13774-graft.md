---
date: ""
title: stream object agents in c8y-agent-chat (#13774) [GRAFT][release/cd] (#13884)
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
ticket: MTM-69231
version: 1025.30.0
---
The chat sent object agents one non-streamed request, which failed with
409 when a tool needed approval. It now streams them like text agents:
it shows tool calls, asks for approval, resumes the run and shows the
final object once.

- stream$ posts object agents to the object endpoints and fails a stream
  that ends without an object, unless the run paused for approval.
- An AI service that does not stream object agents still works: its
  application/json answer is shown as before.
- Error events show the service's error.message, for text agents too.