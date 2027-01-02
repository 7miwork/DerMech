# Changelog

## Unreleased

### Legal updates - 2027-01-02

- Replaced Swiss and unregistered-entity claims with the supplied formation
  status and planned Taiwan headquarters in EN/DE/zh-Hant content.
- Removed registration, tax, responsible-person, street-address, and phone
  placeholders; no unknown name or legal entity details were invented.
- Removed TMG and Swiss references, omitted governing law and venue, and
  rewrote privacy and cookie text around the form, browser storage, and
  unverified hosting/mail configuration.
- Added Taiwan privacy-law and GDPR questions for jurisdiction-specific legal
  review.

### Live follow-up - 2027-01-01

- Confirmed the current GitHub `main` source corresponds to the live static site
  and preserved a separate working branch for these changes.
- Bounded and validated contact form input before mail handling and removed the
  unverified 24-business-hour response promise from the automatic email.
- Added English description content, canonical URLs, and Open Graph metadata to
  all public pages; expanded the sitemap to all 13 pages without stale dates or
  invalid same-URL language alternates.
- Recorded current live-host and deployment evidence and retained legal and
  positioning items as blocked pending verified owner information.

### Phase 4 - Website

- Closed the remaining Section 7 fixes: stacked homepage stats on narrow screens,
  removed the unsupported fixed industry-count claim from the FAQ in all
  languages, and prevented long German homepage text from causing mobile
  overflow. Verified the header and neutral phone placeholder at the requested
  viewport sizes.
- Updated the visual foundation to the approved navy/brass/warm-off-white
  palette and removed external Google Fonts loading.
- Improved the homepage profile, feature, and industry grids for tablet/mobile
  layouts.
- Added Swiss-based positioning and replaced the former Germany/Taiwan location
  statements without adding any address or legal entity data.
- Made contact placeholders, validation, and submission feedback language-aware
  in English, German, and Traditional Chinese.

### Phase 3 - Structure

- Added English HTML fallbacks for main navigation and footer links on every
  public page so core navigation remains available without JavaScript.
- Neutralized unsupported certification, standards-compliance, and
  multinational-experience wording across EN/DE/zh-Hant.
- Removed unverified team, coaching, mentoring, competition, and education
  initiative claims from `about.html`.

- Added shared navigation and footer rendering in `assets/js/main.js`.
- Replaced repeated page-level navigation and footer markup with `#site-header`
  and `#site-footer` placeholders across public HTML pages.
- Consolidated the contact form into the shared JavaScript submission path.
- Added mobile-menu state synchronization for `aria-expanded` and focus return
  on Escape.
- Completed remaining incomplete EN/DE/zh-Hant attribute sets in legal pages.
- Removed the unused `_seo_helper.py`, the duplicate `image/` asset directory,
  and the incomplete `about_/about.html` duplicate.

### Phase 2 - Governance

- Added repository guidance in `AGENTS.md`.
- Added `.clinerules` as a pointer to `AGENTS.md`.
- Added architecture documentation in `docs/ARCHITECTURE.md`.
- Added this changelog.
- Updated `README.md` to describe the actual static architecture and phase governance.

### Phase 1 - Audit

- Added `docs/PROJECT_STATUS.md` with prioritized repository, language, SEO, accessibility, asset, link, and deployment findings.
- Removed the Notion URL from the audit record.
- Removed unverified customer case studies and metrics from `case-studies.html`.
- Replaced all nine former customer-narrative areas with clearly independent DM-ENG/DM-AUT/DM-SYS demonstration concepts.
- Replaced conflicting team/profile copy with the supplied DerMech profile in English, German, and Traditional Chinese.
- Removed unsupported analytics, cookie, retention, response-time, payment, and performance claims across the relevant pages.
- Added a verified-input list for Impressum and Datenschutz to `docs/PROJECT_STATUS.md`.
- Performed local HTTP checks for pages and key assets; all tested repository paths returned `200`.
