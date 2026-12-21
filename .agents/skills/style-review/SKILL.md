---
name: style-review
description: Review documentation text against the Cumulocity documentation style guide and report only issues that matter. Use when the user asks to review, proofread, or check the style of a documentation page, a section, a pull request, or pasted text.
---

# Style review

Review documentation against the rules in `.agents/rules/`:

- `.agents/rules/style-guide.instructions.md` for all documentation.
- `.agents/rules/doc-skills.instructions.md` in addition for skills, the files in `content/skills/`. For a full skill review (API references, linking, build), use the `doc-skills` skill instead.

## Step 1: Find the text to review

Review what the user names: a file, a section, the changes in a pull request or branch, or pasted text. For a pull request or branch, review only the changed lines and the sentences directly around them, not the whole file.

## Step 2: Check the text

Read the style guide, then check the text for:

- Grammar and language: voice, tense, modal verbs, capitalization.
- Plain language: filler, repetition, words that have a simpler alternative (see "Writing principles").
- Structure: headings, heading IDs, lists, procedures.
- Terminology: proper names, prohibited terms, abbreviations, American English.
- Formatting: bold, italics, quotes, code, links, admonitions, shortcodes.
- Quality: Can a non-native English speaker understand it? Are the instructions in a logical order? Does each procedure end with the expected result?

Report an issue only if it breaks a rule or would confuse or mislead a reader. Don't suggest rewrites of text that is correct and clear, even if you would phrase it differently. Never suggest changing an existing heading ID.

## Step 3: Report

Group the findings by file and section. For each issue:

1. Quote the original text.
2. Name the rule.
3. Give the corrected text.

Don't change the meaning of the text. If a fix needs a fact you can't verify (a product behavior, a default value), say so instead of guessing.

If you find no issues, say "No changes needed." That is a good result.

Change files only when the user asks for it. Then apply only the reported fixes.
