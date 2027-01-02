# DerMech Project Status

## Scope and assumptions

- **Audit scope:** Repository structure, static HTML/CSS/JavaScript, SEO metadata, language implementation, links, assets, responsiveness indicators, and deployment evidence.
- **Phase:** 1 - Legal content updates. Public legal copy was revised; legal review and production configuration checks remain open.
- **Safe assumptions:** The repository is the source of truth for implementation and deployment evidence. The live domain and Notion page could not be accessed because DNS resolution failed in the audit environment.
- **Notion:** Could not be reached in the audit environment. No brand, CV, portfolio, confidentiality, architecture, or roadmap information was invented or imported.
- **External live-site verification:** Not completed; the live domain reported DNS resolution failure. Local static-server HTTP checks passed, but they do not verify production hosting or DNS.

## Executive summary

The repository is a dependency-free static HTML/CSS/JavaScript site with 13 top-level HTML pages, one shared CSS file, and one shared JavaScript file. Internal relative links and referenced assets resolve locally. However, the audit identified several P0/P1 risks:

1. No deployment workflow is present in `.github/workflows`, so GitHub Actions deployment could not be verified.
2. Public case studies contain unverified customer, certification, metric, and commercial claims. They must be replaced or clearly relabeled as independent demonstration concepts.
3. Legal and privacy copy now describes DerMech Solution as in formation, with planned headquarters in Taiwan. The responsible person's public name and several production data-processing details remain unconfirmed, and the text requires jurisdiction-specific legal review.
4. Language switching is implemented through repeated `data-en` / `data-de` / `data-zh` attributes, but static metadata and several data attributes are incomplete or inconsistent.
5. The documented brand and palette conflict with the implemented navy/blue/accent system.
6. There is no portfolio structure for the requested nine demonstration projects.

## Prioritised findings

### P0 - Correct before public or production-facing changes

| ID | Priority | Finding | Evidence / impact | Recommended action |
|---|---|---|---|---|
| P0-01 | P0 | Customer project claims removed | `case-studies.html` previously contained customer sectors and unverified metrics. It now lists only the nine explicitly identified independent demonstration concepts and no customer claims or performance numbers. | Keep future portfolio entries clearly labelled as independent concepts until verified project authorization exists. |
| P0-02 | P0 | Legal status and privacy disclosures need legal review | DerMech Solution is not registered; Taiwan is a planned headquarters. No responsible person's name, address, or phone is published. | Confirm the accountable person and review Taiwan disclosure duties, privacy notices, and GDPR applicability before relying on the public legal copy. |
| P0-03 | P0 | Unverified analytics, retention, and cookie claims removed | The repository did not verify Google Analytics, hosting retention, consent, or the previously named cookies. Unsupported values have been removed or marked for verification. | Add only exact production configuration and retention details confirmed by the owner/provider. |
| P0-04 | P0 | Profile positioning conflicts with repository evidence | `index.html` and `about.html` previously described a team, founding date, employers, and sectors inconsistently. | The supplied DerMech profile and 20+ years scope are now used without employer or result claims. |

### P1 - High priority for structure, SEO, and maintainability

| ID | Priority | Finding | Evidence / impact | Recommended action |
|---|---|---|---|---|
| P1-01 | P1 | GitHub Actions deployment is not verifiable | No `.github/workflows` files or workflow configuration are present. | Add or verify a static-site deployment workflow during Governance/Structure; do not deploy or merge without approval. |
| P1-02 | P1 | No portfolio page or reusable project structure exists | `case-studies.html` is customer-narrative oriented. None of the nine DM project IDs are present. | Build an extendable portfolio template only after P0 content risk is resolved. |
| P1-03 | P1 | Translation approach is duplicated across every HTML page | Shared JavaScript is present, but visible text is repeated through `data-en`, `data-de`, and `data-zh` attributes in 13 HTML files. | Introduce one maintainable shared translation data model or well-defined fragment strategy. |
| P1-04 | P1 | Static HTML language metadata is incomplete | Each page starts with `lang="en"` and JavaScript changes it in-browser. Search engines and non-JS visitors can only see English, and alternate metadata is inconsistent. | Set document or route language metadata explicitly and add hreflang/canonical metadata for real EN/DE/zh-Hant routes or agreed single-page language strategy. |
| P1-05 | P1 | Sitemap omits DE alternates and newer pages | Sitemap contains EN/zh-TW alternates but no DE. It does not include `resources.html`, `case-studies.html`, `faq.html`, `privacy.html`, `terms.html`, `cookies.html`, or `legal.html`. | Reconcile every public page and language variant in sitemap and internal navigation. |
| P1-06 | P1 | Canonical and social metadata are absent from most pages | Local audit found no canonical link or Open Graph metadata on 12 pages. Only the homepage has JSON-LD. | Add consistent canonical, description, Open Graph, and locale metadata per page. |
| P1-07 | P1 | Some translation attribute sets are incomplete | `privacy.html` has 10 incomplete trilingual tags; `terms.html` has 2; `cookies.html` has 3; `contact.html` has 1. | Audit and complete EN/DE/zh-Hant values, with Traditional Chinese and no Simplified Chinese. |
| P1-08 | P1 | Brand implementation does not match the requested design tokens | README and CSS use German Blue `#1A56DB`; requested navy is `#182631` and brass is `#B08D57`. | Replace the palette in a later visual phase; preserve the existing static architecture until then. |
| P1-09 | P1 | Duplicate/legacy content and files increase structural risk | `about_/about.html` is an incomplete duplicate-like page and `image/` duplicates assets by storing eight PNG files alongside `assets/img/`. | Determine usage, remove or redirect only after link/reference verification, and consolidate assets. |

