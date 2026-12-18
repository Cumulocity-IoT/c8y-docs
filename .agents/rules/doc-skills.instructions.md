---
description: Rules for documentation skills, the files in content/skills/. Apply in addition to the style guide.
applyTo: "content/skills/**/*.md"
paths:
  - "content/skills/**/*.md"
---

# Documentation skills

These rules apply to skills, the files in content/skills/, in addition to the style guide in `.agents/rules/style-guide.instructions.md`. The skill design (front matter, linking) is described in the "Skills" section of README.md. To write or review a skill, use the `doc-skills` agent skill.

- Title: the task in sentence case, without "To" ("Send an operation to a device")
- `description` front matter: one sentence that starts with a verb and names what the reader does
- Structure the body as "To [accomplish task]" procedures with heading IDs
- Show each REST request in an `http` code block: method and path, then headers, then the JSON body
- Introduce each request with a link to its operation in the {{< openapi >}}, with the operation summary as link text: "Send a [Create an operation](https://{{< domain-c8y >}}/api/core/#operation/postOperationCollectionResource) request". For a request to a microservice without a published API reference, link the documentation of the microservice instead, if there is one
- Describe the expected result after each request: the HTTP status and the relevant properties of the response
- Write placeholders in angle brackets with underscores, inside code: `<device_id>`
- Show REST requests only, no CLI commands
- List the required roles in a {{< c8y-admon-req >}} admonition
