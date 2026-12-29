# Agent Guidance

## Project

DerMech is a static HTML/CSS/JavaScript website in English, German, and Traditional Chinese. It deploys without a framework or package build unless a phase explicitly adds an approved tool.

## Working rules

- Execute only the explicitly named phase.
- Do not rebuild the site or add frameworks, dependencies, paid services, or external scripts without approval.
- Make safe, reversible changes and preserve unrelated work.
- Never invent employers, customers, results, certifications, specifications, metrics, legal entities, addresses, or legal terms.
- Mark every portfolio item as an independent demonstration concept, never as a customer project.
- Do not publish CV files, confidentiality details, internal notes, or private source links.
- No merge or deployment without approval.

## Content and languages

- Use Traditional Chinese (`zh-Hant`), not Simplified Chinese.
- Keep English, German, and Traditional Chinese text complete.
- Preserve `data-en`, `data-de`, and `data-zh` behavior until a shared translation approach is implemented.
- Update `html lang`, title, metadata, sitemap, and visible content consistently.

## Engineering

- Prefer the smallest static-site change.
- Run existing checks and local HTTP validation.
- Update `docs/PROJECT_STATUS.md` when findings or priorities change.
- Keep records in `docs/CHANGELOG.md`.
- Commit meaningful, focused changes to a working branch and open a PR unless the user forbids it.

## Before a PR

- Check `git diff --check`.
- Verify repository-relative links and asset references.
- Check trilingual completeness and public claims.
- Report tests actually run and any unavailable live-site checks.