### P2 - Medium priority

| ID | Priority | Finding | Evidence / impact | Recommended action |
|---|---|---|---|---|
| P2-01 | P2 | Contact form has both inline and shared JavaScript behavior | `contact.html` has a direct fetch implementation while `main.js` also contains a generic contact-form handler. Deployment depends on PHP mail support. | Consolidate behavior and verify server runtime, CORS, spam control, and mail delivery. |
| P2-02 | P2 | Static form success behavior can be misleading | The generic handler shows success without network submission; the inline implementation can send through `mail.php`. | Ensure only verified delivery produces success. |
| P2-03 | P2 | Resources contain placeholder-style/download-like links | Several `href="#"` resources and newsletter actions do not lead to real documents or services. | Replace or mark unavailable items only after approved content is available. |
| P2-04 | P2 | Accessibility metadata needs a page-by-page audit | All local images have alt attributes in the top-level HTML scan, but navigation button names and form placeholders need consistent translated labels and live feedback needs ARIA. | Add accessible names, labels, status messages, skip links, and keyboard checks. |
| P2-05 | P2 | CSS has extensive inline layout styling and repeated overrides | The site uses 30+ inline style regions and a large shared stylesheet with repeated media rules. | Consolidate only after structure and content decisions are stable. |
| P2-06 | P2 | Performance can be improved | The repository is 4.7 MB; large JPG/PNG assets are around 176-332 KB each and Google Fonts is an external runtime dependency. | Convert/responsive-size images, retain only needed assets, and avoid framework/dependency additions. |
| P2-07 | P2 | README is outdated and overstates implementation | README describes bilingual EN/ZH rather than EN/DE/zh-Hant and lists only six pages. It also describes blue brand and six-page structure. | Update in Governance and keep deployment/test instructions accurate. |

### P3 - Future cleanup

| ID | Priority | Finding | Evidence / impact | Recommended action |
|---|---|---|---|---|
| P3-01 | P3 | `_seo_helper.py` contains Windows-only placeholder logic | The script uses a fixed `Z:\Codes\DerMech` path and is mostly not implemented. | Replace or remove when SEO automation is needed. |
| P3-02 | P3 | Robots.txt blocks `/*.txt$`, and the sitemap is allowed explicitly | This block is broad enough to warrant inspection in production; robots.txt should be validated with real deployment paths. | Review after deployment configuration is known. |
| P3-03 | P3 | Copyright year and repeated footer text are stale | Footers use 2024 in the repository. | Update only as part of approved content refresh. |

## Repository structure

```text
13 top-level HTML pages
1 shared CSS file: assets/css/style.css
1 shared JavaScript file: assets/js/main.js
1 PHP form endpoint: mail.php
sitemap.xml and robots.txt
assets/img/ with 10 image files
image/ with 8 additional PNG files
about_/about.html as a separate duplicate-like content path
No package manifest or build configuration
No .github/workflows directory
No docs/ directory before this audit
```

## Language audit

- HTML files declare `lang="en"` as static document language.
- JavaScript switches runtime language with `en`, `de`, and `zh-Hant` while storing `dermech-lang`.
- The Chinese variant uses Traditional Chinese attributes in the repository; no Simplified Chinese markers were found in the scanned text.
- Missing static hreflang, canonical, and route-level metadata prevent search engines and crawlers from treating the languages as equivalent or separate implementations.
- Automated tag scan found zero missing trilingual tags in 10 of 13 top-level HTML pages, with remaining findings in `privacy.html`, `terms.html`, `cookies.html`, and `contact.html`.

