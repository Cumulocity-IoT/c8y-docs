---
description: Cumulocity documentation style guide. Apply when writing, editing, or reviewing documentation content.
applyTo: "content/**/*.md"
paths:
  - "content/**/*.md"
---

# Cumulocity documentation style guide

## Primary objective
Write clear, accurate, and consistent documentation for users and developers. Include what the reader needs to do the task.

## Writing principles
1. **Clarity first**: Use simple, direct language. One idea per sentence. Lead with what the reader needs.
2. **Global audience**: Write for non-native English speakers. Avoid idioms, jargon, and cultural references.
3. **Human voice**: Write like an experienced technical writer explaining something to a colleague. Use the simplest correct word: "use", not "leverage" or "utilize"; "help", not "facilitate"; "start", not "initiate".
4. **No filler**: Leave out phrases like "It is important to note that", "In order to", "simply", "seamlessly", "robust", "comprehensive", and "powerful". Don't introduce a section with a summary of it, and don't end with a recap.
5. **Keep it lean**: Don't add headings, lists, tables, or bold text where a sentence does the job. Don't explain what the reader already knows from the context.

Before: "In order to seamlessly configure the device, it is important to note that you must first navigate to the Device management application, which provides a comprehensive overview."
After: "To configure the device, open the **Device management** application."

## Grammar & language rules

### Capitalization
- **Default**: Sentence-style capitalization only (capitalize first word and proper nouns)
- **Never use**: Title Case Like This
- **UI Elements**: Capitalize first word only in headings, buttons, field names

### Voice & tense
- **Use**: Active voice, present tense, second person (you)
- **Avoid**: Passive voice, future tense (will), past tense, first person (we)
- **Commands**: Use direct imperatives ("Click Save" not "You can click Save")

### Articles & modifiers
- **Always include**: Articles (a, an, the) - don't skip for brevity
- **Avoid**: Modal verbs (may, might, should, could) - use direct statements
- **Position modifiers clearly** to avoid ambiguity

## Structure & organization

### Headings
- Use sentence capitalization
- Structure: "To [action] [object]" for procedures
- Maximum 5 levels (use bold for deeper levels)

### Heading IDs
- Give every new heading an ID: lowercase, words separated by hyphens, no punctuation, based on the heading text. Example: `### Tech community {#tech-community}`
- A new ID must be unique on its page. Every heading ID attaches directly to the page URL, whatever its level. For a bundle page, the page file and all files in its `-bundle/` folder render as one page, so check all of them, for example `grep -rn "{#my-id}" content/cockpit/data-explorer.md content/cockpit/data-explorer-bundle/`. The same ID on different pages is fine, because the URL includes the page path.
- If the ID is already used on the page, make the new ID more specific: add the topic of its parent section in front, for example `{#datahub-2-service-description}` instead of `{#service-description}`. Keep the heading text as it is. Never change the existing ID to make room for the new one.
- Never change an existing ID, even if you change the heading text. Other pages link to it.
- Don't add IDs to existing headings that you don't otherwise change.

### Lists
- **Numbered**: For sequential procedures only
- **Bulleted**: For non-sequential items (max 7 items)
- **Punctuation**: Colon before list; periods only if items are complete sentences or mixed lengths

### Procedures
- Start with "To [accomplish task]" heading
- Single step: Use bullet point
- Multiple steps: Use numbered list
- End with result description (not as list item)
- Break procedures over 7 steps into sections

### Skills
The rules for skills, the files in content/skills/, are in `.agents/rules/doc-skills.instructions.md`.

### Sentence structure
- **Keep sentences short and simple** - avoid complex punctuation
- **End all sentences with periods**, even two-word sentences
- **Avoid semicolons** - rewrite as multiple sentences or lists instead
- **Use exclamation points sparingly** - only when truly emphasizing
- **Use question marks sparingly** - provide answers, don't ask questions


## Punctuation rules

