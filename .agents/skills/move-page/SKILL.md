---
name: move-page
description: Move, rename, split, or merge documentation pages or sections without breaking links. Use when the user asks to move or rename a page, change a page URL, move a section to another page, or merge or split pages.
---

# Move or rename a page

A page's URL comes from its path in `content/`. Pages with `layout: bundle` render the files in the matching `<page>-bundle/` folder as sections on the same page, so a section's link is the page URL plus the heading ID: `/cockpit/data-explorer/#aggregation`.

Links to the old URL come from other pages, from the product (in-app help), from other repositories, and from bookmarks. Only the links in this repository can be updated. All others rely on redirects.

## Step 1: Record the old URLs and IDs

Before you change anything, write down:

- The URL of each page that moves.
- The heading IDs of each section that moves to another page.

## Step 2: Make the move

- Move or rename the files with `git mv`, so the history is kept.
- Keep all heading IDs as they are, even if you change the heading text.
- If you merge pages and two sections have the same ID, keep the ID of the section that is linked more often and tell the user about the other one.

## Step 3: Add redirects

Add each old URL to the `aliases` front matter of the page that now has the content. Leave out `/docs` or `/guides` (see "Redirects" in `README.md`):

```yaml
aliases:
  - /cockpit/old-page-name/
```

Aliases redirect pages, not sections. If only a section moves to another page, links to the old page and section land on the old page without the section. Update all links in this repository (Step 4) and tell the user which section links outside the repository may break.

## Step 4: Update the links in this repository

Search `content/`, `data/`, and `layouts/` for the old URL, for example:

```bash
grep -rn "/cockpit/old-page-name/" content data layouts
```

Update every link to the new URL. Also search for links to moved sections (`/old-page-name/#heading-id`). Update only the link targets. Leave the text around them as it is.

## Step 5: Verify

1. Build the site with `hugo` and check that it builds without errors.
2. Check that the new page exists in the output (`public/<new path>/index.html`) and that the alias pages for the old URLs exist.
3. Tell the user which links outside the repository may need an update, for example in-app help links in the product.