## SEO audit

- All 13 top-level pages contain a description meta element.
- No page-level canonical link was found.
- No Open Graph metadata was found in the top-level HTML scan.
- Only `index.html` has a JSON-LD block.
- `sitemap.xml` has stale `2024-12-01` last-modified values and missing public pages.
- Internal relative page links resolve in the repository.
- `href="#"` placeholders exist on resources and navigation-like controls.

## Accessibility and responsiveness

- The top-level HTML scan found no images without `alt` attributes.
- CSS includes breakpoints at 1024 px, 768 px, and 375 px, plus reduced-motion handling.
- Mobile navigation, keyboard Escape handling, focus states, and reduced motion are present.
- Translation placeholders are not consistently supplied for forms.
- Page semantics and ARIA/status behavior require a browser-level audit; it was not possible to run this against the live domain.

## Performance and assets

- Repository size is approximately 4.7 MB.
- Asset directories are approximately 2.2 MB combined.
- Individual JPG assets range from approximately 176 KB to 332 KB.
- Eight PNG files also exist under `image/` in addition to the `assets/img/` asset set.
- Google Fonts is loaded externally and may delay text rendering or count as a third-party network dependency.

## Broken links and local HTTP verification

- Repository-relative link scan: no missing top-level HTML targets or CSS/JS/image targets were found.
- Local HTTP server returned `200` for all 13 top-level HTML pages, `robots.txt`, `sitemap.xml`, shared CSS, and shared JavaScript.
- This check did not verify external links, because public DNS/network access was unavailable.
- External domain and Notion access could not be tested.

## Deployment evidence

- No GitHub Actions workflow is present in the repository.
- README provides no build/deployment command.
- The repository contains static files plus a PHP mail endpoint, but the hosting/runtime that executes PHP is not documented.
- The live domain could not be resolved in the audit environment.

## Verification run

The following checks were actually run:

- `git status --short --branch`
- Top-level and tracked-file inventory
- Repository-relative link and asset existence scan
- Trilingual attribute completeness scan
- Sitemap, robots.txt, README, CSS, JavaScript, PHP, and representative page reads
- Local `python3 -m http.server` run on port 4173
- HTTP `200` checks for pages and key assets
- Repository size and asset-size scan
- DNS/unreachable live-domain and Notion fetch attempt

## Open problems

- Live production deployment and GitHub Actions workflow cannot be verified.
- Notion source content could not be accessed, so no profile, confidentiality, architecture, roadmap, or portfolio details were imported.
- The live domain could not be browser-tested for DNS, TLS, redirects, headers, or visual responsiveness.
- Browser automation was not used for visual, keyboard, or accessibility testing in this phase.
- A legal review must confirm the applicable privacy and website disclosure duties, the responsible person's identity, and the production hosting/mail configuration before the public legal text is relied upon.

## Juristische Prüfung erforderlich

Keine Rechtsberatung. Vor einer Veröffentlichung oder Verwendung der Rechtstexte sollte eine in Taiwan und Datenschutzrecht qualifizierte juristische Fachperson mindestens Folgendes prüfen:

### Taiwan Personal Data Protection Act
- Anwendbarkeit des Gesetzes auf das Vorhaben und die tatsächliche verantwortliche Person, insbesondere vor formeller Registrierung.
- Erforderliche Identifikations- und Kontaktangaben, Verarbeitungszwecke, Datenkategorien, Rechtsgrundlagen und Betroffenenhinweise.
- Rechte und Verfahren für Auskunft, Berichtigung, Löschung, Einschränkung oder Widerspruch sowie Fristen und Kontaktweg.
- Hosting-, E-Mail- und sonstige Auftragsverarbeiter: Datenstandorte, grenzüberschreitende Übermittlungen, Vertragsbedingungen und Sicherheitsmaßnahmen.
- Aufbewahrungsfristen, Löschkonzept, Datensicherheit und Vorgehen bei Datenschutzvorfällen.

### DSGVO
- Ob Artikel 3 DSGVO durch Tätigkeiten in der EU/im EWR, gezielte Angebote oder Verhaltensbeobachtung greift.
- Identität und Kontaktdaten des Verantwortlichen sowie gegebenenfalls Datenschutzbeauftragter oder EU-Vertreter.
- Rechtsgrundlagen, Pflichtangaben der Datenschutzhinweise, Betroffenenrechte und Bearbeitungsfristen.
- Drittlandübermittlungen zwischen Taiwan, EU/EWR und Hosting-/E-Mail-Anbietern einschließlich erforderlicher Garantien.
- Cookies und lokale Speicherung, insbesondere ob Einwilligung oder zusätzliche Hinweise nötig sind, falls Produktion oder Hosting zusätzliche Technologien einsetzen.
- Aufbewahrung, Sicherheit, Auftragsverarbeitung und Meldepflichten bei Datenschutzverletzungen.