### Serial (Oxford) commas
- **Always use** commas before final "and" or "or" in series of 3+ items
- ✅ "maps, images, graphs, tables, and other representations"
- ❌ "maps, images, graphs, tables and other representations"


### End punctuation - Skip when appropriate
**No periods on:**
- Titles and headings
- Subheadings  
- UI titles
- List items with 3 or fewer words
- Button names
- Field labels

### List punctuation
**Bulleted Lists:**
- **Colon** at end of introductory phrase
- **No periods** if all items are short phrases (≤3 words)
- **Periods after every item** if any item is a complete sentence
- **Periods after every item** if items complete the introductory phrase

Examples:

Select one of the following options:
• Default setting
• Current application  
• Current user

The system performs the following actions:
• It validates the input data.
• It processes the request.
• It returns the result.

## Terminology standards

### American English

Use American English (as opposed to British English). Use the standard spelling for American English.

### Abbreviations

Do not use the following abbreviations, which might not be familiar to non-native speakers and are often mixed up.

- Instead of **e.g.**, use
**for example** - This phrase is always followed by a comma.
**such as** - This phrase is an alternative to "for example". There is no comma after this phrase.

- Instead of **i.e.**, use
**that is**, **that means** - This phrase is always followed by a comma.

- Instead of **etc.**, use
**and so on** - This phrase is preceded by a comma. Do not combine this phrase with "for example", but choose either one.


### Prohibited terms

- Replace "blacklist" → "blocklist"
- Replace "clone" → "duplicate"
- Replace "please" → remove (except for support contacts)

### Specific word choices
- "select" (not choose) for dropdowns and checkboxes
- "click" (not "click on") for desktop actions
- "clear" (not uncheck) for checkboxes
- "delete" for permanent removal, "remove" for list removal
- "create" (not generate) for new objects

### Spelling of proper names

Always spell these proper names like this:

- Actility LoRa
- LoRa
- LWM2M
- MQTT
- OPC UA
- REST API
- SCADA
- SmartREST
- thin-edge.io
- WebSocket

Always spell these Cumulocity-specific proper names like this:

- Analytics Builder
- DataHub
- data broker
- data point
- data point library
- Digital Twin Manager
- managed object
- Private Preview
- Public Preview
- SmartREST
- smart rules
- Streaming Analytics


## Formatting standards

### Bold formatting
Use bold formatting for:
- UI elements: Buttons, field names, menu items, tabs ("Click **Delete**")
- Important terms on first use

### Italics formatting
Use italics for:
- File names, URLs, folder names (*database.txt*)

### Quotes
Use double quotes for:
- User input, messages, notifications, dialog text ("Operation completed successfully")
- Values in fields

### Code formatting
- Specify language for syntax highlighting (```java, ```json, etc.)
- Use inline code (`backticks`) for parameters, variables, short code snippets
- Use code blocks for longer examples

### Links
- Use relative links within documentation
- Link text = target heading (no "click here")
- Introduce with "For details, see..." or "refer to..."

## Special formatting

### Notes & callouts
Use admonitions for:
- Important information
- Requirements
- Cautions
- Additional context

### Capitalization rules
- **Data types**: lowercase (boolean, string, integer)
- **File types**: uppercase (JSON, ZIP, HTML)
- **Product names**: Follow official spelling
- **States/Permissions**: ALL CAPS (CRITICAL, READ, CREATE)

### Variables
- Use shortcodes for Cumulocity terms:
- Cumulocity (used as company name): {{< company-c8y >}}
- Cumulocity (used as product name): {{< product-c8y-iot >}}
- Cumulocity OpenAPI Specification: {{< openapi >}}
- Don't use shortcodes for Cumulocity in code examples unless sample names

## Content Organization Checklist

Before generating documentation:
1. ✅ Lead with most important information
2. ✅ Use headings for longer pages
3. ✅ Keep paragraphs short (3-4 sentences max)
4. ✅ Use lists for steps and for three or more parallel items
5. ✅ End procedures with expected results
6. ✅ Include context before actions ("In the navigator, click...")
