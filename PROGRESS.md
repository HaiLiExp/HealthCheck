# Progress Log

## Completed

- [x] Task-001: Setup foundation with Next.js, i18n, and markdown loading (commit: 9608646)
- [x] Task-002: Home page with hero, advantages, navigation and footer (commit: 409f2b5)
- [x] Task-003: Hospital page with gallery and structured content (commit: af09bfe)
- [x] Task-004: Experts page with specialist profiles (commit: 16fa522)
- [x] Task-005: Services page with dynamic routing and screening details (commit: 80cd8c1)
- [x] Task-006: Multilingual system polish and config consolidation (commit: ac406c0)

## Current Iteration

- Iteration: 7
- Working on: Task-007 (Deployment)

## Last Completed

- Task-006: Multilingual System Polish & Config Consolidation
- Tests: ✅ Build passing (35 static pages)
- Key decisions:
  - Created src/i18n/config.ts with locale constants, types, and display names
  - Updated routing.ts and Navigation.tsx to import from config (single source of truth)
  - Fixed services pages using next/link → @/i18n/navigation Link for locale-aware routing
  - Added generateMetadata to locale layout for locale-specific page titles/descriptions
  - Verified all 210 translation keys match across en, cn, fr, de
  - Language switcher works on desktop (dropdown) and mobile (button bar) with current locale highlighted
  - html lang attribute correctly set per locale
  - 35 static pages: 4 locales × (home + hospital + experts + services + 4 detail pages) + _not-found

## Blockers

- None

## Notes for Next Iteration

- i18n config centralized in src/i18n/config.ts
- All pages use locale-aware Link from @/i18n/navigation
- Metadata is locale-specific via generateMetadata
- Build output: 35 pages, all locales verified
- Translation keys: services_page.* (hero, why, categories, process, cta, detail)
- Presentation placeholders ready for future Reveal.js/video integration
- All 5 pages (home, hospital, experts, services index, services detail) now active
- Layout wraps children with Navigation + Footer
- Hospital/Experts/Services pages referenced in nav — hospital done, experts/services still 404
- Images use native img tags (not next/image) for symlinked public/content files
