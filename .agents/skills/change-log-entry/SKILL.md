---
name: change-log-entry
description: Write or revise the text of a change log entry in content/change-logs/ from a ticket, release note, or description of a change. Use when the user asks to write, draft, improve, or review a change log entry.
---

# Change log entry

Change log entries are in `content/change-logs/<product area>/`. Each entry is one Markdown file with front matter (date, title, product area, change type, component, ticket, version, availability) and a short body.

This skill covers the title and the body. Don't invent front matter values: the `value` IDs of `change_type`, `component`, and `build_artifact` come from the change log tooling. Copy them from the input or from an existing entry with the same label, or leave a visible placeholder and ask the user.

## Step 1: Collect the facts

From the input, find out:

- What changed, from the user's point of view.
- How it worked before, for changes and fixes.
- Who is affected: tenants, users, applications, or devices, and whether they need to do anything.
- The documentation page that describes the feature, if there is one. Check that it exists in `content/`.

If a fact is missing, ask. Don't fill gaps with assumptions.

## Step 2: Write the title

Name the change in sentence case, without a period. For a fix, describe the fixed behavior, not the bug: "Data point properties are saved correctly", not "Data point properties were not saved".

## Step 3: Write the body

Write one to three short paragraphs of plain text, without headings or labels such as "Context:" or "Impact:":

1. Context: why the change was made, in one or two sentences. Leave it out if it is obvious.
2. Change: what changed, compared to the old behavior, in two or three sentences.
3. Impact: what users must do, if anything, and what happens to existing tenants, applications, or devices. Leave it out if there is no impact.

Use a single paragraph for most entries. Use more only for breaking changes, migrations, or changes that affect several workflows.

Follow the style guide: present tense, active voice, bold for UI elements, and the proper names from the terminology list. Describe the change in neutral terms, without marketing words such as "powerful" or "seamless".

Keep every fact users need, even if the entry gets longer: what changed, who is affected, and what they must do. Cut words, not facts.

## Step 4: Add a link

If the change relates to a documented feature or requires user action, end with a link to the page:

`For details, see [Page title](/path/to/page/#heading-id).`

Use the page or heading title as link text.

## Example

Input: "DM-4190: LWM2M logging events can now be configured per device, global setting removed."

```markdown
For LWM2M devices, you can now turn off or adjust the logging events per device, during the device registration or on the **LWM2M configuration** tab of an existing device. Log events appear in the events of the device. By default, only lifecycle events are logged. The global setting for event logging in the LWM2M service is removed.

For details, see [LWM2M configuration](/device-integration/lwm2m/#lwm2m-configuration).
```
