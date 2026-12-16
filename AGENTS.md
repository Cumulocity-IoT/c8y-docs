# AGENTS.md

Instructions for AI agents (Claude Code, GitHub Copilot, Gemini CLI, Codex, and others) working in this repository. `CLAUDE.md` and `GEMINI.md` import this file. Keep tool-specific files as thin pointers to it.

## Repository

The Cumulocity documentation website, built with [Hugo](https://gohugo.io/). See `README.md` for the site structure, front matter, redirects, and the skill design.

- `content/` - the documentation in Markdown. Most changes happen here.
- `content/skills/` - documentation skills: task how-tos published at `/docs/skills/` for readers and their AI agents. They are not the agent skills in `.agents/skills/`.
- `content/change-logs/` - change log entries.
- `data/` - site data, for example `data/apis.json` (the API references that skills link to).
- `layouts/`, `themes/c8ydocs/`, `static/` - templates, styles, and scripts of the site.
- `scripts/`, `broken-links-script/` - checks and maintenance scripts.

The default branch is `develop`. Release branches (`release/y<year>`) receive fixes through backports (`.backportrc.json`). `.github/CODEOWNERS` lists the reviewers for each content area.

## Writing documentation

Follow the style guide in `.agents/rules/style-guide.instructions.md` for every change to `content/`. Agents that support path-scoped rules load it automatically for `content/**/*.md`.

For skills in `content/skills/`, also follow `.agents/rules/doc-skills.instructions.md`.

- Keep heading IDs stable. Changing an ID breaks links to it.
- When you move or rename a page, use the `move-page` skill.
- Use the shortcodes for product and company names, as the style guide describes.

## Scope of changes

Keep changes focused on the task. A small change is easier to review and less likely to break something.

- Change what the task needs. Also adjust the text around it where the change requires it: a transition, a reference like "this" or "the following", a term that must match, or a statement the change would contradict.
- Before each change, ask: does this help the reader? If the text is correct and clear, leave it alone. Style preferences are not a reason to change it.
- Don't fix things in other sections or files unless asked. If you notice a real problem there (a wrong fact, a broken link), mention it in your reply instead.
- No change is a valid result. If the text is already fine, say so and change nothing.
- In reviews, report only issues that break a style guide rule or would confuse or mislead a reader. Don't suggest rewrites of correct text. If you find no such issues, say "No changes needed."

## Verification

CI (`.github/workflows/pull-request.yml`) is the trust boundary and runs the full checks on every pull request. Before you hand back work or push, run the checks that fit the change:

| Check | Command | When |
|---|---|---|
| Build the site | `hugo` (Hugo extended, in the version that `HUGO_VERSION` in `.github/workflows/pull-request.yml` sets) | Any change to `content/`, `data/`, `layouts/`, `themes/`, or `config.toml`. The build fails on unknown skill names and unknown APIs |
| Lint `llms.txt` | `node scripts/lint-llmstxt.mjs` (after `hugo`) | Changes to sectors, skills, or `llms.txt` templates |
| Skill API references | `python3 scripts/check_skill_api_refs.py <skill file>` (needs network access to cumulocity.com) | Changes to `content/skills/` or `data/apis.json` |
| Style | Review the changed text against the style guide | Any change to `content/` |

Skip the build for small text-only edits during interactive work, but run it before pushing.

## Skills and rules

- `.agents/rules/` - path-scoped rules, with front matter for Copilot (`applyTo`) and Claude Code (`paths`): the style guide for `content/` and the rules for documentation skills in `content/skills/`. Rules hold the standards that apply to every change.
- `.agents/skills/` - agent skills for tasks: `style-review`, `change-log-entry`, `move-page`, `doc-skills` (write and review documentation skills), and `fix-broken-links` (investigate Link Checker runs). Skills hold the steps for a task. Read a skill's `SKILL.md` when the task matches its description.

`.claude/skills`, `.claude/rules/agents`, `.gemini/skills`, and `.github/instructions` are symbolic links to these folders. Edit the files in `.agents/`, not through the links. On Windows, enable symbolic links in Git (`git config --global core.symlinks true`, with Developer Mode on) before you clone.

## Code review guidelines

When you review a change, read and strictly enforce the rules in `.agents/rules/`, and follow the `style-review` skill. For documentation skills, also apply the review steps in `.agents/skills/doc-skills/SKILL.md`.

For each issue, quote the original text, name the rule, and give the corrected text. Do not change the meaning of the text. Report only issues that matter (see "Scope of changes").
