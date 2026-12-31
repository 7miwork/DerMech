# DerMech Solution

Static public website for DerMech Solution, an engineering and technology consultancy led by DerMech, Senior Engineering Project Manager for industrial automation, semiconductor equipment, engineering design, and system integration.

**Claims:** German Engineering · Industrial Technology · System Integration · Engineering Beyond Boundaries

## Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Optional PHP contact endpoint
- No framework, package manager, build tool, or paid-service dependency

## Languages

The site uses English, German, and Traditional Chinese (`zh-Hant`). The current browser implementation uses `data-en`, `data-de`, and `data-zh` attributes plus `localStorage` key `dermech-lang`.

## Structure

```text
index.html
about.html
services.html
industries.html
standards.html
resources.html
case-studies.html
contact.html
privacy.html
terms.html
cookies.html
legal.html
faq.html
assets/css/style.css
assets/js/main.js
assets/img/
mail.php
robots.txt
sitemap.xml
docs/
```

## Local development

No build step is required:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

The PHP contact endpoint requires a PHP-capable host. Static local serving does not execute `mail.php`.

## Working rules

- Read `AGENTS.md` before repository changes.
- Execute only the explicitly named improvement phase.
- Do not add frameworks or dependencies without approval.
- Never publish unverified employers, customers, results, certifications, specifications, metrics, or legal facts.
- Mark all portfolio concepts as independent demonstrations until separately authorized.
- Do not merge or deploy without approval.

## Documentation

- `docs/PROJECT_STATUS.md` - prioritized audit and open problems
- `docs/ARCHITECTURE.md` - static-site architecture
- `docs/CHANGELOG.md` - phase history

## Deployment

Production deployment is not documented or verified. GitHub reports successful
Pages build-and-deploy runs, but this repository contains no workflow definition.
The public domain currently responds from Hostinger/LiteSpeed; the relationship
between the repository, those Pages runs, and the production deployment has not
been verified.

## Brand

Target palette:

| Token | Value |
|---|---|
| Navy | `#182631` |
| Brass | `#B08D57` |
| Warm off-white | To be approved in the website phase |
| Neutral grey | To be approved in the website phase |
| Charcoal | To be approved in the website phase |
