# DerMech Project Status

## Audit Scope

Phase 1 audit performed on the `main` branch snapshot; work is isolated on
`audit/phase-1`. This is a static HTML/CSS/JavaScript site with no package
manifest, build tool, dependency lockfile, or `.github/workflows` deployment
configuration in the repository. The audit did not change website code.

## Executive Summary

The site has a complete set of public pages and a shared CSS/JavaScript approach,
but it is not yet ready for a safe visual or governance phase without structural
cleanup. The highest risks are unsupported content claims, no repository-visible
deployment workflow, no local build/validation tooling, incomplete trilingual
coverage on legal/form fields, and repeated assets/copy. The live domain could
not be resolved from this audit environment, so production behavior and broken
links could not be verified remotely.

## Priority 0 - Correctness and Trust

1. **Content claims are broader or more specific than the supplied profile.**
   - Remove or revalidate claims of a "German mechanical engineering team,"
     combined multinational experience, standards-certified/CE compliance,
     education, 11 industries, and named customer outcomes.
   - The approved profile identifies Michael Lison, senior engineering project
     management in industrial automation, semiconductor equipment, production
     lines, automation, mechanical design, inspection systems, HW/SW integration,
     and cross-functional coordination.
   - Do not publish invented employers, customers, results, certifications,
     specifications, or metrics.
2. **Portfolio/case-study status is not explicit everywhere.**
   - `case-studies.html` appears to contain success-story framing. Future
     portfolio work must clearly mark all projects as independent demonstration
     concepts, not customer projects.
3. **Contact behavior needs end-to-end verification.**
   - `contact.html` has a real `fetch('mail.php')` submission path, but PHP mail
     delivery and the sender/recipient configuration could not be exercised.
   - `mail.php` uses `strip_tags()` but has no rate limiting, CSRF protection,
     length limits, or email-header sanitization; those should be assessed before
     public traffic is relied upon.
   - The JavaScript in `assets/js/main.js` also contains a separate form
     replacement implementation for `#contact-form`; it is not clear which page
     script/inline listener wins in practice.

## Priority 1 - Structure and Language

1. **Translation coverage is inconsistent.**
   - `privacy.html`: 10 translated elements are missing one or more language
     attributes.
   - `cookies.html`: 3 missing.
   - `terms.html`: 2 missing.
   - `contact.html`: 1 missing.
   - Automated inspection found no missing translation triples in the remaining
     public HTML pages.
   - `html lang="en"` is static in source and JavaScript changes it to `en`,
     `de`, or `zh-Hant` after load. Pre-JavaScript metadata and crawlers may not
     receive the active language correctly.
2. **The language approach is duplicated and fragile.**
   - Multiple inline `data-en/data-de/data-zh` attributes are mixed with
     JavaScript text swapping in `assets/js/main.js` and page-specific script.
   - The German implementation was added across all pages recently, but there is
     no source-of-truth translation manifest or automated completeness check.
   - The README currently says "Bilingual EN/ZH", which is stale and contradicts
     the implemented three-language UI.
3. **Duplicate/legacy content exists.**
   - `about_/about.html` is a largely empty/legacy duplicate directory and page.
   - `image/*.PNG` and `assets/img/*.jpg` contain eight exact duplicate image
     pairs with identical SHA-256 hashes.
   - Keeping duplicate references/paths increases maintenance cost and repository
     size.
4. **Case studies and resources need a product-structure decision.**
   - `case-studies.html` is present but absent from the README page inventory.
   - `faq.html`, `cookies.html`, `terms.html`, `privacy.html`, `legal.html`,
     and `resources.html` expand the navigation beyond the README's documented
     structure.
   - `_seo_helper.py` is a Windows-path-oriented incomplete helper, not an active
     build or validation script.

## Priority 2 - SEO and Metadata

1. **No canonical URLs are declared.** All audited HTML pages lack canonical
   `<link>` elements.
2. **Sitemap coverage is incomplete.** `case-studies.html`, `faq.html`,
   `privacy.html`, `terms.html`, `cookies.html`, `resources.html`, and
   `legal.html` are not listed in `sitemap.xml`.
