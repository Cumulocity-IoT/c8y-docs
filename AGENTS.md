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

- Keep heading IDs stable. Changing an ID breaks links to it.
- When you move or rename a page, add the old URL to `aliases` (see "Redirects" in `README.md`).
- Use the shortcodes for product and company names, as the style guide describes.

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

- `.agents/skills/` - agent skills for maintaining this repository, for example `doc-skills` (write and review documentation skills) and `fix-broken-links` (investigate Link Checker runs). Read a skill's `SKILL.md` when the task matches its description.
- `.agents/rules/` - path-scoped rules, with front matter for Copilot (`applyTo`) and Claude Code (`paths`).
- `.github/prompts/` - Copilot prompt files for style reviews, skill reviews, and change log entries.

`.claude/skills`, `.claude/rules/agents`, `.gemini/skills`, and `.github/instructions` are symbolic links to these folders. Edit the files in `.agents/`, not through the links. On Windows, enable symbolic links in Git (`git config --global core.symlinks true`, with Developer Mode on) before you clone.

## Code review guidelines

When you review a change, read and strictly enforce the rules in `.agents/rules/`. For documentation content this is the style guide, `.agents/rules/style-guide.instructions.md`. For documentation skills, also apply the review steps in `.agents/skills/doc-skills/SKILL.md`.

For each issue, quote the original text, name the rule, and give the corrected text. Do not change the meaning of the text.
