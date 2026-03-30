# Progress Log

## Completed

- [x] Task-001: Setup foundation with Next.js, i18n, and markdown loading (commit: a8afbd0)

## Current Iteration

- Iteration: 1
- Working on: Task-001 (complete)
- Started: 2026-03-30T00:00:00Z

## Last Completed

- Task-001: Setup Foundation
- Tests: ✅ Build passing
- Key decisions:
  - Used Next.js 14 (App Router) with TypeScript and TailwindCSS
  - next-intl v4 for i18n with 4 locales (en, cn, fr, de)
  - Content directories moved to /content/ with symlink in /public/content/ for image serving
  - Markdown loaded via gray-matter + remark + remark-html
  - middleware.ts handles locale-based routing (Next.js 14 style)

## Blockers

- None

## Notes for Next Iteration

- Content is in Chinese; EN/FR/DE translations are placeholders
- Hospital has 11 PNG images, Expert has 1 PNG image
- App Router structure: src/app/[locale]/layout.tsx + page.tsx
- Markdown utility in src/lib/markdown.ts
- Navigation helpers in src/i18n/navigation.ts (Link, redirect, usePathname, useRouter)
