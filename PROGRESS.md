# Progress Log

## Completed

- [x] Task-001: Setup foundation with Next.js, i18n, and markdown loading (commit: 9608646)
- [x] Task-002: Home page with hero, advantages, navigation and footer (commit: 409f2b5)
- [x] Task-003: Hospital page with gallery and structured content (commit: af09bfe)
- [x] Task-004: Experts page with specialist profiles (commit: 62d42bf)

## Current Iteration

- Iteration: 5
- Working on: Next task (TBD)

## Last Completed

- Task-004: Experts Page
- Tests: ✅ Build passing
- Key decisions:
  - Two expert profile cards: Dr. Li Xing (with photo) and Lin Miaoxia (with stylized avatar placeholder)
  - Responsive grid layout: photo/stats on left, details on right (stacked on mobile)
  - Expert 1: full bio, qualifications (4 items), research highlights (3 items), expertise, stats (20+ years, 7 SCI papers, H-index 26)
  - Expert 2: full bio, qualifications (3 items), expertise areas (4 items), professional positions, stats (30 years, 20+ papers)
  - Team introduction section with world-class team description
  - All 4 locales (en, cn, fr, de) fully translated
  - CN translations sourced directly from original expert.md content
  - Image served from /content/expert/expert1.png via public symlink
  - Consistent teal/white premium medical aesthetic matching hospital page

## Blockers

- None

## Notes for Next Iteration

- Hospital page at src/app/[locale]/hospital/page.tsx
- Translation keys: hospital_page.* (hero, overview, facilities, services, honors, gallery, contact)
- Navigation component at src/components/Navigation.tsx (client component)
- Footer component at src/components/Footer.tsx (server component)
- Layout wraps children with Navigation + Footer
- Hospital/Experts/Services pages referenced in nav — hospital done, experts/services still 404
- Images use native img tags (not next/image) for symlinked public/content files