3. **Alternate-language sitemap entries are inaccurate for a client-side switch.**
   The sitemap declares `en` and `zh-TW` alternates as the same URLs, but it
   does not declare `de`; the site is not server-side/per-page language-separated.
4. **Meta descriptions and titles exist on all main pages, with dynamic data
   attributes.** JSON-LD only appears on the homepage and describes the company
   as a professional service in Taiwan/Germany/Asia.
5. **robots.txt is valid but the sitemap should be checked after URL cleanup.**
6. **Schema/metadata claims may inherit unsupported product or certification
   claims and should be aligned with the approved profile in later phases.**

## Priority 3 - Accessibility and Responsiveness

1. **Basic image alt coverage is present.** Automated audit found no `<img>` with
   a missing `alt` attribute in public pages.
2. **Heading structure needs manual review.** `about.html` contains two h1
   elements. Several pages should be checked for heading hierarchy and landmark
   semantics.
3. **Interactive controls need an accessibility pass.**
   - The mobile navigation updates `aria-expanded`? Source search found no
     JavaScript update for it.
   - Escape handling exists, but focus trapping, menu state synchronization,
     link focus, and return-to-trigger behavior need verification.
   - Contact feedback and language changes need ARIA live-region behavior.
   - Form placeholders and labels are not consistently fully trilingual.
4. **Responsive CSS is extensive and includes 1024px, 768px, and 375px rules,
   but no viewport screenshots or automated browser checks were run.**
5. **Reduced-motion support exists for reveal animations; keyboard focus and
   contrast require manual/automated testing.**

## Priority 4 - Performance and Assets

1. Eight asset pairs are duplicated at the repository level. Removing legacy
   duplicates should not change the live site until references are consolidated.
2. Largest audited assets are roughly 336 KB; exact image dimensions and modern
   formats were not verified. Several images should be resized/compressed and
   lazy-loaded where below the fold.
3. Google Fonts are loaded externally, which creates an extra network dependency
   and privacy/performance consideration.
4. External font loading and remote scripts/cookies have no repository-visible
   CSP or asset budget.
5. CSS and JavaScript are shared, which is positive, but cache-busting versions
   vary between files and inline styles are pervasive.

## Repository and Deployment Findings

- Branch: `main` snapshot audited; working branch: `audit/phase-1`.
- No `.github/workflows` directory was found, despite the project statement that
  deployment uses GitHub Actions.
- No build manifest or test configuration was found.
- `_seo_helper.py` has a hard-coded Windows path and does not appear to automate
  the current repository.
- A Git remote for `7miwork/DerMech` is configured.
- `404.html` and a repository-visible deployment configuration are absent.

## Broken Links and Asset Checks

Automated local-link checks found no missing local `href` targets in the audited
`*.html` pages. This check does not validate query fragments, external HTTP URLs,
server redirects, or client-generated routes.

The live domain `https://dermech-etc.com` could not be resolved from this
environment (DNS returned HTTP 000/no host result), so live HTTP status and
DNS/TLS behavior remain untested.

## Safe Assumptions

- Notion is not accessible from this audit environment and was not queried.
- The repository is authoritative for structure, code, and deployment evidence.
- No public portfolio/case-study claims should be retained until they are
  explicitly identified as independent demonstration concepts.
- "Three languages" means English, German, and Traditional Chinese (`zh-Hant`);
  no Simplified Chinese text should be accepted.
- No website code or public content was changed during this phase.

## Validation Results

- HTML parsing completed across 13 HTML files.
- Local relative-link scan completed across public HTML pages.
- Duplicate ID scan found no duplicate IDs within audited pages.
- Image alt-attribute scan found no missing `alt` attributes.
- Translation-triple scan identified 16 incomplete elements across four pages.
- SHA-256 comparison found eight exact image pairs in `assets/img` and `image`.
- Live-domain DNS/HTTP check failed in this environment.
- No build, lint, or test suite exists to run.

## Recommended Next Phase

Phase 2 should establish governance and project documentation before structural
or visual changes: update `AGENTS.md`, `.clinerules`, `README.md`,
`docs/ARCHITECTURE.md`, and `docs/CHANGELOG.md`, preserving the repository's
static/no-framework constraints.