### Rechtstexte und Geschäftsbetrieb
- Welche natürlichen oder juristischen Personen vor und nach einer Registrierung Vertragspartner sein dürfen und wie Entwürfe gekennzeichnet werden müssen.
- Erforderliche Anbieter-/Kontaktinformationen in Taiwan und in den tatsächlich bedienten Märkten.
- AGB-Entwurf: Vertragspartei, Leistungsumfang, Zahlung, Haftung, Verbraucherregeln und Durchsetzbarkeit. Anwendbares Recht und Gerichtsstand bleiben bis zur Beratung offen.
- Tatsächliche Hosting- und Mail-Konfiguration, Server-/Postfach-Aufbewahrung sowie etwaige Produktionsintegrationen.

## Phase 3 status

- Shared navigation and footer markup is generated once by `assets/js/main.js`;
  public HTML pages use `#site-header` and `#site-footer` placeholders.
- Shared UI text uses the same runtime language switch as page-specific
  `data-en` / `data-de` / `data-zh` attributes.
- The contact form now has one submission implementation in `assets/js/main.js`
  and submits to `mail.php` through `fetch`.
- Remaining incomplete trilingual attribute sets in the audited top-level pages
  have been completed.
- Static HTML fallbacks for the main navigation and footer are present on every
  public page; JavaScript enhances those elements when available.
- Unsupported certification, standards-compliance, multinational-experience,
  team, coaching, mentoring, competition, and education-initiative claims have
  been removed or neutralized where identified.
- The duplicate `image/` asset directory, `about_/about.html`, and obsolete
  `_seo_helper.py` have been removed.
- Live production behavior, PHP mail delivery, browser rendering, and
  deployment remain outside the repository-only structural validation.

## Phase 4 status

- Homepage and shared-page styling use the navy, brass, warm off-white, neutral
  grey, and charcoal visual foundation.
- Homepage profile, feature, and industry grids have explicit tablet/mobile
  fallbacks.
- Google Fonts runtime requests were removed; the CSS now uses system font
  stacks.
- Public identity statements now describe DerMech Solution as in formation,
  with planned headquarters in Taiwan. No registered entity, address,
  tax number, or responsible person's name is asserted.
- Contact placeholders and submission feedback are available in EN/DE/zh-Hant.
- Section 7 responsive fixes were checked in a local browser at 390, 1024, 1280,
  and 1440 px in EN/DE/zh-Hant; the header control stayed in bounds and the
  homepage had no horizontal page overflow.
- The unsupported fixed industry-count statement was removed from the FAQ.
  The legal pages no longer publish a phone number or street address.
- The supplied Notion URL returned HTTP 404 during this run; no content was
  sourced from it.

## Phase 1 exit criteria

Phase 1 content updates are recorded. The legal copy remains subject to the review checklist above; no governing law or court venue is stated.

## Live follow-up - 2027-01-01

- The production domain and its contact, legal, privacy, sitemap, and robots
  endpoints returned HTTP 200 during an external check. Response headers
  identify Hostinger/LiteSpeed. This confirms reachability, not form delivery
  or the deployment path.
- The current GitHub `main` tree is the static HTML/CSS/JavaScript/PHP site
  represented by this repository. GitHub reports successful Pages
  build-and-deploy runs, but no workflow definition is committed here and the
  live Hostinger deployment is not linked to those runs by repository evidence.
- The legal notice and privacy information now reflect the supplied formation
  status and planned Taiwan headquarters. The responsible person's public name,
  legal controller identity, hosting details, and data-retention periods remain
  unconfirmed and require legal/operational review.
- Contact input is now bounded and validated server-side before being used in
  mail headers. The automatic confirmation no longer promises a fixed response
  time. Actual PHP mail delivery, anti-spam controls, and hosting configuration
  still require production verification.
- All 13 public HTML pages now have explicit English description content,
  canonical URLs, and basic Open Graph metadata. The sitemap lists all 13
  public pages without stale `lastmod` values or same-URL language alternates.
  Search indexing of German and Traditional Chinese remains unresolved because
  those translations do not have distinct URLs.
- The target customer, region, and primary entry offer still require owner
  confirmation before the marketing position or calls to action are changed.
