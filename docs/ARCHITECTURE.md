# Architecture

## Overview

DerMech is a dependency-free static website. Browser pages are plain HTML files, shared styling is in `assets/css/style.css`, and shared behavior is in `assets/js/main.js`.

## Runtime

- HTML5 pages are served directly by a static host.
- CSS and JavaScript are loaded by relative paths.
- `mail.php` is an optional server-side contact endpoint and requires a PHP-capable host.
- `localStorage` stores the selected language key `dermech-lang`.

## Repository layout

- `*.html` - public pages
- `assets/css/style.css` - shared presentation
- `assets/js/main.js` - shared chrome, navigation, language switching, reveal behavior, and form submission
- `assets/img/` - primary image assets
- `mail.php` - contact form email endpoint
- `robots.txt` - crawler directives
- `sitemap.xml` - public URL index
- `docs/` - project status, architecture, and changelog
- `AGENTS.md` - repository instructions
- `.clinerules` - points agent tooling to `AGENTS.md`

## Page structure

Each page contains:

1. Document metadata
2. A shared-navigation placeholder (`#site-header`)
3. Page content
4. A shared-footer placeholder (`#site-footer`)
5. Shared JavaScript

## Language model

The implementation uses one shared runtime language switch:

- `data-en`
- `data-de`
- `data-zh`

Shared navigation and footer strings are rendered from `assets/js/main.js`, the
single source for shared site-chrome translations. Page-specific text continues
to use the same `data-en` / `data-de` / `data-zh` attribute model and is switched
by the same runtime function. JavaScript sets `lang="en"`, `lang="de"`, or
`lang="zh-Hant"` and persists the selection as `dermech-lang`.

## Portfolio model

`case-studies.html` presents independent demonstration concepts. The current IDs are:

- Engineering: DM-ENG-001, DM-ENG-002, DM-ENG-003
- Automation: DM-AUT-001, DM-AUT-002, DM-AUT-003
- Software: DM-SYS-001, DM-SYS-002, DM-SYS-003

Every portfolio concept must remain explicitly independent until separate authorization and verified evidence exist.

## Build and deployment

There is currently no package manifest or build step. GitHub reports successful
Pages build-and-deploy runs, but no workflow definition is committed here. The
public domain responds from Hostinger/LiteSpeed; the connection between the
repository, Pages runs, and production deployment is unverified. Serve the
repository with any static server. PHP form behavior requires host support and
mail delivery has not been verified.

## Governance boundaries

- Website code changes require an explicit phase.
- P0 legal and profile facts require verified source data.
- No merge or deployment unless approved.
